import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const manifestPath = fileURLToPath(new URL('../docs-releases.json', import.meta.url));
const checksumAsset = 'SHA256SUMS';

async function releases(repository, page) {
  const response = await fetch(`https://api.github.com/repos/${repository}/releases?per_page=100&page=${page}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      ...(process.env.GH_TOKEN ? { Authorization: `Bearer ${process.env.GH_TOKEN}` } : {}),
    },
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error(`${repository}: GitHub releases returned HTTP ${response.status}`);
  return response.json();
}

async function download(repository, tag, asset) {
  const response = await fetch(
    `https://github.com/${repository}/releases/download/${encodeURIComponent(tag)}/${encodeURIComponent(asset)}`,
    { signal: AbortSignal.timeout(30000) },
  );
  if (!response.ok) throw new Error(`${repository} ${tag}: ${asset} returned HTTP ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}

async function findRelease(pin, exactTag) {
  for (let page = 1; ; page++) {
    const batch = await releases(pin.repository, page);
    for (const release of batch) {
      if (release.draft || release.prerelease || (exactTag && release.tag_name !== exactTag)) continue;
      const assets = release.assets.map(asset => asset.name);
      if (assets.includes(pin.asset)) {
        if (!assets.includes(checksumAsset)) {
          throw new Error(`${pin.repository} ${release.tag_name}: missing ${checksumAsset}`);
        }
        return release.tag_name;
      }
      if (!exactTag && release.tag_name === pin.releaseTag) return null;
    }
    if (batch.length < 100) return null;
  }
}

async function discover(component, pin, temporary, exactTag) {
  const tag = await findRelease(pin, exactTag);
  if (!tag) {
    if (exactTag) throw new Error(`${pin.repository}: ${exactTag} has no published docs bundle`);
    return null;
  }
  const [archive, sums] = await Promise.all([
    download(pin.repository, tag, pin.asset),
    download(pin.repository, tag, checksumAsset),
  ]);
  const matches = sums.toString().split(/\r?\n/).flatMap(line => {
    const entry = /^([a-f0-9]{64})[ \t]+\*?(?:\.\/)?(.+)$/.exec(line);
    return entry?.[2] === pin.asset ? [entry[1]] : [];
  });
  const sha256 = createHash('sha256').update(archive).digest('hex');
  if (matches.length !== 1 || matches[0] !== sha256) {
    throw new Error(`${pin.repository} ${tag}: checksum does not match ${pin.asset}`);
  }
  const archivePath = join(temporary, `${component}.tar.gz`);
  await writeFile(archivePath, archive);
  const manifest = JSON.parse(execFileSync('tar', [
    '-xOzf', archivePath, '--', `ringfour-${component}-docs/manifest.json`,
  ], { encoding: 'utf8' }));
  if (manifest.component !== component || manifest.release_tag !== tag ||
      !/^[a-f0-9]{40}$/.test(manifest.source_commit ?? '')) {
    throw new Error(`${pin.repository} ${tag}: docs manifest does not match the release`);
  }
  const { bundled, ...previous } = pin;
  return { ...previous, releaseTag: tag, sha256, sourceCommit: manifest.source_commit };
}

async function main(args) {
  const dryRun = args[0] === '--dry-run';
  const options = dryRun ? args.slice(1) : args;
  const pair = options[0] === '--sdk-agent-pair' && options.length === 3 ? options.slice(1) : null;
  const metaTag = options[0] === "--add-meta" && options.length === 2 ? options[1] : null;
  if (options.length && !pair && !metaTag) {
    throw new Error('Usage: pnpm docs:update-pins [--dry-run] [--sdk-agent-pair SDK_TAG AGENT_TAG | --add-meta META_TAG]');
  }

  const original = await readFile(manifestPath, 'utf8');
  const current = JSON.parse(original);
  const metaSource = {
    repository: 'ringfour/ringfour-meta-docs',
    asset: 'ringfour-meta-docs.tar.gz',
  };
  if (pair && (!current.sdk || !current.agent)) throw new Error('The manifest must contain SDK and Agent pins');
  const temporary = await mkdtemp(join(dirname(manifestPath), '.docs-pins-'));
  try {
    const exactTags = pair ? { sdk: pair[0], agent: pair[1] } : { meta: metaTag };
    const sources = metaTag ? { meta: current.meta ?? metaSource } : current;
    const discovered = await Promise.allSettled(Object.entries(sources).map(async ([component, pin]) =>
      [component, await discover(component, pin, temporary, exactTags[component])]));
    const errors = discovered.filter(result => result.status === 'rejected');
    if (errors.length) throw new Error(errors.map(result => result.reason.message).join('\n'));

    const next = { ...current };
    for (const { value: [component, candidate] } of discovered) {
      const pin = sources[component];
      if (!candidate) {
        console.log(`${component}: keeping ${pin.releaseTag}; no newer published bundle`);
        continue;
      }
      const changed = pin.bundled || candidate.releaseTag !== pin.releaseTag || candidate.sha256 !== pin.sha256 ||
        (pin.sourceCommit && candidate.sourceCommit !== pin.sourceCommit);
      if (!changed) {
        console.log(`${component}: already on ${pin.releaseTag}`);
        continue;
      }
      if (!pair && (component === 'sdk' || component === 'agent')) {
        console.log(`${component}: ${candidate.releaseTag} is available; keeping ${pin.releaseTag} until a tested SDK/Agent pair is supplied`);
        continue;
      }
      next[component] = candidate;
      console.log(`${component}: ${pin.releaseTag ? `${pin.releaseTag} → ` : "add "}${candidate.releaseTag} (${candidate.sha256.slice(0, 12)})`);
    }

    if (dryRun || JSON.stringify(next) === JSON.stringify(current)) return;
    if (await readFile(manifestPath, 'utf8') !== original) throw new Error('Docs pins changed during the check. Run again.');
    const output = join(temporary, 'docs-releases.json');
    await writeFile(output, JSON.stringify(next, null, 2) + '\n');
    await rename(output, manifestPath);
    console.log('Updated docs-releases.json');
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
}

main(process.argv.slice(2)).catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import releases from "../docs-releases.json" with { type: "json" };

const root = fileURLToPath(new URL("../", import.meta.url));

async function contentsMatch(directory, files) {
  try {
    const entries = await readdir(directory, { recursive: true, withFileTypes: true });
    const leaves = entries.filter(entry => !entry.isDirectory());
    if (leaves.length !== files.length || !leaves.every(entry => entry.isFile())) return false;
    return (await Promise.all(files.map(async ([file, content]) => {
      const current = await readFile(join(directory, file));
      return current.equals(Buffer.from(content));
    }))).every(Boolean);
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
}

async function downloadReleaseAsset(repository, releaseTag, asset) {
  const response = await fetch(
    `https://github.com/${repository}/releases/download/${encodeURIComponent(releaseTag)}/${encodeURIComponent(asset)}`,
    { signal: AbortSignal.timeout(30000) },
  );
  if (!response.ok) throw new Error(`Could not download ${asset}: HTTP ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}

async function syncRelease(component, { repository, releaseTag, asset, sha256, bundled, sourceCommit }) {
  const archive = bundled
    ? await readFile(join(root, "release-assets", asset))
    : await downloadReleaseAsset(repository, releaseTag, asset);
  if (createHash("sha256").update(archive).digest("hex") !== sha256) {
    throw new Error(`Checksum mismatch for ${asset}`);
  }

  const temporary = await mkdtemp(join(tmpdir(), "ringfour-docs-"));
  try {
    const tarball = join(temporary, asset);
    await writeFile(tarball, archive);
    const prefix = `ringfour-${component}-docs/`;
    const members = execFileSync("tar", ["-tzf", tarball], { encoding: "utf8" }).trim().split("\n");
    const docs = [];
    const assets = [];
    let manifest;
    for (const member of members) {
      const file = member.slice(prefix.length);
      if (!member.startsWith(prefix) || !file.split("/").every(part => /^[\w][\w.-]*$/.test(part))) {
        throw new Error(`Unexpected path in ${asset}: ${member}`);
      }
      const content = execFileSync("tar", ["-xOzf", tarball, "--", member]);
      if (file === "manifest.json") {
        manifest = JSON.parse(content.toString());
      } else if (file.startsWith("assets/")) {
        assets.push([file.slice("assets/".length), content]);
      } else if (/\.(md|mdx)$/.test(file)) {
        const markdown = content.toString().replaceAll("](./assets/", `](/docs-assets/${component}/`);
        docs.push([file, markdown]);
      } else if (file === "meta.json") {
        const meta = JSON.parse(content.toString());
        docs.push([file, JSON.stringify({ title: component.toUpperCase(), ...meta })]);
      } else if (file.split("/").at(-1) === "meta.json") {
        docs.push([file, content]);
      } else {
        throw new Error(`Unexpected file in ${asset}: ${member}`);
      }
    }
    if (manifest?.component !== component || manifest.release_tag !== releaseTag ||
        (sourceCommit && manifest.source_commit !== sourceCommit) ||
        !docs.some(([file]) => file === "index.md" || file === "index.mdx")) {
      throw new Error(`Release metadata or index does not match the pin for ${component}`);
    }

    for (const [directory, files] of [
      [join(root, "content/docs", component), docs],
      [join(root, "public/docs-assets", component), assets],
    ]) {
      if (await contentsMatch(directory, files)) continue;
      await rm(directory, { recursive: true, force: true });
      for (const [file, content] of files) {
        const output = join(directory, file);
        await mkdir(dirname(output), { recursive: true });
        await writeFile(output, content);
      }
    }
    console.log(`Imported ${component} ${manifest.version} from ${releaseTag}`);
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
}

for (const [component, release] of Object.entries(releases)) {
  await syncRelease(component, release);
}

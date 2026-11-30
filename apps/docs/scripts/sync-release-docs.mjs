import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import releases from "../docs-releases.json" with { type: "json" };

const root = fileURLToPath(new URL("../", import.meta.url));

async function syncRelease(component, { repository, releaseTag, asset, sha256 }) {
  const response = await fetch(
    `https://github.com/${repository}/releases/download/${encodeURIComponent(releaseTag)}/${encodeURIComponent(asset)}`,
    { signal: AbortSignal.timeout(30000) },
  );
  if (!response.ok) throw new Error(`Could not download ${asset}: HTTP ${response.status}`);

  const archive = Buffer.from(await response.arrayBuffer());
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
      } else if (file.split("/").at(-1) === "meta.json") {
        docs.push([file, content]);
      } else {
        throw new Error(`Unexpected file in ${asset}: ${member}`);
      }
    }
    if (manifest?.component !== component || manifest.release_tag !== releaseTag ||
        !docs.some(([file]) => file === "index.md" || file === "index.mdx")) {
      throw new Error(`Release metadata or index does not match the pin for ${component}`);
    }

    for (const [directory, files] of [
      [join(root, "content/docs", component), docs],
      [join(root, "public/docs-assets", component), assets],
    ]) {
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

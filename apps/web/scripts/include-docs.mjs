import { copyFile, cp } from "node:fs/promises";

const docs = new URL("../../docs/out/", import.meta.url);
const dist = new URL("../dist/", import.meta.url);

for (const directory of ["docs", "_next", "docs-assets"]) {
  await cp(new URL(directory, docs), new URL(directory, dist), { recursive: true });
}
await copyFile(new URL("docs-logo.svg", docs), new URL("docs-logo.svg", dist));
await copyFile(new URL("sitemap.xml", docs), new URL("docs/sitemap.xml", dist));

import { defineDocs, defineConfig } from "fumadocs-mdx/config";
import releases from "./docs-releases.json";

const components = Object.keys(releases);

export const docs = defineDocs({
  dir: "content/docs",
  docs: { files: components.map(component => `${component}/**/*.{md,mdx}`) },
  meta: { files: ["meta.json", ...components.map(component => `${component}/**/meta.json`)] },
});

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      themes: { light: "github-light", dark: "github-dark" },
      addLanguageClass: true,
    },
  },
});

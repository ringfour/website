import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();
const staticExport = process.env.RINGFOUR_DOCS_EXPORT === "1";
const development = process.env.NODE_ENV === "development";
export default withMDX({
  reactStrictMode: true,
  agentRules: false,
  transpilePackages: ['@ringfour/design'],
  ...(development && {
    // Turbopack can replace generated files only when it owns them.
    distDir: `.next-dev-${process.getuid?.() ?? "local"}`,
    typescript: { tsconfigPath: 'tsconfig.dev.json' },
  }),
  ...(staticExport ? {
    output: 'export',
    trailingSlash: true,
    images: { unoptimized: true },
  } : {
    async redirects() {
      return [{ source: '/docs/reference/cli', destination: '/docs/cli', permanent: true }];
    },
  }),
});

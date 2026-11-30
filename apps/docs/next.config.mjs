import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();
const staticExport = process.env.RINGFOUR_DOCS_EXPORT === "1";
export default withMDX({
  reactStrictMode: true,
  transpilePackages: ['@ringfour/design'],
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

import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const pageRoutes = new Map([
  ['/sdk', '/sdk/index.html'],
  ['/studio', '/studio/index.html'],
  ['/privacy', '/privacy/index.html'],
]);
function pageRouteAliases() {
  const rewrite = (req, res, next) => {
    const [pathname, query] = (req.url ?? '').split('?');
    const normalized = pathname.replace(/\/+$/, '') || '/';
    const target = pageRoutes.get(normalized);
    if (target) req.url = `${target}${query ? `?${query}` : ''}`;
    else if (normalized !== '/' && !normalized.split('/').at(-1).includes('.')) {
      req.url = `/404.html${query ? `?${query}` : ''}`;
      res.statusCode = 404;
    }
    next();
  };
  return {
    name: 'ringfour-page-route-aliases',
    configureServer(server) { server.middlewares.use(rewrite); },
    configurePreviewServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const pathname = (req.url ?? '').split('?')[0];
        const normalized = pathname.replace(/\/+$/, '') || '/';
        if (normalized !== '/' && !pageRoutes.has(normalized) && !normalized.split('/').at(-1).includes('.')) {
          try {
            const html = await readFile(resolve(root, 'dist/404.html'));
            res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(html);
          } catch (error) { next(error); }
          return;
        }
        rewrite(req, res, next);
      });
    },
  };
}

export default defineConfig({
  plugins: [pageRouteAliases()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        sdk: resolve(root, 'sdk/index.html'),
        studio: resolve(root, 'studio/index.html'),
        privacy: resolve(root, 'privacy/index.html'),
        notFound: resolve(root, '404.html'),
      },
    },
  },
});

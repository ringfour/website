import { existsSync } from 'node:fs';
import { join } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

function prerenderedPreviewRoutes(): Plugin {
  return {
    name: 'prerendered-preview-routes',
    configurePreviewServer(server) {
      server.middlewares.use((request, response, next) => {
        const { pathname } = new URL(request.url ?? '/', 'http://localhost');
        if (/^\/docs\/reference\/cli\/?$/.test(pathname)) {
          response.writeHead(308, { Location: '/docs/cli' }).end();
          return;
        }
        if (/^(?:\/[\w-]+)+\/?$/.test(pathname)) {
          const index = pathname.replace(/\/$/, '') + '/index.html';
          if (existsSync(join(server.config.root, server.config.build.outDir, index))) {
            request.url = index;
          } else if (pathname === "/docs" || pathname.startsWith("/docs/")) {
            response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
              .end('Documentation page not found. Run pnpm build to generate the local preview.');
            return;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), prerenderedPreviewRoutes()],
  preview: { proxy: {} },
  server: {
    host: '0.0.0.0',
    proxy: {
      '^/docs(?:[/?]|$)|^/docs-assets/|^/docs-logo\\.svg|^/_next/': {
        target: 'http://127.0.0.1:3000',
        ws: true,
      },
    },
  },
});

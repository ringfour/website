# Ringfour website

A pnpm monorepo for the Ringfour marketing site (`apps/web`) and Fumadocs documentation (`apps/docs`). The approved product and content specification is [specs.md](./specs.md); implementation findings and open assumptions live in [IMPLEMENTATION.md](./IMPLEMENTATION.md).

## Local development

Requires Node.js 22+ and pnpm 10+.

```sh
pnpm install
pnpm dev:web
pnpm dev:docs
```

The marketing app runs at Vite's local URL. Docs run at `http://localhost:3000`. Run the marketing build with `pnpm build` and the optional Docs build with `pnpm build:docs`.

The Docs app downloads its CLI docs from the Platform release pinned in
`apps/docs/docs-releases.json` before local development or a production build.
To update the CLI docs, update the release tag and SHA-256 from the release's
`SHA256SUMS`, then run `pnpm build:docs`. The imported pages are served at
`/docs/cli`.

## Vercel

Set the Vercel project root to `apps/web` and connect `ringfour.eu`.
The Vercel build runs `pnpm build:vercel` from the workspace root. It builds the
marketing site, exports the Docs app and its search index, and combines them in
`apps/web/dist`. The marketing project serves the docs at `/docs`, including
`/docs/cli`. The separate Docs project stays paused.


The marketing robot gallery is at `/robots`, with detail pages at `/robots/xlerobot`, `/robots/so-101`, and `/robots/lekiwi`. Edit catalog data in `apps/web/src/robot-catalog.ts`; route metadata and static prerendering use that data. Keep integration status tied to recorded evidence: XLeRobot currently has historical simulator acceptance; SO-101 and LeKiwi are listed with validation pending. Original project images and license files are in `apps/web/public/robots`.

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

## Vercel

For the marketing deployment, set the project root to `apps/web` and connect `ringfour.eu`. Its Vercel config selects Vite, installs from the workspace root, builds only `@ringfour/web`, and serves `dist` relative to `apps/web`.

The Docs project's Vercel build is paused through the ignore command in `apps/docs/vercel.json`. Remove that command when Docs deployments should resume. Use `apps/docs` as the Docs project root and the default Next.js output directory.

For DNS, add the Vercel-provided A/AAAA or CNAME records for `ringfour.eu` and the Vercel-provided CNAME for `docs.ringfour.eu`; use the exact values shown by each Vercel project and verify domains in Vercel. Deployment has not been performed or verified.


The marketing robot gallery is at `/robots`, with detail pages at `/robots/xlerobot`, `/robots/so-101`, and `/robots/lekiwi`. Edit catalog data in `apps/web/src/robot-catalog.ts`; route metadata and static prerendering use that data. Keep integration status tied to recorded evidence: XLeRobot currently has historical simulator acceptance; SO-101 and LeKiwi are listed with validation pending. Original project images and license files are in `apps/web/public/robots`.

# Ringfour website

A pnpm monorepo for the Ringfour marketing site (`apps/web`) and Fumadocs documentation (`apps/docs`). The approved product and content specification is [specs.md](./specs.md); implementation findings and open assumptions live in [IMPLEMENTATION.md](./IMPLEMENTATION.md).

## Local development

Requires Node.js 22+ and pnpm 10+.

```sh
pnpm install
pnpm dev:web
pnpm dev:docs
```

The marketing app runs at Vite's local URL. Docs run at `http://localhost:3000`. Run both builds with `pnpm build`.

## Vercel

Create two projects from this repository and connect them to the same Git source. Set the project root to `apps/web` (Vite, domain `ringfour.eu`) or `apps/docs` (Next.js, domain `docs.ringfour.eu`). Set the install command to `cd ../.. && pnpm install --frozen-lockfile` for both projects. Their Vercel configs use workspace-aware build commands (`pnpm --filter @ringfour/web build` or `pnpm --filter @ringfour/docs build`) and resolve `@ringfour/design` from the monorepo root. Keep the shared design package inside the repository during installation. Configure the marketing project to serve `apps/web/dist` using `apps/web/vercel.json`.

For DNS, add the Vercel-provided A/AAAA or CNAME records for `ringfour.eu` and the Vercel-provided CNAME for `docs.ringfour.eu`; use the exact values shown by each Vercel project and verify domains in Vercel. Deployment has not been performed or verified.


The marketing robot gallery is at `/robots`, with detail pages at `/robots/xlerobot`, `/robots/so-101`, and `/robots/lekiwi`. Edit catalog data in `apps/web/src/robot-catalog.ts`; route metadata and static prerendering use that data. Keep integration status tied to recorded evidence: XLeRobot currently has historical simulator acceptance; SO-101 and LeKiwi are listed with validation pending. Original project images and license files are in `apps/web/public/robots`.

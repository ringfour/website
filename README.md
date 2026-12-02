# Ringfour website

A pnpm monorepo for the Ringfour marketing site (`apps/web`) and Fumadocs documentation (`apps/docs`). The approved product and content specification is [specs.md](./specs.md); implementation findings and open assumptions live in [IMPLEMENTATION.md](./IMPLEMENTATION.md).

## Local development

Requires Node.js 22+ and pnpm 10+.

```sh
pnpm install
pnpm dev
```

If your shell reports `pnpm: command not found` and Corepack is installed,
run `corepack pnpm install` and `corepack pnpm dev` from this repository.

Open `http://localhost:5173` for the marketing site or
`http://localhost:5173/docs` for Docs. Vite forwards Docs requests to Next.js
on port 3000, so both apps can be edited locally. If port 5173 is occupied,
use the URL Vite prints. For a production-style
preview, run `pnpm build` then `pnpm preview` and open
`http://localhost:4173/docs`.

`pnpm dev:web` and `pnpm dev:docs` start each server separately.
`pnpm build:docs` builds the Docs app alone.

The Docs build uses the pins in `apps/docs/docs-releases.json` and verifies
every archive's SHA-256. It downloads the Agent docs from GitHub. The bundled CLI archive uses the
Platform release wheel and the updated install-and-run guide.
The SDK archive is bundled with the website. It combines the released SDK
1.0.1 wheel with local documentation generator changes for the split callable
reference. The Meta Docs archive is also bundled and comes from the exact
Meta Docs v1.0.0 tag.

Run `pnpm docs:update-pins --dry-run` to check GitHub for newer docs bundles.
Run `pnpm docs:update-pins` to update independent pins such as CLI. The updater
checks the release checksum and archive manifest before changing pins. It removes
`bundled` when switching to an archive served by GitHub.

For a tested SDK and Agent pair, use
`pnpm docs:update-pins --sdk-agent-pair SDK_TAG AGENT_TAG` with the two release
tags. To import the first Meta Docs release, run
`pnpm docs:update-pins --add-meta META_TAG`. The guides appear under
`/docs/meta/`, and later runs of `pnpm docs:update-pins` check for updates.

Run `pnpm build` and review the manifest diff before pushing.

## Vercel

The Vercel project for `ringfour.eu` can use the repository root or
`apps/web`. Both configs build the marketing site and export Docs into
`apps/web/dist`. The output directory is `apps/web/dist` from the repository
root and `dist` from `apps/web`. The same deployment serves `/docs` and
`/docs/cli`. The separate Docs project stays paused.


The marketing robot gallery is at `/robots`, with detail pages at `/robots/xlerobot`, `/robots/so-101`, and `/robots/lekiwi`. Edit catalog data in `apps/web/src/robot-catalog.ts`; route metadata and static prerendering use that data. Keep integration status tied to recorded evidence: XLeRobot currently has historical simulator acceptance; SO-101 and LeKiwi are listed with validation pending. Original project images and license files are in `apps/web/public/robots`.

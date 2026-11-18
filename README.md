# Ringfour website preview

A Vite multi-page static app for the Ringfour public website. Slice 1 covers all routes and explicit placeholders; slice 2 adds the illustrative mission lifecycle progression. SDK examples and product copy follow the sibling SDK/Platform source reviewed for this implementation. It does not connect to robots, model services, Studio services, or a lead destination.

## Requirements

- Node.js 20.19+ or 22.12+ (Vite 7 requirement)
- npm

## Local development

```sh
npm install
npm run dev
```

## Build and local production preview

```sh
npm run build
npm run preview
```

Vite outputs a static site in `dist/`. The app uses separate HTML entry points for `/`, `/sdk`, `/studio`, `/privacy`, and `/404.html`, with a static HTML entry for each route. Vercel keeps directory-style trailing slashes; the local Vite preview accepts both slash forms. Vercel can deploy the Vite output as a static site; no SPA catch-all rewrite is used. Configure the production project/build only after reviewing the release gates.

## Local fixture behavior

The homepage uses native CSS snap scrolling between its full-screen lifecycle scenes. JavaScript adds a quiet scene entrance transition; reduced-motion preferences disable both animation and snapping. The early access form validates email locally and explains that no information is sent or stored. 
## Product content

- `docs/claims.md`: public-claim evidence and status.
- `docs/assets.md`: provenance, usage and replacement needs.
- `docs/release-gates.md`: evidence, privacy, lead destination and publication dependencies.

The companion AI mission recipe and production lead destination are separate follow-ups. No hardware mission was run for this website. Browser preview captures are in `screenshots/` and show the actual local build; product/robot views inside them remain labeled illustrations.

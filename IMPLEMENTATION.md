# Ringfour website implementation log

## Plan
1. Establish pnpm workspaces, shared design tokens, Vite/React marketing app, and Next.js/Fumadocs documentation app.
2. Build homepage from the approved section sequence and copy.
3. Build SDK page with verified SDK examples and accessible capability-compatibility interaction.
4. Build Studio page with carefully qualified claims and replaceable, explicitly labeled asset placeholders.
5. Seed navigable Fumadocs documentation with one source-verified SDK connection quickstart and clearly labeled stubs where implementation details are not verified.
6. Check the resulting files, links, package scripts, and builds when dependencies are available.

## Findings and assumptions
- `specs.md` is the source of truth for positioning, routes, section sequence, and approved messaging.
- The supplied design system is in `../design/design_system`; its bundled Space Grotesk, orange/neutral palette, hairline dividers, square content panels, and restrained motion are retained. Inter and Doto use system fallbacks because no licensed local assets were supplied.
- SDK reference verified: `from ringfour import Robot`; a running local Agent is expected at `ws://127.0.0.1:10101`. The SDK README documents the import and connection.
- Mission starter verified: `mission.toml` with `schema_version`, `name`, `entrypoint`, Python requirement, lock file and simple Python entrypoint. Do not imply this is a universal released CLI quickstart.
- Exact CLI command to launch a standalone mission was not established from the inspected sources. Documentation will mark this workflow as a stub until confirmed against a tagged release.
- No Studio UI screenshots, published articles/projects, validated robot profile catalog, or ringfour-ui package were supplied. These areas are clearly marked as unavailable/under development, without invented product UI or integrations.
- SDK, Agent, and platform remotes resolve to the `ringfour` GitHub organization. Repository source and README are present, but no LICENSE file was found in the SDK/Agent/CLI check; confirm publication and licensing before launch.
- No contact address or form was supplied. Studio contact links currently point to the Ringfour GitHub organization as a replaceable contact route.
- SDK portability silhouettes are explanatory only. Their capabilities are illustrative requirements, not claims about specific robots or verified integrations.
- Current official Fumadocs guidance uses Next.js 16, App Router, Fumadocs MDX, `RootProvider`, and `fumadocs-ui`'s docs layout/search APIs. Fumadocs package versions are kept as compatible dependency ranges pending install/build resolution.
- Deployment instructions describe setup only; no Vercel project access or deployment credentials are available in this workspace.

## Milestones
- [x] Initial repository, design system, SDK, Agent, CLI, and mission-source inspection
- [x] Foundation
- [x] Homepage
- [x] SDK
- [x] Studio
- [x] Documentation
- [~] Verification and polish (production builds and marketing typecheck pass; browser-based viewport and assistive-technology review is pending)

## Verification notes
- `pnpm --filter @ringfour/web exec tsc --noEmit` passed.
- `pnpm --filter @ringfour/web build` passed; Vite output contains prerendered `/`, `/sdk`, and `/studio` HTML with route-specific head metadata.
- `pnpm --filter @ringfour/docs build` passed; Fumadocs content pages are statically generated and `/api/search` is dynamic.
- Full browser, screen-reader, and viewport checks remain: local preview started, but the computer-use environment reported no browser surface. Deployed-domain checks also require Vercel project access.

## Homepage refinement
- Applied spacing and copy cleanup based on [UnsloP by Damir Sokolovsky](https://github.com/heydamir/unslop), licensed CC BY 4.0.
- Widened the homepage content area and reduced outer gutters; removed decorative eyebrows, status tags, and duplicate technical labels while retaining product names, real SDK code, and transparent asset/profile availability notes.

## Header exploration
Implemented `header_exploration.md` as five independent components in `apps/web/src/hero-exploration.tsx`:
- 01 Statement: a continuous proposition carried by type, with SDK/Studio accents.
- 02 Connected System: joined rectangular regions with one main statement and two linked product areas.
- 03 Product Instrument: numbered stages, hairline rules, and real documentation/product links.
- 04 Experience: quieter headline, generous spacing, restrained orange signature.
- 05 Living Application: selectable conceptual lifecycle with a consistent application representation.

Run `pnpm dev:web` and use the 01–05 selector beneath the navigation. Reference restores the previous hero. Controls are gated by Vite's development environment; production retains the reference. Other homepage sections are unchanged by this exploration. TypeScript and the marketing production build pass. Browser visual review remains pending.

## Homepage clarity and verification pass
- Preserved the selected fullscreen solid orange/violet/blue hero and its three product headlines; removed the redundant adaptation/operation sentence from the orange panel.
- Tightened robot/application copy; moved the source-reviewed Python example into a small maintainable component. Verified imports, battery read, places lookup, navigation submission, operation scope/updates/result, and result fields against SDK commit c4b8a2c. Python syntax parses; longest line is 48 characters. Hardware execution was not attempted. Setup requirements are recorded in the first-application docs.
- Replaced the photographic collage with an explicitly illustrative capability mapping: two profiles satisfy a camera requirement and one lacks it; motion interfaces differ independently.
- Replaced the five audience rows with three editorial groups, preserving developers, researchers, AI-native teams, integrators, and vendors. Darkened the orange verb for contrast on the light background.
- Reviewed responsive grid constraints, wrapping, and section order; browser-host inspection remains unavailable, so mobile visual rendering is not claimed as verified.
- Repaired malformed marketing-to-documentation paths. TypeScript and the Vite production build pass.

- Follow-up: retained the homepage robot collage; moved the detailed capability-contract comparison to the SDK portability section.

## Four-ring hero exploration
- Added five independent hero components in `apps/web/src/ring-exploration.tsx`: Engineered Object, Application as Connection, Technical Editorial, Woven System, and Living System.
- Four conceptual roles (Machine, Capability, Application, People) remain separate from the SDK/Studio product identities. All variants preserve “Build apps for robots.”
- The SVG weave computes real ellipse intersections and alternates underpasses using per-ring masks. No generated images, logo edits, fake telemetry, or autoplay animation.
- Added a development-only 1–5 selector plus Original; Original remains the production and development default. Existing product sections and all subsequent homepage content are unchanged.
- Living System supports pointer hover, click/touch, Enter/Space, visible keyboard focus, and accessible HTML concept buttons. No relationships disappear when a ring is highlighted.
- Typography and grids adapt for narrow screens. Each hero has a viewport minimum and can grow naturally to retain content on small displays.
- Verification: marketing TypeScript and production build pass; rendered and visually inspected the three underlying ring geometries with the installed SVG rasterizer. Full browser viewport checks remain unavailable in this session.

## Responsive four-form reference
- Added option 6, Responsive System, matching the supplied reference's composition: headline/introduction above four linked forms, monochrome machine/capability, violet application, blue people.
- Bounded pointer tracking updates CSS transforms through requestAnimationFrame (no timers or React rerenders on pointer movement). Hover, focus, and tap select a concept and show its explanation. Pointer exit resets positional movement.
- Uses native accessible buttons, SVG dotted numerals, static touch layout, reduced-motion handling, and a two-column mobile sequence. Original and options 1–5 remain available through the development selector.
- TypeScript and production build pass. No generated imagery.

## Robocore background and statement
- Used a still at 00:02 from the user-supplied `../design/robotic-venture-hub/public/robot.mp4` as `apps/web/public/robocore-hero.jpg`.
- Kept it grayscale and dark behind the existing grid. Split the three supporting statements into distinct bold typographic lines, with responsive wrapping.


## Product-page visual alignment
- Carried the homepage editorial scale, generous section spacing, strong heading weights, square surfaces, and light/dark contrast into SDK and Studio.
- Reworked product introductions with full-width headlines, product accents, and supporting content beneath; kept source examples and clearly marked screenshot placeholders.
- Restored the existing product navbar across all routes following user preference, removing homepage-specific boxed/centered navigation overrides.
- Added responsive rules and contained monospace code wrapping. Preserved copy, compatibility qualifiers, and the homepage sections.
- Verification: marketing TypeScript check and production prerender build pass. Browser viewport inspection remains unverified.

## Robot gallery and detail pages
- Added `/robots` and individual, statically prerendered detail pages for XLeRobot, SO-101, and LeKiwi. Catalog content and metadata are data-driven, with navigation, sitemap, and Vercel direct-route mappings.
- Uses real upstream project photographs, local assets, inline attribution, retained Apache 2.0 license files, responsive layouts, and keyboard-accessible links. No generated hardware images or fictional setup commands.
- XLeRobot: source evidence is `../ringfour-testing/docs/milestone-c.md` and the recorded November 7 simulator acceptance. This is historical simulation evidence, not a new test run or physical commissioning.
- SO-101: related Mod101 hardware is derived from SO-101 (`../../robots/mod101/README.md`); a standalone profile/acceptance record was not found. LeKiwi: related ROS packages exist in XLeRobotROS dependencies; standalone Ringfour acceptance was not found. Both entries explicitly show validation pending.
- Verification: TypeScript and marketing build pass. All four routes have static HTML, unique metadata, one h1, canonical URLs, and existing local image targets. Browser preview is unavailable because the browser access host is unavailable; viewport inspection remains outstanding.


## Robot directory and cross-page cohesion
- Added shared, typed robot detail data and accessible hardware, capabilities, build-cost, and supplier tables. Rows link to upstream project/BOM documentation with review dates and configuration/exclusion notes. Vendor offers support explicit sponsored labels and `rel="sponsored"`; current entries are editorial. No payment flow or paid ranking added.
- Added All robots / Desktop arms / Mobile robots filter pills, counts, query-string persistence, and a stable static-to-client hydration path. Gallery remains bounded on large screens, with bordered full-color cards and an orange contribution panel.
- Read-only references: `../platform/apps/console/src/index.css`, console card/status components, and `../design/design_system`. No platform files changed. Shared website tokens now cover neutral surfaces, borders, panel shape/elevation, accessible accent text, and success colors.
- Reviewed Home, SDK, Studio, robot directory/details, documentation and photo credits. Standardized product content width/heading scale; reused the homepage Studio workflow on the Studio page and replaced screenshot placeholders with product concepts. Docs now share branding, navigation, typography, panel surfaces, and light/dark color roles.
- Validation: marketing and docs TypeScript pass; marketing production build and robot-page smoke checks pass; docs production build passes with `next build --webpack` (default Turbopack compile stalled and was stopped). Browser host unavailable, so rendered viewport and pointer/keyboard interaction review remain unverified.

# Ringfour documentation

Use the [shared Ringfour style guide](https://github.com/ringfour/ringfour-meta-docs/blob/main/agents/style.md). When both repositories are checked out together, read the local copy in `ringfour-meta-docs/agents/style.md` before editing.

## Ownership

Own the docs landing page, navigation, routes, redirects, search, and release import pins. The published tree is Hello, Concepts, CLI, SDK, Robots, Profiles, and Studio. Give Hello and the SDK landing page direct routes from the docs homepage.

## Verify the assembled site

- Keep product content in its owning repository. Use `apps/docs/docs-releases.json` for current release pins and `apps/docs/scripts/sync-release-docs.mjs` for the importer. Follow the existing tag, asset, and SHA-256 convention as more sections are added.
- Verify that each imported section has one canonical route. Keep useful existing routes and anchors when moving sections, and add redirects where needed.
- Advance SDK and Agent pins together when the public example depends on both. Use the tested compatibility pair and keep the previous release set until the related bundles can be checked together.
- Run `pnpm build:docs` with the intended pins. Check the assembled navigation, cross-repository links, images, search entries, and any redirects touched by the change.

## Finish the sweep

Run the checks for the pages you changed. Report what passed and what still needs a simulator, hardware, or live UI check. Record the source commit or release and link any related changes in other repositories. Preserve public routes and anchors or coordinate redirects with the website.

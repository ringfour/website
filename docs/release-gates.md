# Release gates

## Content and evidence

- Add approved controlled robot footage or a poster before representing robot imagery as captured media; record source, rights, consent, and actual robot/profile. The current SVG route diagram is illustrative.
- Qualify the selected robot, driver, Agent/profile and exact stationary inspection workflow. Base101 is only a proposed example in this build.
- Produce one consistent capture, validated model suggestion, human request/response, execution view and recorded outcome from the same run where feasible. Keep each event's actor and time semantics honest.
- Implement and separately review the observation-first AI recipe using real SDK/model/runtime APIs, pinned model/dependency choices, validation, explicit review, deadlines, failure paths and data-sharing configuration. Website fixtures must stay disconnected.
- Verify the optional Platform interaction and artifact paths end to end. Verify mission UI exposure/availability before describing it as shipped Studio functionality.
- Update `docs/claims.md` with revisions, test environment, robot/profile, actual validation, and status before promoting any claim.

## Collection, privacy and publication preparation

- `npm audit` currently reports four high-severity findings in dev-only Vite transitive packages (`picomatch`, `fdir`, and `tinyglobby`); `npm audit --omit=dev` reports none because the production site has no package dependencies. Recheck for upstream patches before sharing the dev server or updating the lockfile.

- Choose a production lead inbox/storage destination and configure durable acceptance, duplicate-submit protection, pending/error/success outcomes, and access control.
- Confirm the real data controller, recipient/processors, retention and deletion process, privacy contact, hosting/log handling and any analytics. Replace local-preview privacy copy only with verified details.
- Configure the intended Vercel project/build root, environment, domain, headers and redirect behavior. Check built output and runtime configuration for secrets/private paths.
- Review media rights, actual-vs-illustrative labels, keyboard and screen-reader flows, responsive layout, reduced motion, and route refresh behavior.
- Complete the specified browser acceptance checks at 390/768/1440 px, 200% zoom, keyboard-only and reduced motion. Check Chromium and Safari/WebKit where available; record unavailable checks.
- Measure the opening transfer and mobile LCP/CLS under a recorded environment before making performance statements.
- Public publishing is a separate action. This implementation has not published or enabled lead collection.

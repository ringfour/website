# Ringfour website: mission lifecycle and early access

Prepared 18 November 2026. Implementation brief for Codex.

## 1. Outcome

Build a public-facing website that explains one coherent product: write useful robot missions with Ringfour SDK, then run and supervise them with Ringfour Studio. Visitors should understand how robot capabilities, mission code, AI where useful, and human responsibility connect.

The homepage follows one mission through that whole experience. Two exploration pages provide technical and operational depth. The primary conversion is an early access conversation with robot vendors, integrators, and teams building robot applications.

Build the website before the broad Studio UI sweep. Use this work to clarify the specific product views the story needs. Begin with a polished, fully navigable local preview; enable production lead collection and publishing only when the real destination and deployment are configured. This brief authorizes specification and describes the subsequent implementation; it does not assert that the proposed product workflows already ship.

## 2. Positioning and audience

Primary audience: developers and technical decision makers at robot vendors and integrators who have working robot hardware and drivers and want to build usable applications on top.

The visitor should leave understanding:

- SDK gives mission code a coherent interface to the robot's configured capabilities.
- Studio connects executions with the people following progress, reviewing evidence, and responding to requests.
- Mission code can use ordinary Python vision and language-model libraries alongside the SDK. Model choice stays with the application author.
- Human decisions, model suggestions, robot observations, and execution outcomes have different meanings and remain distinguishable.
- Robot/profile integration requires work. This is not universal compatibility with every robot or a replacement for vendor drivers.

AI is a practical application ingredient, not the company's identity. Do not lead with an AI-agent pitch, provider logos, humanoid speculation, a chat-to-control interface, or claims of general robot intelligence.

Working copy to refine in context:

> Write the mission. Keep people in the loop.
>
> Build robot behavior in Python. Follow its progress, review what it sees, and bring a person in when a decision needs one.

The supporting copy must name Ringfour SDK and Studio near the opening. The short headline is not sufficient on its own. Avoid vague claims such as “safe autonomy,” “works with any robot,” “production ready,” or “complete audit trail.”

## 3. Existing sources and evidence boundary

Inspect these sources before implementing, and recheck them because product work is ongoing:

| Source | Use |
| --- | --- |
| `/Users/cdr/Work/ringfour/AGENTS.md` | Workspace working instructions. |
| `/Users/cdr/Work/ringfour/design/design_system/README.md` | Visual direction and component usage. |
| `/Users/cdr/Work/ringfour/design/design_system/{tokens.css,base.css,components.css}` | Existing design tokens and primitives. |
| `/Users/cdr/Work/ringfour/design/design_system/logo.svg` | Supplied identity. Preserve artwork. |
| `/Users/cdr/Work/ringfour/design/design_system/assets/fonts/` | Space Grotesk and license. |
| `/Users/cdr/Work/ringfour/ringfour-sdk/docs/api-reference.md` | Current robot SDK APIs and their actual semantics. |
| `/Users/cdr/Work/ringfour/ringfour-sdk/PLATFORM_INTEGRATION.md` | Independence of robot SDK and optional Platform integration. |
| `/Users/cdr/Work/ringfour/platform/packages/python-runtime/src/ringfour_runtime/` | Current `logbook` and `artifacts` clients. |
| `/Users/cdr/Work/ringfour/platform/docs/ringfour-demo-milestones.md` | Intended Logbook → HITL → mission UI → UX sweep sequence. |
| `/Users/cdr/Work/ringfour/platform/docs/milestones/09-hitl.md` | Proposed durable human interaction behavior. |
| `/Users/cdr/Work/ringfour/missions/spin-photos/` | Existing camera/artifact mission implementation reference; it commands motion, so do not run it during website work. |
| `/Users/cdr/Work/ringfour/platform/apps/console/` | Existing Console screens and vocabulary; verify current status before recording. |
| `/Users/cdr/Work/robocore-sdk/robocore-ui/` | Historical optional Gradio helpers; reference only, not proof of current Studio integration. |

Read-only inspection for this brief found SDK camera access and operation semantics, Platform Logbook/artifact clients, and a photo mission. The runtime package exports `artifacts` and `logbook`; that alone does not establish a shipped HITL client. Milestone documents describe intended work and can lag implementation. Neither source availability nor an old evidence document establishes acceptance of today's full demo.

Maintain `docs/claims.md` during implementation. For each public claim record the source, inspected commit/version where available, validation, and status: demonstrated, implemented but unverified, planned, or illustrative. Code presence is not hardware proof. Mark fixture-based UI as illustrative and recorded media as a recorded demonstration. Promote claims only after validation.

## 4. Pages and navigation

| Route | Purpose | Primary next step |
| --- | --- | --- |
| `/` | Follow one mission from robot capability to human decision and evidence. | Join early access. |
| `/sdk` | Explain capability discovery, mission authoring, ordinary Python/AI integration, and integration requirements. | Try a verified example or join early access. |
| `/studio` | Explain running executions, progress, mission UI, human requests, and evidence. | Join early access. |
| `/privacy` | Explain the real signup data handling and contact route once configured. | Return to the form/site. |

Header: logo/home, Explore SDK, Explore Studio, Join early access. Keep a usable version available through the story. Footer: the same destinations, verified repository/docs links, a real contact route when supplied, and privacy.

The SDK can be tried independently; present Studio as the connected operational experience. Avoid separate competing product pitches, pricing tiers, a feature catalogue, fleet scheduling promises, or a platform architecture tour on the homepage.

## 5. Homepage storyboard

Use one named mission, one robot, one inspection point, and one consistent execution throughout. Proposed mission: inspect a known station, capture an image, get a model-assisted assessment, ask a person to review, and record the outcome. Prefer Base101 if that exact workflow can be qualified. Do not expand the product to make an elaborate demo possible.

The first capture can be stationary. Show navigation only after that specific robot/profile/route is verified. The useful next step can be recording an operator disposition; it need not involve manipulating an object or starting another physical action.

Chapter numbers below organize implementation; they are not decorative on-page labels.

| Chapter | Visitor learns | Visual/evidence | Transition |
| --- | --- | --- | --- |
| Opening | What Ringfour does and who it is for. | Readable headline, supporting description, real robot poster/short clip, both exploration links, early access CTA. | Robot context remains as mission code appears. |
| Robot capabilities | Code addresses the capabilities exposed by a configured robot. | Small real discovery snippet and only the capabilities used here. One sentence explains the vendor-driver/Agent/profile prerequisite. | Relevant camera capability connects to the mission. |
| Mission code | The application is ordinary Python with explicit behavior. | Short excerpt from the eventual runnable recipe. Show camera capture and application logic; link the full example. | A submitted execution and robot clip share the mission identity. |
| Working with a model | A model can help interpret an observation. | Same captured image, a structured model suggestion, and visible mission validation. A short note distinguishes local inference from optional external calls. | Suggestion becomes evidence attached to a human request. |
| Human decision | The author chooses where a person is involved. | Real or clearly labeled illustrative Studio request with the image, suggestion, finite choices, and pending state. | A response is recorded, then the mission applies the accepted outcome. |
| Mission interface and progress | Studio links to the mission's own UI while preserving execution context. | Qualified Gradio integration recording when available; otherwise a visibly illustrative target view. Retain separate execution status. | Focus moves from the active execution to its history. |
| Evidence and result | Observations, suggestions, responses, and outcomes remain understandable. | Same photo and timeline; show actor/time where available. A stored image supports a claim, but does not prove that claim. | Compact summary leads to signup. |
| Invitation | There is a concrete way to try Ringfour with your robot. | “Build your first mission with us.” Join early access; SDK and Studio links remain available. | Ordinary accessible form. |

Place the AI moment inside the lifecycle. Do not give it a separate spectacular universe or imply that every mission needs AI. The SDK page should make a deterministic mission path equally clear.

The story must be understandable in a quick skim without running every transition. Start with layout, stills, and copy. Add motion after the static sequence communicates clearly.

## 6. AI integration: product explanation and demonstration contract

### Message

Working section title: **Use the models your mission needs.**

Working explanation: “Use a vision model to inspect an image or an LLM to interpret a result. Keep application rules in mission code, choose where a person reviews a decision, and record the evidence.”

Use this only with the demonstrated scope stated nearby. Ringfour does not make model answers correct, supply a certified safety controller, or automatically enforce every application policy. A hosted stop is an operational request and can be delayed or unavailable during network loss. Independent physical stopping arrangements remain part of the robot integration.

### Explain the actual boundary

```text
SDK observation → mission-owned model call → typed/validated suggestion
                                            ↓
                              explicit application policy
                                            ↓
                       human review where the mission requires it
                                            ↓
                    allowed SDK operation or recorded disposition

Optional Platform runtime: evidence, intentional Logbook entries, human request
Agent / robot integration: admission, configured operation constraints and cleanup
```

This is an application pattern. The website must not imply that the diagram represents an existing universal Ringfour AI policy engine. The same applies to any controls illustrated in a prototype.

### Two small integration recipes

Specify companion examples, not a new AI subsystem. They are separate deliverables from the website shell:

1. **Local vision:** get an image through a named SDK camera; run one selected, pinned local model through its ordinary library; validate a narrow result; show the image and suggestion. Preload/cache the model for the recorded run and document its hardware needs, license, and download size. Begin with observation and human disposition, without model-directed movement.
2. **Optional LLM:** use a separately configured client to turn selected inspection metadata into a short operator summary or finite issue classification. In the first recipe send only explicitly selected text fields; no raw camera image by default. A vision-capable cloud example can follow with explicit image-sharing configuration. Missing keys or unavailable services produce an honest unavailable state.

Choose and verify actual model/library versions when implementing the recipes. Do not add a provider registry, model training, universal tool agent, new model-serving service, or provider dependency to core `ringfour-sdk`. No `robot.ai()` API is implied. Mission-local helpers such as `assess_image()` must be clearly identified as example code.

The site is a prerecorded/deterministic presentation. It must never embed provider keys, contact a model service with visitor data, connect to a real robot, or issue hardware commands. Replay interactions affect website fixtures only and are visibly presented as a demo.

### Requirements for the companion demo

- Treat model output, OCR, retrieved text, and tool arguments as untrusted input. Parse a narrow schema; reject unknown actions, invalid enums, non-finite values, oversized output, and malformed data. Do not execute generated Python, shell, arbitrary URLs, or arbitrary SDK method names.
- Keep model helpers separate from effectful robot authority. Give them observation data, not credentials or an unrestricted robot object. Application code maps any accepted choice to a small reviewed operation with fixed bounds. Structured output and prompt instructions alone do not establish safety.
- The first demonstration requires explicit human review of any AI suggestion that would change physical behavior. A response applies to the displayed proposal and evidence; changed inputs or a changed plan require a new review. Approval does not bypass Agent policy, interlocks, or the independent stopping arrangement.
- Schema validity does not establish semantic correctness. Test confidently wrong outputs. Do not present a model's self-reported confidence as a calibrated safety measure. Ambiguous/invalid results remain unresolved or take a mission-defined non-effectful outcome.
- Record the capture identity/time and inference start/end. Use a deadline for the model result and check relevant fresh robot state before any later effect. Do not compare timestamps from unrelated clock domains or treat a historical image as current geometry.
- Configure finite inference and request deadlines in the recipe, expose their actual values, and test them. A blocked model call must not block the event loop or the application's cancellation/control handling. Use a killable worker process for potentially unbounded local inference; merely timing out a thread wait does not terminate the computation. Verify the deployed daemon/Runner control behavior separately before making a responsiveness claim.
- On unavailable inference, malformed output, timeout, stale input, missing approval, or lost connectivity, do not fabricate a successful assessment or approval. Define the stationary/waiting/abort path for this robot and mission. Do not introduce automatic motion retries. Reconcile uncertain SDK command acceptance using the actual documented protocol before any retry.
- External inference is explicit opt-in configuration. State what data goes where. Keep secrets in deployment configuration, never the website, mission source, browser bundle, logs, screenshots, or artifacts. A local model does not by itself make the complete SDK + Studio workflow offline.
- Store selected observations, model identity/version where available, result status, validated suggestion, application decision, and human response attribution where supported. Avoid raw prompts/responses by default, secrets, personal data, and hidden chain-of-thought. Retention and deletion claims must match implemented behavior. No automatic customer-data training or third-party sharing is implied.
- In the UI distinguish “model suggested,” “operator accepted,” “command accepted,” and “measured outcome.” Do not convert an API acknowledgement into proof of physical success. A locally queued artifact is not yet proof of hosted availability.

### Code presentation

Display a short excerpt from a tested companion recipe once available. Until then use a visibly conceptual flow; do not fabricate imports or function signatures for HITL, mission UI, or AI helpers. The full example must list prerequisites, dependencies, configuration, observation-only behavior, data-sharing settings, failure outcomes, and exactly what was validated on hardware.

“Easy to integrate” should be supported by a small readable adapter and reproducible setup. Do not promise a fixed five-minute robot onboarding time while driver/profile/model setup remains necessary.

## 7. SDK page

Organize around the author's work:

1. Connect to a configured robot and inspect capabilities.
2. Read observations and call explicit operations through the documented interface.
3. Write ordinary mission logic, with deterministic code and optional vision/LLM calls.
4. Add the optional Platform runtime for intentional events, artifacts, and verified HITL APIs as they become available.
5. Run independently or use Studio for the connected experience.

Include one small, verified connection/camera example and links to the actual API reference/full recipe. Show model helpers as application code. Explain robot vendor drivers, Agent configuration/profile, advertised capabilities, and deployment motion permissions without suggesting a camera connection grants control authority.

Explain core boundaries in a compact “What you need” section. Cover model hardware requirements and external data sharing in the recipe details, rather than burying the main page in architecture. Link only verified public resources; use early access when the destination is private or unavailable. Do not ship dead quickstart buttons.

## 8. Studio page

Present the same mission through three meaningful views: robot context, active execution, and history/evidence. Show progress, an outstanding request, and mission UI access in context rather than listing backend entities.

Each view answers: what is happening, what needs my attention, and what can I do next? Keep execution state, connectivity, UI availability, and artifact delivery distinct. A request remains pending until the actual workflow accepts the response. Show offline/pending states where relevant.

Use current screenshots/recordings or clearly marked target designs. Capture only the slices required for the story; a complete Console redesign is not a prerequisite for a local website prototype. Remote mission UI and durable HITL claims are gated on verified end-to-end behavior.

## 9. Visual and motion direction

Reference: https://www.hellorobo.co/ for scale, typography, and generous composition. Build an original Ringfour presentation with quieter pacing. Do not reuse its assets, copy, effects wholesale, or its service-agency positioning.

Reuse the existing system: near-black `#080808`, surface `#111111`, inset `#191919`; orange actions, teal readiness, red errors; Space Grotesk Bold titles; Inter/system reading text; square panels and restrained elevation; existing logo. Purple remains restricted to the existing 1 px gradient separator. Preserve font licenses and avoid blocking third-party font requests.

The current design-system preview excludes photos/screenshots. For this website, the user's explicit lifecycle direction authorizes real robot footage and product recordings as narrative content. Preserve the underlying typography, tokens, components, and identity; do not modify the shared system to relax it globally. Use existing preview layouts as references, not as the website's product story.

Motion rules:

- One primary moving element per scene, with readable stable text.
- Native page scrolling; no wheel interception, forced scroll snapping, artificial pointer, or nested scroll trap.
- One sticky visual stage on larger screens is acceptable. Semantic text remains in document order and usable when sticky positioning/animation fails.
- Prefer opacity/transforms and a small number of meaningful spatial handoffs. No continuous letter scrambling, background noise animations, flashing, or decorative marquees.
- Mobile uses an intentional vertical sequence with appropriately cropped media. No miniature desktop Studio screens with illegible labels.
- Reduced motion disables scroll scrubbing, parallax, autoplay, and animated rearrangements. Keep useful stills, normal reading order, and explicit replay controls.
- Silent clips only; provide controls and text descriptions/captions where needed to communicate the event. Pause offscreen/background media. Do not require watching video to understand the product.
- Keep the title, first CTA, and navigation usable before animation/media loads. Browser history, anchor links, keyboard navigation, focus visibility, zoom, and back navigation must work.

## 10. Content and asset production

Maintain `docs/assets.md` with chapter, filename, intended crop, source, rights/permission, actual vs illustrative status, and replacement needs. Use controlled robot footage and synthetic inspection subjects to avoid bystander/customer data. Do not display vendor/customer logos as endorsements without permission.

Minimum asset list:

- Supplied Ringfour logo and licensed fonts.
- Robot hero poster and short wide/mobile clips.
- The full mission source and selected code excerpts.
- One inspection image reused consistently throughout the story.
- Model result, review request, response, and terminal/continuing outcome from the same run where feasible.
- Studio recordings/stills and the mission-defined UI only where qualified.
- Logbook view linking the photo and recorded decision.

Create tasteful labeled placeholders where media is missing. Add stable media slots so later recordings can replace them without rebuilding the layout. Do not source unrelated robot footage or invent customer/testimonial statistics to fill gaps.

Keep `docs/release-gates.md` listing missing real media and unverified features. A fixture prototype is useful and reviewable; an unlabeled fixture is not a demonstrated product.

## 11. Early access and basic site behavior

CTA label: **Join early access**. Closing line: **Build your first mission with us.**

Collect email (required), company/team (optional), and a short robot/use-case description (optional). Avoid a long qualification form. State that this is an invitation programme and explain that the next step is a conversation, not instant production access.

Implement accessible labels, appropriate validation, pending/submitting state, genuine success after durable acceptance, recoverable error with preserved input, and duplicate-submit protection. Specify a real storage/inbox destination before enabling production collection. No success toast backed only by a client timeout or console log. In an unconfigured local preview, visibly label the form as a demonstration and collect nothing remotely.

Publish an accurate signup privacy page describing collected fields, purpose, actual recipient/processors and retention, deletion/contact route, and any real analytics. Leave unresolved policy details in the implementation notes, not as invented production promises. No advertising trackers or session replay by default; no signup free text, robot footage, or mission content in analytics. Add only minimal aggregate usage measurement if a concrete destination is configured.

Give every route a useful title/description and social preview. Add favicon, meaningful links, a helpful 404, image dimensions, media posters, and lazy loading beyond the opening. Static story text and navigation must remain available without JavaScript; server-dependent actions should have an honest fallback.

## 12. Implementation scope and proposed layout

Intended implementation workspace: `/Users/cdr/Work/ringfour/website`, empty when inspected for this brief. Verify current contents, applicable instructions, Git status, and concurrent edits before writing. Do not initialize a repository or choose a remote without checking the existing setup.

This brief is saved separately under the product workspace. Respect the implementing chat's filesystem permissions; inability to write the intended directory is not authorization to bypass them.

Use a small static-first site with shared navigation, page layouts, and content-driven story chapters. If an existing stack appears, preserve it unless there is a concrete obstacle. If still empty, choose a maintained static framework after checking its official documentation, pin dependencies and a lockfile, and document the decision. Keep animation as progressive enhancement. No custom CMS, new robot API, shared authentication, new database, or production Studio coupling is needed for the website.

Suggested responsibilities; adapt names to the chosen stack:

```text
website/
  src/pages/                  home, sdk, studio, privacy, 404
  src/components/             navigation, story stage, code sample, media, signup
  src/content/                chapters, copy, demo state fixtures, public links
  src/styles/                 imported/copied design primitives and site composition
  public/brand/               logo, fonts, licenses
  public/media/               posters, clips, stills with stable names
  docs/claims.md              claim status and supporting source/validation
  docs/assets.md              media inventory and provenance
  docs/release-gates.md       missing evidence, signup configuration, publication gates
  README.md                   setup, build, preview, configuration, maintenance
```

Copy/version the necessary design assets into the site's build inputs or use a deliberate local workspace dependency. A deployable build must not reference `/Users/cdr/...` paths or fetch local private files from the visitor's browser. Keep display fixtures separate from real external service adapters. Any illustrative demo response stays local and cannot affect robots or production Studio.

Companion AI mission code belongs in the current missions workspace after checking `/Users/cdr/Work/ringfour/missions` against `/Users/cdr/Work/ringfour/ringfour-missions` and their Git/project setup. Do not duplicate the recipe into both automatically. Website implementation does not authorize unrelated core SDK, daemon/Runner, Platform schema, or robot safety-policy changes. Track prerequisite product work separately.

## 13. Reviewable implementation slices

1. **Foundation and static story.** Inspect current sources; set up the site; reuse design primitives; implement all routes, draft copy, labeled media slots, navigation, and responsive static story. Deliver a local preview and screenshots. Fill initial claims/asset inventories.
2. **Lifecycle presentation.** Add one consistent local demo fixture, code/image/Studio continuity, quiet desktop transitions, mobile composition, reduced-motion mode, and honest state labels. Verify the story works without animation.
3. **AI recipe and real media.** As a separately reviewable follow-up, implement/validate the small observation-first recipe using real APIs, selected model dependencies, and the safeguards above. Fill the storyboard with real captures as available. Preserve explicit planned/illustrative labels for unfinished HITL/UI integration. Never run a moving mission simply to obtain website content without a separately authorized hardware session.
4. **Conversion and publication preparation.** Connect the supplied lead destination, complete accurate privacy copy and metadata, optimize media, run acceptance checks, and produce a deployment-ready build. Show the exact final build and unresolved gates before public publication. No third-party messages, account creation, or deployment are implied by the handoff.

After each slice, report what is implemented, what is illustrative, what was checked, and the concrete next dependency. Do not stall the website shell on missing hardware footage or turn a missing integration into an unrequested platform rewrite.

## 14. Acceptance

### Website

- A new visitor can identify the audience, mission-authoring role of SDK, operational role of Studio, and next action from the opening and a quick skim.
- Every chapter refers to the same mission, robot, image, and execution. AI remains one practical step rather than replacing the product story.
- SDK and Studio pages offer distinct useful depth, verified links, and an early access route.
- Test at 390, 768, and 1440 px widths, 200% zoom, keyboard-only navigation, reduced motion, and JavaScript disabled. Check a Chromium browser and Safari/WebKit where available. Record any unavailable check.
- No horizontal page overflow, hidden focus targets, unreadable screenshots, scroll traps, layout-shifting posters, or animations that obscure reading. Verify text contrast with actual tokens, including orange/teal labels.
- Confirm route refresh/direct linking, anchors/back navigation, media fallback, all navigation/CTA destinations, and the full form success/error/duplicate flow with its configured destination or the explicit unconfigured state.
- Inspect the production build for secrets and private absolute paths. Verify no calls to robot/model/Studio services and no data collection from fixture interactions.
- Performance budget: opening route transfers at most 500 KB compressed excluding user-started/lazy media; no eager full-resolution video. On a recorded mobile lab run, target LCP ≤2.5 s and CLS ≤0.1; report environment and measured results. These are implementation targets, not claims about field performance. Do not advertise INP from a load-only test.
- Run build/type/lint checks appropriate to the chosen stack. Add a compact functional smoke check for routing, critical story states, reduced-motion behavior, and real form outcomes; avoid tests that merely repeat copy.
- Public release has no unlabeled placeholder product behavior, unverified endorsements, dead quickstart links, fabricated AI safety claims, or false form success. Clearly labeled planned functionality may remain if intentional and accurately described.

### Companion AI recipe, when undertaken

- A documented fresh environment can run the observation-only local path with declared hardware/model dependencies. External LLM use requires explicit configuration and a visible data-sharing description.
- Test malformed output, unknown action, confidently wrong suggestion, stale observation, provider outage, deadline expiry, prompt-like malicious content in an observation, cancellation during stalled inference, and missing/expired human response.
- Expected outcomes are explicit: no unreviewed physical action in the first demo; no fabricated approval; no implicit retry of uncertain motion; a bounded inference worker can be terminated; actual robot/control stop behavior is separately measured and not inferred from a frontend animation.
- Demonstrate selected evidence/result publication using real runtime semantics; record local queuing versus hosted availability honestly. A replay fixture does not count as end-to-end hardware validation.

# Ringfour Website — Product, Design & Content Specification

**Version:** 0.1 — Initial website  
**Status:** Proposed implementation specification  
**Primary domain:** ringfour.eu  
**Documentation:** docs.ringfour.eu

---

# 1. Product positioning

## Core statement

**Build apps for robots.**

Ringfour is a Python-first platform for developing and running robot applications, with an optional operational environment for teams deploying them.

## Product family

**Ringfour SDK — Build freely.**

An open-source foundation for writing robot applications, integrating hardware capabilities, and running application logic.

**Ringfour Studio — Operate with confidence.**

A commercial environment for deploying applications, involving operators, and maintaining a traceable operational history.

## Messaging principles

- Use **apps** and **applications** in prominent public copy.
- Use **missions** when explaining the SDK's underlying execution model.
- Emphasize Python, developer flexibility, existing robotics ecosystems, and real workflows.
- Make robotics accessible without pretending the underlying engineering is trivial.
- Explain capabilities rather than relying on abstract promises.
- Keep AI integration visible, but do not position Ringfour as exclusively an AI platform.
- Do not claim hardware independence without explaining capability requirements.
- Do not claim Ringfour automatically makes a robot safe or legally compliant.
- Avoid terms such as "agentic orchestration," "governed physical AI," and "revolutionizing robotics."

---

# 2. Global navigation

Desktop navigation:

**Ringfour** | SDK | Studio | Docs | GitHub

Primary CTA: **Get started**

Navigation behavior:

- Ringfour logo returns to homepage.
- SDK opens `/sdk`.
- Studio opens `/studio`.
- Docs opens `https://docs.ringfour.eu`.
- GitHub opens the Ringfour organization or SDK repository.
- Get started opens the documentation quickstart.
- Keep the navigation compact and visible, with no large product mega-menu.
- On mobile, use a conventional accessible menu.

Footer:

**Ringfour**  
Build apps for robots.

Links: SDK · Studio · Documentation · GitHub · Contact

Include appropriate legal, privacy, licensing, and company details once finalized.

---

# 3. Homepage — `/`

## Purpose

Introduce Ringfour as a complete robotics application platform without turning the homepage into technical documentation or an enterprise sales presentation.

The homepage must establish the platform's identity and immediately expose its two products.

## Section 1 — Introduction

**Headline**

# Build apps for robots.

**Body**

From your first prototype to real-world applications. Build with Python, connect your existing robotics stack, and bring your applications to life with Ringfour.

**Primary CTA:** Explore the SDK  
**Secondary CTA:** Discover Studio

**Visual direction**

Compact editorial composition. Strong Space Grotesk typography. Dark graphite background with restrained orange accents.

Do not use a fullscreen hero, robot photography, floating illustrations, or a large decorative animation.

The next section should begin naturally within or close to the initial desktop viewport.

## Section 2 — Product introduction

**Headline**

## Two sides of building robots.

**Body**

The freedom to build what you want. The tools to operate it when it matters.

### Ringfour SDK

**Build freely.**

Write robot applications in Python, connect to existing capabilities, and experiment without rebuilding your software stack.

Open source. Built for developers.

**CTA:** Explore the SDK

### Ringfour Studio

**Operate with confidence.**

Manage application deployments, involve people in important decisions, and understand what happened across your robots.

Built for teams bringing robotics into the real world.

**CTA:** Explore Studio

**Visual direction**

Two distinct editorial compositions rather than generic matching feature cards.

SDK uses a restrained violet accent and real code or terminal material.

Studio uses muted steel blue and genuine product interface material.

## Section 3 — The development philosophy

**Headline**

## Your robot. Your code.

**Body**

Robotics software already has enough moving parts. Ringfour gives application logic a place of its own, so you can focus on what your robot should do instead of rebuilding the machinery around it.

Work with Python, connect to ROS 2, and build on the tools you already know.

**Supporting labels**

Python · ROS 2 · Open source

**CTA:** See how the SDK works

**Visual direction**

A real, validated SDK code example. Prefer a compact snippet over an elaborate architecture diagram.

Do not invent API methods for the published example.

## Section 4 — Robot profiles teaser

**Headline**

## Different robots. One approach.

**Body**

From robot arms to mobile platforms, Ringfour applications can target reusable capabilities instead of being tied to a particular machine.

Start with an existing profile or build one for your hardware.

**CTA:** Explore robot profiles

**Visual direction**

Minimal. No large robot photo gallery.

If ready-to-use profiles are available, show a compact list of their names and categories. Do not display unsupported robots as verified integrations.

A more substantial portability demonstration belongs on the SDK page.

## Section 5 — Audiences

**Headline**

## For people building robots.

**Body**

Whether you're developing new hardware, integrating existing systems, or experimenting with AI, Ringfour gives your applications a foundation to build on.

**Optional compact labels**

Robot makers · Integrators · Researchers · Startups

These are non-clickable labels or brief descriptions at launch, not separate landing pages.

## Section 6 — Closing CTA

**Headline**

## Make something.

**Body**

Start with the open-source SDK, explore the examples, and build your first robot application.

**Primary CTA:** Read the docs  
**Secondary CTA:** View on GitHub

**Visual direction**

Light bone background with strong graphite typography and one orange accent.

---

# 4. SDK page — `/sdk`

## Purpose

Convince developers that Ringfour is a useful, flexible foundation for robot application development.

This page should explain the engineering choices and provide a direct path to working code.

It should be the most technical of the three marketing pages.

## Section 1 — SDK introduction

**Eyebrow:** Ringfour SDK · Open source

**Headline**

# Build robot apps, not infrastructure.

**Body**

Write applications in Python, connect to your robot's capabilities, and run them with a dedicated application runtime.

Spend less time assembling infrastructure and more time building what makes your robot useful.

**Primary CTA:** Get started  
**Secondary CTA:** View source

**Visual direction**

Light background, restrained violet accent, genuine SDK code.

## Section 2 — Robot profiles

**Headline**

## Your hardware, your capabilities.

**Body**

Every robot is different. Your application logic doesn't always have to be.

Robot profiles provide a way to describe and expose the capabilities of a machine, keeping hardware-specific integration separate from the applications that use it.

**Supporting points**

- Describe the capabilities your robot provides.
- Connect those capabilities to existing hardware and software.
- Build applications against explicit interfaces.
- Reuse application logic when another robot provides the required capabilities.

**CTA:** Understand robot profiles

## Section 3 — Portability demonstration

**Headline**

## One application. Different machines.

**Body**

A quadruped, a humanoid, and an industrial workcell may have very little in common mechanically.

But when they expose compatible capabilities, they can share application logic.

Ringfour lets you build around those capabilities while keeping robot-specific implementation where it belongs.

**Visual specification**

A single, real application example remains fixed.

Below or beside it, show three selectable technical silhouettes:

- Quadruped
- Humanoid
- Industrial workcell

Selecting a silhouette changes the displayed robot profile and its capability mapping.

The example must show compatible behavior, not falsely imply that every robot can execute every application unchanged.

Include a short technical explanation of the capabilities required by the application.

**CTA:** Build a robot profile

## Section 4 — Application execution

**Headline**

## Give your application a runtime.

**Body**

Robot applications need more than a Python entry point.

Ringfour's Agent provides a dedicated execution environment with application lifecycle handling, execution boundaries, and controlled stopping behavior.

Keep application logic separate from the underlying robotics middleware.

**Supporting points**

Application lifecycle · Execution state · Failure handling · Controlled stopping

**CTA:** Understand the execution model

**Technical note**

Explain the Agent/daemon boundary in documentation. Avoid claiming that software-level controls replace hardware safety mechanisms.

## Section 5 — ROS 2 interoperability

**Headline**

## Keep the robotics stack you already have.

**Body**

Ringfour isn't here to replace ROS 2.

Keep your drivers, controllers, perception pipelines, and existing robotics integrations. Use Ringfour for the application logic that brings them together.

**Supporting statement**

ROS 2 handles robotics infrastructure. Ringfour gives applications a consistent way to use it.

**CTA:** Explore ROS 2 integration

## Section 6 — AI and learned behaviors

**Headline**

## Bring AI into the application.

**Body**

Use the models and tools that fit your robot, from traditional perception pipelines to learned policies and language-model-driven behaviors.

Ringfour gives you a place to combine those capabilities with conventional application logic, explicit checks, and defined execution boundaries.

**Supporting examples**

LeRobot policies · LLM-driven workflows · VLA integration · Conventional robotics

**CTA:** Explore AI integration

**Important qualification**

Do not claim that Ringfour automatically makes a VLA safe. Describe checks, interruption, admission, and controlled execution only to the extent supported by the actual implementation.

## Section 7 — Developer workflow

**Headline**

## From code to robot.

**Body**

Develop locally, test your application, and run it through the Ringfour toolchain.

The CLI and Agent are designed to keep the development loop straightforward, without making a cloud dashboard a prerequisite for experimentation.

**Visual direction**

A real terminal session showing a complete working example.

The command sequence must be validated against the released CLI.

**CTA:** Run your first application

## Section 8 — ringfour-ui

**Headline**

## Give your robot an interface.

**Body**

Build interactive interfaces for your applications with Python and Gradio.

From quick experiments to custom developer tools, ringfour-ui makes it easier to expose controls, visualize application state, and interact with your robot.

**CTA:** Explore ringfour-ui

**Visual direction**

Show a genuine Gradio interface generated by a working example.

Do not position ringfour-ui as a replacement for Studio or a general-purpose UI framework.

## Section 9 — Works with

**Headline**

## Find your robot. Or bring your own.

**Body**

Start with an existing robot profile, explore its capabilities, or create an integration for your own hardware.

**Profile entries**

Each published profile should display:

- Robot name and manufacturer
- Robot category
- Supported capabilities
- Integration prerequisites
- Validation status
- Source repository
- Documentation and runnable example

**Status language**

Tested · Community · Custom integration

Only show statuses supported by actual validation.

**CTA:** Browse robot profiles

## Section 10 — Open source

**Headline**

## Built in the open.

**Body**

The Ringfour SDK, Agent, and developer tools are open source.

Inspect the implementation, build on the interfaces, and contribute integrations for the robots and workflows you care about.

**Primary CTA:** Explore GitHub  
**Secondary CTA:** Read the documentation

**Publishing requirement**

Confirm the actual licenses and repository availability before publication.

---

# 5. Studio page — `/studio`

## Purpose

Explain why teams and organizations need Ringfour Studio in addition to the open-source developer foundation.

Studio is the operational and commercial product.

Its positioning centers on confidence, visibility, oversight, and traceability.

## Section 1 — Studio introduction

**Eyebrow:** Ringfour Studio

**Headline**

# Operate with confidence.

**Body**

Bring your robot applications into an environment built for real-world operations.

Manage deployments, keep people involved, and maintain a clear record of what happens.

**Primary CTA:** Contact us  
**Secondary CTA:** Explore Studio

**Visual direction**

Dark graphite background, muted steel-blue accent, genuine Studio screenshot.

No robot photography.

## Section 2 — Applications and deployments

**Headline**

## Know what's running.

**Body**

Keep track of your robot applications, their revisions, and where they're deployed.

Give your team a consistent place to manage application changes as your robotics projects grow.

**Supporting points**

Application versions · Deployment history · Robot assignments · Operational state

**Visual direction**

Real application-management or deployment interface.

**Implementation caveat**

Publish only fields and workflows currently supported by the Studio backend.

## Section 3 — Human-in-the-loop

**Headline**

## Keep people in the loop.

**Body**

Some decisions shouldn't happen without a person.

Bring requests from running applications into a place where operators can review them, respond, and continue the workflow.

**Supporting statement**

The application defines what a decision means. Studio gives people a place to make it.

**Visual direction**

Actual operator prompt and response interface.

**Implementation caveat**

This section should launch only when the corresponding HITL workflow is implemented and tested. Do not imply universal robot safety or automatic semantic understanding.

## Section 4 — Logbook

**Headline**

## Understand what happened.

**Body**

When something changes, fails, or needs investigation, your team should have more than a guess.

Logbook brings application events and execution history together so developers and operators can understand how an application behaved.

**Supporting points**

Execution history · Application events · Failures · Operator decisions, where captured

**Visual direction**

Real Logbook interface with representative data clearly marked as demo data if applicable.

**CTA:** Explore Logbook

## Section 5 — Accountability

**Headline**

## Built for accountable robotics.

**Body**

As robots move beyond prototypes, software changes and operational decisions become part of a larger responsibility.

Studio is designed to help teams maintain visibility into application versions, deployments, and recorded operational events.

**Supporting statement**

A clearer operational history helps teams investigate problems, review changes, and support their documentation processes.

## Section 6 — EU regulatory context

**Headline**

## Designed with European robotics in mind.

**Body**

The EU Machinery Regulation introduces important requirements for manufacturers and other responsible economic operators.

Ringfour Studio is being developed with particular attention to software traceability, operational records, and human oversight.

**Qualification**

Studio can support aspects of an organization's compliance processes, but it does not make a machine compliant by itself. Applicable obligations depend on the machine, its intended use, and the manufacturer's conformity assessment.

**CTA:** Discuss your requirements

**Publishing requirements**

- Verify all regulatory claims against Regulation (EU) 2023/1230 and applicable amendments.
- Map implemented features to relevant provisions before claiming support for specific obligations.
- Do not claim certification, conformity assessment, or legal compliance.
- Do not imply all robot actions must be logged.
- Keep this section subordinate to the product story, not as the primary hero message.

## Section 7 — Commercial CTA

**Headline**

## Ready to take your applications further?

**Body**

Let's talk about how Ringfour Studio can support your robots, your team, and your operational workflows.

**Primary CTA:** Get in touch

Avoid an invented self-service signup or pricing page if neither is available.

---

# 6. Documentation — `docs.ringfour.eu`

## Purpose

Help developers reach a working application quickly.

Documentation is part of the product, not a disguised sales funnel.

## Documentation homepage

**Headline**

# Build your first robot app.

**Body**

Get started with the Ringfour SDK, connect your robot's capabilities, and run your first Python application.

**Primary CTA:** Quickstart  
**Secondary CTA:** Explore examples

## Initial information architecture

### Getting started

1. Introduction
2. Installation and prerequisites
3. Your first application
4. Running locally
5. Understanding the development workflow

### Concepts

1. Applications and missions
2. Robot profiles and capabilities
3. Agent and execution lifecycle
4. Execution boundaries and stopping
5. ROS 2 integration

### Guides

1. Create a robot profile
2. Connect ROS 2 capabilities
3. Run a LeRobot policy
4. Integrate an AI model
5. Build a UI with ringfour-ui
6. Debug an application

### Robot profiles

One page per validated integration, including hardware requirements, capabilities, source links, and a working example.

### Reference

Introduce detailed API, CLI, configuration, and protocol references progressively. Do not block launch on exhaustive reference coverage.

## Documentation quality requirements

- Quickstart commands must run against a tagged release.
- Code examples must be tested in CI where practical.
- Distinguish stable functionality from experimental functionality.
- Include clear software and hardware prerequisites.
- Show expected outputs and common errors.
- Do not require Studio for open-source SDK tutorials.
- Link directly to source repositories.
- Support versioned documentation when breaking releases require it.

---

# 7. Robot profile catalog

## Catalog page

**Proposed URL:** `/robots`, or a corresponding documentation section.

**Headline**

# Works with your robot.

**Body**

Explore existing Ringfour profiles and the capabilities they provide. Find an integration for your hardware or use an existing profile as the starting point for your own.

## Individual profile page

**Example URL:** `/robots/so101`

**Example title**

Build Python applications for the SO-101 robot arm

**Required content**

- Robot name and category
- Profile description
- Supported capabilities
- Required hardware and software
- Installation
- Minimal runnable example
- Validation status
- Known limitations
- Source repository
- Contribution instructions

Only publish individual pages for real integrations with substantive documentation.

Do not create empty compatibility pages for SEO.

---

# 8. Design system

## Existing design foundation

Use the supplied Ringfour design system as the source of truth.

Preserve:

- Space Grotesk for prominent headings
- Inter for body text and operational interfaces
- Restrained Doto accents where useful
- Neutral light and dark surfaces
- Square panels and tables
- Modest control corner radii
- Hairline dividers
- Minimal elevation
- Functional, readable interface copy

## Color system

### Parent brand

Signal orange: `#E47A00`

### Neutral palette

Graphite: `#0B1114`  
Bone: `#F5F5F5`  
Paper: `#EEEEEE`  
Dark canvas: `#080808`  
Dark surface: `#111111`  
Dark inset: `#191919`

### Proposed product accents

SDK violet: `#9568F5`  
Studio steel blue: `#527F9B`

These are proposed product identities, not yet finalized design tokens.

### Functional colors

Ready teal: `#36B5A0`

Keep success, warning, danger, and connection-state colors semantically distinct from product branding.

## Theme composition

Use light and dark sections throughout the marketing website to create rhythm and emphasis.

Do not force an alternating pattern.

Recommended starting composition:

- Homepage introduction: dark
- SDK introduction: light
- Studio introduction: dark
- Documentation: predominantly light, with user-selectable theme
- Product previews: use the theme that best presents the actual interface

Respect user theme preferences where appropriate, particularly in documentation and applications. Editorial marketing section colors are not the same as an application theme toggle.

## Layout

- Editorial grid, not generic SaaS cards everywhere
- Variable section heights based on content
- Natural scrolling
- No mandatory fullscreen sections
- No scroll locking
- Sticky product visuals only where they clarify a workflow
- Responsive layouts that remain readable on laptops and mobile
- Clear navigation and section anchors

## Imagery

Do not use robot photography as the main visual language.

Prefer:

- Real code
- Real terminal output
- Genuine Studio screenshots
- Genuine ringfour-ui examples
- Carefully typeset technical information
- Simple capability diagrams where useful

The SDK portability section may use schematic quadruped, humanoid, and workcell silhouettes.

Documentation may use real hardware images when they are necessary for setup or troubleshooting.

## Animation

Use restrained transitions and motion.

Animations must explain a concept, clarify a state change, or improve interaction.

Support reduced-motion preferences.

Do not animate code or interface content in ways that interfere with reading or copying.

---

# 9. SEO and discoverability

## Proposed page titles

Homepage: **Ringfour — Build Apps for Robots**

SDK: **Ringfour SDK — Build Robot Apps in Python**

Studio: **Ringfour Studio — Deploy and Manage Robot Applications**

Docs: **Ringfour Documentation — Build Your First Robot App**

Robot profiles: descriptive titles containing the actual robot model and supported development workflow.

## Requirements

- Unique title and description for each page
- Semantic headings
- Server-rendered or statically rendered crawlable content
- Sitemap and canonical URLs
- Search Console setup
- Fast page loading
- Accessible navigation
- Cross-links between marketing, docs, and repositories
- Useful individual robot and integration documentation

Prioritize genuinely helpful technical pages over generic industry landing pages.

---

# 10. Implementation priorities

## Launch-critical

- Homepage
- SDK page
- Studio page
- Documentation homepage and working quickstart
- Shared navigation and footer
- Light/dark editorial section system
- Real product/code assets
- SEO metadata and sitemap
- Responsive behavior
- Accessibility and reduced-motion support

## Launch if ready

- Robot profile catalog
- SDK portability demonstration
- Real ringfour-ui demo
- HITL Studio screenshots
- Detailed Logbook demonstration

## Later

- Audience-specific landing pages
- Extensive API reference
- Community profile submission workflow
- Customer case studies
- Detailed regulatory mapping
- Expanded integration catalog

---

# 11. Acceptance criteria

The website is ready when:

1. A first-time visitor can understand Ringfour's purpose within a few seconds.
2. A developer can identify the SDK, find the source, and reach a working quickstart without signing up for Studio.
3. A prospective commercial customer can understand why Studio exists and what it adds.
4. SDK and Studio feature boundaries are accurate.
5. Every displayed robot integration is real and clearly qualified.
6. Every published code example matches the released software.
7. The website remains useful without animation.
8. The layout works on mobile and common laptop viewports.
9. Dark and light sections feel like one cohesive design system.
10. The site does not overstate safety, compliance, AI capabilities, or product maturity.

**Overall design objective:** Make Ringfour feel approachable enough to try, technically credible enough to trust, and distinctive enough to remember.


# Ringfour — Hero Design Exploration

## Objective

Explore **five distinct hero compositions** for the Ringfour homepage.

We have established the product philosophy, but haven't settled on its visual expression. Build five selectable, polished alternatives that communicate a unified idea:

1. Give robots something to do.
2. Make it easy to change what they do (Ringfour SDK).
3. Provide the tools to operate them responsibly (Ringfour Studio).

These should feel like **five art-directed alternatives**, not five variations of the same grid.

## Constraints

- Work within the existing Ringfour website and design system.
- Preserve the existing logo, navigation, fonts, and overall brand identity.
- Use Space Grotesk, Ringfour orange, SDK violet, Studio steel blue, and the existing dark/light surfaces.
- Keep the existing hero's background grid where appropriate.
- No stock photography, AI imagery, decorative robot renders, gradients, or generic SaaS illustrations.
- No invented product features, APIs, or operational guarantees.
- Avoid introducing a third product category through the use of orange.
- Do not redesign the sections below the hero.
- Each option must be responsive and accessible.
- Prioritize coherent typography, visual hierarchy, and purposeful use of space.

## Implementation

Create a temporary development-only hero exploration interface.

Provide a selector labeled **01–05** that switches between the five hero variants without reloading the page.

Each variant must be a separate React component so it can be selected and retained independently.

Use the same navbar, viewport, and surrounding page context for all five.

The selector must not be part of the production hero. It is only for design evaluation.

Do not automatically select a winner or delete any variants.

---

## Option 01 — The Statement

**Direction: Ableton / editorial typography**

Make the message feel like one continuous, confident statement.

Use oversized typography, strong alignment, and selective color rather than large colored rectangles.

Suggested composition:

**Build apps for robots.**

Adapt them as your needs change.

Operate them responsibly.

The first line is dominant. The remaining lines should read as a natural continuation, not as separate product advertisements.

Explore using violet and steel blue as typographic accents, with orange reserved for a small Ringfour signature.

**What we're testing:** Can typography alone communicate the complete proposition?

---

## Option 02 — The Connected System

**Direction: Braun / industrial systems design**

Develop the existing three-block concept into one visually connected composition.

Use modular rectangular regions, shared baselines, consistent typography, and deliberate proportions.

The three ideas must look like parts of one system, not independent advertisements.

Possible wording:

**Build apps for robots.**

**Change what they do.**

**Stay in control.**

Explore a shared grid with connected edges and a clear reading order.

Avoid making the orange region look like a third product alongside SDK and Studio.

**What we're testing:** Can the product philosophy become a recognizable visual system?

---

## Option 03 — The Product Instrument

**Direction: Teenage Engineering / precision industrial interface**

Treat the hero like the front panel of a carefully designed instrument.

Large, confident typography sits alongside a restrained technical interface.

Use numbered annotations, hairline separators, small monospace labels, and intentional controls or indicators.

Organize the proposition as three stages:

**01 / BUILD**

**02 / ADAPT**

**03 / OPERATE**

The interface should feel purposeful, not like a decorative dashboard. Avoid fake metrics, fake controls, or fabricated Studio screenshots.

Keep the overall effect approachable and slightly playful rather than cold or overly industrial.

**What we're testing:** Can Ringfour establish a distinctive visual vocabulary without relying on traditional marketing layouts?

---

## Option 04 — The Experience

**Direction: Lexus / understated confidence**

Create a quieter, more premium composition.

Use a single dominant statement, generous whitespace, and exceptional typography.

Suggested copy:

**Build apps for robots.**

*Give them something to do. The freedom to do something else tomorrow. And the tools to stay in control.*

Do not divide the hero into three visibly separate product categories.

Use orange as a subtle brand accent. Violet and blue can appear in the SDK/Studio links rather than occupying large areas.

The result should feel composed, deliberate, and confident.

**What we're testing:** Is Ringfour's strongest hero the one that says the least?

---

## Option 05 — The Living Application

**Direction: Product-led / interactive software**

Make the relationship between building, adapting, and operating tangible through a simple, meaningful visualization.

The hero should still prominently feature:

**Build apps for robots.**

Alongside it, show a conceptual application lifecycle:

**Build → Adapt → Operate**

Explore an abstract application representation that remains consistent as it moves through these stages.

This is not a fleet dashboard, a robot simulation, or a fake IDE screenshot. It should be a clear illustration of how one application can be authored, changed, and operated.

Any interaction must communicate something meaningful. Avoid animation for animation's sake.

**What we're testing:** Can we demonstrate Ringfour's value before the visitor reads a paragraph?

---

## Evaluation criteria

When comparing the five options, prioritize:

1. **Clarity:** Does a new visitor understand that Ringfour is for building robot applications?
2. **Coherence:** Do building, adapting, and operating feel like one proposition?
3. **Distinctiveness:** Does it look like Ringfour rather than a generic developer-tool website?
4. **Product alignment:** Are SDK and Studio represented accurately without confusing their roles?
5. **Visual confidence:** Does the composition feel intentional rather than overdesigned?
6. **Responsiveness:** Does it retain its character on mobile?
7. **Continuity:** Does the hero transition naturally into the existing SDK and Studio sections?

## Deliverables

- Five working, selectable React hero components.
- A compact development-only selector for switching between them.
- No changes to other homepage sections.
- No removal of the current hero; preserve it as a reference or provide an easy way to restore it.
- A short explanation of the main design decision behind each option.

**Important:** This is an exploration, not a request to finalize the homepage. Implement all five and leave the decision to us.

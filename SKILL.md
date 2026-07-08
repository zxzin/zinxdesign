---
name: zinxdesign
description: "Use when designing, building, auditing, polishing, or animating frontend, app, dashboard, mobile, desktop, or presentation interfaces in ZinxDesign style. ZinxDesign means liquid-glass pixel-particle interface work: anti-AI taste first, macOS-like liquid-glass material, pixel HUD/interface grammar, restrained pixel-particle atmosphere, direct copy, subtle ZINX/ZX signature marks when appropriate, and purposeful GSAP/web motion. Covers landing pages, websites, product dashboards, native-app UI concepts, app shells, components, forms, onboarding, empty/loading/error states, typography, color, layout, responsive behavior, accessibility, UX copy, anti-patterns, micro-interactions, timelines, ScrollTrigger, and production readiness. Not for backend-only tasks."
---

# ZinxDesign

Interface quality skill for web pages, app UI, dashboards, presentation decks, and product surfaces. Unless the user explicitly specifies another visual system, default to **ZinxDesign: liquid-glass pixel-particle style**.

The order is fixed:

1. **Anti-AI taste first**: shape, audit, and improve the interface so it stops looking generic, template-like, or AI-made.
2. **Effects second**: add GSAP/web motion only after layout, typography, color, hierarchy, responsiveness, and UX copy are coherent.

Do not use motion to hide weak design. If the static page still feels generic, fix the design before adding effects.

For default work, read `references/zinx-style.md` after inspecting the project. That reference defines ZinxDesign as a reusable liquid-glass pixel-particle interface system for web and app UI, including anti-AI copy rules and the low-key ZINX/ZX signature rule.

This public skill is brand-neutral. It does not contain private company templates, client-specific visual systems, proprietary organization details, or project-specific brand rules. If the user supplies a separate brand guide, use that guide and treat ZinxDesign as an execution discipline rather than an overriding identity.

## Required Workflow

### 1. Understand the Surface

Inspect the actual project before changing UI. Read the relevant page/component, CSS/tokens/theme, and any existing README or design context.

Classify the surface:

- **Brand**: landing page, marketing site, portfolio, campaign, editorial page. Design is the product.
- **Product**: dashboard, app shell, tool, admin UI, form, settings, onboarding. Design serves the workflow.
- **App UI**: mobile app, desktop app, native-feeling prototype, SwiftUI/AppKit/UIKit-inspired screen, or product flow. Design must serve repeated use, state clarity, and tap/click ergonomics.
- **Presentation**: short-video deck, slide-like story, explainer, keynote, or recording surface. Design must carry one beat per screen and make the spoken argument visible.

If the project already has `PRODUCT.md`, `DESIGN.md`, or `.impeccable/`, read it before design work.

For substantial UI work, use the bundled Impeccable context loader when useful. Resolve this path relative to the directory containing this `SKILL.md`:

```bash
node <zinxdesign-skill-dir>/vendor/impeccable/scripts/context.mjs
```

If a target file or route is clear:

```bash
node <zinxdesign-skill-dir>/vendor/impeccable/scripts/context.mjs --target <path>
```

If there is no useful product/design context and the design decision is high-impact, ask the minimum 2-3 questions needed. For small tactical edits, infer conservatively from the code.

### 2. Apply Design Discipline

Load deeper guidance from `vendor/impeccable/reference/` when the task maps to one of these intents:

- `craft`: shape then build a frontend feature end-to-end
- `shape`: plan UX/UI before coding
- `audit`: technical quality checks, accessibility, performance, responsive behavior
- `critique`: UX review, hierarchy, clarity, emotional resonance
- `polish`: final pass before shipping
- `bolder`: make bland design more distinctive
- `quieter`: tone down noisy design
- `distill`: strip to essence
- `harden`: error states, i18n, edge cases, text overflow
- `onboard`: first-run flows, empty states, activation
- `colorize`: strategic color
- `typeset`: typography hierarchy and font choices
- `layout`: spacing, rhythm, visual hierarchy
- `clarify`: UX copy, labels, error messages
- `adapt`: device and responsive adaptation
- `optimize`: UI performance
- `animate`: purposeful motion

Always also load the register reference:

- Brand surfaces: `vendor/impeccable/reference/brand.md`
- Product surfaces: `vendor/impeccable/reference/product.md`

Use `vendor/impeccable/SKILL.md` as the bundled upstream reference for Impeccable-style design discipline. `zinxdesign` is the user-facing skill name.

For cinematic presentation prototypes, interactive map/card demos, galaxy/particle backgrounds, or keynote-style modal slides, also load `references/cinematic-presentation.md`.

For default frontend/app/presentation work, Zinx style pages, product UI, app UI, short-video presentation decks, self-media explainers, pixel/Famicom interfaces, anti-AI copy, or “Taste is all you need” style surfaces, load `references/zinx-style.md`.

Only skip the default Zinx reference when the user explicitly requests another style, an existing product design system, a named brand system, or a different local style reference.

### 3. Refuse Generic AI Frontend Patterns

Treat these as defects, not taste preferences:

- Inter/system/Arial/Roboto everywhere without a reason
- purple-blue gradients as the default identity
- cream/sand/beige body backgrounds as the default "warm" look
- cards inside cards
- endless identical icon-card grids
- big rounded square icon above every heading
- tiny uppercase tracked eyebrow above every section
- numbered section markers as generic scaffolding
- gradient text
- decorative CSS grid or stripe backgrounds
- straight glowing connector lines that run through cards, nodes, or timelines; they read as generic AI workflow decoration unless the line is a necessary data visualization
- full-width glowing or semi-transparent horizontal divider lines across hero, cover, or dark presentation stages; they read as generic AI atmosphere, especially when they cut through particle fields
- coarse straight horizontal rule dividers between header/content/footer, title/body, or card subsections; prefer spacing, glass/material changes, grouped surfaces, or small status tokens instead
- side-stripe borders on cards/callouts
- hero metric templates
- gray text on colored backgrounds
- excessive card/input radii, especially 24px+
- border plus large soft shadow on the same card/button
- sketchy/doodle SVG fallback illustrations
- text overflow on mobile/tablet

If one appears, rewrite the structure or visual system instead of decorating around it.

### 4. Build the Static Experience First

Before animation, make the non-animated UI strong:

- clear information hierarchy
- balanced visual weight across the viewport: no lopsided empty zones, no over-dense clusters, and no single component accidentally dominating unless it is the deliberate focal point
- avoid large unused blank regions that make the page feel unfinished or top/bottom heavy; redistribute content with spacing, grouping, scale, or secondary material surfaces before accepting the layout
- avoid unexplained blank holes in the optical center of the viewport; whitespace should primarily live in outer margins, group separation, or deliberate bottom breathing room, not between a title group and its primary content
- do not overcorrect whitespace by pinning all content to the top; keep the title group and primary content as one visual block, with balanced top and bottom breathing room whenever the viewport allows it
- readable type and sane line lengths
- proportionate type scale: headings, labels, body copy, controls, and dense-card text should match their container size and reading distance
- presentation headings should use title syntax / noun-based heading structure, not active subject-verb-object slogans, verb-object task commands, or full declarative sentences
- color contrast that passes normal accessibility expectations
- responsive layout with no overflow
- useful empty, loading, error, disabled, and success states when relevant
- UI controls that match expected platform patterns
- no in-app explanatory text about how the UI is designed
- restrained components for operational/product UI; stronger identity for brand pages

For new work, choose a color strategy before picking colors:

- **Restrained**: tinted neutrals + one accent
- **Committed**: one saturated color carries much of the surface
- **Full palette**: several named roles used deliberately
- **Drenched**: the surface itself is the color

### 5. Add the Zinx Signature Carefully

When the surface is not governed by another brand, add a tiny `ZINX` or `ZX` mark in a hidden corner or quiet system location: bottom-right edge, metadata rail, footer chip, canvas corner, export mark, or an easter-egg-like HUD token.

Rules:

- Keep it small, low-contrast, and secondary to the user's product.
- Do not place it where it reads as the client's official logo.
- Omit it for white-label work, strict client brand systems, accessibility conflicts, legal/compliance screens, or when the user asks for no mark.
- Prefer text or a simple pixel token. Do not invent a heavy logo lockup unless the user asks for brand assets.

### 6. Add Effects Last

Only after the UI is visually coherent, add motion/effects from `references/gsap-motion.md` and `vendor/impeccable/reference/animate.md`.

For restrained but high-impact particle fields, luminous cards, and click-to-unlock presentation flows, use `references/cinematic-presentation.md` before coding the effect.

Use GSAP for:

- entrance sequences
- timeline choreography
- scroll-triggered storytelling
- pinned or scrubbed sections
- staggered reveals
- page transitions
- micro-interactions
- technically richer effects when they serve the product or brand

Motion requirements:

- Prefer `transform` and `opacity` / `autoAlpha`.
- Avoid animating layout properties like `top`, `left`, `width`, and `height`.
- Use intentional easing. No bounce or elastic as default.
- Provide `prefers-reduced-motion` behavior.
- In React/SPA contexts, clean up animations with `gsap.context()` / `revert()` or equivalent.
- Reveal animations must enhance visible content, not hide content until JS runs.

### 7. Verify

For any implemented frontend change, run the project if feasible and inspect it in a browser or screenshot. Check at least desktop and mobile widths when layout is touched.

Visual balance verification is mandatory before handoff: inspect screenshots for balanced distribution, stable whitespace rhythm, appropriate focal hierarchy, and type sizes that feel proportional to the component, viewport, and presentation distance. Also inspect the optical center of the viewport; if a large unclaimed blank area sits between the title group and the primary content, move the content group upward/downward or redistribute whitespace to margins, group spacing, or bottom breathing room. If a page feels top-heavy, bottom-heavy, cramped, sparse, or typographically mismatched, revise layout and type before reporting completion.

If useful, run the bundled detector over changed UI files:

```bash
node <zinxdesign-skill-dir>/vendor/impeccable/scripts/detect.mjs --json <files>
```

Use detector results as signals, not as a substitute for judgment.

## Output Standard

The result should feel intentionally designed before it feels animated. A good `zinxdesign` result should not make someone immediately say "AI made that."

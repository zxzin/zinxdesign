---
name: zinxdesign-zinx-style
description: Zinx 风格 interface direction: 液态玻璃像素粒子风格 for anti-AI web, app UI, dashboards, and short-video presentation pages.
version: "1.1.0"
updated: "2026-07-08"
---

# ZinxDesign Style

Use this reference when the user asks for `Zinx 风格`, `Zinx style`, anti-AI taste pages, web pages, app UI, dashboards, product screens, or short-video presentation decks in the user's preferred liquid-glass pixel-particle direction.

## Core Position

ZinxDesign is **液态玻璃像素粒子风格 / liquid-glass pixel-particle style**: an interface style built around taste, judgment, and visible human choice. The surface should feel intentionally designed, not like a poster, template, generic SaaS dashboard, or AI-generated deck.

Definition:

- Liquid glass is the material layer: Mac-like translucent rounded surfaces, controlled blur/saturation, quiet rims, and clean white/light backgrounds.
- Pixel is the interface grammar: HUD labels, segmented meters, page counters, sprite-like icons, tiny state tokens, and game feedback. Do not solve pixel style with thick black comic frames, scanlines, grids, or decorative stripes.
- Particles are the atmosphere: small pixel particles behind content, drifting or flowing calmly. They should read as pixel dust / data motes, not glow fields, orbs, bokeh, or tech-gradient fog.
- Copy is part of the style: direct, human, anti-AI, and free of self-media oily phrases or template contrast cliches.

Default stance:

- Title first: keep the core theme literal and memorable, such as `Taste is all you need`.
- Chinese copy supports the theme with sharp keywords, not long translated subtitles.
- For taste/product-design explainers, prefer a concrete shell/interface metaphor: machine shell, GUI shell, Agent shell, language shell.
- One screen carries one beat. For decks, treat the sequence as levels. For app UI, treat screens as states in a usable product flow.
- Static composition must work before motion starts.
- Motion should clarify progress, conflict, boss moments, choices, and completion.

## Visual System

- Background: white or very light surface with pixel-particle flow. Avoid beige, sand, cream, heavy black shells, decorative grids, scanlines, stripes, gradient light fields, soft-glow backgrounds, and any line-texture backdrop.
- Palette: red, yellow, blue, green as deliberate base-color roles, with white and black for structure.
- Image language: use real or generated raster images for concrete cases. Avoid bare colored placeholders when a scene or case needs a picture.
- Portrait imagery: keep faces visible. Crop lower body, background, or side margins first; never crop a human face off the card.
- Shape: Mac-like rounded rectangles with stable dimensions. Prefer the calm radius of macOS windows and panels; avoid both sharp generic pixel boxes and oversized pill cards.
- Material: use a **liquid-glass pixel-particle** treatment close to Apple's liquid-glass feel: translucent Mac-like panels, controlled backdrop blur/saturation, a refractive white rim, a subtle darker lower edge, and tiny point-like pixel particles flowing behind the glass. Keep red/yellow/blue/green as soft refracted color, status color, or interface tokens; avoid pasted-on color bars. Colored panels should stay clean and mostly flat; avoid decorative sheen patches, small highlight blobs, and faux glossy streaks inside the color fill. Do not use grid, stripe, scanline, glow-blob, or gradient-light textures as the glass fill.
- Signature frame: avoid the Codex-default comic-card look: thick black border plus heavy black drop shadow plus big flat color block. This pattern is too common and should be treated as AI-looking.
- Border: use a glass rim first: one-pixel translucent outer edge, inner white highlight, subtle bottom shade, and low-opacity color refraction. Avoid thick warm-ink frames, pasted corner rails, side stripes, obvious four-corner color bars, and internal label rails that draw long outlined tracks across a colored card. Black can support text and small HUD details, but should not dominate every frame.
- Shadow: avoid repeated heavy black drop shadows and colored cushion shadows under navigation buttons. Prefer quiet depth from glass rims, subtle opacity, or very low-opacity registration shadows on major cards only.
- Cards: use them as discrete repeated items or tool panels. Avoid page sections that feel like cards inside cards.
- Typography: use pixel type sparingly for labels, HUD, buttons, and game cues. Use readable system Chinese for dense text.
- Pixel integration: place pixel detail inside information components, not as random decoration. Prefer segmented bars, square state dots, pixel arrows, small sprites, page counters, cartridge labels, and button glyphs.

## Reusable Component Grammar

Use these patterns across web pages, decks, and app UI. Adapt scale and density to the surface instead of copying a slide layout into a product screen.

- **Glass shell**: the default panel material. Use white/translucent fill, 18-24px Mac-like radius, one-pixel white rim, subtle bottom shade, and low-opacity depth. Avoid black outlines and cushion shadows.
- **HUD chip**: small status labels such as `REC`, `LV 04`, `SOURCE 02`, `CORE 01`, `SHELL`. Use pixel type, tiny RGB dots or square tokens, and glass pill backgrounds. Keep chips small; do not let them become decorative banners.
- **Archive card**: source, citation, asset, or evidence card. Use an upper corner `SOURCE` chip, readable body text, restrained yellow/blue/white material, and face-safe image cropping.
- **Shell case**: before/after or core/shell comparison. Use `CORE`, `SHELL`, `BEFORE`, `AFTER`, or similar chips; keep the artifact image dominant; explain the design judgment in a short caption.
- **Timeline node**: recording script, onboarding flow, task progress, or pipeline. Use staggered cards, time/status chips, and segmented progress. Do not use glowing connector lines.
- **Reward card**: completion, publish title, generated option, saved item, or result state. Use `CORE`, `TITLE`, `DONE`, `PICK`, or `EXPORT` chips, calm color fills, and click/tap feedback.
- **Control button**: white or light glass by default, small pixel square marker, no heavy drop shadow, no colored cushion shadow. Use color mainly for text or tiny token roles.
- **Meter / stat**: use segmented bars, tiny state tokens, or compact progress strips. These are valid pixel grammar; decorative stripes and full-page grids are not.

## Zinx Signature

When the work is not governed by another brand system, add a small `ZINX` or `ZX` mark as a quiet signature.

Preferred placements:

- bottom-right edge of a page, slide, export, or canvas
- a tiny HUD chip in a metadata rail
- a low-contrast pixel token inside a footer or system status area
- a hidden-corner mark that reads as authorship, not product branding

Rules:

- Keep it subtle: low contrast, small type, and never the main focal point.
- Do not place it where it can be mistaken for a client's official logo.
- Omit it for strict brand systems, white-label UI, legal/compliance screens, or when the user asks for a clean export.
- Prefer simple text or a pixel token. Do not create a heavy logo lockup unless the user explicitly asks for brand assets.

## App UI Adaptation

For app and product screens, keep the Zinx identity but reduce presentation drama:

- Use glass shells for toolbars, sidebars, tab bars, cards, modals, bottom sheets, and inspector panels.
- Use pixel HUD chips for state, category, sync, mode, source, and reward labels, not for every paragraph.
- Keep controls platform-familiar: segmented controls for modes, toggles for binary choices, sliders/steppers for numeric values, tabs for sections, menus for option sets, icon buttons for common actions.
- Preserve tap targets and repeated-use ergonomics. Prefer 44px+ interactive height on mobile and stable dimensions for toolbars, cards, and counters.
- In dense dashboards, make particles quieter and reduce saturated fills. Use red/yellow/blue/green as semantic roles: red danger/critique, yellow idea/source, blue analysis/system, green success/choice.
- In mobile app UI, avoid horizontal decks unless the task is explicitly swipe-based. Use vertical stacks, tab bars, sheets, and focused detail screens.
- In desktop app UI, let glass group panels and inspectors. Use pixel elements as state and feedback, not window chrome.
- Do not make an app screen look like a keynote slide. Product UI should remain useful after the first viewing.

## Material Recipe

When implementing in CSS or a UI framework, approximate this recipe:

- Surface: `#fff` or very light cool white.
- Panel fill: translucent white, roughly 0.58-0.82 alpha.
- Rim: one-pixel inner/outer highlight using translucent white plus a faint cool gray lower edge.
- Depth: soft shadow under major panels only, low alpha. No black offset shadows.
- Radius: 18-24px for major panels, 12-18px for controls, pill radius only for small chips and compact buttons.
- Color fills: use red/yellow/blue/green as clean flat or softly refracted fills. Avoid shiny streaks, corner rails, side stripes, long internal label tracks, glow blobs, or pasted highlight spots.
- Particles: draw actual square pixels or tiny 2-4px pixel clusters behind content. Use calm drift/flow. Avoid radial glow fields, bokeh, starfields, line textures, grid textures, and scanlines.
- Fallback: if backdrop blur is unavailable, use solid light fills and keep the rim/depth subtle.

## Story / Product Structure

Zinx 风格 should have a visible structure, not a pile of attractive cards:

- For explainers: use one concrete object or metaphor as the through-line, such as shell/core, before/after, source/evidence, boss/filter, reward/clear.
- For app UI: use the user's task as the through-line: choose, inspect, edit, compare, export, publish, or review.
- For dashboards: use the operational question as the through-line: what changed, why, what needs action, and what is complete.
- For onboarding: use level progression sparingly: start, choose mode, first useful output, completion.

## Presentation Flow

Default slide flow for explainers:

1. Title screen: core theme, one Chinese keyword, press-start cue, strong visual preview.
2. Taste test: two cards, two products, two pages, or two scene choices.
3. Source anchor: one or two credible references, minimal wording.
4. Design judgment: convert abstract ideas into meters, diagrams, or concrete cases.
5. Shell case: prefer a shell/interface before-after, such as Raymond Loewy's Gestetner duplicator shell, then connect to GUI and Agent.
6. Life scene: concrete awkward vs smooth experience.
7. Boss / anti-AI page: AI slop, workslop, template language, fake polish.
8. Language/code page: show taste as structure, rhythm, naming, and restraint.
9. Recording script: time-coded beats.
10. Clear screen: final lines and publish titles.

## Motion

Use game-like motion with restraint:

- Page change: short pixel wipe or level-start overlay, low opacity, fast cleanup.
- Conflict page: left/right cards enter like a duel.
- Boss page: brief alert, slight shake, danger color, then stabilize.
- Completion page: reward pop or small pixel-token burst.
- Buttons: press feedback and tiny token bursts are acceptable.
- Background: subtle pixel particles moving in river-like, orbital, or slow drift flows only. They must stay behind content, remain calm, and keep a 1-2px pixel feel.
- App UI motion: use fast state changes, sheet transitions, tab changes, selection feedback, save/export confirmation, and tiny particle rewards only after meaningful actions.
- Always respect `prefers-reduced-motion`.

Avoid:

- Constant full-screen motion.
- Flashing effects that make text hard to read.
- Animation that hides weak layout.
- Long sweeps, bouncy easing, elastic easing, or generic fade-up everywhere.
- App UI where every card animates constantly during ordinary use.

## Copy Rules

Write in direct claims. Remove template-like contrast structures and self-important transitions.

Ban these patterns in final visible copy and scripts:

- `不是 A，而是 B`
- `不是 A，是 B`
- `不是 A，也不是 B`
- repeated `真正的问题不是...`
- `真正的问题变成了...`
- slogan-like `X 要 Y` structures, especially headings such as `最后一句要打出去`
- vague support verbs such as `接住`
- oily filler such as `换句话说`, `值得注意的是`, `从某种程度上`, `不难发现`

Ban these **自媒体油词** unless the user explicitly asks to quote or critique them:

- `一句话讲清楚`
- `真正厉害的人`
- `你会发现`
- `很多人忽略了`
- `这才是关键`
- `这背后其实是`
- `直接打出去`
- `狠狠拿捏`
- `一下子立住`
- `让用户愿意靠近`
- `让观众记住你`
- `让内容更有穿透力`
- `形成记忆点`
- `打造差异化`
- `接住`

Ban these **转折套话** unless the page is naming them as anti-AI defects:

- `不是 A，而是 B`
- `真正的问题是`
- `真正的问题变成了`
- `与其说 A，不如说 B`
- `表面上看是 A，实际上是 B`
- `换句话说`
- `进一步讲`
- `从某种程度上`
- `值得注意的是`
- `不难发现`
- `归根结底`

Preferred rewrites:

- Use a direct noun claim: `AI 时代最稀缺的能力：判断。`
- Use a causal claim: `好看会改变人对可用性的感知。`
- Use a concrete action: `继续生成十版解决不了最后 20 分。`
- Use a named defect: `A/B 假转折句式`, `自动转折`, `模板腔`, `假精致`。
- For conclusion pages, use nouns or scene labels: `收束`, `三句标题`, `可复制句`, `结尾金句`.

For anti-AI sections, name the banned structure as a defect, but do not turn it into a large heroic sentence. Prefer labels such as `A/B 假转折` or `自动转折句式`.

## QA Checklist

Before handoff:

- Search visible project copy for the banned contrast formulas.
- Search for `真正的问题变成了`, `最后一句要`, `接住`, and slogan-like `要` headings.
- Check whether the page is dominated by thick black borders and black drop shadows. If it resembles generic Codex comic cards, replace the frame system before polishing motion.
- If liquid glass is used, verify it reads as pixel-glass rather than generic frosted-glass cards: visible inner highlight, controlled blur, no blurry unreadable text, no line-texture fill, no glow field, and no glassmorphism blob background.
- Check all screens at desktop and mobile widths for text overflow. When headless screenshots have a minimum viewport, use CDP/device emulation or another reliable method to verify true narrow widths.
- For presentation decks, capture at least the title screen, one motion transition, every portrait slide, the boss section, and the final screen.
- For app UI, capture core states: default, active/selected, modal/sheet, empty/loading/error if relevant, and completion/success.
- Confirm every portrait keeps the face visible after `object-fit` cropping.
- Confirm image assets load.
- Confirm animation cleanup does not leave overlays on top of content.
- Run the ZinxDesign detector when useful and treat warnings as signals, not law.

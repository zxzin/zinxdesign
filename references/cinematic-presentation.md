---
name: zinxdesign-cinematic-presentation
description: Reusable guidance for premium interactive presentation pages with restrained particle fields, unlockable cards, keynote-style modals, and high-impact but non-generic motion.
version: "1.0.0"
updated: "2026-07-03"
---

# Cinematic Presentation Interfaces

Use this reference when the user asks for a polished interactive demo, presentation prototype, map-based storytelling page, galaxy/particle background, mystery/unlock flow, or card modal that should feel premium rather than template-like.

## Design Order

1. Build the static composition first: one dominant idea per screen, one clear focal object, and no filler panels.
2. Convert source material into designed structure. Do not paste screenshots into the final interface unless the user explicitly asks for documentary evidence.
3. Reduce text to keywords and presenter prompts. Put nuance in the speaker script, not in the visual card.
4. Make every opened card feel like a standalone slide: strong title, short claim, large visualization, compact insight rail.
5. Add motion only after the card reads well as a still image.

## Interaction Pattern

For an unlockable map or mystery-style presentation:

- Use a single-page stage with persistent progress.
- Each node opens a large modal/card; closing it marks the node complete and unlocks the next node.
- Keep completed nodes visually lit, not merely checked.
- Use labels as scene names, not engineering tasks.
- Remove repeated footer/status rows if they duplicate the main visual.
- Avoid visible workflow/process notes such as "pending internal confirmation" unless the presentation needs to state uncertainty.

## Card Composition

Prefer this structure:

- Header: chapter/kicker, status chips, close control.
- Title: one strong phrase plus one sentence claim.
- Main area: left or center visual panel, right insight rail.
- Visual panel: redrawn diagrams, layers, matrices, flow steps, orbit maps, or keyword constellations.
- Insight rail: three short cards max: clue, deduction, unlock.

Rules:

- Keywords should be short enough to scan while speaking.
- Use bigger visual shapes instead of paragraphs.
- Avoid cards inside cards unless the repeated item itself is the unit.
- Use generous but controlled radii. Larger modal/cards can use 28-36px; small internal chips should stay tighter.
- Do not add decorative diagonal scan lines, rotating frames, or sweeping borders unless screenshot QA proves they do not distract.

## Galaxy / Fine Particle Field

Use canvas or WebGL for the particle layer. Keep it behind content and treat it as atmosphere, not the message.

Particle direction:

- Points should be tiny and numerous, usually 1-2 CSS pixels perceived size.
- Use low alpha and a restrained palette, normally tinted white plus one blue and one green accent.
- Shape the field with orbital bands, masks, or depth rather than obvious blobs.
- Motion should feel like slow drift, aggregation, or parallax; avoid fireworks, confetti, or bouncy movement.
- Keep particle density strongest around the storytelling surface and fade near heavy text.

Implementation notes:

- Prefer WebGL/Three for large fields; use a 2D canvas fallback if WebGL fails.
- Use seeded randomness/noise when possible so screenshots remain predictable.
- Animate transforms/camera/scene rotation rather than DOM layout.
- Pause or reduce animation for `prefers-reduced-motion`, hidden tabs, and page teardown.
- Make the canvas non-interactive with `pointer-events: none`.
- Verify with screenshots that the particle layer is visible, nonblank, and not competing with text.

## Motion

Use GSAP or well-scoped CSS transitions for reveal choreography:

- Card open: opacity, y, scale, subtle blur clearing.
- Card content: stagger title, visual panel, and insight cards.
- Map nodes: pulse active node, light completed nodes, draw route path.
- Click sound: optional, very quiet, short sine/noise tick only.

Avoid:

- Animating `top`, `left`, `width`, or `height` for routine transitions.
- Long diagonal sweep artifacts across card edges.
- Constant motion in every layer.
- Motion that hides unreadable or weak layout.

## QA Checklist

Before final handoff:

- Capture the cover/map and at least one representative opened card.
- Check that major labels align with their visual targets.
- Check text overflow at the intended presentation viewport.
- Confirm no source screenshots, engineering notes, or duplicated placeholder rows remain in the final visual.
- Run the local detector when useful:

```bash
node <zinxdesign-skill-dir>/vendor/impeccable/scripts/detect.mjs --json <files>
```

The goal is a still frame that already feels designed, with motion adding rhythm and depth.

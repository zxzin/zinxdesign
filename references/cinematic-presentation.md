---
name: zinxdesign-cinematic-presentation
description: Reusable guidance for premium interactive presentation pages with unlockable cards, keynote-style modals, and high-impact but non-generic motion.
version: "1.2.0"
updated: "2026-11-19"
---

# Cinematic Presentation Interfaces

Use this reference when the user asks for a polished interactive demo, presentation prototype, map-based storytelling page, mystery/unlock flow, or card modal that should feel premium rather than template-like.

## Design Order

1. Judge the still composition first in both Black and Color. Give one focal object enough scale and clear space, then align the supporting labels so the eye can follow their reading order.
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
- Give major cards and modals in both Black and Color generous exposed corners, scaled to the shape and viewport. Keep text clear of the curve and use tighter corners on small controls. Preserve a supplied template’s geometry.
- Group headers, insight cards and footers with space and alignment. Reserve lines for map routes, data or interaction states with a visible purpose. On Black glass the optical rim follows the material’s edge. Omit ornamental hairlines, rotating frames and sweeping borders.

## Atmosphere Without Floating Backgrounds

Build depth with the focal object, real imagery, map topology, state markers and negative space. Black can use its glass layers. Color defaults to flat surfaces and uses glass only when explicitly requested. Reserve Canvas/WebGL for an actual visualization or a user-controlled scene required by the story.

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
- At delivery size, check that the focal object leads the composition, exposed corners read clearly and each route can be followed without decorative lines competing for attention.
- Check that major labels align with their visual targets.
- Check text overflow at the intended presentation viewport.
- Confirm no source screenshots, engineering notes, or duplicated placeholder rows remain in the final visual.
- Run the local detector when useful:

```bash
<zinxdesign-skill-dir>/vendor/impeccable/scripts/impeccable detect --json <files>
```

The goal is a still frame that already feels designed, with motion adding rhythm and depth.

---
name: zinxdesign
description: "Design, build, audit, polish, or animate logos, product/app icons, standalone posters (海报), brand and event key visuals (主视觉), web, app, dashboard, mobile, desktop, browser-presentation, and native editable PPT/PPTX work. Use for Zinx multi-style identity design, Zinx Black (default black liquid glass), Zinx Color (white canvas, vivid flat color, modern palette by default, retro palette on request), preservation of an existing system or PowerPoint template, a named external system, source-driven Chinese presentation storytelling, speaker scripts, and strict rendered deck QA."
---

# ZinxDesign

ZinxDesign is the user's cross-medium design workflow for logos, product icons, web, apps, posters, dashboards and presentations. It contains two independently maintained surface style families and a [logo and product-icon guide with shared standards and selectable styles](references/logo-product-icons.md). The user selected **Zinx Black as the default on 2026-10-30**. Numbers identify revisions within a family.

Use ZinxDesign to establish the direction for a standalone poster or key visual. Use `coverpro` for a social-media post's cover or thumbnail, carrying any approved visual direction into the platform format.

## Select the Style and Authority

1. Preserve a supplied brand, approved reference, existing project style or PowerPoint template unless the user asks to replace it. Keep `Preserve and polish` and `External system` routes available.
2. Follow the user's explicit style choice. Resolve both current names and their established aliases in the table below.
3. For a new Zinx page, interface, poster or presentation with no stronger visual authority, use **Zinx Black**. Bare `Zinx 风格`, `Zinx style`, `$zinxdesign` and `strict Zinx` select Black for these surfaces.
4. For logos and product/app icons, load the identity guide and derive the visual concept from the product's core object, action or distinctive experience before choosing its rendering style. Choose among **flat character, soft-volume character and graphic wit**. Use approved project references to establish the visual language. Reuse a specific character when the current brief or an approved brand calls for it. Distinguish approved identity from existing drafts and rejected candidates. Select shape, rendering and lockup separately; use shared standards for product relevance, simplicity, personality, memorability and small-size recognition. Choose a route from the current brief or present a bounded comparison for open exploration. Black/Color governs the surrounding application surface; identity assets retain their own palette, material and geometry.
5. Establish hierarchy and reading or action order first. Apply the selected surface family to that composition and adapt the result to the medium. Both families support web, apps, posters and editable PPTX.

| Style family | Invocation and aliases | Visual authority |
| --- | --- | --- |
| **Zinx Black · 黑色液态玻璃** — default | `Zinx Black` (also `Zinx Blank`), `黑玻璃`, `黑色液态玻璃`, `Black Liquid Glass`, legacy `black-liquid-glass` | [Black guide](references/templates/black-liquid-glass.md) and [current example](assets/templates/black-liquid-glass/current.html); the archived optical kit supports reproduction |
| **Zinx Color · 白底明彩** — explicit option | `Zinx Color`, `白底明彩`, `明彩`, `原来的明彩Zinx` | [Color guide](references/zinx-style.md) and [palette directions](references/color-system.md#配色方向). For new Color work, default to a modern palette. An explicit request for `Zinx Color 复古` or retro colors selects the retro palette. Use the [reading example](assets/color-reading.html) and [interactive task example](assets/color-workflow.html) for layout and interaction. For an explicit request for 明彩液态玻璃, rounded jigsaw, or a project pinned to those treatments, consult the [1.x material recipe](references/zinx-color-1x.md). |

[Style registry](assets/style-registry.json) records the family IDs, versions, aliases and portable asset paths. Existing file paths remain stable for installed callers. Color `2.1.0` defaults to the modern palette direction and offers retro colors by explicit request. It uses the white-ground flat-color baseline established in `2.0.0`. Black `1.1.0` shares the composition and geometry rules below and retains its `1.0.0` optical kit for reproduction. An existing project keeps its recorded version until a revision is requested.

- **Strict Zinx**: satisfy the shared design fundamentals and the identifying traits of the selected family. Choose the appropriate composition and components for the actual brief.
- **Preserve and polish**: improve within the approved system and scope.
- **External system**: use the named brand/design system, with ZinxDesign's content, evidence and QA discipline.

Execution order:

`inspect and route → lock content and scope → settle presentation copy when applicable → resolve visual direction → build static experience → add motion → verify rendered output`

## Arrow Policy — 常规设计禁用箭头

Apply this rule across all routes and named templates, including Black Liquid Glass:

- **Keep ordinary designs arrow-free.** Remove decorative arrows from buttons, links, CTAs, card corners, list markers and section transitions. This includes arrow glyphs, SVG/CSS icons, chevrons and animated arrows; opening a link or suggesting a click alone does not justify one.
- **Retain an arrow only when its direction or target is essential to understanding the content or completing the interaction**, such as a necessary diagram connection or an annotation pointing to a specific object. Each retained arrow must communicate that concrete relationship.
- Preserve approved identity marks and their recognizable symbolic features as brand assets; ordinary surrounding buttons and links continue to follow this policy.
- After removal, close the reserved space and preserve labels, hit areas, focus states and behavior. During rendered QA, inspect default, hover and active states and remove every arrow without the essential role above. Reused templates and examples inherit this rule.

## Shared Zinx Principles

1. **Make the content work first.** Name the viewer's question or task, choose one focal point for each scene, and arrange the supporting evidence and next action in reading order. Use real titles, copy, images and states. At actual size check the composition's balance, type hierarchy, line lengths, contrast and whitespace before adding material, color accents or motion. When a treatment competes with the main point, change its area, placement or intensity and give the content enough space.
2. **让排版承担分隔。** Black 和 Color 都用共用对齐线、标题级差、组内与组间的距离组织导航、章节、普通列表和页脚。段落和目录可以直接落在画布上。需要把一组内容一起阅读、比较或操作时，再加一个色面或容器。装饰性通栏细线、逐行发丝线、标题旁短线都从常规版式移除。线条用于明确的信息或交互，如刻度、连线、输入边界、链接下划线与键盘焦点。
3. **主要形面用明显的大圆角。** 两种风格的主要面板、卡片和图片容器，外露转角随形面尺度舒展，留足内边距。小控件按触控、标签和尺寸选择合适曲率。原始证据图、客户标识及指定模板保留其裁切与几何。通过素材本身、自然留白或无框排版也可形成完整构图。
4. **Let each family express the composition.** Black uses a dark canvas and clear liquid glass where its depth supports a focal panel, with a sharp center and localized optical rim. An optical highlight belongs to the glass silhouette. Color starts from white, opaque vivid color areas and modern weighted titles. Use the modern palette direction by default and select the retro palette when requested. Across a Color work, prefer at least three distinct hues with clear roles. Choose card count, color area, columns and type scale for the content.
5. **Preserve evidence and restraint.** Show the actual subject, avoid decorative grids, ambient particles, comic frames, heavy offset shadows and filler badges. Use the arrow policy above. Keep signs, raw evidence and functional controls readable in their intended context.

For organization-specific work, apply the project’s approved palette and verified logo after selecting the surface family.

Follow higher-priority requirements and record meaningful design deviations in the handoff. Rendered QA verifies implementation; user feedback determines visual acceptance.

## 1. Inspect and Route

Read the target page or component, CSS/tokens/theme, technical stack, and existing design context before changing UI. Read `PRODUCT.md`, `DESIGN.md`, or `.impeccable/` when present.

Classify the surface as brand, product, app UI, or presentation, then use this route table:

| Task | Initial route |
| --- | --- |
| Logo, brand mark, product/app icon, favicon, or identity family | Load `references/logo-product-icons.md`, establish the product-specific concept and current identity authority, then choose a style route and view its linked references; add a Black/Color reference only when designing its receiving surface. Functional UI icons follow the existing interface system |
| New/bare Zinx request, Zinx Black, 黑色液态玻璃, or an approved Black project | Load `references/templates/black-liquid-glass.md`; apply its current material standard and consult the archived assets for layout and historical reproduction |
| Zinx Color, 明彩, or an approved Color project | Load `references/zinx-style.md`. Choose the layout from the reading or interaction task and select the modern or explicitly requested retro palette before reusing example colors. For an explicit legacy material or approved 1.x project, follow `references/zinx-color-1x.md` and the existing project. |
| Reader-facing guide, product explainer, or selection guide | Identify the question the reader should be able to answer. For Apple-inspired page layout, or when a reading or comparison problem would benefit from it, consult the optional [Apple web layout reference](references/apple-web-layout.md). Apply its composition within the selected visual family or supplied brand. |
| Small edit inside an established system | Preserve and polish within scope. Use the entrypoint and any layout reference explicitly requested for this edit. |
| Explicitly strict Zinx surface | Resolve Black/Color above, then apply the shared fundamentals and the identifying traits of that family |
| Native editable PPT/PPTX or PowerPoint template | Load `references/pptx/production.md`; add `references/presentation-storytelling.md` when the deck is source-driven |
| Source-driven presentation | Load `references/presentation-storytelling.md`, then `references/presentation-copy-patterns.md` when writing page copy |
| Brand landing page, marketing site, or portfolio | Load `references/brand-page-qa.md` when hero, navigation, CTA, or release QA is in scope |
| Interactive map, unlock flow, or keynote modal | Load `references/cinematic-presentation.md` |
| Supporting text, typography or interface copy | Load `references/auxiliary-text.md` and preserve the selected geometry |
| Palette selection or extension | Black: start with its template tokens and semantic accents. Color: load `references/color-system.md` and its palette helpers. Verify text against the actual receiving surface in both families |
| Glass or interaction implementation | Black: use the current transparent surface and thin rim described in the Black reference. Use `assets/templates/black-liquid-glass/glass.js` for historical reproduction or as a source of rim optics. Color: see `assets/color-workflow.html` for ordinary interaction. Explicit legacy glass or jigsaw requests use `references/zinx-color-1x.md` and `assets/flat-pixel-glass.html` |
| GSAP or substantial motion | Load `references/gsap-motion.md` after the static pass |

Load at most two references initially. For text-focused presentations, settle storytelling and page-copy structure before visual or client references. Search a specific reference section with `rg -n '^## |<keyword>' <reference>` when only one rule is needed.

For substantial work, use the bundled Impeccable context loader when it provides useful project context:

```bash
<zinxdesign-skill-dir>/vendor/impeccable/scripts/impeccable context [--target <path>]
```

Load only the matching upstream section for creation, review, product/brand, responsiveness, or motion.

## 2. Lock Content, Scope, and Authority

For preserve-and-polish work, treat existing information architecture, design tokens, components, brand assets, approved copy, routes, navigation labels, form fields/order, analytics events, logos, and legal or consent text as authority. Change them only within the requested scope.

Preserve the technical stack and distinguish generated, mocked, placeholder, implemented, and verified evidence. Use real company logos, metrics, testimonials, and production states only when supported by source material.

For a source-driven presentation:

1. Extract the source facts, chronology, artifacts, judgments, corrections, required cases, and unresolved statements.
2. Set the requested voice: first person, third person, or neutral institutional.
3. Choose one narrative spine and one dominant semantic structure per page.
4. Prepare audience-ready page copy before layouts, diagrams, screenshots, generated images, or motion.
5. Keep prompts, layout notes, local paths, private reminders, page-copy records, and production status outside the visible page.

Use this priority:

`事实准确 → 叙事清楚 → 可以直接讲 → 页面可以扫读 → 修辞与装饰`

The two presentation references contain the detailed page patterns, evidence rules, copy checks, and full-deck QA. Keep that detail out of the default context for unrelated UI work.

For native PowerPoint work, `references/pptx/production.md` owns the editable-object workflow, template and partial-scope preservation, slide recipes, source figures, speaker-script alignment, rendering loop, and strict audit. Its routed PPTX references inherit this entrypoint and the selected Black/Color reference. Supplied templates and approved systems retain priority; new unbranded decks use Black. Preserve the current rounded-geometry hierarchy and reject decorative single-edge colored borders across native slides as well as web surfaces.

## 3. Resolve the Visual Direction

For logo and product/app-icon work, use the identity reference's mark-sized concept workflow and acceptance criteria. For page, interface and presentation work, use the surface workflow below.

For explicit Zinx work, the accepted identity provides design authority. Develop scene-specific layouts, open color combinations and material treatments autonomously within its anchors. Start with real content and the intended reading path. Consult a family example when it solves a similar problem; choose the arrangement and material strength appropriate to this work. Seek a new overall direction when the user requests one or the actual brief requires it.

Use a reference-first concept gate for a new surface, substantial redesign, or another high-impact visual change without an approved design authority:

1. Complete the content and copy lock first.
2. Use `$imagegen` to create one or a small set of full-surface concepts at the intended viewport.
3. Show the concepts and wait for explicit user selection.
4. Treat the selected concept as authority for composition, material, palette, typography character, imagery, and icon direction. Preserve real copy, metrics, logos, product states, and functionality.
5. Use `$product-design:image-to-code` for web work when available, then compare the implementation with the selected concept at the same viewport.

Proceed from existing authority for a supplied or selected screenshot, mockup, Figma frame, established design system, explicit direct-implementation request, or small tactical edit. Preserve-and-polish work requires user authorization before a competing full-page concept.

## 4. Build the Static Experience

Establish hierarchy, optical balance, whitespace rhythm, readable line length, proportional type, contrast, responsive overflow, expected controls, and relevant empty/loading/error/disabled/success states before motion.

Use the smallest visual that expresses the actual relationship: timeline for sequence, flow or swimlane for handoff, comparison for tradeoffs, hierarchy for ownership, loop for iteration, and a real screenshot for product evidence. Generated imagery provides explanation or atmosphere and carries no authority for product facts.

For native PPT/PPTX and browser-presentation or HTML display pages, use this supporting-image priority: user-supplied and source-native evidence assets → verified official or traceable external assets → the current built-in `$imagegen` capability for custom conceptual, explanatory, process, object, or atmosphere visuals. When the first two sources do not provide suitable imagery and an image would improve clarity, call `$imagegen` by default. Keep generated assets in a content-support role; use real data figures, product screenshots, official documents, logos, real people, and event evidence for factual proof.

Treat these as structural defects:

- arbitrary card fragmentation, redundant nested shells, repetitive icon-card grids and hero-metric templates; purposeful multi-card grouping is encouraged
- unmotivated default fonts, purple-blue gradients, beige identity, gradient text, decorative grids, and ambient glow
- decorative category rails, thick comic frames, heavy black offset shadows, and border-plus-large-shadow cards
- inaccessible contrast, gray text on color, excessive pills, arbitrary radii, and narrow-screen overflow
- white-on-white nested panels that erase material hierarchy, or thick crystal/voxel objects used as a substitute for a planar liquid-glass interface

Rewrite the structure or visual system when these defects appear.

## 5. Add Motion

Add effects after the static design passes. Use transform and opacity, intentional easing, lifecycle cleanup, content-visible fallbacks, and reduced-motion support. Motion communicates state, path, conflict, or completion and stays quiet during ordinary use.

## 6. Verify at the Delivery Boundary

Run the project when feasible and inspect rendered output. Use surface-specific evidence:

| Surface | Minimum visual evidence |
| --- | --- |
| Logo/product icon | Color and monochrome marks on light/dark surfaces, actual-size small-icon strip, and the requested receiving surface; use the identity reference's criteria |
| Brand | hero/default, one dense section, CTA or form state at desktop and narrow widths |
| Reading or comparison page | At desktop and phone widths, inspect an actual lead-in with its figure. Check whether a newcomer can locate the deciding difference using the diagram or table alone, and whether the text uses its intended column. |
| Product/app | default, one dense state, and relevant empty/loading/error/selected/success states at desktop and narrow widths |
| Browser presentation | every final page at the intended delivery viewport; for general browser delivery also check 1366×768, 1440×900, and 1920×1080 |
| Native PPT/PPTX | every final slide rendered at talk scale plus the full thumbnail sequence; verify the cover, densest slide, sparsest slide, every source figure and portrait, and closing slide |
| Motion | initial, active/transition, completion, and reduced-motion behavior |

Inspect the first focal point, the reading path with color or optics subdued, the gap within and between groups, and the silhouette and padding of major rounded surfaces. Check longest real copy, text fit, image cropping, evidence legibility, and interaction states. In reflowable interfaces include narrow widths and 200% zoom. If a decorative rule is doing all the grouping, repair the spacing, alignment or text hierarchy. Final presentation pages remain complete in one viewport without internal card scrolling or hidden continuation unless requested.

Run the detector over relevant changed UI files when useful:

```bash
<zinxdesign-skill-dir>/vendor/impeccable/scripts/impeccable detect --json <files>
```

For Color, follow the [reading checks](references/zinx-style.md#reading-checks); for Black review the [dark material and editorial checks](references/templates/black-liquid-glass.md). On either family’s strict web surface pass the relevant style-bearing files together. Static checks cover detectable implementation and copy issues. Check the actual hierarchy, large-radius silhouette, color roles and legibility in the render.

```bash
python3 <zinxdesign-skill-dir>/scripts/zinx_validate.py --strict --json <style-bearing-files>
```

Use `--presentation` for presentation surfaces, `--company` for client-branded work, `--report-copy --voice <auto|first|third|neutral>` for source-to-presentation copy, and `--external-copy` for distribution-ready pages. Add `--legacy-color-glass` only when verifying the historical Color glass recipe. Verify framework components in the browser as well as their compiled styles.

For native `.pptx` files, run the strict native audit after the final repair pass:

```bash
python3 <zinxdesign-skill-dir>/scripts/pptx_audit.py path/to/deck.pptx --script path/to/script.docx --render --strict
```

Omit `--script` when no speaker script is required. Record a template or partial-scope exception explicitly and use the audit's narrow override flags only for that verified exception.

Fix validator errors before handoff. Review warnings with the rendered result; warnings identify candidates and do not replace judgment.

## Output Standard

The result should feel intentionally designed before it feels animated, preserve its real authority, and remain understandable at the actual delivery boundary.

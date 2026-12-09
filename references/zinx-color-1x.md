# Zinx Color 1.x · 明彩液态玻璃与圆角拼接

仅用于明确点名明彩液态玻璃、像素拼接、旧版材料研究，或维护已经采用该处理的作品。按用户所选特性取用；维护旧项目时，以项目已有画面和版本为准。新作统一遵循[总规范](../SKILL.md)的构图、分组、大圆角和阅读验收。[材料样例](../assets/flat-pixel-glass.html)保存原光学与交互；其中具体尺寸用于复现该样例。

## 材质与组合

旧样例的选中透镜在接收面传递底色，使用局部白色透明渐变、约 8px 背景模糊和 15px 透镜圆角。清晰文字置于光学层之上。亮边沿透镜轮廓收束，印证材质；普通章节通过留白与对齐区分。拖动、切换和纯色回退时都要检查文字与底色的对比。

圆弧拼接可用于相邻且有关联的模块。浅凹口与凸缘位于内容边界之外；内容变长时仍能展开。按需复用 [轮廓与透镜几何](../assets/zinx-geometry.js)、[分组配色](../assets/zinx-color-mixes.js)和[色库](../assets/zinx-palettes.js)。

## Planar Interaction Implementation

- Keep three layers distinct: readable planar content; a rounded optical layer; crisp labels, focus outlines, and interactive hit targets. Distort only the sampled content underneath, never the control's own text.
- Use CSS translucency, modest backdrop filtering, fine rims, and subtle shadows for ordinary glass. For meaningful local refraction, use an appropriate SVG, canvas, or shader technique that genuinely samples the content underneath. Validate support at the delivery boundary and retain a readable rounded fallback.
- Local optical luminance transitions are allowed when they explain the glass edge. Gradient-count warnings require a purpose review; an unused or zero gradient count is not a quality target. Preserve the existing ban on decorative gradient backgrounds and unrelated glossy streaks.
- Give selection a single moving rounded lens. Keep it completely on its receiving rail throughout the route. The current vivid rail supports direct travel within the reading region. For any other geometry, derive a route that stays within its receiving surface. Use smooth short travel followed by a precise stop, and cancel the previous animation when a new selection arrives.
- Dragging stays in the two-dimensional interface plane. Keep the underlying content stationary, the grab target reachable, and the object bounded. Supply a keyboard path and a visible reset when position is part of the demonstration.
- Progress uses actual local state and stoppable timers. Let the final completion state and brief settled glass feedback communicate completion. Label teaching examples accurately and keep unrelated background motion still.
- Reduced motion removes interpolation and deformation while retaining every action and its final state. Reduced transparency uses a solid rounded surface with sufficient contrast and the same controls.

Interactive material reference: `../assets/flat-pixel-glass.html` demonstrates the compact interaction case. Its existing filename is retained for installed links. It demonstrates a work showcase and local task-preparation panel, a continuous reading area, a local rounded joint and a selection lens, three/four/five-color comparisons across three combinations, discrete completion states, split-view inspection, keyboard controls, reduced motion and reduced transparency. `../assets/zinx-geometry.js` contains the common contour and lens route; `../assets/zinx-palettes.js` owns the base families and `../assets/zinx-color-mixes.js` assigns them to simultaneous content roles. Fonts and their license live in `../assets/fonts/`. Reuse its palette and local lens where they serve the interaction. For the surrounding content, follow the approved project or choose the reading order in the [current layout guide](zinx-style.md). The sample is portable: its action opens the included task scene. Copy the HTML, geometry helper, both color-data files and required fonts together. Serve the assets folder locally when the browser requires HTTP.

---
name: zinxdesign-presentation-storytelling
description: Source-faithful narrative, Chinese copy, information architecture, layout, evidence, and visual QA for presentation pages that must support both the audience and the speaker.
version: "1.3.0"
updated: "2026-08-31"
---

# Presentation Storytelling

Use this reference when converting a speech, transcript, report, notes, or project history into a slide-like web presentation. It applies when the page must be clear to the audience and detailed enough for the presenter to speak from directly.

This reference governs narrative and copy. The family selected in `../SKILL.md` governs visual language: `templates/black-liquid-glass.md` for Zinx Black, `zinx-style.md` for Zinx Color. Client references govern their declared palette and identity scope.

## 0. Copy Before Canvas

The visible words are the presentation's primary script. Treat them as the first designed layer.

Before composing a page, create a compact page-copy sheet with these fields:

- page purpose: the one change in understanding this page must create
- title: the event, relationship, or conclusion in one line when possible
- source evidence: the document, meeting, Demo, feedback, artifact, or decision that supports the page
- body structure: two to four complete points in the order they should be spoken
- takeaway or transition: what is now known and why the next page follows

The sheet is a thinking tool, not visible engineering copy. Do not put labels such as `page purpose`, `source evidence`, or `transition` onto the final page unless they are meaningful audience-facing categories.

Lock the copy before decoration. A polished layout cannot rescue an abstract or context-free sentence. When the copy is weak, return to the source and rewrite it; do not hide it inside cards, icons, diagrams, or generated art.

For exact page and sentence structures, load `presentation-copy-patterns.md`. Select the type from the information relationship, not from a preferred layout. Record one dominant type for each page; use one supporting type only when it strengthens the same argument.

Use this quality order:

`事实准确 → 叙事清楚 → 可以直接讲 → 页面可以扫读 → 修辞与装饰`

## 1. Establish the Source Contract

Before rewriting, extract a compact source ledger:

- facts, dates, names, roles, products, and project terms
- events and their chronological order
- artifacts or outputs created at each stage
- judgments, hypotheses, and decisions
- evidence that confirmed or corrected those judgments
- cases or viewpoints the user requires preserving
- unresolved or uncertain statements that must not be invented into certainty

Treat the source as evidence, not raw material for free invention. Preserve every required viewpoint and case. Keep the user's judgment about customers, roles, AI collaboration, expert experience, or project delivery intact unless the user explicitly asks to change it.

When a judgment changes over time, preserve the change instead of flattening it into one polished conclusion. Label the two states when useful:

- `阶段判断` records what was believed with the evidence available then.
- `现场校正` records what later contact or evidence changed.

Define the narrative voice before rewriting:

- first person for a personal talk when the user wants direct experience
- third person for a formal report when the user asks to remove first person
- neutral institutional voice for shared or client-facing delivery

Apply the chosen voice consistently. In third-person or neutral voice, use concrete subjects such as `项目团队`, `业务分析角色`, `现场沟通`, `客户反馈`, or the project name. Do not mechanically replace every `我们` with an awkward noun.

## 2. Choose One Narrative Spine

Choose the spine that best explains the source:

- time for a rotation, project retrospective, or learning journey
- problem to decision to result for a proposal or solution review
- input to translation to delivery for a role or process explanation
- evidence to judgment to action for analysis or research
- before to turning point to after for a changed understanding

For project retrospectives, default to this sequence:

`时间节点 → 发生的事情 → 形成的产出 → 暴露的问题 → 进一步判断 → 下一阶段`

Track supporting threads across the sequence when the source contains them:

1. artifact or output
2. requirement understanding
3. AI collaboration method
4. role or capability growth

These threads are invisible narrative scaffolding. Do not force every page into the same six-box template. Let each page use the visual form its relationship requires.

Each page should advance one main argument. The page title states that argument or event; the body provides enough evidence and explanation to support it; the last line or visual transition makes the next page feel earned.

## 3. Write for Two Audiences at Once

The page serves the report audience and the presenter.

Design two reading layers:

- **Five-second layer**: title, takeaway, key terms, direction of the diagram, and visible evidence.
- **Speaking layer**: concise complete sentences, precise captions, and enough causal detail to support 30-90 seconds of explanation without opening separate notes.

Do not reduce a content-rich source to slogans merely to create whitespace. Do not paste the speech into one large card either. Structure it.

A useful page usually contains:

- one single-line title when the target desktop width permits
- one clear takeaway or event statement
- two to four structured content zones
- one meaningful visual, diagram, or evidence image
- a short evidence caption or conclusion when interpretation is not obvious

This is a guide, not a compulsory template. Vary the composition across the deck while keeping the reading logic stable.

### External-Facing Release Gate

The final visible page is written to the report audience. The second reading layer supports the presenter by being complete and speakable; it does not address the presenter directly.

Keep three layers separate:

1. **Source notes** — raw speech, private reminders, uncertainties, and material inventory; internal only.
2. **Page-copy record** — purpose, structure type, evidence, body order, and visual plan; internal only.
3. **Final visible copy** — verified facts, audience context, evidence, judgment, and relevant project status; external-facing.

Convert production notes into audience content or remove them:

| Internal working copy | External-facing result |
| --- | --- |
| `本页重点说明 BA 的连接作用。` | `业务分析承接售前输入，转译客户期待，并持续衔接研发与交付。` |
| `这里放创新性分析 Agent 截图。` | Insert the screenshot and caption what the visible state proves. |
| `后面再讲现场沟通。` | Remove it; let the current conclusion create the transition. |
| `汇报时说明客户已经接受替代方案。` | `说明实现代价并给出替代方案后，客户确认采用更轻的实现方式。` |
| `待确认客户是否接受。` | If this status matters externally: `当前待客户确认：是否采用该方案。` Otherwise remove it. |

Do not expose prompts, file paths, version queries, screenshot slots, editing instructions, visual design rationale, TODOs, or comments about how the page should be presented. Do not use `本页`, `这里`, `左边`, or `下面` to describe the presentation layout. Spatial terms are acceptable only when they describe a product interface the audience is actively looking at and the reference is unambiguous.

Apply the forwarding test: if the standalone file were sent directly to a leader, customer, or colleague who did not participate in production, every visible sentence should read as finished communication rather than an instruction for completing it.

## 4. Chinese Copy Discipline

Write natural spoken Chinese that remains suitable for external reporting.

- Name the subject. Prefer `现场沟通确认了需求边界` to `让人看清了需求边界`.
- Use concrete verbs: `确认`, `拆分`, `评估`, `对接`, `校正`, `验证`, `交付`, `收敛`.
- Show causality in event order. State what happened, what it produced, and what changed next.
- Preserve exact project names, names, dates, role terms, and conclusions from the source.
- Prefer a direct factual sentence to an inflated insight sentence.
- Use the original speech wording when it is already clear, accurate, and natural. Edit only for voice, hierarchy, and continuity.
- Keep titles literal enough to understand without the speaker. Use rhetorical titles only when the body immediately resolves them.
- Rewrite a title before shrinking it excessively. Aim for one line at the actual desktop presentation width.

Choose a sentence and page structure from `presentation-copy-patterns.md`. Use the smallest structure that fits the source. Do not force every paragraph into the same formula.

Prefer titles that name the project event and its meaning, for example `深圳现场：把客户期待转成可开发需求`. Avoid headings that merely announce a topic, such as `关于客户需求的思考`, or imitate a report outline, such as `客户需求分析情况说明`.

The body should normally move from concrete occurrence to interpretation. A strong paragraph often contains:

1. who or what was involved
2. what was said, produced, observed, or decided
3. what that evidence changed in the project's understanding or next action

This is a reasoning order, not a fixed three-sentence template.

Remove process-facing or engineering-facing language from the visible presentation:

- `本页展示……`
- `这一页采用时间线……`
- `此处插入图片/视频……`
- `以下内容用于说明……`
- `设计说明`, `内部说明`, `待补充`, `TODO`, or placeholder text

The audience should see the actual message, not instructions about how the message is being presented.

Avoid vague human subjects such as `让人`, `令人觉得`, and `可以看出` when evidence or a named actor can carry the sentence. Avoid filler transitions and template contrast cliches listed in `zinx-style.md`.

### Rewrite examples

Internal meta text:

- Before: `以时间线展开：每个节点依次呈现发生的事情、形成的产出和暴露的问题。`
- After: show the actual sequence as the page structure; remove this sentence.

Vague subject:

- Before: `这次会议让人第一次看到真实项目如何推进。`
- After: `扬州知识产权局驾驶舱会议，是首次接触真实项目的节点。`

Formal third person:

- Before: `我们第一次看见 CSD 要交付什么。`
- After: `这次会议首次呈现了 CSD 的实际交付内容。`

Abstract report summary:

- Before: `通过此次沟通，进一步深化了对客户需求的理解。`
- After: `Demo 展示后，客户能明确指出期待的功能，也能说明哪些内容不符合预期。`

Topic-only role statement:

- Before: `业务分析在项目中发挥了重要的连接作用。`
- After: `业务分析承接售前输入，转译客户期待，组织需求确认，并持续衔接研发与交付。`

Unexplained growth statement:

- Before: `在与 AI 的协作中形成了新的认识。`
- After: `两条路径最终汇合为同一循环：理解、产出、验证、修正，再调整 AI 方向。`

Evolving judgment:

- Stage page: `阶段判断：客户尚未形成清晰需求。`
- Correction page: `现场校正：客户知道希望得到什么，尚未把细节和实现路径表达完整。`

Do not use these examples as reusable slogans. Copy their logic: exact subject, concrete event, preserved chronology, and evidence-led correction.

### Reject generic report language

Rewrite phrases such as these when they replace rather than summarize evidence:

- `进一步提升了……`
- `持续赋能……`
- `不断优化……`
- `有效促进了……`
- `提供了有力支撑`
- `发挥了重要作用`
- `积累了宝贵经验`
- `获得了深刻认识`
- `取得了显著成效`

These phrases are acceptable only when the page immediately names the measurable change, concrete evidence, or specific behavior behind them. The final copy should carry the evidence directly whenever space permits.

## 5. Convert Relationships into Visual Form

Start with text structure. Use a generated image only when a relationship or scene cannot be communicated more clearly with layout, shapes, and real evidence.

Map the source relationship to the smallest useful visual:

| Source relationship | Preferred visual |
| --- | --- |
| stages, sequence, handoff | timeline or process flow |
| one role connecting several parties | hub, bridge, or swimlane |
| two approaches or tradeoffs | aligned comparison or balance |
| change after evidence | before / turning point / after |
| hierarchy or capability system | tree, layered map, or mind map |
| repeated iteration | loop with named inputs and outputs |
| real product behavior | screenshot or short demo clip with a precise caption |
| one standalone conclusion | strong typesetting; do not force a diagram |

Use labels from the source. A diagram should remain understandable without a paragraph explaining what its unlabeled shapes mean.

Prioritize media in this order:

1. real project screenshot or artifact
2. structured diagram built from the source
3. generated explanatory illustration grounded in the source
4. decorative art only when it adds atmosphere without displacing evidence

Generated art must not invent features, customer behavior, or project facts. For character scenes, use a restrained shared style and show a meaningful interaction rather than an isolated person posing. Match the requested visual system; do not mix unrelated illustration languages across pages.

## 6. Layout and Information Density

Build a balanced page, not a collection of large text cards.

- Divide the canvas into two to four purposeful zones with one dominant focal point.
- Use placement, grouping, keywords, labels, comparisons and evidence captions to create reading order. Apply the entrypoint's Arrow Policy: retain arrows only for an essential direction or target relationship.
- If the lower third is empty while relevant source content exists, restructure the content before adding decoration.
- Avoid a top-heavy title cluster followed by a visually vacant lower half.
- Avoid repeating identical rounded cards when the relationships are different.
- Let diagrams and screenshots occupy enough area to remain legible; do not treat them as tiny stickers.
- Keep body copy at readable contrast and size inside image-text composites.
- Use `object-fit: contain` or an equivalent fit strategy when the whole screenshot matters.
- Integrate images naturally into the page. Do not add a separate white outer frame when the image already has its own panel and the composition works without one.

Presentation pages default to a complete single-screen view. Do not add internal card scrolling, dragging, carousels, clipped panels, or hidden continuation unless the user explicitly requests interaction. Navigation between pages is separate from navigation inside a page.

When the user requests desktop presentation only, optimize for the intended browser and fullscreen aspect ratios rather than adding unnecessary phone layouts. The current slide must fit entirely in the viewport when fullscreen is activated.

## 7. Evidence and Demo Media

Treat screenshots and videos as claims that need context.

- Use the real demo or product when available.
- Capture the state that proves the page's point; do not insert a generic dashboard image.
- Add one short caption explaining what the evidence demonstrates or what decision it supports.
- Keep screenshot text large enough to read at presentation distance.
- Crop browser chrome and unrelated areas before shrinking the actual product UI.
- For a short product reel, show only verified functions, organize clips by feature or user task, and follow the user's duration requirement.
- In a standalone HTML deliverable, embed or package media so the recipient does not depend on the author's local paths.

## 8. Full-Deck Visual and Narrative QA

Inspect every presentation page at the actual delivery boundary. Representative-page inspection is insufficient for a final deck.

For desktop presentation work, verify at least `1366×768`, `1440×900`, and `1920×1080`, plus the exact user-reported viewport when known. Test the browser fullscreen mode, not only a resized development window.

For every page, check:

- title remains on one line when intended and does not collide with chrome
- all content fits inside one viewport with no page-level or card-level clipping
- no internal scroll, drag, or hidden continuation is required
- text inside diagrams, images, and cards is legible
- screenshots and generated images display completely and are not stretched
- top, center, and lower thirds feel intentionally occupied
- whitespace separates ideas rather than exposing missing content
- visual form matches the relationship in the source
- evidence captions state what the image proves
- narrative voice is consistent
- first-person use matches the selected voice
- no engineering notes, placeholders, or instructions remain visible
- names, dates, facts, and evolving judgments still match the source
- the transition from the previous page and to the next page is clear

Revise after inspection. Passing automated checks does not replace visual judgment.

## Delivery Standard

A finished presentation should be understandable to a viewer scanning the screen, speakable by the presenter without a separate script, faithful to the source, visually balanced at fullscreen, and free of internal production language.

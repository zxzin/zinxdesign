---
name: zinxdesign-presentation-copy-patterns
description: Exact page-copy structures for Chinese presentation writing, selected by information relationship rather than by a fixed visual template.
version: "1.1.0"
updated: "2026-08-31"
---

# Presentation Copy Patterns

Use this reference after `presentation-storytelling.md` when writing or repairing the visible copy of a source-driven presentation.

The patterns below are semantic structures. They describe how facts relate; they are not fill-in-the-blank slogans. Select one dominant type for a page. Add one secondary type only when the second relationship materially supports the first.

## 1. Select the Type

Ask what the page must make clear:

| If the page must explain... | Use |
| --- | --- |
| a project node or first encounter | `P01 Event Node` |
| documents, artifacts, or initial inputs | `P02 Artifact Input` |
| what a role connects and produces | `P03 Role Translation` |
| how work passes through stages or people | `P04 Process / Handoff` |
| two paths, versions, or approaches | `P05 Parallel Paths` |
| how new evidence corrected an earlier judgment | `P06 Judgment Calibration` |
| a request, its cost, an alternative, and the decision | `P07 Tradeoff Decision` |
| repeated human-AI or project iteration | `P08 Iteration Loop` |
| a screenshot, Demo, video, or concrete result | `P09 Evidence Showcase` |
| current status, accumulated outputs, and next action | `P10 Stage Close` |
| the purpose and ownership of the whole presentation | `P11 Cover` |

If no type fits, state the page's factual relationship in one sentence before inventing a new structure. A page that contains several unrelated relationships should usually be split or given one clearly dominant argument.

## 2. Title Structures

Choose the title structure from the page type. Prefer one line at the target desktop width.

| Title type | Structure | Suitable use |
| --- | --- | --- |
| node | `<项目 / 地点 / 会议>：<发生的关键变化>` | first contact, onsite meeting, review node |
| object | `<对象>：<它在项目中的作用>` | role, document, system, method |
| transition | `从 <A> 到 <B>：<推动变化的因素>` | capability or judgment evolution |
| relationship | `<A> 与 <B>，在 <共同机制> 中汇合` | two paths or parallel work |
| decision | `<需求 / 问题>：<代价>、<替代方案>与<边界>` | scope and tradeoff |
| process | `<过程名称>：<输入如何变成输出>` | translation, handoff, delivery |
| stage | `<阶段名称>：<主要产出或当前状态>` | summary and closing |

Avoid titles that announce only a topic or document section:

- `关于客户需求的思考`
- `业务分析情况说明`
- `项目经验总结`
- `AI 协作的重要性`
- `客户沟通相关内容`

Rewrite them to expose the event or relationship. For example, `客户沟通相关内容` can become `深圳现场：把客户期待转成可开发需求` when that is what the evidence supports.

## 3. Sentence Units

Build body copy from explicit units:

- `S` — subject: project, customer, team, role, document, Demo, meeting, expert, or system
- `A` — action: confirmed, proposed, reviewed, translated, corrected, tested, delivered, or converged
- `O` — object: requirement, boundary, feature, artifact, conclusion, or next action
- `E` — evidence: quotation, visible screen, output, feedback, document note, or observed behavior
- `J` — judgment: what the evidence means
- `C` — constraint: cost, schedule, capability, security, data, or delivery boundary
- `N` — next action: what changed in the following step

The core sentence relations are:

- factual sentence: `S + A + O`
- evidence sentence: `E → J`
- transition sentence: `J → N`
- correction sentence: `旧 J → 新 E → 新 J`
- decision sentence: `需求 → C → 替代方案 → 确认结果`
- role sentence: `输入 → 角色动作 → 输出`

Use ordinary Chinese rather than displaying the symbols. Keep the evidence adjacent to the judgment it supports.

## 4. P01 Event Node

Use for a first meeting, first real project contact, review, customer visit, or other decisive node.

**Required content**

1. exact project, meeting, place, or date
2. what happened there
3. what became visible or changed
4. why this node leads to the next stage

**Title**

`<项目 / 场景>：<首次发生或关键变化>`

**Body order**

`场景定位 → 具体发生 → 直接认识 → 后续作用`

**Example logic**

`扬州知识产权局驾驶舱会议，是首次接触真实项目的节点。会上首次看到 CSD 的实际交付内容，也了解了此类项目如何开会、沟通与协作。该节点为后续接手中煤项目建立了具体参照。`

**Visual match**

One real screenshot or artifact plus a short event statement and two evidence points.

**Reject**

`第一次接触真实交付，让人对项目有了更深理解。`

The rejected sentence omits the project, event, evidence, and actual change.

## 5. P02 Artifact Input

Use for contracts, requirement documents, research material, templates, datasets, or other project inputs.

**Required content**

1. artifact name
2. what information it contains
3. how it was used
4. what remained unclear or required help

**Title**

`接手 <项目>：从 <核心材料> 开始`

**Body order**

`材料 A 的作用 + 材料 B 的作用 → 阅读重点 → 理解困难 → 获得的支持`

**Sentence pattern**

`<材料>界定了<范围/承诺/边界>；<另一材料>补充了<细节/评审意见>。项目团队首先关注<具体材料>，因为<原因>。`

**Visual match**

Document comparison, annotated screenshot, or input map. Labels should state content roles, not merely file names.

**Reject**

Two decorative document cards that say only `重要材料` and `详细材料`.

## 6. P03 Role Translation

Use to explain what a role receives, does, produces, and continues coordinating.

**Required content**

1. upstream inputs
2. role actions
3. downstream outputs
4. ongoing coordination or confirmation responsibility

**Title**

`<角色>：贯穿 <过程> 的 <定位>`

**Body order**

`输入来源 → 理解与转译 → 输出与交付 → 持续协作`

**Sentence pattern**

`业务分析承接售前输入和客户期待，将模糊需求转译为可讨论的方案与 Demo，再组织客户确认并持续衔接研发、项目与交付。`

**Visual match**

Hub, bridge, swimlane, or left-to-right handoff. Every connector uses an action label such as `确认`, `转译`, `实现`, or `协同`.

**Reject**

`业务分析发挥了重要的连接作用。`

The rejected sentence names a value judgment but not the connection work.

## 7. P04 Process / Handoff

Use when the point is how work changes across steps, teams, or states.

**Required content**

1. starting input
2. named action at each stage
3. output or decision at each handoff
4. where information may be lost or corrected

**Title**

`<过程名称>：<输入>如何变成<输出>`

**Body order**

`输入 → 动作 1 → 中间产出 → 动作 2 → 可确认结果`

**Sentence pattern**

`客户表达首先转成需求记录，再进入方案评估和研发实现；业务分析在每次交接时回到客户侧确认，减少信息逐层转述产生的偏差。`

**Visual match**

Flow, swimlane, or information-loss chain. Put verbs on arrows and nouns inside nodes.

**Reject**

A row of unnamed boxes connected by decorative arrows.

## 8. P05 Parallel Paths

Use for two learning methods, two Demo versions, or approaches that later converge.

**Required content**

1. common starting point or goal
2. path A sequence and consequence
3. path B sequence and consequence
4. convergence, selection, or remaining difference

**Title**

`两条 <路径 / 方案>，在 <共同机制 / 结论> 中汇合`

**Body order**

`共同目标 → A 的顺序 → B 的顺序 → 汇合结论`

**Sentence pattern**

`路径 A 先形成充分理解，再控制 AI 方向；路径 B 先让 AI 产出 Demo，再通过产出反向理解需求。两条路径最终都进入“理解、产出、验证、修正”的循环。`

**Visual match**

Aligned two-column comparison ending in one convergence node. Compare the same dimensions on both sides.

**Reject**

Artificial `A 错 / B 对` opposition when the source says both paths contribute.

## 9. P06 Judgment Calibration

Use when later evidence changes an earlier customer, product, delivery, or AI judgment.

**Required content**

1. earlier judgment, labeled as provisional
2. new evidence or encounter
3. corrected judgment
4. resulting change in action

**Title**

`<现场 / 新证据>：把 <旧理解> 校正为 <新理解>`

**Body order**

`阶段判断 → 触发证据 → 现场校正 → 行动变化`

**Sentence pattern**

`阶段性判断认为客户尚未形成清晰需求。现场 Demo 展示后，客户能明确指出期待的功能和不符合预期的内容。由此校正为：客户知道希望得到什么，尚未把细节和实现路径表达完整。业务分析随后将这些期待继续拆成可实现、可确认的需求。`

**Visual match**

Before / evidence / after, a turning-point timeline, or two conclusions separated by the real screenshot or quotation that caused the correction.

**Reject**

Silently replacing the early judgment with the later conclusion. That destroys the learning process.

## 10. P07 Tradeoff Decision

Use for scope, feasibility, security, cost, schedule, ROI, or delivery-boundary decisions.

**Required content**

1. original request or idea
2. implementation consequences
3. the core need underneath the request
4. alternative solution
5. confirmation or decision result

**Title**

`<需求>：<代价>、<替代方案>与<边界>`

**Body order**

`客户请求 → 约束与代价 → 核心目标 → 替代方案 → 客户确认`

**Sentence pattern**

`客户提出用链接分享报告。该功能会牵动权限、数据边界和长期维护。若核心目标是内部流转，导出 Word 或 PDF 已能满足主要需求。说明代价并给出替代方案后，客户确认采用更轻的实现方式。`

**Visual match**

Request on the left, cost web or constraint stack in the center, alternative and confirmed decision on the right.

**Reject**

`这不是拒绝客户，而是守住边界。`

The rejected sentence turns a concrete decision into a slogan and hides the evidence.

## 11. P08 Iteration Loop

Use for AI collaboration, requirement refinement, review cycles, or repeatable working methods.

**Required content**

1. loop input
2. human and system actions
3. validation point
4. correction or next-cycle condition
5. what capability the loop improves

**Title**

`<协作 / 工作流>：把 <闲置或模糊环节> 组织起来`

**Body order**

`理解 → 产出 → 验证 → 修正 → 新一轮方向`

**Sentence pattern**

`对项目形成必要理解后，AI 持续生成可检查的产出；人负责判断、验收和校准，并将结论重新写入下一轮任务。`

**Visual match**

Closed loop with explicit human and AI responsibility labels. Show the restart condition, not only circular arrows.

**Reject**

`人机协作持续赋能项目推进。`

## 12. P09 Evidence Showcase

Use when a screenshot, Demo clip, generated report, dashboard, or interface state is the primary proof.

**Required content**

1. exact screen or artifact name
2. visible function or state
3. what project claim it proves
4. source or status if necessary

**Title**

`<产品 / Demo>：<这段证据覆盖的真实任务>`

**Caption pattern**

`<界面名称>呈现了<可见功能/状态>，对应<需求、决策或收敛结果>。`

**Example logic**

`创新性分析 Agent 的报告版本选择界面显示，同一条分析链路可以生成研发版、评审版或同时生成两种报告；客户端最初提出的两个 Agent 方案因此收敛为一个 Agent。`

**Visual match**

Large readable screenshot or short verified clip with one precise caption. Crop unrelated browser chrome before shrinking the evidence.

**Reject**

`系统功能截图` or `Demo 效果展示` without saying what the screen proves.

## 13. P10 Stage Close

Use for a phase summary, current status, handoff, or closing page.

**Required content**

1. outputs already formed
2. current project state
3. what remains active or unresolved
4. next confirmed action

**Title**

`<阶段>：<主要产出>与<当前状态>`

**Body order**

`已形成 → 当前仍在进行 → 下一节点`

**Sentence pattern**

`本阶段形成了 AI 协作工作流、项目判断和可复用 Demo。项目仍在反馈与修改阶段，下一次客户沟通将继续校验现有方案。`

**Visual match**

Three outputs feeding one current-status marker, or a simple now / next timeline.

**Reject**

`收获很多，未来继续努力。`

## 14. P11 Cover

Use for the opening page only.

**Required content**

1. exact presentation title
2. speaker or owner names
3. project or perspective subtitle only when it adds necessary context

**Title**

Use the official title directly. Do not turn it into a slogan or add an internal outline.

**Visual match**

Strong typographic composition with restrained identity. The cover does not need a miniature agenda, process diagram, or decorative card stack.

## 15. Combining Types

Use one dominant type and at most one supporting type on a page:

- `P01 Event Node + P09 Evidence Showcase`: a meeting node supported by a real screen
- `P03 Role Translation + P04 Process / Handoff`: a role explained through its handoff chain
- `P06 Judgment Calibration + P09 Evidence Showcase`: a changed judgment supported by customer feedback or a Demo state
- `P07 Tradeoff Decision + P09 Evidence Showcase`: a scope decision supported by the relevant product state
- `P08 Iteration Loop + P05 Parallel Paths`: two methods that converge into one loop

Do not combine types merely to fill space. If the page needs three or more dominant relationships, split it or establish a clearer hierarchy.

## 16. Page-Copy Record

Before layout, record the selected structure privately:

```text
page:
type:
purpose:
title:
source evidence:
body order:
takeaway / next action:
visual relationship:
```

Do not expose this production record in the final presentation.

The page-copy record may contain private reasoning, but the visible page may not. Convert every internal instruction into a factual audience statement, a real visual, or nothing.

## 17. Acceptance Test

Read the page without its visual styling and answer:

1. Can a new viewer identify the specific project, actor, object, or event?
2. Does every judgment have nearby evidence?
3. Does the sentence order match the actual chronology or causal chain?
4. Can the presenter speak the copy naturally without translating formal report language on the fly?
5. Does the selected page type describe the actual information relationship?
6. Would the copy still be useful if every decorative card and illustration disappeared?
7. Could the page be forwarded directly to the intended audience without exposing prompts, layout notes, local paths, draft markers, or presenter reminders?

If any answer is no, revise the copy before layout.

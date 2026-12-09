<h1><img src="assets/showcase/zinxdesign.webp" alt="ZinxDesign，界面、海报与演示的设计 Skill" width="1280"></h1>

为网站、产品界面、Logo、海报和可编辑演示文稿提供设计规则、样板与验收脚本。先组织内容和阅读顺序，再选风格，最后检查实际呈现。

[安装](#安装)　·　[风格预览](#风格预览)　·　[调用示例](#调用示例)

## 风格预览

### Zinx Black · 黑色液态玻璃

默认风格。用近黑底、清透玻璃、大圆角和局部反光聚焦重点，文字保持清晰。

![Zinx Black 样例，近黑画布、清透圆角玻璃与亮色主图](assets/showcase/zinx-black.webp)

[Black 设计规范](references/templates/black-liquid-glass.md)　·　[HTML 样板源码](assets/templates/black-liquid-glass/current.html)

### Zinx Color · 白底明彩

新作品默认使用现代感配色。明确指定「复古配色」时，选用以暖调为主的组合。两条路线都用白底、鲜艳平面色块和大圆角组织内容。 [查看配色方向](references/color-system.md#配色方向)

#### 复古配色 · 封面配色台

鲜橙承载封面预览，电光蓝突出应用按钮，柠檬黄标出当前选择。

<picture>
  <source media="(max-width: 600px)" srcset="assets/showcase/zinx-color-mobile.webp">
  <img src="assets/showcase/zinx-color.webp" alt="Zinx Color 复古样例。封面配色台使用鲜橙预览、电光蓝应用按钮和柠檬黄选中卡片。" width="1040">
</picture>

[Color 设计规范](references/zinx-style.md)　·　[配色台 HTML 源码](assets/showcase/zinx-color.html)

下载仓库后，可在浏览器里打开 HTML 样板。上图取自仓库内样板的实际渲染。

## 安装

Codex 和 Antigravity 都支持在项目目录里安装。首次在目标项目中使用时运行：

```bash
git clone https://github.com/zxzin/zinxdesign.git .agents/skills/zinxdesign
```

要在所有项目中使用，把完整的 `zinxdesign` 文件夹放进对应目录。

- **Codex** · `~/.agents/skills/`。 [官方说明](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)
- **Antigravity** · `~/.gemini/config/skills/`。 [官方说明](https://antigravity.google/docs/skills/)

图像生成、渲染和 PPTX 检查依赖宿主提供的工具和本机环境。

## 调用示例

在 Codex 中输入 `$zinxdesign` 选择 Skill，或在 Antigravity 的输入框使用 `/zinxdesign`，然后说明你的任务。例如：

> 用 Zinx Color 重排现有产品介绍页。保留原文和操作，用白底、高饱和色块和大圆角建立层级。直接实施，并检查桌面和手机尺寸。

## 仓库内容

- [SKILL.md](SKILL.md) · 主入口、风格选择和交付流程
- [references](references/) · 版式、风格、文案、Logo 与演示文稿规范
- [assets](assets/) · HTML 样板、色板、字体和视觉参考
- [scripts](scripts/) · 设计与 PPTX 检查、回归测试

主项目采用 [Apache 2.0](LICENSE)。

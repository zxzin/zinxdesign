<h1><img src="assets/showcase/zinxdesign.webp" alt="ZinxDesign，界面、海报与演示的设计 Skill" width="1280"></h1>

ZinxDesign 是给 Codex 和 Antigravity 用的设计 Skill，适用于网站、产品界面、标志、海报和演示文稿。它覆盖从梳理内容、设计版式到检查成品的全过程，支持沿用现有品牌或模板，也可以选用预制风格。

[安装与使用](#安装与使用)　·　[通用设计规范](#通用设计规范)　·　[风格预览](#风格预览)　·　[完整设计规范](SKILL.md)

## 安装与使用

在目标项目的根目录运行：

```bash
git clone https://github.com/zxzin/zinxdesign.git .agents/skills/zinxdesign
```

在 **Codex** 输入 `$zinxdesign`，或在 **Antigravity** 输入 `/zinxdesign`，再描述你要做的设计。

> 用 ZinxDesign 沿用现有品牌，优化产品首页的排版和手机上的阅读体验。

<details>
<summary>全局安装路径</summary>

将完整的 `zinxdesign` 文件夹放入对应目录：

- **Codex** · `~/.agents/skills/`。 [官方说明](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)
- **Antigravity** · `~/.gemini/config/skills/`。 [官方说明](https://antigravity.google/docs/skills/)

</details>

## 通用设计规范

- **版式与阅读** · 先定内容重点和阅读顺序，再用字级、对齐和留白区分层级。卡片用于成组内容，线条和箭头留给有明确用途的场景。
- **标志与图标** · 从产品特征出发设计标志，检查缩小后是否容易辨认。 [标志与图标规范](references/logo-product-icons.md)
- **演示文稿** · 先定讲述顺序，用真实材料支撑结论，支持可编辑 PPTX。 [演示叙事](references/presentation-storytelling.md) · [PPTX 制作规范](references/pptx/production.md)
- **交互与验收** · 用动效提示状态和过程，交付前按实际尺寸检查可读性、对比度、图片裁切和交互。 [动效规范](references/gsap-motion.md) · [页面检查清单](references/brand-page-qa.md)

## 风格预览

### Zinx Black · 黑色液态玻璃

默认风格。深色画布、透明玻璃和大圆角。 [Black 设计规范](references/templates/black-liquid-glass.md)

![Zinx Black 样例，深色画布上的圆角玻璃和亮色主图](assets/showcase/zinx-black.webp)

### Zinx Color · 白底明彩

白底、饱和色块和大圆角。默认现代配色，想用复古配色时直接指定。 [Color 设计规范](references/zinx-style.md)

#### 现代配色 · 作品小展馆

<picture>
  <source media="(max-width: 600px)" srcset="assets/showcase/zinx-color-modern-mobile.png">
  <img src="assets/showcase/zinx-color-modern.png" alt="Zinx Color 现代样例。白底、亮紫标题区、荧光黄绿展台与蓝色 YY。" width="1366">
</picture>

#### 复古配色 · 封面配色台

<picture>
  <source media="(max-width: 600px)" srcset="assets/showcase/zinx-color-mobile.webp">
  <img src="assets/showcase/zinx-color.webp" alt="Zinx Color 复古样例。鲜橙预览、电光蓝按钮和柠檬黄选中卡片。" width="1040">
</picture>

[配色规则](references/color-system.md#配色方向)　·　[配色台 HTML 源码](assets/showcase/zinx-color.html)

[Apache 2.0 许可证](LICENSE)

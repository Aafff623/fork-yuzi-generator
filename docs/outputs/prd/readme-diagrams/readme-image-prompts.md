# README Image Prompts · YuZi Generator

> 执行层：可投喂 GPT image-to-image / MiniMax。  
> **本轮状态**：六契约图均已落盘 → **勿重生**。Showcase 为真机截图槽位，**禁止**文生图伪造 UI。以下 Prompt 仅供日后重绘。

## §0 全局规范

| 项 | 取值 |
|---|---|
| 项目定位 | 从模板制作到在线分发的代码生成平台 |
| 视觉总调 | 深海墨蓝 + 精密网格 + 克制玻璃；电光青主强调；玫红点缀 |
| 出图优先级 | banner → features → workflow → architecture → tech-stack → structure |
| 命名契约 | kebab-case；落盘 `assets/images/readme/` |
| 禁止 | 水印、品牌仿冒、密集小字、无关人物、伪造实机 UI 当 Showcase |

### 给 GPT 的系统指令模板

```text
You are generating premium GitHub README diagrams for “YuZi Generator”,
a code generation platform: scan source → meta contract → FreeMarker render → CLI / Web delivery.
Visual language: deep navy (#07111f / #0b1729), cyan accent (#21d4c2), magenta accent,
precise modular grid, soft glass, generous negative space.
No watermark, no logos of other brands, no tiny unreadable text, no people.
Output crisp, balanced developer-tool branding suitable for light/dark GitHub themes.
```

---

## banner.png · P0 · **已落盘 · 勿重生**

- **一句话**：3:1 页首横幅，可视化代码生成与模板制作意象。
- **英文 Prompt**：Premium 3:1 GitHub README hero banner for “YuZi Generator”, visual metaphor for template making and online code generation delivery, deep navy background, precise modular grid, luminous cyan with magenta accent, elegant glass and soft volumetric light, generous negative space, high-end developer tool branding, crisp, balanced, no watermark, no tiny text, no logos, no people.
- **中文补充**：横构图 3:1；可有抽象积木/流水线剪影；勿写长段说明文字。

## features.png · P0 · **已落盘 · 勿重生**

- **一句话**：核心能力一览（basic / maker / Web / 示例）。
- **英文 Prompt**：Infographic of five code-generator capabilities as clean cards on deep navy: static and FreeMarker dynamic generation with CLI, template maker with meta merge, online generator management and download, Ant Design Pro UI, ACM and Spring Boot demo templates; cyan and magenta accents; generous spacing; no fake UI screenshots; no watermark.
- **元素**：基础生成 · 模板制作 · 在线平台 · Web 界面 · 示例工程。

## architecture.png · P0 · **已落盘 · 勿重生**

- **一句话**：Source → Maker（meta）→ CLI/Web Engine → 产物。
- **英文 Prompt**：Clean architecture diagram for YuZi Generator: Source Project to Template Maker producing meta.json and templates, then CLI or Web API into Generator Engine producing rendered project archive; deep navy canvas, cyan connectors, magenta highlight on meta contract boundary; readable labels; no fake Kubernetes soup.
- **参照选型**：client-server / capability-infographic。

## tech-stack.png · P0 · **已落盘 · 勿重生**

- **一句话**：技术栈分层（Maker / Web 后端 / 前端 / 中间件）。
- **英文 Prompt**：Technology stack layers for YuZi Generator: Maker (Java 8, FreeMarker, Picocli, Vert.x); Web Backend (Spring Boot 2.7, MyBatis-Plus, Redis, COS); Frontend (React 18, Ant Design Pro, Umi Max). Deep navy background, cyan separators, magenta accents, clear layer labels, no cluttered logo soup.

## workflow.png · P0 · **已落盘 · 勿重生**

- **一句话**：主链路：选示例 → 提取文件 → 合并模型 → 校验 meta → 打包 → 在线使用。
- **英文 Prompt**：Horizontal user journey workflow for a code generator platform: pick demo project, extract static and dynamic files, merge parameter model, validate meta, package generator, online make and use; decision diamond at meta validation; deep navy, cyan arrows, magenta on decision; clear readable labels; no tiny text.

## structure.png · P1 · **已落盘 · 勿重生**

- **一句话**：仓库地图（basic · maker · demo · web-backend · web-frontend · docs · assets）。
- **英文 Prompt**：Repository structure map diagram highlighting yuzi-generator-basic, yuzi-generator-maker, yuzi-generator-demo-projects, yuzi-generator-web-backend, yuzi-generator-web-frontend, docs, assets; tree-like layout on deep navy with cyan folder accents; readable path labels; not a fake file explorer screenshot.

## preview-shell.png · **省略**

单产品仓无资产 Gallery；勿生成。README Preview 节声明省略理由即可。

## showcase-*.png · **真机截图 · 占位**

| 文件 | 状态 | 说明 |
|---|---|---|
| `showcase-01.png` | 占位 | 入口 / 主界面 |
| `showcase-02.png` | 占位 | 核心流程（制作 / 使用） |
| `showcase-03.png` | 占位 | 结果 / 产物下载 |

**禁止**用文生图伪造产品界面。本地联调后用 Playwright 截取并覆盖同名文件。

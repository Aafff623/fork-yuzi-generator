# README Diagram Brief · YuZi Generator

契约层：章节地图 · 资产清单 · 设计语言 · 验收。  
终稿图目录：`assets/images/readme/`。执行层 Prompt 见同目录 `readme-image-prompts.md`。

## 章节地图

| 顺序 | README 章节 | 配图 / 备注 |
|---|---|---|
| 1 | Header（标题 · 一句话 · Banner · 锚点） | `banner.png` |
| 2 | 产品边界 | 文案 |
| 3 | 能力矩阵 | `features.png` + 功能表 |
| 4 | 主链路 | `workflow.png` |
| 5 | 快速开始 | 可复制命令（maker → backend → frontend） |
| 6 | 技术栈 | `tech-stack.png` |
| 7 | 架构与边界 | `architecture.png` + 分层说明 |
| 8 | 模块阅读顺序 | `structure.png` + 阅读表 |
| 9 | 产品画册 / 视觉画册 | Swagger 图 · 六契约图缩略（链 SVG） |
| 10 | Preview | 声明无 Gallery；README 壳端口 `4315` |
| 11 | Showcase | 推荐路径 + `showcase-*.png` 槽位 |
| 12 | 仓库结构 / Key docs | **Markdown 树直接呈现**（禁 `<details>`） |
| 13 | 维护与许可 | 上游 / 二开 / 上游版权声明 |

## 资产清单

| 文件 | 用途 | 状态 | 优先级 |
|---|---|---|---|
| `banner.png` | 3:1 页首横幅 | **已落盘 · 勿重生** | P0 |
| `features.png` (+ `.svg`) | 核心能力一览 | **已落盘 · 勿重生** | P0 |
| `architecture.png` (+ `.svg`) | 系统架构分层 | **已落盘 · 勿重生** | P0 |
| `tech-stack.png` (+ `.svg`) | 技术栈分层 | **已落盘 · 勿重生** | P0 |
| `workflow.png` (+ `.svg`) | 用户/业务主链路 | **已落盘 · 勿重生** | P0 |
| `structure.png` (+ `.svg`) | 仓库目录结构 | **已落盘 · 勿重生** | P1 |
| `preview-shell.png` | Preview 站总览 | **省略**（单产品，无资产 Gallery） | — |
| `preview-*.png` | Preview 分区 | **省略** | — |
| `showcase-01.png` | 入口 / 主界面 | **占位**（待 Playwright） | P1 |
| `showcase-02.png` | 核心流程 | **占位**（待 Playwright） | P1 |
| `showcase-03.png` | 结果 / 交付 | **占位**（待 Playwright） | P2 |

## 设计语言

| 项 | 取值 |
|---|---|
| 主基调 | 深海墨蓝 `#0b1729` / `#07111f` |
| 主强调 | 电光青 `#21d4c2` |
| 项目强调 | 玫红（点缀，勿抢青） |
| 材质 | 精密网格 · 克制玻璃 · 柔和体积光 |
| 意象 | 模板积木、meta 契约节点、CLI/Web 双通道、源工程→生成物流水线 |
| 排版 | 大留白、清晰层级；兼顾 GitHub 深浅主题 README |

## Preview / Showcase 分工

| | Preview | Showcase |
|---|---|---|
| 本仓形态 | **无** Gallery 站；仅 README 预览壳 `preview-readme.html` | 产品主链路真机截图 |
| README 写什么 | 省略理由 · 预览壳端口 `4315` | 推荐路径 · `showcase-*.png` 槽位 |
| 禁止 | 用 Showcase 冒充 Preview；用架构图冒充实机 UI | 文生图伪造产品界面 |

## 验收

- [x] 六契约文件名与 README 引用一致  
- [x] 无水印、无错误品牌仿冒（既有图沿用）  
- [x] 目录树 Markdown 直接呈现（无 `<details>`）  
- [x] Preview 小节声明省略 Gallery + 预览壳端口  
- [x] Showcase 槽位与推荐路径已写（真机图待补）  
- [x] brief / prompts 与 `assets/README.md` 登记一致  

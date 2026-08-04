<div align="center">

<img src="assets/images/readme/banner.png" alt="YuZi Generator banner" width="100%" />

# YuZi Generator

### 从模板制作到在线分发的代码生成平台

将现有项目提炼为可配置模板，通过元数据、动态渲染和 Web 服务生成可交付工程。

[能力](#能力矩阵) · [快速开始](#快速开始) · [架构](#架构与边界) · [阅读顺序](#模块阅读顺序) · [维护](#维护与许可)

</div>

> [!NOTE]
> 本仓库由 **threetwoa** 基于 [liyupi/yuzi-generator](https://github.com/liyupi/yuzi-generator) 开展二次开发。上游链接与许可证保留用于追溯来源；当前自有 Java 命名空间已迁移至 `com.threetwoa`。

## 产品边界

YuZi Generator 负责扫描源工程、制作模板、声明生成参数、渲染文件并通过命令行或 Web 平台交付生成结果。它不会替代构建工具，也不保证任意输入工程天然可生成；模板作者需要明确文件筛选、动态变量、输出路径及安全边界。

## 能力矩阵

<p align="center"><img src="assets/images/readme/features.png" alt="核心能力总览" width="100%"></p>

| 能力 | 说明 | 模块 |
|---|---|---|
| 基础生成 | 静态复制、FreeMarker 动态渲染、命令行入口 | `yuzi-generator-basic` |
| 模板制作 | 文件筛选、模型聚合、元数据合并与去重 | `yuzi-generator-maker` |
| 在线平台 | 生成器管理、使用、缓存与产物下载 | `yuzi-generator-web-backend` |
| Web 界面 | 生成器浏览、编辑与使用流程 | `yuzi-generator-web-frontend` |
| 示例工程 | ACM 与 Spring Boot 模板参考 | `yuzi-generator-demo-projects` |

## 主链路

<p align="center"><img src="assets/images/readme/workflow.png" alt="产品主链路" width="100%"></p>

## 快速开始

先构建模板制作器：

```bash
git clone https://github.com/Aafff623/fork-yuzi-generator.git
cd fork-yuzi-generator/yuzi-generator-maker
mvn clean test
mvn package
```

启动 Web 后端：

```bash
cd ../yuzi-generator-web-backend
mvn spring-boot:run
```

启动前端：

```bash
cd ../yuzi-generator-web-frontend
npm install
npm run dev
```

数据库、对象存储及其他外部服务参数应通过本地配置或环境变量提供，不得提交真实凭据。

## 技术栈

<p align="center"><img src="assets/images/readme/tech-stack.png" alt="技术栈分层" width="100%"></p>

## 架构与边界

<p align="center"><img src="assets/images/readme/architecture.png" alt="系统架构" width="100%"></p>

```text
Source Project → Template Maker → meta.json + template files
                                  ↓
CLI / Web API → Generator Engine → rendered project / archive
```

`maker` 只负责把源工程转为稳定模板契约；`basic` 和生成器运行时消费该契约；Web 后端负责用户、生成器元数据、缓存和交付编排；前端只处理交互与 API 调用。模板文件路径必须限定在工作目录内，渲染失败应保留明确错误上下文。

## 模块阅读顺序

<p align="center"><img src="assets/images/readme/structure.png" alt="仓库目录结构" width="100%"></p>

| 顺序 | 路径 | 目的 |
|---:|---|---|
| 1 | `yuzi-generator-basic/generator` | 理解静态与动态生成的最小闭环 |
| 2 | `yuzi-generator-maker/template` | 理解扫描、筛选和模板制作主流程 |
| 3 | `yuzi-generator-maker/meta` | 理解 `meta.json` 契约与校验 |
| 4 | `yuzi-generator-maker/generator` | 理解脚本、Jar 与压缩包交付 |
| 5 | `yuzi-generator-web-backend` | 理解在线生成器生命周期 |
| 6 | `yuzi-generator-web-frontend` | 对照页面和接口行为 |

## 验证与贡献

修改模板契约时同时验证 maker 与消费端；修改 Web API 时运行后端测试和前端构建。生成目录、压缩包、数据库文件与凭据不应提交。

## 产品画册

| 后端 Swagger API |
|:---:|
| [![Swagger](yuzi-generator-web-backend/doc/swagger.png)](yuzi-generator-web-backend/doc/swagger.png) |

## 视觉画册

点击缩略图可查看原始矢量图：

| | |
|:---:|:---:|
| [![Features](assets/images/readme/features.png)](assets/images/readme/features.svg)<br>**Features** · 核心能力 | [![Architecture](assets/images/readme/architecture.png)](assets/images/readme/architecture.svg)<br>**Architecture** · 系统边界 |
| [![Tech Stack](assets/images/readme/tech-stack.png)](assets/images/readme/tech-stack.svg)<br>**Tech Stack** · 技术分层 | [![Workflow](assets/images/readme/workflow.png)](assets/images/readme/workflow.svg)<br>**Workflow** · 主链路 |
| [![Structure](assets/images/readme/structure.png)](assets/images/readme/structure.svg)<br>**Structure** · 仓库地图 | |


## Preview

本仓为单产品应用，**不单独建设 Preview 资产站**（无组件 Gallery / demo 墙）。本地浏览 README 排版请用预览壳：

```bash
python -m http.server 4315
# http://127.0.0.1:4315/preview-readme.html
```

> `preview-shell.png`：本仓声明省略（无 Preview 站可截）。

## Showcase

推荐主链路：选取示例工程 → 提取静态/动态文件 → 合并参数模型 → 校验 meta → 打包生成器 → 在线制作/使用

真机截图槽位（待 Playwright 补齐）：

| 槽位 | 文件 | 状态 |
|---|---|---|
| 入口 / 主界面 | `assets/images/readme/showcase-01.png` | 占位 |
| 核心流程 | `assets/images/readme/showcase-02.png` | 占位 |
| 结果 / 交付 | `assets/images/readme/showcase-03.png` | 占位 |

## 仓库结构

```text
fork-yuzi-generator/
├── yuzi-generator-basic/         # 基础生成 + CLI
├── yuzi-generator-maker/         # 模板制作器
├── yuzi-generator-demo-projects/ # 示例工程
├── yuzi-generator-web-backend/   # 在线平台 API
├── yuzi-generator-web-frontend/  # Ant Design Pro UI
├── docs/agents|adr|glossary|knowledge|outputs/
├── assets/images/readme/
├── canvases/                     # 分析 Canvas
├── AGENTS.md · CLAUDE.md · CONTEXT.md · LANGUAGES.md
└── preview-readme.{html,css,js}  # 端口 4315
```

## Key docs

| 文档 | 说明 |
|---|---|
| [CONTEXT.md](CONTEXT.md) | 领域事实与边界 |
| [LANGUAGES.md](LANGUAGES.md) | 共享用词 |
| [AGENTS.md](AGENTS.md) | Agent 硬约束 |
| [docs/agents/workflow.md](docs/agents/workflow.md) | 任务流 |
| [docs/outputs/report/project-init/assessment.md](docs/outputs/report/project-init/assessment.md) | project-init 五维验收 |
| [docs/outputs/prd/readme-diagrams/](docs/outputs/prd/readme-diagrams/) | README 配图 brief / prompts |
| [assets/README.md](assets/README.md) | 媒体约定 |
| [canvases/fork-yuzi-generator-analysis.canvas.tsx](canvases/fork-yuzi-generator-analysis.canvas.tsx) | 深度分析 Canvas |

## 维护与许可

- 原作者：**李鱼皮（[liyupi](https://github.com/liyupi)）**
- 二次开发维护者：**threetwoa**
- 上游来源：[liyupi/yuzi-generator](https://github.com/liyupi/yuzi-generator)
- 许可证：本仓根目录无独立 `LICENSE` 文件；以 [上游仓库版权与许可声明](https://github.com/liyupi/yuzi-generator) 为准

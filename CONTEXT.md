# YuZi Generator · Context

> Full 五维核对（结构 / 技术栈 / 资产 / 领域 / 规范差距）基于 canvas `fork-yuzi-generator-analysis` 与仓库实况；不确定项标【待确认】。

## 一句话定位

从模板制作到在线分发的代码生成平台：扫描 → meta 契约 → FreeMarker 渲染 → CLI / Web 交付。

## 产品主链路

选取示例工程 → 提取静态/动态文件 → 合并参数模型 → 校验 meta → 打包生成器 → 在线制作/使用

## 代码边界

| 路径 | 职责 |
|---|---|
| `yuzi-generator-basic/` | 静态复制、FreeMarker 动态渲染、CLI |
| `yuzi-generator-maker/` | 文件筛选、模型聚合、meta 合并校验、Jar/Zip/Script 交付 |
| `yuzi-generator-demo-projects/` | ACM / Spring Boot 示例模板 |
| `yuzi-generator-web-backend/` | 生成器生命周期、文件、用户、健康检查 API |
| `yuzi-generator-web-frontend/` | Ant Design Pro 管理端 |

## 技术与运行环境

- Maker / CLI：Java 8 · FreeMarker · Picocli · Vert.x
- Web 后端：Spring Boot 2.7 · MyBatis-Plus · MySQL · Redis · Caffeine · 腾讯云 COS · Knife4j
- 前端：React 18 · Umi Max / Ant Design Pro · Ant Design 5
- 构建耦合：web-backend 依赖本地 `mvn install` 的 `yuzi-generator-maker:1.0`
- 可选重依赖：Elasticsearch · XXL-JOB【待确认是否演示必开】

## 仓库结构（摘要）

```text
fork-yuzi-generator/
├── yuzi-generator-basic/
├── yuzi-generator-maker/
├── yuzi-generator-demo-projects/
├── yuzi-generator-web-backend/
├── yuzi-generator-web-frontend/
├── docs/agents|adr|glossary|knowledge|outputs/
├── assets/images/readme/
├── canvases/
├── AGENTS.md · CLAUDE.md · CONTEXT.md · LANGUAGES.md
└── preview-readme.{html,css,js}  # 端口 4315
```

## 当前事实

- 当前二开维护者为 `threetwoa`；Java 命名空间 `com.threetwoa`。
- `origin` → `Aafff623/fork-yuzi-generator`；`upstream` → `liyupi/yuzi-generator`。
- Agent 资产：根四件套 + `docs/agents` 最小集 + `docs/outputs` + `assets/` + 五份 `.cursor/rules/*.mdc`。
- README 六契约图已在 `assets/images/readme/`；`preview-shell.png` 本仓省略；`showcase-*.png` 占位待 Playwright。
- Issue tracker：本地 `.scratch/<feature>/`；单 CONTEXT + `docs/adr/`。
- 仓库根无独立 `LICENSE` 文件；许可证以 upstream 版权声明为准。
- 细致 init 验收：`docs/outputs/report/project-init/assessment.md`。

## 关键风险

- 模板/输出路径必须严格落在工作目录（路径穿越）
- Windows/Linux 路径规范化要统一
- web-backend 缺 maker `install` 则启动失败
- meta 增量合并字段稳定性与去重
- 旧 Lombok 与新 JDK 兼容【待确认工具链锁定】

## 推荐阅读顺序

1. `README.md`：产品定位与启动入口
2. 本文件与 `docs/agents/domain.md`：边界和术语
3. `basic/generator` → `maker/template` → `maker/meta` → `maker/generator` → web-backend → web-frontend
4. `docs/adr/` 与 `docs/outputs/handoff/`：决策和已交付变更
5. `canvases/fork-yuzi-generator-analysis.canvas.tsx`：五维分析摘要

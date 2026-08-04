# YuZi Generator · Context

> Full 五维核对（结构 / 技术栈 / 资产 / 领域 / 规范差距）基于 canvas `fork-yuzi-generator-analysis` 与仓库实况；不确定项标【待确认】。

## 一句话定位

从模板制作到在线分发的代码生成平台：扫描 → meta 契约 → FreeMarker 渲染 → CLI / Web 交付。

## 产品主链路

选取示例工程 → 提取静态/动态文件 → 合并参数模型 → 校验 meta → 打包生成器 → 在线制作/使用

## 代码边界

yuzi-generator-basic/；yuzi-generator-maker/；demo-projects/；web-backend/frontend/

## 技术与运行环境

Java 8 / Spring Boot 2.7 / FreeMarker / Picocli / Vert.x / MyBatis-Plus / Redis / COS / React + Ant Design Pro

## 仓库结构（摘要）

```text
fork-yuzi-generator/
├── yuzi-generator-basic/         # 基础生成 + CLI
├── yuzi-generator-maker/         # 模板制作器
├── yuzi-generator-demo-projects/ # 示例工程
├── yuzi-generator-web-backend/   # 在线平台 API
├── yuzi-generator-web-frontend/  # Ant Design Pro UI
├── docs/agents|adr|glossary|knowledge|outputs/
├── assets/images/readme/
├── AGENTS.md · CLAUDE.md · CONTEXT.md · LANGUAGES.md
└── preview-readme.{html,css,js}  # 端口 4315
```

## 当前事实

- 当前二开维护者为 `threetwoa`。
- `origin` 指向增强仓，`upstream` 指向原始上游。
- Agent 资产：根四件套 + `docs/agents` 最小集 + `docs/outputs` + `assets/` + 五份 `.cursor/rules/*.mdc`。
- README 契约图已在 `assets/images/readme/`；`preview-shell.png` / `showcase-*.png` 加速模式跳过生图，仅占位。
- Issue tracker：本地 `.scratch/<feature>/`；单 CONTEXT + `docs/adr/`。

## 关键风险

模板工作目录隔离；Windows/Linux 路径规范化；meta 增量合并稳定；旧 Lombok 与新 JDK

## 推荐阅读顺序

1. `README.md`：产品定位与启动入口
2. 本文件与 `docs/agents/domain.md`：边界和术语
3. 入口模块与主链路服务
4. 配置、持久化、测试和部署文件
5. `docs/adr/` 与 `docs/outputs/handoff/`：决策和已交付变更
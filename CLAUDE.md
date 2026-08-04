# CLAUDE.md

> **Output Style**: `humanizer-output-style` — see `~/.claude/skills/humanizer-output-style/SKILL.md`  
> **Windows / Answer Format / Commit History**: `.cursor/rules/*.mdc` · 跨工具门禁见根 `AGENTS.md`

本文件是 Claude Code 的维护协议与三层加载说明；硬约束以 `AGENTS.md` 为准，领域事实以 `CONTEXT.md` 为准。

## 项目概述

从模板制作到在线分发的代码生成平台：扫描 → meta 契约 → FreeMarker 渲染 → CLI / Web 交付。

产品层根：yuzi-generator-basic/；yuzi-generator-maker/；demo-projects/；web-backend/frontend/

## 开发验证

basic、maker、demo 分别 `mvn compile`；maker `mvn install`；Web 前后端构建

README 本地预览壳：

```bash
python -m http.server 4315
# 打开 http://127.0.0.1:4315/preview-readme.html
```

## 三层加载

1. `AGENTS.md` + `.cursor/rules/*.mdc`（硬约束）
2. `CONTEXT.md` + `LANGUAGES.md`（领域与用词）
3. `docs/agents/*` 与 `docs/outputs/{report,prd,handoff}/`（任务流与产物）

## 偏好归档

- 维护者标识：`threetwoa`；上游仅在来源与许可证语境保留。
- 优先小步修改；跨模块决策先写 ADR（见 `docs/adr/0000-*.md`）。
- 不提交密钥与 `.env*`；`.scratch/` 本地 Issue 不入库。
- project-init 验收指针：`docs/outputs/report/project-init/assessment.md`；备忘 `docs/knowledge/project-init.md`。
- 偏好细节可追加到本文件末尾；勿与 `AGENTS.md` 矛盾。
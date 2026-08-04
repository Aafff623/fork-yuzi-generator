# master · 2026-07 仓库身份迁移

## Status
shipped

## Commits

| 日期 | 分支 | commit hash | 类型 | 主题 | 描述 |
|---|---|---|---|---|---|
| 2026-07 | master | a220302 | refactor | threetwoa 身份迁移 | 包名/作者元数据/营销清理与 README 重构 |
| 2026-07 | master | （前置） | docs | 初始化仓库体验 | Agent 资产与文档骨架先行 |

## 做了什么

建立清晰的二开身份，移除营销干扰，让新维护者能通过 README 与上下文资产快速理解工程：自有身份与包命名空间迁移至 `threetwoa`；清理营销 CTA；核心模块注释聚焦职责、边界与异常；保留 upstream 与第三方事实。

## 关联

- ADR：`docs/adr/0001-maintain-upstream-compatible-rebrand.md`
- Handoff：`docs/outputs/handoff/readme-refresh/rebrand-and-readme.md`

## 回滚

- revert `a220302`；合并 upstream 时注意包路径冲突需人工解决

# 2026-07 · Repository Rebrand

## 提交

- `a220302` — `refactor: rebrand project for threetwoa`
- 前置提交 — `docs: initialize repository experience`

## 为什么

建立清晰的二开身份、移除营销干扰、让新维护者能通过 README 和上下文资产快速理解工程。

## 改了什么

- 自有身份与包命名空间迁移至 threetwoa。
- 清理营销 CTA 和作者导流。
- 核心模块注释聚焦职责、边界、异常与副作用。
- README 和 Agent 资产形成产品入口、工程地图与交付纪律。
- 保留 upstream、LICENSE 和第三方事实。

## 验证与已知限制

验证命令：`basic、maker、demo 分别 mvn compile；maker mvn install；Web 前后端构建`

已知风险：模板制作必须隔离工作目录；路径在 Windows/Linux 间要规范化；增量 meta 合并要保持字段稳定；旧 Lombok 与新 JDK 存在兼容问题。

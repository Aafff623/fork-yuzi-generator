# Handoff · Rebrand and README

- 状态：completed
- 完成日期：2026-07-18
- 提交：`a220302`
- 维护者：threetwoa

## 范围

身份/包名迁移、营销清理、核心注释重写、README 信息架构、初始化资产补全。

## 实施边界

没有主动改变产品主流程；第三方许可证、依赖坐标和 upstream 来源保留。需要外部服务的验证不伪造通过。

## 验证

`basic、maker、demo 分别 mvn compile；maker mvn install；Web 前后端构建`

## 风险

模板制作必须隔离工作目录；路径在 Windows/Linux 间要规范化；增量 meta 合并要保持字段稳定；旧 Lombok 与新 JDK 存在兼容问题。

## 回滚

以提交 `a220302` 为原子边界回退身份迁移；若仅回退文档，应确保包名和 README 不重新产生冲突身份。

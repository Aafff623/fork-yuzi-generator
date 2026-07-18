# YuZi Generator · Context

## 一句话定位

从模板制作、元数据校验到在线使用的代码生成平台。

## 产品主链路

选取示例工程 → 提取静态/动态文件 → 合并参数模型 → 校验 meta → 打包生成器 → 在线制作/使用。

## 代码边界

yuzi-generator-basic/ 基础生成器；yuzi-generator-maker/ 模板制作；demo-projects/ 示例；web-backend/frontend/ 平台。

## 技术与运行环境

Java、Spring Boot、FreeMarker、Picocli、Vert.x、React、Ant Design。

## 当前事实

- 当前二开维护者为 `threetwoa`。
- `origin` 指向增强仓，`upstream` 指向原始项目。
- 最近二开提交 `a220302` 完成身份迁移、营销清理、核心注释和 README 重构。
- 上游里程碑：a2a0edb：上游 README 更新；0849c95：文件缓存与用户/上传修复；第 15 期完成部署。

## 关键风险

模板制作必须隔离工作目录；路径在 Windows/Linux 间要规范化；增量 meta 合并要保持字段稳定；旧 Lombok 与新 JDK 存在兼容问题。

## 推荐阅读顺序

1. README：产品定位与启动入口。
2. 本文件与 `docs/agents/domain.md`：边界和术语。
3. 入口模块与主链路服务。
4. 配置、持久化、测试和部署文件。
5. `docs/adr/` 与 `docs/output/handoff/`：决策和已交付变更。

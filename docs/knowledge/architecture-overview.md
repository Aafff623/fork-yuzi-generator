# Architecture Overview

## 系统定位

从模板制作、元数据校验到在线使用的代码生成平台。

## 主链路

```text
选取示例工程 → 提取静态/动态文件 → 合并参数模型 → 校验 meta → 打包生成器 → 在线制作/使用
```

## 模块边界

- yuzi-generator-basic/ 基础生成器
- yuzi-generator-maker/ 模板制作
- demo-projects/ 示例
- web-backend/frontend/ 平台

## 技术栈

Java、Spring Boot、FreeMarker、Picocli、Vert.x、React、Ant Design。

## 运行时依赖与失败模型

模板制作必须隔离工作目录；路径在 Windows/Linux 间要规范化；增量 meta 合并要保持字段稳定；旧 Lombok 与新 JDK 存在兼容问题。外部依赖不可用时，系统应返回明确失败或采用文档化的保守降级；不得产生看似成功但不可审计的结果。

## 变更检查表

- 公共模型或接口是否影响多个模块？
- 配置键、扫描路径、Mapper namespace 或 SPI 文件是否同步？
- 新增外部调用是否有超时、限流和错误语义？
- 日志是否避开凭据与个人数据？
- README、CONTEXT 和 ADR 是否仍与实现一致？

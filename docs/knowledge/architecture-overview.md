# Architecture Overview

## 系统定位

从模板制作、元数据校验到在线使用的代码生成平台。

## 主链路

```text
选取示例工程 → 提取静态/动态文件 → 合并参数模型 → 校验 meta → 打包生成器 → 在线制作/使用
```

制作与使用分离：

```text
Source Project → Template Maker → meta.json + template files
                                  ↓
CLI / Web API → Generator Engine → rendered project / archive
```

## 模块边界

| 模块 | 边界 |
|---|---|
| `yuzi-generator-basic` | 静态/动态生成最小闭环与 CLI；不负责在线编排 |
| `yuzi-generator-maker` | 扫描、筛选、meta 合并校验、Jar/Zip/Script 交付 |
| `yuzi-generator-demo-projects` | 示例源工程；供制作器输入 |
| `yuzi-generator-web-backend` | 用户、生成器元数据、缓存与交付编排；依赖本地 install 的 maker |
| `yuzi-generator-web-frontend` | 交互与 API 调用；不承载生成内核 |

## 技术栈

Java 8 · Spring Boot 2.7 · FreeMarker · Picocli · Vert.x · MyBatis-Plus · Redis · COS · React 18 · Ant Design Pro。

## 运行时依赖与失败模型

模板制作必须隔离工作目录；路径在 Windows/Linux 间要规范化；增量 meta 合并要保持字段稳定；旧 Lombok 与新 JDK 存在兼容问题。外部依赖不可用时，系统应返回明确失败或采用文档化的保守降级；不得产生看似成功但不可审计的结果。web-backend 未先 `mvn install` maker 时启动失败，属预期前置条件，不是运行时静默降级。

## 变更检查表

- 公共模型或 meta 契约是否影响 maker 与消费端？
- 配置键、扫描路径、Mapper namespace 或 SPI 文件是否同步？
- 新增外部调用是否有超时、限流和错误语义？
- 日志是否避开凭据与个人数据？
- README、CONTEXT 和 ADR 是否仍与实现一致？

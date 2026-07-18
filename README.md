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

| 能力 | 说明 | 模块 |
|---|---|---|
| 基础生成 | 静态复制、FreeMarker 动态渲染、命令行入口 | `yuzi-generator-basic` |
| 模板制作 | 文件筛选、模型聚合、元数据合并与去重 | `yuzi-generator-maker` |
| 在线平台 | 生成器管理、使用、缓存与产物下载 | `yuzi-generator-web-backend` |
| Web 界面 | 生成器浏览、编辑与使用流程 | `yuzi-generator-web-frontend` |
| 示例工程 | ACM 与 Spring Boot 模板参考 | `yuzi-generator-demo-projects` |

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

## 架构与边界

```text
Source Project → Template Maker → meta.json + template files
                                  ↓
CLI / Web API → Generator Engine → rendered project / archive
```

`maker` 只负责把源工程转为稳定模板契约；`basic` 和生成器运行时消费该契约；Web 后端负责用户、生成器元数据、缓存和交付编排；前端只处理交互与 API 调用。模板文件路径必须限定在工作目录内，渲染失败应保留明确错误上下文。

## 模块阅读顺序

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

## 维护与许可

- 维护者：**threetwoa**
- 上游来源：[liyupi/yuzi-generator](https://github.com/liyupi/yuzi-generator)
- 许可证：以仓库内 `LICENSE` 与上游版权声明为准

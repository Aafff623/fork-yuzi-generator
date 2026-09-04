# AGENTS.md · fork-yuzi-generator 协作约束

鱼皮 yuzi-generator 的二开分叉（维护者 threetwoa，包名 `com.threetwoa`）：从模板制作到在线分发的代码生成平台。

## 模块地图

| 模块 | 说明 | 依赖前置 |
|---|---|---|
| yuzi-generator-basic | 静态/动态生成最小闭环 + CLI，无内部依赖 | 无 |
| yuzi-generator-maker | 制作核心：TemplateMaker / MetaManager / GenerateTemplate | basic |
| yuzi-generator-web-backend | 在线平台 API（Spring Boot） | maker:1.0，编译前须先 `mvn install` |
| yuzi-generator-web-frontend | umi / Ant Design Pro 管理端 | 后端 http://localhost:8120；`config/proxy.ts` 仍是脚手架默认，需先改 |
| yuzi-generator-demo-projects | ACM / Spring Boot 示例模板工程 | 无 |

## 构建验证

```bash
mvn -q -f yuzi-generator-basic/pom.xml compile
mvn -q -f yuzi-generator-maker/pom.xml install -DskipTests   # web-backend 的前置
mvn -q -f yuzi-generator-web-backend/pom.xml compile -DskipTests
cd yuzi-generator-web-frontend && npm install && npm run dev
```

## 约定

- `temp/`、`.temp/` 本地工作区不提交；数据库/Redis/COS 等凭据不入库，走环境变量或本地配置。
- `.codegraph/`、`.gitnexus/`、`node_modules/`、`dist/`、`.umi/` 是本地产物，一律 git 忽略。
- Windows + Git Bash：路径含空格/反斜杠必须加引号；文件默认 UTF-8。
- 领域事实只维护在 `CONTEXT.md`；决策记录在 `docs/adr/`。

## 改动边界

- 动手前先读码确认问题存在；修复保持最小改动，不顺手重构无关代码。
- 公共契约（meta.json、Web API、maker 接口）变更必须同步验证 maker 与消费端。
- 改动后以构建/测试/实际运行结果验收，未经验证不得声称完成。

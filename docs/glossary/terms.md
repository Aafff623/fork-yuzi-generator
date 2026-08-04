# Project Glossary

| 术语 | 含义 |
|---|---|
| Origin | `Aafff623/fork-yuzi-generator`，当前二开远程仓库 |
| Upstream | 原作者李鱼皮（liyupi）的原始项目远程，用于同步来源、历史与许可证信息 |
| Product root | `yuzi-generator-basic/` · `maker/` · `demo-projects/` · `web-backend/` · `web-frontend/` |
| meta / meta.json | 生成器契约：文件类型、生成类型、模型字段；经 MetaValidator 校验 |
| maker | 模板制作器模块；产出稳定模板契约，供 basic / Web 运行时消费 |
| 动态文件 | 走 FreeMarker 渲染的模板文件（区别于静态复制） |
| 静态文件 | 原样复制到产物目录的文件 |
| Main flow | 选取示例工程 → 提取静态/动态文件 → 合并参数模型 → 校验 meta → 打包生成器 → 在线制作/使用 |
| Preview 站 | 本仓不适用（单产品；无资产 Gallery） |
| Showcase | 产品主链路实机截图（`showcase-*.png`） |
| README 预览壳 | `preview-readme.html`，端口 4315 |
| Handoff | 实施前后的任务合同，记录范围、验证、风险和回滚 |
| ADR | 影响长期维护的架构决策记录 |
| Mock | 演示或降级数据；必须显式标注，不等同真实执行 |
| Secret | API Key、私钥、数据库口令等不得提交的运行凭据 |

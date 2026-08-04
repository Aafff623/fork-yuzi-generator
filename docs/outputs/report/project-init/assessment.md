# project-init Full · 五维细致评估（2026-08-05）

> 对照 `project-init` SKILL：Phase A / B 查缺补齐。  
> 事实源：仓内实文件 + Cursor canvas `fork-yuzi-generator-analysis.canvas.tsx`。  
> **未提交**业务 WIP；六契约图既有 **勿重生**；Showcase 无真机图 → 仅占位（禁止文生图伪造 UI）。

## 策略（全局默认）

| 项 | 取值 |
|---|---|
| Issue tracker | 本地 `.scratch/<feature>/` markdown |
| Triage | 五种 canonical 标签 |
| CONTEXT 形态 | 单文档：`CONTEXT.md` + `docs/adr/`（无 CONTEXT-MAP） |
| Handoff | 仅场景 A（覆盖式快照） |
| 输出语气 | 已建 `docs/agents/voice.md` |
| 产品层根 | `yuzi-generator-basic/` · `maker/` · `demo-projects/` · `web-backend/` · `web-frontend/` |
| Preview 站 | **省略**（单产品 Web；无资产 Gallery） |
| 配图 | 六契约图沿用；`preview-shell` 省略；Showcase 占位待 Playwright |

---

## Agent 1 · 项目结构

| 路径 | 职责 |
|---|---|
| `yuzi-generator-basic/` | 最小静态/动态生成闭环 + CLI |
| `yuzi-generator-maker/` | TemplateMaker、Meta 校验、Jar/Zip/Script 交付 |
| `yuzi-generator-demo-projects/` | acm-template、acm-template-pro、springboot-init |
| `yuzi-generator-web-backend/` | User / Generator / File / Health Controllers |
| `yuzi-generator-web-frontend/` | Ant Design Pro 管理端 |
| `docs/agents|adr|glossary|knowledge|outputs/` | 协作与产物 |
| `assets/images/readme/` | README 契约图 |
| 根入口 | `AGENTS.md` · `CLAUDE.md` · `CONTEXT.md` · `LANGUAGES.md` · `README.md` |
| `preview-readme.{html,css,js}` | README 本地预览壳 · 端口 **4315** |
| `canvases/` | 分析 Canvas |

入口命令：maker `mvn clean test` / `package` / `install`；后端 `mvn spring-boot:run`；前端 `npm install && npm run dev`（需 MySQL / Redis / COS 等本地配置）。

---

## Agent 2 · 技术栈

| 层 | 技术 |
|---|---|
| Maker / CLI | Java 8 · FreeMarker · Picocli · Vert.x |
| Web 后端 | Spring Boot 2.7 · MyBatis-Plus · MySQL · Redis · Caffeine · COS · Knife4j |
| 可选重依赖 | Elasticsearch · XXL-JOB（本地演示可 profile 精简）【待确认】 |
| 前端 | React 18 · Umi Max / Ant Design Pro · Ant Design 5 |
| 构建耦合 | web-backend 依赖本地 `yuzi-generator-maker:1.0` install |

---

## Agent 3 · 资产现状

| 资产 | 加速版状态 | 细致版结论 |
|---|---|---|
| `.cursor/rules/` 五份 MDC | 已同步 | 与用户级 SHA256 一致 ✅ |
| 根 AGENTS/CLAUDE/CONTEXT/LANGUAGES | 已覆盖 | humanizer + Windows + answer-format 引用齐全 ✅ |
| `docs/agents/*` | 七件齐全 | 无 `language.md` / `context.md` ✅ |
| `docs/outputs/{report,prd,handoff,commit-history}` | 已迁 | 有真实产物 ✅ |
| `docs/adr/0000` | **缺失** | **本轮补齐** |
| `assets/images/readme/` 六契约图 | 已有 | **勿重生** ✅ |
| `preview-shell.png` | 未建 | 单产品声明省略 Gallery → **可省略** |
| `showcase-*.png` | 仅槽位 | **继续占位**（禁止 AI 伪造） |
| MiniMax / GenerateImage | 加速跳过 | **无缺契约图 → 本轮不调用** |
| `preview-readme.*` | 基础壳 | **本轮加 file:// 保护 + 视觉对齐** |
| 空槽 `.gitkeep` + `assets/theme/` | 违规范 | **本轮删除** |
| `readme-diagram-brief` / `image-prompts` | 残片 | **本轮补全契约** |
| 五维报告 | 加速一页纸 | **本文件替换** |
| commit-history 错位 / 乱码 | `commit-history/2026-07-rebrand.md` | **迁入 `master/` 并重写 UTF-8** |
| 分析 Canvas | 仅 Cursor 侧 | **复制进 `canvases/`** |

---

## Agent 4 · 业务领域

- **定位**：从模板制作到在线分发的代码生成平台。
- **主链路**：选取示例工程 → 提取静态/动态文件 → 合并参数模型 → 校验 meta → 打包生成器 → 在线制作/使用。
- **边界**：不替代构建工具；任意工程并非天然可生成；路径须落在工作目录内。
- **身份**：维护者 `threetwoa`，命名空间 `com.threetwoa`；upstream `liyupi/yuzi-generator`。
- **术语**：见 `LANGUAGES.md` + `docs/glossary/terms.md`。

---

## Agent 5 · 规范差距（本轮修复清单）

| # | 差距 | 动作 |
|---|---|---|
| 1 | 五维报告过薄 | 本文件细化 |
| 2 | brief / prompts 仅 banner 残片 | 补齐六契约 + Preview/Showcase 槽位说明 |
| 3 | 缺少 ADR-0000 | 新建采用 ADR 决策 |
| 4 | 空目录 `.gitkeep` + 旧 `assets/theme/` | 删除（按需再建 `ppt/` `speeches/`） |
| 5 | commit-history 错位 + 乱码 | `2026-07-rebrand.md` → `master/` 并重写 |
| 6 | Showcase 无真机图 | 保持占位；**不**调用 MiniMax/GenerateImage |
| 7 | 预览壳缺 file:// 保护 | 升级 `preview-readme.js` / CSS |
| 8 | Canvas 分析件 | 写入仓内 `canvases/` |
| 9 | README 伪称仓库内 LICENSE | 改为链向上游版权声明 |
| 10 | `.scratch/` 未忽略 | 写入 `.gitignore` |

---

## Phase A / B 验收快照（细致后）

### Phase A

- [x] 五份 MDC · alwaysApply
- [x] 根入口 + humanizer / Windows / answer-format
- [x] agents 无 language/context 冗余
- [x] outputs / adr / knowledge / glossary
- [x] assets README；空 gitkeep 清除
- [x] ADR-0000
- [x] Full 调研填充 CONTEXT（既有 + 本报告 + Canvas）

### Phase B

- [x] README 结构 · Preview（声明省略 Gallery）· Showcase 占位
- [x] 六契约图存在且引用一致（不重生）
- [x] brief + image-prompts 契约完整
- [x] preview-readme 壳绑定端口 4315 + file:// 保护
- [ ] Gate：等人 Review 后再开业务 theme
- [ ] Showcase 真机全链路截图（待 Playwright）

## 遗留

1. Gate 后才开大规模业务 theme。  
2. Showcase 真机图待本地联调后 Playwright 截取。  
3. 高风险项（路径穿越、maker install 耦合）继续走业务 theme，不在 init 内改代码。

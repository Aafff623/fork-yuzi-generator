# CONTEXT.md · 已验证领域事实

> 仅记录读码或构建核实过的事实；不确定项标【待确认】，已知未修项进 backlog。

## 定位

鱼皮 [liyupi/yuzi-generator](https://github.com/liyupi/yuzi-generator) 的二开分叉（维护者 threetwoa，Java 命名空间 `com.threetwoa`）：把现有工程提炼为可配置模板，经元数据校验、FreeMarker 渲染，通过 CLI 或 Web 平台交付生成结果。

## 模块边界

| 模块 | 职责 | 关键类/入口 | 依赖 |
|---|---|---|---|
| yuzi-generator-basic | 静态复制、动态渲染、CLI | DynamicFileGenerator / Main(Picocli) | 无内部依赖 |
| yuzi-generator-maker | 制作核心：扫描筛选、模型聚合、meta 合并校验、Jar/Zip/Script 交付 | TemplateMaker / MetaManager / GenerateTemplate(ZipGenerator) | basic |
| yuzi-generator-web-backend | 生成器生命周期、在线制作/使用、缓存、用户 API | GeneratorController / CosManager / CacheManager | maker:1.0（本地 install） |
| yuzi-generator-web-frontend | Ant Design Pro 管理端 | `src/constants/index.ts` BACKEND_HOST_LOCAL=`http://localhost:8120` | 后端 API |
| yuzi-generator-demo-projects | ACM / Spring Boot 示例模板工程 | — | — |

## 主链路

扫描源工程 → FileFilter 筛选 → TemplateMaker 挖坑/合并 meta.json（增量、去重）→ GenerateTemplate（FreeMarker 渲染 + 打包 Jar/Zip/Script）→ Web 端 `/generator/make` 在线制作、`/generator/use` 解压执行脚本返回产物。

## 技术栈（以 pom 为准）

| 层 | 技术 |
|---|---|
| 生成内核 | Java 8 · FreeMarker 2.3.32 · Picocli · Vert.x |
| Web 后端 | Spring Boot 2.7.2 · MyBatis-Plus · MySQL · Redis · Caffeine 3.1.8 · 腾讯云 COS · Knife4j · Hutool 5.8.8 |
| 前端 | React 18 · Umi Max（Ant Design Pro） · Ant Design 5 |

## 工具链（实测）

- web-backend 编译前必须先 `mvn -f yuzi-generator-maker/pom.xml install`，否则启动/编译失败（依赖 maker:1.0）。
- web-backend 实际需要 JDK 11+ 才能编译（Caffeine 3.x 类文件版本 55），但 Lombok 1.18.24 不支持 JDK 21——**JDK 17 实测通过**，JDK 21 报 `JCTree$JCImport` 错，JDK 8 报 caffeine 类版本错。
- basic / maker 在 JDK 8~21 均可编译（JDK 21 实测通过）。
- 前端 `config/proxy.ts` 仍是脚手架默认（指向 preview.pro.ant.design）；前端直连 `http://localhost:8120`（带 cookie），后端 CORS 白名单为 localhost/127.0.0.1 的 8000/8002。

## 领域约束

- maker 制作必须在隔离工作目录（`.temp/<id>`）复制源工程后进行，不直接改调用方源工程；元数据路径统一正斜杠保证跨平台。
- meta.json 是制作器与生成器的稳定契约：增量制作只覆盖非空字段，文件按 outputPath、模型按 fieldName 去重。
- 路径安全（已加固，见 GeneratorController）：zip 解压前 entry 级 zip-slip 校验（safeUnzip）；meta.name 白名单 `[A-Za-z0-9._-]` 且拒绝 `..`；getCacheFilePath 归一化后必须落在缓存根内。
- 子进程执行：stderr 合并消费 + 5 分钟超时强杀；脚本权限收敛为 `rwxr-xr-x`（仅脚本文件）。
- 敏感配置：application-prod.yml 全部 `${ENV_VAR:}` 占位（MYSQL_USERNAME / MYSQL_PASSWORD / REDIS_PASSWORD / KNIFE4J_USERNAME / KNIFE4J_PASSWORD）；本地凭据走 application-local.yml（已 git 忽略）。
- 生成产物是可执行脚本，/use 会直接执行——应用层防护已做，产品级沙箱仍缺（见 backlog）。

## 已知风险与 backlog（未修复）

- /use 执行任意上传生成器的脚本：需产品级沙箱（容器/独立低权用户），改动大，属产品决策，暂缓。
- 用户密码为 MD5 + 静态盐，未升级加密方案。
- /use 缓存复制无并发锁（intern() 分段锁未加），同用户并发使用存在覆盖窗口。
- /edit 后只清理文件缓存（.temp/cache/<id>），分页缓存 `generator:page:*` 不失效，脏读最长到缓存过期。
- /use、/make 工作区按 id/userId 划分，无每请求 UUID 隔离，同用户并发可能互覆。
- 路径穿越防护在应用层完成，distPath 污染源头（数据库字段）缺少集中入库校验。

## 待确认项

- upstream 同步策略见 docs/adr/0001：身份迁移保留上游可追溯，未来 merge upstream 需人工解包名冲突。
- Elasticsearch、XXL-JOB 为可选依赖，是否演示必开【待确认】。

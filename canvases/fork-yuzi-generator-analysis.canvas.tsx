import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
  H3,
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function YuziGeneratorAnalysis() {
  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 1100 }}>
      <Stack gap={8}>
        <Row gap={8} align="center" wrap>
          <H1>YuZi Generator 深度分析</H1>
          <Pill tone="info">fork-yuzi-generator</Pill>
          <Pill>代码生成平台</Pill>
        </Row>
        <Text tone="secondary">
          从模板制作到在线分发：扫描源工程 → meta 契约 → FreeMarker 渲染 → CLI / Web 交付。
        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="5" label="主模块" />
        <Stat value="FreeMarker" label="模板引擎" />
        <Stat value="Picocli" label="CLI" />
        <Stat value="Ant Design Pro" label="Web UI" />
      </Grid>

      <Callout tone="info" title="产品边界">
        负责扫描、制作模板、声明参数、渲染文件并通过 CLI 或 Web 交付。不替代构建工具；任意工程并非天然可生成，需明确筛选、变量、输出路径与安全边界。
      </Callout>

      <Stack gap={12}>
        <H2>概览</H2>
        <Text>
          threetwoa 基于 liyupi/yuzi-generator 二开，Java 命名空间为 com.threetwoa。覆盖基础生成、模板制作器、示例工程与在线平台（生成器管理、缓存、产物下载）。
        </Text>
        <Table
          headers={["能力", "说明", "模块"]}
          rows={[
            ["基础生成", "静态复制、FreeMarker 动态渲染、CLI", "yuzi-generator-basic"],
            ["模板制作", "文件筛选、模型聚合、meta 合并去重", "yuzi-generator-maker"],
            ["在线平台", "生成器管理、使用、缓存与下载", "web-backend"],
            ["Web 界面", "浏览、编辑与使用流程", "web-frontend"],
            ["示例工程", "ACM / Spring Boot 模板参考", "demo-projects"],
          ]}
        />
      </Stack>

      <Divider />

      <Stack gap={12}>
        <H2>技术栈</H2>
        <Grid columns={2} gap={12}>
          <Card>
            <CardHeader>后端 / Maker</CardHeader>
            <CardBody>
              <Stack gap={6}>
                <Text>Java 8 · Spring Boot 2.7.2</Text>
                <Text>MyBatis / MyBatis-Plus · MySQL</Text>
                <Text>FreeMarker · Vert.x · XXL-JOB</Text>
                <Text>Redis + Spring Session · Caffeine</Text>
                <Text>Elasticsearch · 腾讯云 COS · Knife4j</Text>
                <Text>maker 产出依赖本地 install 到本地仓库</Text>
              </Stack>
            </CardBody>
          </Card>
          <Card>
            <CardHeader>前端</CardHeader>
            <CardBody>
              <Stack gap={6}>
                <Text>React 18 · Umi Max / Ant Design Pro</Text>
                <Text>Ant Design 5 · Pro Components</Text>
                <Text>file-saver · OpenAPI（max openapi）</Text>
                <Text>pnpm-lock 存在，可用 pnpm / npm</Text>
              </Stack>
            </CardBody>
          </Card>
        </Grid>
      </Stack>

      <Stack gap={12}>
        <H2>目录结构</H2>
        <Table
          headers={["路径", "角色"]}
          rows={[
            ["yuzi-generator-basic/", "最小静态/动态生成闭环 + CLI 脚本"],
            ["yuzi-generator-maker/", "TemplateMaker、Meta 校验、Jar/Zip/Script 交付"],
            ["yuzi-generator-demo-projects/", "acm-template、acm-template-pro、springboot-init"],
            ["yuzi-generator-web-backend/", "User / Generator / File / Health Controllers"],
            ["yuzi-generator-web-frontend/", "Ant Design Pro 管理端"],
            ["docs/", "ADR、knowledge、handoff"],
          ]}
        />
      </Stack>

      <Stack gap={12}>
        <H2>核心模块</H2>
        <Grid columns={2} gap={12}>
          <Card>
            <CardHeader>maker 内核</CardHeader>
            <CardBody>
              <Stack gap={4}>
                <Text>template/TemplateMaker + FileFilter</Text>
                <Text>meta/Meta · MetaValidator · MetaManager</Text>
                <Text>generator：Static / Dynamic / Main / Zip / Jar / Script</Text>
              </Stack>
            </CardBody>
          </Card>
          <Card>
            <CardHeader>Web 平台</CardHeader>
            <CardBody>
              <Stack gap={4}>
                <Text>GeneratorController：生成器生命周期</Text>
                <Text>FileController：上传与产物</Text>
                <Text>UserController + HealthController</Text>
                <Text tone="secondary">依赖已安装的 yuzi-generator-maker:1.0</Text>
              </Stack>
            </CardBody>
          </Card>
        </Grid>
        <H3>推荐阅读顺序</H3>
        <Text>
          basic/generator → maker/template → maker/meta → maker/generator → web-backend → web-frontend
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>架构</H2>
        <Card>
          <CardHeader>制作与使用分离</CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Text weight="semibold">
                Source Project → Template Maker → meta.json + template files
              </Text>
              <Text weight="semibold">
                CLI / Web API → Generator Engine → rendered project / archive
              </Text>
              <Text>
                maker 产出稳定模板契约；basic / 运行时消费契约；Web 负责用户、元数据、缓存与交付；前端只做交互。模板路径须限定工作目录内。
              </Text>
            </Stack>
          </CardBody>
        </Card>
      </Stack>

      <Stack gap={12}>
        <H2>如何运行</H2>
        <Grid columns={3} gap={12}>
          <Card>
            <CardHeader>1. Maker</CardHeader>
            <CardBody>
              <Stack gap={6}>
                <Text>cd yuzi-generator-maker</Text>
                <Text>mvn clean test</Text>
                <Text>mvn package / install</Text>
              </Stack>
            </CardBody>
          </Card>
          <Card>
            <CardHeader>2. Web 后端</CardHeader>
            <CardBody>
              <Stack gap={6}>
                <Text>cd yuzi-generator-web-backend</Text>
                <Text>mvn spring-boot:run</Text>
                <Text tone="secondary">需 MySQL / Redis / COS 等本地配置</Text>
              </Stack>
            </CardBody>
          </Card>
          <Card>
            <CardHeader>3. 前端</CardHeader>
            <CardBody>
              <Stack gap={6}>
                <Text>cd yuzi-generator-web-frontend</Text>
                <Text>npm install / pnpm i</Text>
                <Text>npm run dev</Text>
              </Stack>
            </CardBody>
          </Card>
        </Grid>
      </Stack>

      <Stack gap={12}>
        <H2>亮点</H2>
        <Grid columns={2} gap={12}>
          <Card>
            <CardBody>
              <Stack gap={4}>
                <Text weight="semibold">制作→分发闭环</Text>
                <Text tone="secondary">从源工程提炼模板到在线使用，链路完整。</Text>
              </Stack>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <Stack gap={4}>
                <Text weight="semibold">meta 契约校验</Text>
                <Text tone="secondary">MetaValidator 约束文件类型、生成类型与模型字段。</Text>
              </Stack>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <Stack gap={4}>
                <Text weight="semibold">多形态交付</Text>
                <Text tone="secondary">脚本、Jar、Zip 多种生成器产物形态。</Text>
              </Stack>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <Stack gap={4}>
                <Text weight="semibold">示例驱动</Text>
                <Text tone="secondary">ACM / Spring Boot 示例降低模板作者学习成本。</Text>
              </Stack>
            </CardBody>
          </Card>
        </Grid>
      </Stack>

      <Stack gap={12}>
        <H2>风险与改进</H2>
        <Table
          headers={["级别", "项", "说明 / 建议"]}
          rows={[
            [
              <Pill tone="warning" size="sm">高</Pill>,
              "路径穿越",
              "模板/输出路径必须严格落在工作目录；Windows/Linux 规范化要统一",
            ],
            [
              <Pill tone="warning" size="sm">高</Pill>,
              "构建耦合",
              "web-backend 依赖本地 maker 坐标；缺 install 则启动失败，文档需前置步骤",
            ],
            [
              <Pill tone="info" size="sm">中</Pill>,
              "meta 增量合并",
              "字段稳定性与去重逻辑复杂；契约变更需 maker + 消费端双测",
            ],
            [
              <Pill tone="info" size="sm">中</Pill>,
              "JDK/Lombok",
              "旧 Lombok 与新 JDK 兼容问题；锁定工具链版本",
            ],
            [
              <Pill size="sm">低</Pill>,
              "依赖偏重",
              "ES / XXL-JOB / COS 对本地演示过重；提供 profile 精简启动",
            ],
          ]}
        />
        <Text tone="secondary">
          源路径：D:\OneDrive\Desktop\project\yupi-pjt\fork-yuzi-generator · 分析基于 README / CONTEXT / maker / web pom（只读）
        </Text>
      </Stack>
    </Stack>
  );
}

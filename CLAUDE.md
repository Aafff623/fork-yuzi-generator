# CLAUDE.md

薄指针：硬约束、模块地图与构建验证见 [AGENTS.md](AGENTS.md)；已验证领域事实与 backlog 见 [CONTEXT.md](CONTEXT.md)；决策记录见 `docs/adr/`。
公共契约（meta.json / Web API / maker 接口）变更必须同步验证 maker 与消费端。
敏感凭据不入库，走环境变量或本地配置；`temp/`、`.temp/` 不提交。

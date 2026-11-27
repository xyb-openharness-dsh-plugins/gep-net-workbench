# Schema 冻结契约（M3）

- **主 DDL 文件**：`schema/0001_initial.sql`（镜像：`schema/schema.sql`）
- **SHA-256**：`a99b3a49794853e0610f4327034fd7f160c814131f0cdf31d621f173bf653c66`
- **表数量**：17 张核心事实与流程状态表
- **零判读列门禁**：已通过 `node scripts/check-schema-words.mjs .` 校验，不含 `diagnosis`、`risk_level`、`eligible`、`grade`、`staging`、`prognosis` 等任何判读/定级/资格字段。
- **变更规则**：任何结构调整必须新增迁移脚本或同步更新本冻结契约与 `docs/signoffs/G3-自动签认.md`。

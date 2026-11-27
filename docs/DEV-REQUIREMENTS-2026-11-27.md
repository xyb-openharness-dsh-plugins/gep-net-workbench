# 需求确认记录（2026-11-27）

- **日期**：2026-11-27
- **模式**：自动推进基线确认（M1–M6 全周期连续交付）

## 已锁定默认值

| 维度 | 确认值 | 说明 |
| --- | --- | --- |
| 服务主体 | GEP-NET 患者及照护者 | 兼顾胰腺无功能 NET G2 兰瑞肽+索凡替尼治疗期患者（`gep-a`）与回肠功能性 NET 类癌综合征 `177Lu-DOTATATE` PRRT 随访期患者（`gep-b`）及照护者 |
| 覆盖病程 | WHO 分级与 SSTR 建档至 SSA/靶向/PRRT 与心脏超声随访 | 覆盖 WHO G1/G2/G3 与 Ki-67%（vs NEC）、pNET vs GI-NET、功能性激素综合征、68Ga-DOTATATE 洗脱窗、CgA（PPI 假阳性标注）/24h 尿 5-HIAA/NSE 与潮红腹泻离散计数、类癌危象与三尖瓣超声随访 |
| 文档解析 | MinerU 全链路接入 | 支持病理免疫组化（Ki-67%、SSTR2）、68Ga-DOTATATE PET/CT、CgA/24h 尿 5-HIAA 化验单与心脏超声报告上传、解析与入库 |
| 临床研究快照 | `research/gep-net/` 真实快照 | 2026-11-27 实测采集 73 条记录（43 条标题直接相关），启用严格模式 `check-trial-snapshot.mjs` |
| 品牌名称 | 小肠肽宝 GepNetPal | 对应包名 `@xyb-community/gep-net-workbench`（罕见病 #31） |
| 布局模式 | `business-first`（65% / 35%） | 保留原位 AI 协作面板与 14 项自定义面板契约 |

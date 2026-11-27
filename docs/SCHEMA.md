# 小肠肽宝（GepNetPal）· 数据库 Schema 说明（M3）

本工作台使用 Node 22 原生 `node:sqlite` 本地单文件数据库，初始 DDL 位于 [`schema/0001_initial.sql`](../schema/0001_initial.sql)（镜像 [`schema/schema.sql`](../schema/schema.sql)），共 **17 张核心事实与流程表**。

## 核心红线

- **零判读列**：全表全列禁止任何诊断、分期、分级结论、危险度、疗效或入组资格判读列（如 `diagnosis`、`risk_level`、`eligible`、`prognosis` 等）。
- **WHO 分级与 SSTR 仅记原文事实**：`pathology_workups` 表通过 `primary_site`、`who_tier`（如 `WHO G2` 原文摘录）、`ki67_index`（如 `Ki-67 8%`）、`sstr_status`（如 `SSTR2 强阳性 / 68Ga-DOTATATE 高摄取`）、`functional_type`（如 `无功能性` / `类癌综合征`）记录原始病理与核医学报告摘录。
- **读时安全提示不落库**：CgA 采血前 PPI 假阳性干扰提示、PRRT 前长效 SSA ≥4 周洗脱窗提示、类癌危象预防与右心瓣膜随访提示均在展示层实时计算，绝不落库为判读列。

## 17 张表清单

1. `subjects` — 多档案主表（`is_demo` 区分合成演示档案与用户自建真实档案 `is_demo = 0`）
2. `profile_facts` — 已确认结构化建档事实（仅 `confirmed = 1` 参与临床研究展示层字段对照）
3. `metric_groups` — 指标分组目录（生物标志物、类癌症状离散追踪、PRRT/脏器与靶病灶安全监测）
4. `metric_defs` — 指标定义（含 `chart_mode`: `'line'` 数值曲线 / `'dots'` 潮红腹泻离散点）
5. `lab_results` — 检验与症状记录（含 `ppi_note` 用于 CgA 采血前 PPI 暴露标注与 `is_private` 隐私标记）
6. `pathology_workups` — 病理分级、Ki-67、SSTR 核医学与心脏超声建档台账
7. `treatments` — SSA（兰瑞肽/奥曲肽）、靶向（索凡替尼/依维莫司/舒尼替尼）、`177Lu-DOTATATE` PRRT 与手术泳道记录
8. `questions` — 就诊待问医生清单（支持 `is_private` 隐私隔离）
9. `hospitals` — 就诊医院与 MDT 科室通讯录
10. `reports` — 报告索引清单
11. `docs` — 本机原件文档路径登记
12. `mind_entries` — 随访手记与照护感受（支持 `is_private = 1` 不进 AI 草稿）
13. `saved_trials` — 收藏的临床研究登记号与跟进状态
14. `app_setting` — 工作台设置键值表（含持久化本机 `data_dir`）
15. `import_batches` — MinerU 导入批次表
16. `import_candidates` — MinerU 解析候选表（`in_use = 0` 核对前不入事实层）
17. `import_conflicts` — 同档案同指标同日同值重复冲突日志

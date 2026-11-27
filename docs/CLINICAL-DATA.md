# 临床数据与指标参考（CLINICAL-DATA）

## 一、8 项核心监测指标

| 指标名称 | 代码 | 单位 | 参考区间 | 绘制模式 | 临床监测意义与核对要点 |
| --- | --- | --- | --- | --- | --- |
| 嗜铬粒蛋白 A | `cga` | ng/mL | `≤100` | 连续曲线 | GEP-NET 常用循环生物标志物；**重要核对：质子泵抑制剂（PPI，如奥美拉唑等）、肾功能不全或慢性萎缩性胃炎可致显著假阳性升高，需停 PPI ≥2 周后复核** |
| 24h 尿 5-HIAA | `u5hiaa` | mg/24h | `2.0–9.0` | 连续曲线 | 五羟色胺主要代谢产物，反映中肠 NET / 类癌综合征激素负荷并与类癌心脏病风险相关；**采集前 48–72h 需禁食香蕉、菠萝、核桃、番茄、牛油果等富含色胺食物** |
| 神经元特异性烯醇化酶 | `nse` | ng/mL | `≤16.3` | 连续曲线 | 常见于高增殖 NET G2/G3 或神经内分泌癌（NEC）的补充血清标志物，辅助追踪去分化或高增殖病灶负荷 |
| Ki-67 增殖指数 | `ki67` | % | `<3 (G1) / 3–20 (G2) / >20 (G3)` | 连续曲线 | WHO 分级核心指标（G1 `<3%`、G2 `3%–20%`、G3 `>20%`）；病程中多点穿刺或二次活检可出现分级演进（Grade progression） |
| 68Ga-DOTATATE SUVmax | `sstr_suvmax` | SUV | `>肝本底 (Krenning ≥3)` | 连续曲线 | 反映病灶生长抑素受体（SSTR2）表达密度，为 SSA 与 `177Lu-DOTATATE` PRRT 筛选核心依据；**显像前需核对长效 SSA 3–4 周洗脱窗** |
| 肝靶病灶长径总和 | `liver_burden_mm` | mm | `0 (按 RECIST 1.1 基线对照)` | 连续曲线 | 肝脏是 GEP-NET 最常见转移靶器官，按 RECIST 1.1 追踪肝脏代表性靶病灶长径总和变化 |
| 每日皮肤潮红次数 | `flushing_daily` | 次/日 | `0` | 离散圆点 (`dots`) | 类癌综合征核心症状（头面部及上胸阵发性红斑发热），离散记录每日发作次数以评估 SSA / PRRT 症状控制效果 |
| 每日水样腹泻次数 | `diarrhea_daily` | 次/日 | `0–1` | 离散圆点 (`dots`) | 类癌综合征/胃泌素瘤常见分泌性腹泻，离散记录每日排便次数，辅助鉴别五羟色胺过量、胆汁酸吸收不良或胰腺外分泌不足 |

## 二、病理分级、解剖分型与功能综合征基线要素
- **WHO 分级（2019/2022 WHO 第 5 版）**：
  - `NET G1`：分化良好，有丝分裂象 `< 2 / 2 mm²` 且 `Ki-67 < 3%`
  - `NET G2`：分化良好，有丝分裂象 `2–20 / 2 mm²` 或 `Ki-67 3%–20%`
  - `NET G3`：分化良好，有丝分裂象 `> 20 / 2 mm²` 或 `Ki-67 > 20%`（常为 21%–55%，保留器官样结构与 SSTR 表达，区别于 NEC）
  - `NEC`（神经内分泌癌）：分化差（小细胞型或大细胞型），`Ki-67` 常 `> 55%`，常伴 `TP53` / `RB1` 失活
- **原发部位分型**：胰腺神经内分泌肿瘤（`pNET`）vs 胃肠道神经内分泌肿瘤（`GI-NET`：空回肠/中肠、直肠、胃、十二指肠、阑尾、结肠）。
- **功能性激素综合征**：无功能性 NET（Non-functional）vs 功能性 NET（类癌综合征 Carcinoid Syndrome、胰岛素瘤 Insulinoma、胃泌素瘤 Gastrinoma / ZES、VIP 瘤、胰高血糖素瘤）。
- **双安全红线临床核对清单**：
  1. **68Ga-DOTATATE PET/CT 及 PRRT 前长效 SSA 洗脱窗**：长效奥曲肽微球 / 兰瑞肽缓释凝胶末次给药后间隔 3–4 周（排在下一针给药前），短效皮下/静脉奥曲肽停药 `≥ 24h`。
  2. **围术期/PRRT 类癌危象防范与每年心脏超声三尖瓣评估**：手术、麻醉、肝脏 TAE/TACE 介入或 PRRT 前备短效奥曲肽预防类癌危象；类癌综合征或高 24h 尿 5-HIAA 患者每 6–12 个月复查心脏超声（重点评估三尖瓣反流 TR 与肺动脉瓣反流/狭窄）及 NT-proBNP。

## 三、2026 临床研究快照实测统计（`research/gep-net/`）
- **采集脚本**：`scripts/fetch-gep-net-trials-2026.mjs`
- **快照日期**：`2026-11-27`
- **检索词覆盖**：`gastroenteropancreatic neuroendocrine OR GEP-NET OR 177Lu-DOTATATE`、`gastroenteropancreatic neuroendocrine tumor`、`pancreatic neuroendocrine tumor OR midgut neuroendocrine`、`177Lu-DOTATATE OR surufatinib OR everolimus OR lanreotide neuroendocrine`、`胃肠胰神经内分泌肿瘤`
- **实测结果**：去重合并后共 **73 条** 真实临床研究记录（`trials-2026.jsonl` & `gep_net_trials_2026.sqlite`），其中标题直接命中 GEP-NET / PRRT / 靶向核心词 **43 条**；所有记录均标注 `登记状态，未核实`。

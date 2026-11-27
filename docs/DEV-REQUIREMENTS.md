# 开发需求基线（DEV-REQUIREMENTS）

## 一、服务对象与病程范围
- **服务主体**：胃肠胰神经内分泌肿瘤（GEP-NET · 罕见病 #31）患者及照护者。
- **覆盖病程**：WHO 病理分级（NET G1/G2/G3 与精确 Ki-67%、vs NEC）、原发部位（胰腺 pNET vs 小肠/回肠/直肠/胃 GI-NET）、功能性激素综合征（类癌综合征/胰岛素瘤/胃泌素瘤）与 68Ga-DOTATATE PET/CT SSTR 表达建档 → CgA（显性标注 PPI 假阳性干扰）/ 24h 尿 5-HIAA / NSE 与每日潮红、水样腹泻离散计数双轨监测 → 长效 SSA（兰瑞肽/奥曲肽）、靶向药物（索凡替尼/依维莫司）与 `177Lu-DOTATATE` PRRT 治疗泳道及类癌心脏病长期随访。

## 二、医学安全双红线
1. **68Ga-DOTATATE PET/CT 前长效 SSA 洗脱窗核对**：在概览提醒、指标卡背面、治疗折叠卡及就诊准备中显性提示长效 SSA（每 4 周注射）与 68Ga-DOTATATE PET/CT 及 `177Lu-DOTATATE` PRRT 之间的 3–4 周受体洗脱窗核对（短效奥曲肽需停用 ≥24h），防止竞争性结合导致假阴性或降低核素靶向摄取。
2. **围术期/PRRT 类癌危象防范与每年心脏超声三尖瓣评估**：显性提示功能性 NET / 类癌综合征患者在外科手术、麻醉、肝脏介入（TAE/TACE）或 PRRT 期间需备好短效奥曲肽防范类癌危象（严重血压波动/低血压休克、支气管痉挛）；并提醒每 6–12 个月定期复查经胸心脏超声（重点评估三尖瓣与肺动脉瓣反流）与 NT-proBNP，早期识别类癌心脏病（Hedinger 综合征）。

## 三、工程硬约束
- **布局与面板契约**：`business-first`（`businessWidth: 0.65`, `customFrame: true`），`lib/layout.js` 为唯一参数源；`src/client.js` 完整实现 14 项自定义 AI 面板契约。
- **数据模型**：17 张核心业务表零判读列（无 `diagnosis` / `risk_level` / `eligible`），受 `schema/freeze-contract.md` SHA-256 冻结保护。
- **视觉硬要求**：`.flip-front` / `.flip-back` 显式声明 `backface-visibility: hidden`；一图秀 `padR >= 168` 且取消末端标签过短截断，潮红/腹泻等离散指标使用 `chartMode: 'dots'`，顶部独立治疗泳道错行排布且开关泳道不改 `path[d]` 坐标；健康志愿者/预防性疫苗临床试验硬性排除 `pct: 0, tier: '硬性条件不满足'`。
- **MinerU 全链路**：支持病理免疫组化、68Ga-DOTATATE PET/CT、CgA/24h 尿 5-HIAA 化验单与心脏超声报告上传解析，具备 0600 落盘、32MB 413 体积守卫及候选与冲突处理。
- **门禁对齐**：`package.json` 的 `check` 首两项为 `node scripts/check-frontend-syntax.mjs . && node scripts/check-css-classes.mjs .`，去掉 `check-trial-snapshot.mjs` 的 `--if-present`，全量门禁、单测与 `audit` 全绿。

## 四、默认确认基线
详见 [DEV-REQUIREMENTS-2026-11-27.md](DEV-REQUIREMENTS-2026-11-27.md)。

# 高价值测试与人工走查记录（HVT-REVIEW）

- **产品形态**：DSH Desktop `business-first` 插件工作台（`customFrame: true`, `businessWidth: 0.65`）
- **品牌与病种**：小肠肽宝 GepNetPal · 胃肠胰神经内分泌肿瘤（GEP-NET · 罕见病 #31）
- **视觉与交互基线**：家族两栏布局、暖心医疗配色、3D 翻转指标卡（显式 `backface-visibility: hidden`）、一图秀单调三次平滑曲线与离散点（`chartMode: 'dots'`、`padR >= 168` 无截断）、32 号折叠卡、整页四段疾病概要。

## HVT 关键验证项
1. **双安全红线可达性**：首屏概览、CgA/5-HIAA/SUVmax 指标卡背板与治疗折叠卡均清晰展示「**68Ga-DOTATATE PET/CT 前长效 SSA 洗脱窗核对**」与「**围术期/PRRT 类癌危象防范与每年心脏超声三尖瓣评估**」，且 CgA 指标显著标注 **PPI 假阳性干扰**。
2. **一图秀稳定性与离散计数展示**：潮红与腹泻采用 `chartMode: 'dots'` 离散点渲染；右侧 `padR >= 168` 保证末点标签零截断；切换顶部治疗泳道（兰瑞肽/奥曲肽 SSA、索凡替尼、依维莫司、`177Lu-DOTATATE` PRRT）显隐时，下方指标曲线 `path[d]` 坐标保持绝对不变。
3. **临床试验快照与硬性排除**：`research/gep-net/` 73 条真实快照通过 `check-trial-snapshot.mjs` 严格模式校验；健康志愿者/预防性疫苗研究硬性排除为 `pct: 0, tier: '硬性条件不满足'`。
4. **跨病种词表清零**：`check-derivative-leftovers.mjs` 扫描全仓 0 命中。
5. **端到端闭环**：从双档案（`gep-a` / `gep-b`）切换与新建、MinerU 资料解析（0600 落盘 + 32MB 413 守卫）、临床试验匹配到 14 项 AI 面板交互全流程在浏览器探针与单测中可复现验证。

# 小肠肽宝工作台 · 胃肠胰神经内分泌肿瘤

胃肠胰神经内分泌肿瘤（GEP-NET · 罕见病 #31）患者与照护者工作台：WHO G1/G2/G3与Ki-67建档、CgA/5-HIAA与潮红腹泻离散追踪、SSA/PRRT治疗泳道与临床研究匹配

这是接入骨架，尚未实现真实业务。初始化后先将 [项目设计提示词](docs/DESIGN-PROMPT.md) 交给当前Agent；它应展示实际路径并以已有用户/场景/流程素材对齐设计者、研究与取舍原则。癌种项目另有 [完整专用提示词](prompts/NEW-CANCER-WORKBENCH.md)。需求见 [BRIEF](docs/BRIEF.md)，规格见 [SPEC](docs/SPEC.md)，任务见 [TASKS](docs/TASKS.md)；先读 [AGENTS](AGENTS.md)。CLI输出交接与首问，实际对话由Agent接续。

## 疾病概要

### 定义

胃肠胰神经内分泌肿瘤（Gastroenteropancreatic Neuroendocrine Neoplasms, GEP-NEN / GEP-NET，罕见病 #31）是一组起源于胃肠道（胃、十二指肠、空回肠、阑尾、结直肠）及胰腺肽能神经元和神经内分泌细胞的异质性罕见肿瘤。根据 **WHO 消化系统肿瘤分类（第 5 版）**，分化良好的胃肠胰神经内分泌肿瘤（**GEP-NET**）按有丝分裂象计数（每 2 mm²）与 **Ki-67 增殖指数** 分为三级：**NET G1**（有丝分裂象 < 2 且 Ki-67 < 3%）、**NET G2**（有丝分裂象 2–20 或 Ki-67 3%–20%）和 **NET G3**（形态分化良好，但有丝分裂象 > 20 或 Ki-67 > 20%）；而形态分化差的高级别肿瘤归为**神经内分泌癌（NEC，含小细胞型与大细胞型，Ki-67 通常 > 55%）** 或混合性神经内分泌-非神经内分泌肿瘤（MiNEN），NET G3 与 NEC 在生物学行为、生长抑素受体（SSTR）表达及系统治疗反应上存在本质差异。按原发解剖部位可分为**胰腺神经内分泌肿瘤（pNET）** 与**胃肠道神经内分泌肿瘤（GI-NET，含中肠/空回肠、直肠、胃等）**；按是否存在激素过量分泌所致临床症状分为**无功能性 NET**（约占 60%–80%）与**功能性 NET**，后者包括五羟色胺等活性物质分泌所致的**类癌综合征（Carcinoid Syndrome，典型表现为阵发性皮肤潮红、分泌性水样腹泻及类癌心脏病）**、**胰岛素瘤（Insulinoma，反复低血糖发作）**、**胃泌素瘤（Gastrinoma / Zollinger-Ellison 综合征，难治性消化性溃疡与腹泻）**、胰高血糖素瘤及 VIP 瘤等。

### 医学资料规范和指南情况

国际与国内核心循证指南涵盖 **NCCN《神经内分泌与肾上腺肿瘤临床实践指南》（NCCN Guidelines: Neuroendocrine and Adrenal Tumors）**、**欧洲神经内分泌肿瘤学会（ENETS）器官分层共识指南**、**欧洲肿瘤内科学会（ESMO）胃肠胰神经内分泌肿瘤临床实践指南**、**Orphanet 罕见病档案（ORPHA:100093 / Gastroenteropancreatic Neuroendocrine Neoplasm）**、**FDA 177Lu-DOTATATE（Lutathera）与生长抑素类似物官方说明书**，以及《中国临床肿瘤学会（CSCO）神经内分泌肿瘤诊疗指南》。规范化建档需完整记录：原发部位（胰腺 pNET vs 小肠/直肠/胃 GI-NET）、WHO 病理分级（NET G1 / G2 / G3 vs NEC）与精确 **Ki-67 百分比（%）**、免疫组化神经内分泌标志物（Syn、CgA、INSM1）与生长抑素受体 **SSTR2** 表达、功能状态及激素综合征分类、**68Ga-DOTATATE（或 68Ga-DOTATOC / 68Ga-DOTANOC）SSTR PET/CT**（Krenning 评分与最大摄取值 SUVmax）与 **18F-FDG PET/CT** 双示踪互补显像（尤其针对 G2 高值、NET G3 及 NEC 评估异质性）、肝脏等转移负荷，以及血清**嗜铬粒蛋白 A（CgA，必须同步核对并标注质子泵抑制剂 PPI、肾功能不全或萎缩性胃炎导致的假阳性升高干扰）**、**24 小时尿 5-羟吲哚乙酸（24h 尿 5-HIAA，采集前 48–72 小时需禁食香蕉、菠萝、核桃、牛油果、茄子、番茄等富含色胺/五羟色胺食物及干扰药物）**、**神经元特异性烯醇化酶（NSE）** 及每日**皮肤潮红次数**、**水样腹泻次数**的离散节点记录。

### 目前治疗全景概要

GEP-NET 的治疗高度依赖病理分级（G1/G2/G3 vs NEC）、原发部位（pNET vs GI-NET）、SSTR 表达状态、肝转移负荷及功能性激素症状控制需求：**根治性或减瘤外科手术**（及肝动脉栓塞 TAE/TACE、射频消融等肝脏局部治疗）是局限期及部分可切除转移性病灶的基础手段；**长效生长抑素类似物（SSA，如醋酸奥曲肽微球 Octreotide LAR、醋酸兰瑞肽缓释凝胶 Lanreotide Autogel）** 既是控制类癌综合征等激素过量分泌症状的基石，也经 PROMID 与 CLARINET 研究证实对 SSTR 阳性、增殖相对缓慢的 G1/G2 GEP-NET 具有明确抗肿瘤增殖作用；对于进展期分化良好 NET，系统靶向与核素治疗包括多靶点酪氨酸激酶抑制剂**索凡替尼（Surufatinib，SANET-p 与 SANET-ep 证实覆盖胰腺与非胰腺 NET）**、mTOR 抑制剂**依维莫司（Everolimus，RADIANT 系列）**、**舒尼替尼（Sunitinib，用于 pNET）**、**卡替拉肽/替莫唑胺方案（CAPTEM，常用于 pNET 及 NET G3）**，以及针对 SSTR 强阳性进展期患者的**肽受体放射性核素治疗（PRRT，177Lu-DOTATATE，NETTER-1 与 NETTER-2 研究，给药时需同步输注赖氨酸/精氨酸氨基酸溶液进行肾脏辐射防护）**。临床全程管理必须严守**两大安全红线**：（1）**68Ga-DOTATATE PET/CT 显像与 PRRT 前长效 SSA 洗脱窗核对**：长效 SSA（每 4 周注射 1 次）与放射性标记生长抑素类似物存在竞争性受体结合，行 68Ga-SSTR PET/CT 检查或 177Lu-DOTATATE PRRT 给药前通常需排期在长效 SSA 末次注射后 **3–4 周（或下一针注射前夕）**，若因重度类癌综合征需用短效奥曲肽过渡，也须在显像/PRRT 前停用 **24 小时以上**，避免竞争性阻断导致假阴性或降低肿瘤摄取；（2）**围术期/介入/PRRT 类癌危象防范与每年心脏超声三尖瓣评估**：功能性中肠 NET / 类癌综合征患者在外科麻醉、肝脏介入（TAE/TACE）或 PRRT 照射诱发肿瘤溶解时，可能突发儿茶酚胺与五羟色胺风暴即**类癌危象（Carcinoid Crisis，表现为严重血压剧烈波动/顽固性低血压、支气管痉挛与心动过速）**，必须预先备好并规范使用静脉短效奥曲肽保护；同时，长期高水平五羟色胺经肝静脉回流可导致右心内膜纤维化即**类癌心脏病（Carcinoid Heart Disease / Hedinger 综合征，典型累及三尖瓣与肺动脉瓣导致重度三尖瓣反流与右心衰）**，所有类癌综合征或 24h 尿 5-HIAA 显著升高的患者必须定期监测 NT-proBNP 并**每 6–12 个月复查经胸心脏超声（重点核对三尖瓣与肺动脉瓣形态及反流分级）**。

### 发展趋势

近年 GEP-NET 领域的客观登记与指南演进呈现三大已登记事实方向：第一，**PRRT 向一线及高增殖人群拓展**：2024 年公布的 III 期 NETTER-2 研究已登记针对高增殖 G2（Ki-67 ≥ 10%）及 G3（Ki-67 ≤ 55%）初治晚期 GEP-NET 采用一线 177Lu-DOTATATE 联合长效奥曲肽对比高剂量奥曲肽的注册临床数据，ENETS 与 NCCN 指南已更新高增殖 G2/G3 SSTR 阳性患者的核素诊疗分层；第二，**靶向 α 核素治疗（TAT）与 SSTR 拮抗剂核素临床试验登记增加**：在 ClinicalTrials.gov 等全球注册库中，以 **225Ac-DOTATATE（RYZ101，ACTION-1 研究）**、**212Pb-DOTAMTATE** 为代表的 α 粒子发射体 PRRT，以及标记生长抑素受体拮抗剂（如 177Lu-satoreotide tetraxetan）和靶向 DLL3 / SSTR2 的双特异性抗体/ADC 研究已进入多项 II/III 期临床试验登记；第三，**多靶点 TKI 与 PRRT/免疫联合及数字化症状追踪标准化**：卡博替尼（Cabozantinib，CABINET III 期研究已登记胰腺与非胰腺 NET 数据）、索凡替尼联合方案，以及将每日潮红/腹泻离散计数、PPI 干扰标注与 SSA 洗脱窗日历纳入结构化患者报告结局（ePRO）的管理工具已在国内外多中心随访登记中广泛采用。

## 开发顺序

先共创SPEC和候选数据关系，再交付HTML交互工作台；由用户确认对应版本/模块后，复核SCHEMA/API并实现生产功能。确认记录见docs/PROTOTYPE-REVIEW.md；模型不依赖前端Tab/流程。模板骨架不是业务已确认。

## 当前能力

- 一个 DSH 工作台注册、认证的健康接口、版本展示与标准/大字切换。
- 已明确选择布局：business-first。business-first 使用 customFrame；模板不创建会话或复制聊天。需要 AI 协助时按官方合同接入原生 conversation 和会话管理。
- 无业务数据库、无演示患者、无真实密钥；所有业务页按确认 spec 逐项实现。

## 开发与本地验收

需要 Node.js 22+、Git、包管理器和可用 DSH Desktop；采用 SQLite 时另核验 node:sqlite 版本条件。宿主 peers 的范围仅是模板基线，请与目标 Desktop 实际依赖核对。

```bash
npm install
npm run check
npm run pack:check
npm pack
```

`npm run check` 只保证"能装"（语法 + 装包合同），第一天就该是绿的。`npm run audit` 管"还是不是家族里的一员"：版本三处一致、`lib/layout.js` 面板参数单一来源、检查链完整、文档与密钥卫生，**只看代码与文件，不看文档自述**。新项目刚生成时 audit 必然有 fail，那是待办清单；交付/发布前必须清零，存在 fail 不得发布（`npm run release:check` 一次跑完两者）。

跑的时间点：**每次改完**跑 `check`；**G2 原型确认后、写业务代码前**先跑一次 `audit`（这时缺的多是 `lib/layout.js`、`VERSION` 这类结构，越早补越便宜）；**交付/装机前**必须跑 `release:check`；**发布或投稿前**把 `npm run audit --json` 的 `xx/xx 通过 · N 失败 · M 待人工` 抄进 `docs/RELEASE.md` 的「家族一致性」一行。`✗` 是结构缺口（补齐，或在 `docs/DEV-REQUIREMENTS-<日期>.md` 写明偏离理由并由用户确认），`!` 是需人工判断的项（逐条给「已人工确认 / 确实没有」）。

`npm install` 可能按 npm 策略解析 peer；勿为消警告重复打包宿主 runtime。客户端本身是单文件；引入 TS/组件库后需添加构建步骤并保留单文件导出。

本地安装入口以当前 Desktop/CLI 帮助为准。安装后按 [docs/06-VALIDATION-AND-RELEASE.md](docs/06-VALIDATION-AND-RELEASE.md) 与官方自测完成真实 UI 验收，并填写 [docs/ACCEPTANCE.md](docs/ACCEPTANCE.md)。静态检查不代表已加载。

Logo 来源与使用限制见 assets/README.md。许可证、作者、仓库/发布策略由本项目维护者确认后填写；模板默认为 private/UNLICENSED。

感谢小x宝社区、DataElement 社区，以及 sam / hhx / 繁华的 ❤️ 贡献。

初始化来源记录见 `.dsh-wb-starter.json`。更新社区脚手架不会覆盖本项目；需要升级时先用相同确认配置在临时目录生成，再审阅差异。CLI 用法见 [docs/CLI-GIT.md](docs/CLI-GIT.md)。

## HTML先行与数据演进

业务开发前先交付HTML交互工作台原型、实际预览并由用户确认版本/hash和范围。数据设计先区分领域事实、流程状态和页面读模型，走查前端/流程变化、兼容与迁移；原型对象不直接作为表。见[规范](docs/14-HTML-AND-DATA-CONTRACT.md)。

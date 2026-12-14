/* 小肠肽宝（GepNetPal）中英文双语切换支持（Pilot #1 · Oncology Track） */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'wb_lang_gep_net';

  function normalizeLang(raw) {
    var s = String(raw || '').toLowerCase();
    if (s.indexOf('en') === 0) return 'en';
    return 'zh-CN';
  }

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(global.location.search || '');
      var q = params.get('lang');
      if (q) return normalizeLang(q);
    } catch (_) {}
    try {
      var saved = global.localStorage.getItem(STORAGE_KEY);
      if (saved) return normalizeLang(saved);
    } catch (_) {}
    return 'zh-CN';
  }

  var currentLang = detectInitialLang();

  /* 精确短语词典（覆盖壳层、导航、看板、8 个模块、指标、一图秀、治疗泳道、临床研究、照护日记、设置、疾病概要、详情页与演示数据） */
  var DICT = {
    // 壳层与通用短语
    '小肠肽宝（GepNetPal）· 胃肠胰神经内分泌肿瘤工作台': 'GepNetPal · GEP-NET Patient Workbench',
    '小肠肽宝（GepNetPal）· 胃肠胰神经内分泌肿瘤（GEP-NET · 罕见病 #31）患者信息整理工具 · 不替代医生诊治': 'GepNetPal · GEP-NET (Rare Disease #31) Patient Record Organizer · Not a substitute for clinical care',
    '小肠肽宝 GepNetPal · 交互原型': 'GepNetPal · Interactive Prototype',
    '小肠肽宝业务导航': 'GepNetPal Navigation',
    '主导航': 'Main Navigation',
    '跳到主要内容': 'Skip to main content',
    '切换大字': 'Toggle large font',
    '查看版本号': 'View version',
    '疾病概要：定义、医学资料与指南情况、治疗全景、发展趋势': 'Disease Primer: Definition, Guidelines & Evidence, Treatment Landscape, Trends',
    '疾病概要：定义 · 指南 · 治疗全景 · 趋势': 'Disease Primer: Definition · Guidelines · Treatments · Trends',
    '肽': 'GP',
    '陈': 'C',
    '林': 'L',
    '张': 'Z',
    '患': 'P',
    '模拟资料': 'Synthetic Demo Data',
    '演示模式 · 未挂载': 'Demo Mode · Unmounted',
    '演示模式（只读演示，未挂本机目录）': 'Demo Mode (Read-only, no local data dir)',
    '未挂载（演示内存模式）': 'Unmounted (In-memory Demo Mode)',
    '小肠肽宝': 'GepNetPal',
    'GepNetPal · 胃肠胰神经内分泌肿瘤': 'GepNetPal · GEP-NET Workbench',
    '小肠肽宝工作台': 'GepNetPal Workbench',
    '小 X 宝家族 · 罕见病 #31': 'xtra-care Family · Rare Disease #31',
    '守住 CgA/PPI 干扰核对、PRRT 前长效 SSA 洗脱与类癌危象预防红线。': 'Guardrails: CgA/PPI interference check, long-acting SSA washout before PRRT, and carcinoid crisis prevention.',
    '使用指南与说明 ↗': 'User Guide & Notes ↗',
    '资料目录': 'Data Dir',
    '未挂载': 'Unmounted',
    '已挂载': 'Mounted',
    '已连接': 'Connected',
    '设置': 'Settings',
    '已激活': 'Active',
    '本机 SQLite 已连接': 'Local SQLite connected',
    '演示模式': 'Demo Mode',
    '目录': 'Dir',
    '大字 Aa': 'Large Aa',
    'AI 对话': 'AI Chat',
    '切换或新建档案': 'Switch or create profile',
    '切换或新建患者档案': 'Switch or Create Patient Profile',
    '切换档案': 'Switch Profile',
    '关闭': 'Close',
    '当前档案': 'Active',
    '切换': 'Switch',
    '查看': 'View',
    '保存': 'Save',
    '取消': 'Cancel',
    '返回': 'Back',
    '← 返回': '← Back',
    '返回工作台': 'Back to Workbench',
    '主页': 'Home',
    '详情': 'Details',
    '未命名页': 'Untitled Page',
    '未命名': 'Untitled',
    '未命名材料': 'Untitled Document',
    '网络请求失败': 'Network request failed',
    '模拟示例': 'Demo Profile',
    '自建档案': 'User Profile',
    '自建真实': 'User Record',
    '自建真实档案': 'User Record Profile',
    '档案': 'Profile',
    '关于小肠肽宝 GepNetPal': 'About GepNetPal',
    '<p>小肠肽宝（GepNetPal）是小 X 宝罕见病社区工作台家族成员，面向胃肠胰神经内分泌肿瘤（GEP-NET · 罕见病 #31）患者及照护者。</p><p class="muted">严格遵循第①层客观事实与第②层患者向解释边界，不输出诊断结论、危险度判定或入组资格承诺。</p>': 'GepNetPal is part of the xtra-care Rare Disease Workbench family, built for GEP-NET (Rare Disease #31) patients and caregivers. Strictly follows Layer-1 factual organization and Layer-2 plain-language boundaries—no diagnosis, risk adjudication, or trial eligibility promises.',
    '小肠肽宝（GepNetPal）是小 X 宝罕见病社区工作台家族成员，面向胃肠胰神经内分泌肿瘤（GEP-NET · 罕见病 #31）患者及照护者。': 'GepNetPal is part of the xtra-care Rare Disease Workbench family, built for GEP-NET (Rare Disease #31) patients and caregivers.',
    '严格遵循第①层客观事实与第②层患者向解释边界，不输出诊断结论、危险度判定或入组资格承诺。': 'Strictly follows Layer-1 factual organization and Layer-2 plain-language boundaries—no diagnosis, risk adjudication, or trial eligibility promises.',

    // 导航 8 模块
    '看板': 'Dashboard',
    '病理与 SSTR': 'Pathology & SSTR',
    '标志物与症状': 'Biomarkers & Symptoms',
    '一图秀': 'One-Chart Show',
    '治疗与心脏随访': 'Treatments & Heart',
    '临床研究': 'Clinical Trials',
    '照护与日记': 'Care & Diary',
    '报告与设置': 'Reports & Settings',

    // 看板与红线
    '演示模式：当前展示合成示例档案（gep-a / gep-b），仅作结构化事实梳理与就诊准备，不作肿瘤分级裁定、不替代临床医嘱。': 'Demo Mode: Showing synthetic profiles (gep-a / gep-b) for structured record organization and visit prep only—never tumor grading or medical advice.',
    '合成示例 · 只读演练': 'Synthetic Demo · Read-only',
    '标志物与症状卡': 'Biomarkers & Symptoms',
    '疾病概要（?）': 'Disease Primer (?)',
    '疾病概要 (?)': 'Disease Primer (?)',
    '疾病概要': 'Disease Primer',
    '病理与 SSTR 建档': 'Pathology & SSTR Records',
    '标志物与离散症状点': 'Markers & Discrete Symptoms',
    '近期行动提示': 'Recent Action Prompts',
    '最近报告与导入记录': 'Recent Reports & Imports',
    'GEP-NET 安全核对红线': 'GEP-NET Safety Redlines',
    '演示数据（合成示例）· 仅做第①层事实整理与第②层患者向解释 · 不替代神经内分泌肿瘤多学科（MDT）评估与医生诊治': 'Synthetic Demo Data · Layer-1 factual organization & Layer-2 plain-language summary only · Not a substitute for NET MDT clinical care',
    '合成示例档案 · 不可删改': 'Synthetic Demo · Read-only',
    '当前档案：陈女士（示例）· 目录：未挂载 · 演示模式': 'Active: Ms. Chen (Demo) · Dir: Unmounted · Demo Mode',
    '1. CgA 采血核对 PPI 假阳性干扰': '1. Check PPI false-positive interference before CgA draw',
    '2. PRRT 前长效 SSA 洗脱 ≥4 周': '2. Long-acting SSA washout ≥4 weeks before PRRT',
    '3. 术前备奥曲肽防类癌危象 + 定期心超': '3. Keep octreotide ready pre-op for carcinoid crisis + Echo',
    'CgA 采血前 14 天核对 PPI（质子泵抑制剂）使用史，避免奥美拉唑等引起 CgA 假性升高。': 'Verify 14-day PPI history prior to CgA blood draw to avoid false-positive elevation (e.g., omeprazole).',
    '每 28 天按期肌注兰瑞肽 120mg（并登记注射部位），若未来评估 PRRT 须提前规划长效 SSA ≥4 周洗脱窗。': 'Track IM Lanreotide 120 mg every 28 days (with injection site); plan ≥4-week SSA washout if PRRT is considered.',
    '索凡替尼 300mg QD 期间每周监测家庭血压与尿蛋白试纸，复诊携带肝增强 MRI 靶病灶测量对比。': 'Monitor home BP & urine protein dipstick weekly on Surufatinib 300 mg QD; bring contrast liver MRI measurements.',
    '胰尾穿刺病理与 SSTR2 免疫组化.pdf': 'Pancreatic Tail Biopsy & SSTR2 IHC.pdf',
    '68Ga-DOTATATE 与 18F-FDG 双 PET.pdf': '68Ga-DOTATATE & 18F-FDG Dual PET.pdf',
    '2026-11 复查 CgA/NSE/血常规/肾功.pdf': '2026-11 Follow-up CgA/NSE/CBC/Renal.pdf',
    '病理报告': 'Pathology',
    '核医学显像': 'Nuclear Med',
    '检验报告': 'Lab Report',
    '心超报告': 'Echo Report',
    '核医学治疗': 'Nuclear Med Therapy',
    'WHO G1/G2/G3 · Ki-67 · 68Ga-DOTATATE': 'WHO G1/G2/G3 · Ki-67 · 68Ga-DOTATATE',
    'CgA / 5-HIAA / NSE / 潮红腹泻 / eGFR': 'CgA / 5-HIAA / NSE / Flushing & Diarrhea / eGFR',
    '潮红腹泻': 'Flushing / Diarrhea',
    '核心指标与翻转卡': 'Metrics & Flip Cards',
    '查看一图秀': 'Open One-Chart',
    '带入 AI 沟通草稿': 'Send to AI Draft',
    '带入 AI 对话草稿': 'Send to AI Draft',
    '病理与 SSTR 核对': 'Pathology & SSTR Checks',
    '标志物与离散症状': 'Markers & Discrete Symptoms',
    '待问医生清单': 'Questions for Doctor',
    '已自动排除私密日记 · 一键带入 AI': 'Private diary excluded · One-click AI draft',
    '近期行动提示与安全核对': 'Recent Action Prompts & Safety Checks',
    '最近报告与评估归档': 'Recent Reports & Archive',
    '材料名称': 'Document',
    '日期': 'Date',
    '类型': 'Type',
    '状态': 'Status',
    '操作': 'Action',
    '已整理': 'Organized',
    '已确认': 'Confirmed',
    '待确认': 'Pending',
    '已归档': 'Archived',
    '已记录': 'Recorded',

    // 患者档案
    '陈女士（示例）的资料': 'Ms. Chen (Demo) Profile',
    '陈女士（示例）': 'Ms. Chen (Demo)',
    '陈女士': 'Ms. Chen',
    '林先生（示例）的资料': 'Mr. Lin (Demo) Profile',
    '林先生（示例）': 'Mr. Lin (Demo)',
    '林先生': 'Mr. Lin',
    '周先生（示例）的资料': 'Mr. Zhou (Demo) Profile',
    '周先生（示例）': 'Mr. Zhou (Demo)',
    '胰腺无功能 NET · WHO G2 · Ki-67 8%': 'Pancreatic Non-Functional NET · WHO G2 · Ki-67 8%',
    '小肠肽宝 GepNetPal · 胃肠胰神经内分泌肿瘤（GEP-NET · 罕见病 #31）': 'GepNetPal · Gastroenteropancreatic Neuroendocrine Tumor (GEP-NET · Rare Disease #31)',
    'SSTR2 强阳性（+++）· 兰瑞肽 120mg Q4W + 索凡替尼 300mg QD 维持监测期': 'SSTR2 (+++) · Lanreotide 120mg Q4W + Surufatinib 300mg QD Maintenance',
    '68Ga-DOTATATE PET/CT 示胰尾原发灶及肝内病灶 Krenning 3–4 分高摄取，18F-FDG 低代谢': '68Ga-DOTATATE PET/CT shows Krenning 3–4 uptake in pancreatic tail & liver lesions; low 18F-FDG metabolism',
    '（无发作）': ' (no episodes)',
    '官方入口': 'Official Portal',
    '原件': 'Full Text',
    '已取得': 'Available',
    '对照样本': 'Control Sample',
    '中国 / 多中心': 'China / Multicenter',
    '中国': 'China',
    '胰腺无功能 NET G2 · 兰瑞肽+索凡替尼期': 'Pancreatic Non-Functional NET G2 · Lanreotide + Surufatinib',
    '回肠类癌综合征 · 177Lu-DOTATATE PRRT 随访期': 'Ileal Carcinoid Syndrome · 177Lu-DOTATATE PRRT Follow-up',
    '回肠 NET 伴类癌综合征 · WHO G2 · Ki-67 6%': 'Ileal NET with Carcinoid Syndrome · WHO G2 · Ki-67 6%',

    // Tab 2: 病理与 SSTR
    '新增病理分级、SSTR 核医学与心脏超声建档': 'Add Pathology Grading, SSTR Nuclear Imaging & Echo Record',
    '类别': 'Category',
    '类别：': 'Category: ',
    '病理与免疫组化': 'Pathology & IHC',
    '核医学功能显像': 'Nuclear Medicine Imaging',
    '影像纵向复查': 'Longitudinal Imaging Follow-up',
    '类癌心脏病超声': 'Carcinoid Heart Disease Echo',
    '检查项目': 'Procedure / Test',
    '例如：68Ga-DOTATATE PET/CT 或 经胸心超': 'e.g., 68Ga-DOTATATE PET/CT or TTE',
    '结果摘要（仅抄录报告原文）': 'Result Summary (verbatim from report only)',
    '填写 WHO G1/G2/G3、Ki-67%、SSTR2 或靶病灶原文': 'Enter verbatim WHO G1/G2/G3, Ki-67%, SSTR2, or target lesion text',
    '来源机构': 'Source Institution',
    '例如：三甲医院病理科/核医学科': 'e.g., Pathology / Nuclear Medicine Dept.',
    '本机录入': 'Local Entry',
    '保存建档记录': 'Save Record',
    'WHO 分级、SSTR 显像与右心随访台账': 'WHO Grading, SSTR Imaging & Right-Heart Follow-up Log',
    '项目': 'Item',
    '结果摘要': 'Result Summary',
    '来源': 'Source',
    '已保存建档记录': 'Record saved',

    // Tab 3: 标志物与症状（3D 翻转卡）
    '新增生物标志物、潮红/腹泻离散计数与脏器监测（写库闭环）': 'Add Biomarker, Flushing/Diarrhea Discrete Count & Organ Check',
    '新增 GEP-NET 指标与离散症状节点（写库闭环）': 'Add GEP-NET Biomarker or Discrete Symptom Point',
    '指标': 'Metric',
    '数值': 'Value',
    '检测机构 / 场景': 'Lab / Context',
    '本院检验科': 'Hospital Clinical Lab',
    '保存指标记录': 'Save Metric Record',
    '已保存指标记录': 'Metric record saved',
    '暂无记录': 'No records yet',
    '单点样本': 'Single Sample',
    '跨机构样本（不直接相减）': 'Cross-lab sample (do not subtract directly)',
    '参考：': 'Ref: ',
    '点击翻转查看核对要点与趋势 ↻': 'Click to flip for safety notes & trend ↻',
    '点击翻转查看安全核对与趋势 ↻': 'Click to flip for safety check & trend ↻',
    '再次点击翻回正面 ↺': 'Click again to flip back ↺',
    '显著升高 · 关注心超': 'Markedly Elevated · Check Echo',
    '轻度升高': 'Mildly Elevated',
    'eGFR<60 · PRRT 肾功核对': 'eGFR<60 · PRRT Renal Check',
    '肾功稳定': 'Renal Function Stable',
    'PLT<75 · PRRT 骨髓核对': 'PLT<75 · PRRT Marrow Check',
    '轻度偏低': 'Mildly Low',
    '稳定': 'Stable',
    'TRV≥2.8 · 心内科复核': 'TRV≥2.8 · Cardiology Review',
    '瓣膜随访平稳': 'Valve Follow-up Stable',
    '发作偏频（离散点）': 'Frequent Episodes (Dots)',
    '离散记录': 'Discrete Record',
    '参考内': 'Within Ref',
    '客观追踪': 'Objective Track',
    '高于参考 · 核对 PPI 干扰': 'Above Ref · Check PPI',
    '嗜铬粒蛋白 A（CgA）': 'Chromogranin A (CgA)',
    '血清嗜铬粒蛋白 A (CgA)': 'Serum Chromogranin A (CgA)',
    '嗜铬粒蛋白 A (CgA)': 'Chromogranin A (CgA)',
    '24h 尿 5-HIAA': '24h Urine 5-HIAA',
    '24h 尿 5-羟吲哚乙酸 (5-HIAA)': '24h Urine 5-HIAA',
    '神经元特异性烯醇化酶（NSE）': 'Neuron-Specific Enolase (NSE)',
    '神经元特异性烯醇化酶 (NSE)': 'Neuron-Specific Enolase (NSE)',
    '肝最大靶病灶径（增强 CT/MRI）': 'Largest Liver Target Lesion (Contrast CT/MRI)',
    '最大肝转移灶径': 'Largest Liver Lesion Diameter',
    '每日面部潮红发作次数': 'Daily Facial Flushing Episodes',
    '每日潮红发作次数': 'Daily Flushing Episodes',
    '每日分泌性腹泻次数': 'Daily Secretory Diarrhea Episodes',
    '每日腹泻排便次数': 'Daily Diarrhea Frequency',
    '估算肾小球滤过率（eGFR）': 'Estimated GFR (eGFR)',
    '血小板计数（PLT）': 'Platelet Count (PLT)',
    '三尖瓣反流峰值流速（TRV）': 'Tricuspid Regurgitation Peak Velocity (TRV)',
    'Ki-67 增殖指数': 'Ki-67 Proliferation Index',
    '血清肌酐 (SCr)': 'Serum Creatinine (SCr)',
    '神经内分泌标志物与肿瘤负荷': 'Neuroendocrine Biomarkers & Tumor Burden',
    'CgA（务必核对 PPI 质子泵抑制剂假阳性干扰）、24h 尿 5-HIAA、NSE、肝最大靶病灶径与 Ki-67 增殖指数': 'CgA (verify PPI false-positive interference), 24h urine 5-HIAA, NSE, largest liver target lesion, and Ki-67 index',
    '类癌综合征离散症状追踪（离散点模式）': 'Carcinoid Syndrome Discrete Symptom Tracking (Dots Mode)',
    '面部潮红与分泌性腹泻每日离散发作次数（一图秀使用 chartMode: "dots" 离散点展示，不强行连线）': 'Daily discrete episodes of facial flushing and secretory diarrhea (rendered as unconnected dots in One-Chart)',
    'PRRT 骨髓肾脏与类癌心脏病安全监测': 'PRRT Marrow/Renal & Carcinoid Heart Safety Monitoring',
    '177Lu-DOTATATE PRRT 期间 eGFR/血小板骨髓毒性追踪，以及右心三尖瓣反流流速与 NT-proBNP 心脏随访': 'eGFR & platelet tracking during 177Lu-DOTATATE PRRT, plus tricuspid regurgitation velocity (TRV) & NT-proBNP heart follow-up',

    // Tab 4: 一图秀
    '一图秀 · 生物标志物、靶病灶与潮红/腹泻离散点归一化时间轴': 'One-Chart · Normalized Biomarkers, Target Lesions & Discrete Symptoms',
    '每条数值曲线按全期 min/max 独立归一化；潮红/腹泻采用离散点模式（chartMode: dots）不强行连线；右侧留白充足（padR=176）完整展示末端读数；开关顶部 SSA/靶向/PRRT 泳道不改变曲线坐标。': 'Each curve is min/max normalized independently; flushing & diarrhea use discrete dots (chartMode: dots); padR=176 keeps right-side labels unclipped; toggling top treatment lanes never alters curve coordinates.',
    '显示顶部 SSA / 索凡替尼 / 177Lu-DOTATATE PRRT 治疗泳道（开关不改变数值曲线坐标）': 'Show top SSA / Surufatinib / 177Lu-DOTATATE PRRT lanes (toggling never alters curve coordinates)',
    '一图秀 · 连续肿瘤负荷/生化趋势与潮红腹泻离散点归一化时间轴': 'One-Chart · Normalized Tumor/Biomarker Curves & Discrete Symptom Dots',
    'GEP-NET 多指标与离散症状时间轴': 'GEP-NET Multi-Metric & Discrete Symptom Timeline',
    '长效 SSA 兰瑞肽': 'Long-Acting SSA (Lanreotide)',
    '靶向·索凡替尼': 'Targeted · Surufatinib',
    '肝靶病灶': 'Liver Lesion',
    '潮红次数': 'Flushing',
    '腹泻次数': 'Diarrhea',
    '三尖瓣 TRV': 'Tricuspid TRV',
    '已固定节点：': 'Pinned Point: ',
    '来源：': 'Source: ',
    '回源查看指标卡': 'Jump to Metric Card',
    '一图秀最多同时叠加': 'One-Chart supports at most',
    '至少保留 1 项指标展示': 'Keep at least 1 metric visible',

    // Tab 5: 治疗与心脏随访
    'SSA、靶向治疗、PRRT 与右心瓣膜随访折叠卡（32 号规范）': 'SSA, Targeted Therapy, PRRT & Right-Heart Valve Follow-up Cards',
    '持续维持': 'Ongoing Maintenance',
    '规律口服': 'Daily Oral',
    '规律维持': 'Regular Maintenance',
    '4 周期完成·随访中': '4 Cycles Complete · Follow-up',
    '定期监测': 'Periodic Monitoring',
    '机构：': 'Institution: ',
    '安全核对提醒：': 'Safety Check Note: ',
    'PRRT 前核对长效 SSA 洗脱窗（≥4周），手术/介入前核对短效奥曲肽预防类癌危象；具体方案请与主诊 MDT 医生确认。': 'Verify long-acting SSA washout (≥4 weeks) before PRRT, and short-acting octreotide before surgery/procedures for carcinoid crisis prevention; confirm all plans with your MDT physician.',
    '事件/用药名称': 'Event / Medication Name',
    '例如：兰瑞肽 120mg 肌注或 177Lu-DOTATATE 周期': 'e.g., Lanreotide 120mg IM or 177Lu-DOTATATE cycle',
    '开始日期': 'Start Date',
    '说明': 'Details',
    '记录注射部位、SSA 洗脱天数、氨基酸护肾或心超结果': 'Record injection site, SSA washout days, amino acid renal protection, or echo findings',
    '保存治疗/随访事件': 'Save Treatment / Follow-up Event',
    '已保存治疗/随访事件': 'Treatment / follow-up event saved',
    '就诊待问医生清单（自动排除私密记录）': 'Questions for Doctor (Private Records Excluded)',
    '暂无待问问题': 'No questions queued yet',
    '待问': 'Queued',
    '已沟通': 'Discussed',
    '待提问': 'To Ask',
    '新增待问医生问题': 'Add Question for Doctor',
    '例如：下次复查 CgA 前需要提前几天停用 PPI？': 'e.g., How many days before the next CgA test should PPI be paused?',
    '保存问题': 'Save Question',
    '已保存待问问题': 'Question saved',

    // Tab 6: 临床研究 & trial-match.js
    '临床研究子页面': 'Clinical Trials Sub-tabs',
    '③ 登记字段匹配': '③ Registry Field Match',
    '② 条件检索': '② Criteria Search',
    '④ 收藏与跟进': '④ Saved & Follow-up',
    '候选池口径声明：': 'Candidate Pool Scope: ',
    '① 已确认建档字段（仅用已确认档案字段参与对照，待确认按 0 计）': '① Confirmed Profile Fields (only confirmed fields are compared; pending counts as 0)',
    '记录摘要：': 'Record Summary: ',
    '病理分级：': 'Pathology Grade: ',
    'SSTR 显像：': 'SSTR Imaging: ',
    '偏好干预性研究排前（仅影响排序，不改变符合度分数）': 'Prioritize interventional trials in sort order (does not change field-match score)',
    '待补充': 'To be added',
    '待补充 WHO G1/G2/G3 与 Ki-67 病理记录': 'WHO G1/G2/G3 & Ki-67 pathology record needed',
    '待补充 SSTR2 / 68Ga-DOTATATE PET/CT 记录': 'SSTR2 / 68Ga-DOTATATE PET/CT record needed',
    '登记字段符合度 ·': 'Registry Field Match ·',
    '状态未核实': 'Status Unverified',
    '未核实': 'Unverified',
    '未标注': 'Not specified',
    '未采集': 'Not fetched',
    '关键词': 'Keyword',
    '例如：GEP-NET / 177Lu-DOTATATE / Surufatinib / Everolimus': 'e.g., GEP-NET / 177Lu-DOTATATE / Surufatinib / Everolimus',
    '研究类型': 'Study Type',
    '全部': 'All',
    '全部类型': 'All Study Types',
    '干预性试验 (Interventional)': 'Interventional Trials',
    '观察性/登记研究': 'Observational / Registry',
    '仅显示干预性临床试验': 'Interventional Trials Only',
    '收藏并跟进': 'Bookmark Trial',
    '已收藏': 'Bookmarked',
    '带入 AI 就诊提问': 'Ask AI About Trial',
    '官方登记页 ↗': 'Official Registry ↗',
    '忽略此条': 'Dismiss',
    '暂无收藏的临床研究，请在「③ 登记字段匹配」中点击收藏。': 'No bookmarked trials yet. Click Bookmark in "③ Registry Field Match".',
    '硬性条件不满足': 'Hard Exclusion',
    '高度匹配': 'Strong Match',
    '潜在相关': 'Potentially Relevant',
    '低匹配': 'Low Match',
    '受试者人群硬性排除': 'Eligibility Population Hard Exclusion',
    '胃肠胰神经内分泌肿瘤（GEP-NET）患者档案': 'GEP-NET Patient Profile',
    '该条目面向健康志愿者或预防性疫苗受试者，属于硬性条件不满足（须排除）': 'Entry targets healthy volunteers or preventive vaccine recipients (hard exclusion)',
    '快照标题/受试者口径 · 状态未核实，需核对方案原文': 'Snapshot title/population · Unverified, check official protocol',
    '方案原文核对提示': 'Protocol Verification Note',
    '无法自动匹配后续入排细则': 'Cannot auto-compare remaining eligibility criteria',
    '已触发硬性排除，如确需核实请查看官方登记页原文': 'Hard exclusion triggered; check official registry entry if verification is needed',
    '快照核对 · 待确认': 'Snapshot Check · Pending',
    '疾病范围对照': 'Disease Scope Check',
    '档案未填写已确认 GEP-NET 病理与原发部位记录（待确认，需核对方案原文）': 'Profile lacks confirmed GEP-NET pathology & primary site record (pending; check protocol)',
    '研究标题未标明': 'Not stated in trial title',
    '档案基础字段 · 待确认': 'Profile Baseline · Pending',
    '标题命中 GEP-NET / SSTR / PRRT / 靶向研究范围': 'Title matches GEP-NET / SSTR / PRRT / targeted study scope',
    '已确认临床记录': 'Confirmed Clinical Record',
    '研究标题缺失': 'Trial title missing',
    '研究类型对照': 'Study Type Check',
    '未设定是否优先干预性研究': 'Interventional preference not set',
    '研究类型字段缺失（条目无法结构化，需核对方案原文）': 'Study type field missing (cannot structure; check official protocol)',
    '患者偏好 / 快照 studyType': 'User Preference / Snapshot studyType',
    '关注干预性治疗研究': 'Focused on interventional studies',
    '关注观察性/随访研究': 'Focused on observational / follow-up studies',
    '快照 studyType': 'Snapshot studyType',
    'WHO 分级与 Ki-67 记录': 'WHO Grade & Ki-67 Record',
    '待确认（尚未登记 WHO G1/G2/G3 分级与 Ki-67 病理依据，需核对方案原文）': 'Pending (WHO G1/G2/G3 grade & Ki-67 not yet recorded; check official protocol)',
    'GEP-NET 临床研究通常要求明确的组织学分级（WHO G1/G2/G3）与 Ki-67 指数': 'GEP-NET studies typically specify histologic WHO G1/G2/G3 grade and Ki-67 index',
    '病理与 SSTR 建档 · 待确认': 'Pathology & SSTR Records · Pending',
    '具备已确认 WHO 分级与 Ki-67 病理记录（具体入排以方案原文为准）': 'Confirmed WHO grade & Ki-67 pathology on file (verify exact criteria in protocol)',
    '需明确 GEP-NET 相关组织学病理与 Ki-67 记录': 'Requires documented GEP-NET histology & Ki-67 record',
    'SSTR 表达与显像记录': 'SSTR Expression & Imaging Record',
    '待确认（尚未登记 SSTR2 免疫组化或 68Ga-DOTATATE PET/CT 结果，需核对方案原文）': 'Pending (SSTR2 IHC or 68Ga-DOTATATE PET/CT not yet recorded; check official protocol)',
    'PRRT 与部分 SSA 联合研究要求确认 SSTR 受体高表达证据': 'PRRT and some SSA studies require evidence of SSTR expression',
    '核医学显像 · 待确认': 'Nuclear Medicine · Pending',
    '已具备 SSTR 受体表达/显像记录，可用于入排细项核对': 'SSTR expression/imaging record on file for criteria verification',
    '字段都对得上': 'All checked fields align',
    '部分对得上': 'Partially aligns',
    '仅少量对得上': 'Minimal alignment',

    // Tab 7: 照护与日记
    '照护与日记子页面': 'Care & Diary Sub-tabs',
    '随访手记（含私密边界）': 'Follow-up Diary (Privacy Controls)',
    'GEP-NET 日常照护与安全红线': 'GEP-NET Daily Care & Safety Redlines',
    '仅自己可见·不进AI': 'Private · Excluded from AI',
    '可共享': 'Shareable',
    '记录今日体感、潮红诱因与饮食反应': 'Log Today’s Symptoms, Flushing Triggers & Diet Notes',
    '平稳安心': 'Calm & Stable',
    '稳步好转': 'Steadily Improving',
    '潮红或腹泻增加': 'More Flushing or Diarrhea',
    '需要沟通': 'Needs Discussion',
    '隐私边界': 'Privacy Scope',
    '允许整理到就诊草稿': 'Allow in Visit Summary Draft',
    '私密仅自己可见': 'Private (Self-only, excluded from AI)',
    '内容': 'Notes',
    '记录潮红诱因、脂便/腹泻次数、PRRT 后体力变化或想单独保留的感受': 'Record flushing triggers, steatorrhea/diarrhea count, post-PRRT energy, or private reflections',
    '保存手记': 'Save Diary Entry',
    '已保存手记': 'Diary entry saved',
    '历史手记': 'Diary History',
    'GEP-NET 长期照护与安全核对要点': 'GEP-NET Long-Term Care & Safety Checklist',
    'CgA 采血前核对 PPI 假阳性干扰': 'Check PPI false-positive interference before CgA draw',
    '奥美拉唑、艾司奥美拉唑等质子泵抑制剂可引起 CgA 假性升高；复查前向医生确认是否停药 1–2 周或备注当时用药。': 'PPIs (e.g., omeprazole, esomeprazole) can falsely elevate CgA; confirm with your doctor whether to pause 1–2 weeks prior or document current PPI use.',
    '24h 尿 5-HIAA 留尿前饮食禁忌': '24h Urine 5-HIAA Pre-Collection Diet',
    '留尿前 48–72 小时避免香蕉、牛油果、菠萝、核桃、番茄等富含 5-羟色胺/色氨酸食物。': 'Avoid serotonin/tryptophan-rich foods (bananas, avocados, pineapples, walnuts, tomatoes) for 48–72 hours before collection.',
    'PRRT 前长效 SSA 洗脱窗': 'Long-Acting SSA Washout Before PRRT',
    '计划接受 177Lu-DOTATATE 核素治疗前，与核医学科核对长效奥曲肽/兰瑞肽停用 ≥ 4 周（短效奥曲肽 ≥ 24h）及氨基酸护肾安排。': 'Before 177Lu-DOTATATE PRRT, confirm ≥4-week washout of long-acting octreotide/lanreotide (≥24h for short-acting octreotide) and amino acid renal protection with nuclear medicine.',
    '类癌危象预防与心脏超声': 'Carcinoid Crisis Prevention & Echocardiography',
    '伴类癌综合征者接受手术、麻醉或肝动脉栓塞前须提醒团队备好静脉奥曲肽；按医嘱每 6–12 个月复查经胸心超与 NT-proBNP。': 'For carcinoid syndrome, remind the team to prepare IV octreotide before surgery, anesthesia, or hepatic embolization; follow up with TTE and NT-proBNP every 6–12 months as ordered.',

    // Tab 8: 报告与设置
    '报告与设置子页面': 'Reports & Settings Sub-tabs',
    '资料档案': 'Document Archive',
    'MinerU 导入解析': 'MinerU Import & Parse',
    '目录与设置': 'Data Dir & Settings',
    '已归档报告': 'Archived Reports',
    '文件名': 'File Name',
    '上传病理、68Ga-DOTATATE PET/CT、CgA/5-HIAA 化验单或心超 PDF 后，解析候选将在此展示（核对后再入库）。': 'Upload pathology, 68Ga-DOTATATE PET/CT, CgA/5-HIAA lab, or echo PDFs; parsed candidates appear here for review before saving.',
    'MinerU 六部件报告解析（单文件上限 32MB · 本地文本/云端双通道）': 'MinerU 6-Stage Report Parser (32 MB limit · Local Text / Cloud Dual-Channel)',
    '支持 TXT/CSV/MD 本地零上传抽取及 PDF/图片 MinerU 云解析；Token 仅落本机 0600 密钥文件。': 'Supports zero-upload local TXT/CSV/MD extraction and MinerU cloud parsing for PDF/images; token stays in local 0600 key file.',
    '上传并解析': 'Upload & Parse',
    '解析候选池（核对前不入事实层）': 'Parsed Candidate Pool (unverified until confirmed)',
    '提取值': 'Extracted Value',
    '确认': 'Confirm',
    '本机数据目录与系统设置': 'Local Data Directory & System Settings',
    '安全拒绝清单：禁止选择主目录（/Users/...）、桌面（Desktop）、下载根目录（Downloads）或 /tmp 临时目录。': 'Safety Blocklist: Home (/Users/...), Desktop, Downloads root, and /tmp are disallowed.',
    '指定专用资料子目录路径': 'Dedicated Data Subdirectory Path',
    '挂载数据目录': 'Mount Data Directory',
    '＋ 新建患者档案（本机 SQLite 真实建档，is_demo = 0）': '+ Create Patient Profile (Local SQLite, is_demo = 0)',
    '档案称呼': 'Profile Name',
    '例如：张先生': 'e.g., Mr. Zhang',
    '原发部位与当前阶段': 'Primary Site & Current Phase',
    '例如：胰腺 NET G2 随访期': 'e.g., Pancreatic NET G2 Follow-up',
    '新建档案并切换': 'Create & Switch Profile',
    '请填写档案称呼': 'Please enter a profile name',
    '请配置本机专用资料目录，并录入首次病理分级、SSTR 显像或 CgA/5-HIAA 指标。': 'Please configure a dedicated local data directory and add your initial pathology grade, SSTR imaging, or CgA/5-HIAA values.',
    '拒绝主目录/桌面/下载根目录/tmp，请选择专用资料子目录': 'Disallowed directory (Home/Desktop/Downloads/tmp); please choose a dedicated subdirectory',
    '拒绝主目录、桌面、下载根目录或 /tmp，请输入专用资料子目录': 'Disallowed directory (Home/Desktop/Downloads/tmp); please enter a dedicated subdirectory',
    '已取消目录选择': 'Directory selection cancelled',
    '请在下方输入专用资料子目录路径，或使用桌面端顶部「配置目录」按钮': 'Enter a dedicated subdirectory path below, or use the top "Configure Dir" button in Desktop',
    '目录校验未通过': 'Directory validation failed',
    '请先选择文件': 'Please select a file first',
    '文件超过 32MB 上限（413 守卫）': 'File exceeds 32 MB limit (413 guard)',
    '请至少勾选一条候选': 'Please select at least one candidate',
    'MinerU 导入': 'MinerU Import',
    '候选核对入库': 'Verified Candidate Import',
    '手工录入': 'Manual Entry',
    '录入': 'Entry',
    '治疗与随访': 'Treatment & Follow-up',
    '本院': 'Hospital',
    '就诊待问医生清单': 'Questions for Doctor',
    'GEP-NET 病程与安全核对摘要': 'GEP-NET Course & Safety Summary',
    '临床研究就诊提问草稿': 'Clinical Trial Visit Questions Draft',

    // Disease Primer (primer.js & primer-data.js)
    '胃肠胰神经内分泌肿瘤（GEP-NET）': 'Gastroenteropancreatic Neuroendocrine Tumors (GEP-NET)',
    '胃肠胰神经内分泌肿瘤（Gastroenteropancreatic Neuroendocrine Tumors, GEP-NET）': 'Gastroenteropancreatic Neuroendocrine Tumors (GEP-NET)',
    '第 ② 层患者向解释 · 不构成诊断或治疗选择 · 具体方案请以神经内分泌肿瘤多学科团队（MDT）评估为准': 'Layer-2 Plain-Language Explanation · Not a diagnosis or treatment selection · Decisions belong to your NET MDT team',
    '本页仅用于帮助患者与照护者理解公开医学指南与就诊沟通背景；「选哪个方案 / 何时调整用药或评估 PRRT」固定出口：这一句需要问你的医生。': 'This page summarizes public medical guidelines for visit preparation; questions on regimen choice, dose changes, or PRRT timing must be asked directly to your physician.',
    '定义': 'Definition',
    '胃肠胰神经内分泌肿瘤（GEP-NET，中国《第二批罕见病目录》第 31 号）是一类起源于胃、十二指肠、空回肠、结直肠及胰腺等部位神经内分泌细胞的异质性肿瘤，既包含无激素分泌症状的无功能性肿瘤，也包含可引起类癌综合征（面部潮红、分泌性腹泻）或胰岛素瘤/胃泌素瘤等功能性亚型。': 'GEP-NET (China Rare Disease Catalog Batch 2 #31) is a heterogeneous group of tumors arising from neuroendocrine cells in the stomach, duodenum, small intestine, colorectum, or pancreas—spanning non-functional tumors and functional subtypes (e.g., carcinoid syndrome with flushing/diarrhea, insulinoma, gastrinoma).',
    'WHO 组织学分化与增殖分级：依据 2019/2022 WHO 消化系统神经内分泌肿瘤分类，高分化神经内分泌肿瘤（NET）按核分裂象数与 Ki-67 增殖指数划分为 G1（Ki-67 < 3%）、G2（Ki-67 3%–20%）与 G3（Ki-67 > 20%），并与低分化神经内分泌癌（NEC）严格区分。': 'WHO Histologic Classification (2019/2022): Well-differentiated NETs are graded by mitotic count and Ki-67 index into G1 (Ki-67 <3%), G2 (3%–20%), and G3 (>20%), distinct from poorly differentiated neuroendocrine carcinoma (NEC).',
    '生长抑素受体（SSTR）特征：多数高分化 G1/G2 GEP-NET 细胞表面高表达生长抑素受体（尤其是 SSTR2），这是 68Ga-DOTATATE PET/CT 功能显像、长效生长抑素类似物（SSA）及 177Lu-DOTATATE PRRT 核素靶向治疗的生物学基础。': 'Somatostatin Receptor (SSTR) Biology: Most well-differentiated G1/G2 GEP-NETs strongly express SSTR (especially SSTR2), enabling 68Ga-DOTATATE PET/CT imaging, long-acting SSA therapy, and 177Lu-DOTATATE PRRT.',
    '本工作台仅用于整理已确认的原发部位、WHO 分级与 Ki-67、SSTR 显像、生物标志物（CgA/24h 尿 5-HIAA/NSE）与症状日记事实，不替代神经内分泌肿瘤 MDT 诊断。': 'This workbench organizes confirmed primary site, WHO grade & Ki-67, SSTR imaging, biomarkers (CgA/24h urine 5-HIAA/NSE), and symptom logs—it does not replace NET MDT care.',
    '官方罕见病知识库条目': 'Official Rare Disease Registry Entry',
    'Orphanet 公开罕见病分类与概述入口': 'Orphanet Rare Disease Classification & Overview',
    'WHO 分级规范文献 · PubMed': 'WHO Grading Reference · PubMed',
    'PubMed 官方消化系统神经内分泌肿瘤 WHO 分类文献条目': 'PubMed Digestive System NET WHO Classification Entry',
    '医学资料规范和指南情况': 'Guidelines & Clinical Standards',
    'NCCN《神经内分泌与肾上腺肿瘤临床实践指南》、欧洲神经内分泌肿瘤学会（ENETS）共识指南及 ESMO《胃肠胰神经内分泌肿瘤临床实践指南》均对病理分级建档、生物标志物干扰核对与核素治疗安全窗口作出了明确规范。': 'NCCN Neuroendocrine & Adrenal Tumors Guidelines, ENETS consensus guidelines, and ESMO GEP-NET guidelines define pathology grading documentation, biomarker interference checks, and PRRT safety windows.',
    '标准建档四要素：原发部位（胰腺/小肠/胃/直肠等）、WHO 分级与 Ki-67 百分数、功能性状态（是否伴类癌综合征等激素症状）以及 SSTR 功能显像（68Ga-DOTATATE PET/CT 或 SSTR2 免疫组化）。': 'Four Baseline Documentation Pillars: Primary site (pancreas/small bowel/stomach/rectum), WHO grade & Ki-67%, functional status (e.g., carcinoid syndrome), and SSTR imaging/IHC (68Ga-DOTATATE PET/CT or SSTR2).',
    '安全红线一（CgA 采血 PPI 假阳性干扰与长效 SSA 洗脱窗）：奥美拉唑等质子泵抑制剂（PPI）可引起嗜铬粒蛋白 A（CgA）显著假性升高；接受 177Lu-DOTATATE PRRT 治疗前，长效 SSA（奥曲肽微球/兰瑞肽）通常须停用洗脱 ≥ 4 周、短效奥曲肽停用 ≥ 24 小时，具体时间以核医学医嘱为准。': 'Safety Redline 1 (CgA PPI Interference & SSA Washout): PPIs like omeprazole can falsely elevate CgA. Before 177Lu-DOTATATE PRRT, long-acting SSA is typically paused ≥4 weeks (short-acting octreotide ≥24 hours), per nuclear medicine orders.',
    '安全红线二（类癌危象预防与类癌心脏病监测）：伴类癌综合征或 24h 尿 5-HIAA 升高者在接受手术、麻醉或肝动脉栓塞前须提前与医生核对静脉奥曲肽预防类癌危象，并按指南定期复查经胸心脏超声（TTE）与 NT-proBNP 追踪右心瓣膜。': 'Safety Redline 2 (Carcinoid Crisis & Heart Monitoring): Patients with carcinoid syndrome or elevated 24h urine 5-HIAA require pre-op IV octreotide coordination before surgery/anesthesia/TAE, plus periodic TTE & NT-proBNP for right-heart valves.',
    '指南/机构': 'Guideline / Organization',
    '核心规范范围': 'Core Scope',
    '原件与官方入口': 'Official Source / Access',
    'Neuroendocrine and Adrenal Tumors（GEP-NET 分级、SSA、靶向与 PRRT 路径）': 'Neuroendocrine and Adrenal Tumors (GEP-NET grading, SSA, targeted, PRRT pathways)',
    'NCCN 官方指南入口（需自行注册）': 'NCCN Official Portal (free registration required)',
    'NCCN 临床版需在官网免费注册登录后查阅全文': 'NCCN Clinical Guidelines require free registration on NCCN.org',
    'PubMed 文献条目': 'PubMed Entry',
    'European Neuroendocrine Tumor Society 消化胰腺 NEN 与类癌综合征管理共识': 'ENETS Consensus on Digestive/Pancreatic NEN & Carcinoid Syndrome',
    'ENETS 官方指南入口': 'ENETS Official Guidelines Portal',
    'ENETS 学会公开指南目录页，部分全文需通过期刊平台查阅': 'ENETS public guideline directory; some full texts require journal access',
    '官方临床指南入口': 'Official Clinical Guideline Portal',
    '需在 NCCN 官网注册登录后查阅全文': 'Requires free login on NCCN.org for full text',
    'ESMO 共识指南 · PubMed': 'ESMO Consensus Guideline · PubMed',
    'ESMO 胃肠胰神经内分泌肿瘤指南 PubMed 官方条目': 'ESMO GEP-NET Guideline PubMed Entry',
    'ENETS 学会指南目录': 'ENETS Guideline Directory',
    'ENETS 官方指南汇总入口，具体共识全文请按年份在对应期刊页打开': 'ENETS official guideline index by year',
    '目前治疗全景概要': 'Current Treatment Landscape Overview',
    '按外科/局部介入减瘤、长效生长抑素类似物（SSA）症状与增殖控制、分子靶向治疗、以及 SSTR 阳性肽受体放射性核素治疗（PRRT）的指南常规顺序列出，不作方案优劣排序。': 'Listed in standard guideline sequence (surgery/liver-directed therapy, long-acting SSA, molecular targeted therapy, SSTR-positive PRRT) without ranking.',
    'GEP-NET 的多学科治疗路径高度依赖原发部位、WHO 分级、SSTR 表达及是否伴随激素分泌症状。': 'GEP-NET multidisciplinary pathways depend on primary site, WHO grade, SSTR expression, and functional hormone symptoms.',
    '外科手术与肝脏局部治疗：局限期患者优先评估根治性切除；伴肝转移且以肝脏负荷为主者，MDT 常讨论减瘤手术、射频/微波消融或经动脉栓塞（TAE/TACE，类癌综合征者术前须备奥曲肽防危象）。': 'Surgery & Liver-Directed Therapy: Resection for localized disease; for liver-dominant metastases, MDT discusses debulking, ablation, or TAE/TACE (with pre-op octreotide for carcinoid syndrome).',
    '生长抑素类似物（SSA）：奥曲肽微球（Octreotide LAR）与兰瑞肽（Lanreotide）兼具控制类癌潮红/腹泻症状与抑制 SSTR 阳性高分化 GEP-NET 肿瘤增殖的双重作用；伴难治性类癌腹泻者指南亦列出口服色氨酸羟化酶抑制剂特罗司他乙酯（Telotristat）。': 'Somatostatin Analogs (SSA): Octreotide LAR and Lanreotide control carcinoid flushing/diarrhea and tumor proliferation in SSTR+ GEP-NETs; oral Telotristat is listed for refractory carcinoid diarrhea.',
    '分子靶向治疗与化疗：mTOR 抑制剂依维莫司（Everolimus）、抗血管生成多靶点抑制剂索凡替尼（Surufatinib）/舒尼替尼（Sunitinib）/卡博替尼（Cabozantinib），以及胰腺 NET G2/G3 常用的替莫唑胺联合卡培他滨（CAPTEM）方案。': 'Targeted Therapy & Chemotherapy: Everolimus (mTOR), Surufatinib/Sunitinib/Cabozantinib (anti-angiogenic TKIs), and CAPTEM (capecitabine + temozolomide) commonly used in pancreatic NET G2/G3.',
    '肽受体放射性核素治疗（PRRT）：177Lu-DOTATATE（Lutathera）适用于 SSTR 阳性 GEP-NET，输注期间联合氨基酸液护肾、治疗前停用长效 SSA 洗脱并定期随访血常规与肾功能。以上全景仅列公开医学路径，不代表任何一项适合你，具体「选择何种序贯方案或何时评估 PRRT」，这一句需要问你的医生。': 'PRRT (177Lu-DOTATATE / Lutathera): For SSTR+ GEP-NETs, with amino acid renal protection, pre-treatment long-acting SSA washout, and CBC/renal monitoring. This overview lists public pathways only—ask your doctor about your individual case and sequencing.',
    '管理维度': 'Management Domain',
    '公开指南常见路径（不替代个体化医嘱）': 'Common Guideline Pathways (Not Individualized Advice)',
    '症状控制与一线抗增殖': 'Symptom Control & First-Line Antiproliferative',
    '长效 SSA（兰瑞肽 / 奥曲肽微球）+ 必要时短效奥曲肽解救或胰酶补充': 'Long-acting SSA (Lanreotide / Octreotide LAR) + PRN short-acting octreotide or pancreatic enzymes',
    '分子靶向与系统化疗': 'Molecular Targeted & Systemic Therapy',
    '索凡替尼 / 依维莫司 / 舒尼替尼 / 卡博替尼；pNET 可讨论 CAPTEM 方案': 'Surufatinib / Everolimus / Sunitinib / Cabozantinib; CAPTEM for pNET',
    'SSTR 核素靶向（PRRT）': 'SSTR-Targeted PRRT',
    '177Lu-DOTATATE 4 周期 + 氨基酸护肾 + 长效 SSA 洗脱窗 + 骨髓肾功随访': '177Lu-DOTATATE (4 cycles) + amino acid renal protection + SSA washout + CBC/renal follow-up',
    'FDA 官方批准说明书入口': 'FDA Official Prescribing Information',
    'FDA 官方药物说明书查询入口（含长效 SSA 洗脱 ≥4 周与氨基酸护肾说明）': 'FDA Label Portal (includes ≥4-week SSA washout & amino acid renal protection)',
    '发展趋势': 'Research & Regulatory Trends',
    '以下仅列已发表文献或已公开登记的客观事件与版本更替，不作疗效推断或医疗建议。': 'Objective summary of published trials and regulatory milestones only—not efficacy claims or medical advice.',
    'NETTER-2 研究数据发表与一线扩展记录（2024 年发表于 The Lancet，PMID 38851203）：公开登记并报告了 177Lu-DOTATATE 联合长效奥曲肽用于新诊断 SSTR 阳性高分级 G2（Ki-67 10%–20%）及 G3 GEP-NET 的 III 期临床结果。': 'NETTER-2 Phase III Publication (The Lancet 2024, PMID 38851203): Reported 177Lu-DOTATATE + long-acting octreotide in newly diagnosed SSTR+ high-grade G2 (Ki-67 10%–20%) and G3 GEP-NET.',
    '多靶点抗血管生成靶向药物获批与适应证扩展记录：索凡替尼（Surufatinib）已在国内获批用于非胰腺及胰腺来源晚期高分化 NET（SANET-ep / SANET-p III 期研究）；卡博替尼（Cabozantinib）基于 CABINET III 期研究于 2025 年获 FDA 批准用于既往经治的局部晚期或转移性 pNET 与胰外 NET。': 'Multi-Target TKI Approvals: Surufatinib approved in China for advanced pancreatic & extra-pancreatic well-differentiated NET (SANET-ep/p); Cabozantinib FDA-approved in 2025 based on CABINET Phase III for previously treated pNET and epNET.',
    '新型放射性核素登记动向：ClinicalTrials.gov 已公开登记多项 α 粒子发射体 PRRT（如 212Pb-DOTAMTATE、225Ac-DOTATATE）及 SSTR 拮抗剂核素显像/治疗的早期至 III 期临床试验。': 'Novel Radiopharmaceutical Trials: ClinicalTrials.gov lists early-to-Phase III trials of alpha-emitting PRRT (e.g., 212Pb-DOTAMTATE, 225Ac-DOTATATE) and SSTR antagonists.',
    'III 期研究发表记录 · PubMed': 'Phase III Publication · PubMed',
    'PubMed 官方 NETTER-2 论文摘要页': 'PubMed NETTER-2 Abstract Page',
    '官方临床试验登记检索入口': 'Official Clinical Trial Registry Search',
    'ClinicalTrials.gov GEP-NET 官方公开登记列表': 'ClinicalTrials.gov GEP-NET Public Registry List',
    '这是公开信息的整理，属于': 'This is a summary of public information for ',
    '解释': 'explanation',
    '：说明这个病是什么、依据哪些文件、指南里列了哪些手段、这些年发生了什么变化。它不是对你个人情况的判断，也不构成任何建议。': ': describing what the condition is, reference guidelines, listed modalities, and recent developments. It is not an assessment of your personal case.',
    '本台尚未整理这一段。': 'This section has not been populated yet.',
    '来源': 'Source',
    '未标注': 'Not specified',
    '页码': 'Page',
    '需自行注册 · 打开 ↗': 'Registration required · Open ↗',
    '已取得 · 打开/下载 ↗': 'Available · Open/Download ↗',
    '未取得原件，据二次来源 ↗': 'Full text unavailable; secondary source ↗',
    '· 内容只做事实与原文整理 · 任何与你有关的判断，这一句需要问你的医生。': '· Factual & source summary only · Any decision regarding your care must be discussed with your doctor.',

    // Demo Data 临床样例文本（陈女士 & 林先生 & 合成试验）
    '无功能性（无低血糖/顽固溃疡/类癌潮红）': 'Non-functional (no hypoglycemia, refractory ulcers, or flushing)',
    '无功能性': 'Non-functional',
    '超声内镜引导胰尾穿刺活检（EUS-FNB）': 'EUS-guided Pancreatic Tail Biopsy (EUS-FNB)',
    '胰腺体尾部': 'Pancreatic Body/Tail',
    'WHO G2（高分化 NET）': 'WHO G2 (Well-differentiated NET)',
    'SSTR2（+++）强阳性': 'SSTR2 (+++) Strongly Positive',
    '高分化 pNET WHO G2，Ki-67 8%，Syn(+)/CgA(+)/SSTR2(3+)，ATRX/DAXX 缺失待进一步分子复核': 'Well-differentiated pNET WHO G2, Ki-67 8%, Syn(+)/CgA(+)/SSTR2(3+); ATRX/DAXX pending molecular review',
    '三甲医院病理科': 'Tertiary Hospital Pathology Dept.',
    '68Ga-DOTATATE + 18F-FDG 双示踪剂 PET/CT': '68Ga-DOTATATE + 18F-FDG Dual-Tracer PET/CT',
    '胰腺体尾 + 肝 S4/S6': 'Pancreatic Body/Tail + Liver S4/S6',
    'Krenning 4 分（高摄取）': 'Krenning Score 4 (High Uptake)',
    '胰尾及肝内病灶 68Ga-DOTATATE 显著高摄取（SUVmax 36.4），18F-FDG 未见明显高代谢灶': 'Markedly high 68Ga-DOTATATE uptake in pancreatic tail & liver lesions (SUVmax 36.4); no FDG-avid lesions',
    '核医学科': 'Nuclear Medicine Dept.',
    '上腹部多期增强 MRI（肝靶病灶测量）': 'Upper Abdominal Multiphase Contrast MRI (Liver Target Measurement)',
    '肝 S6 靶病灶': 'Liver Segment S6 Target Lesion',
    'SSTR2 阳性': 'SSTR2 Positive',
    '肝 S6 最大靶病灶由 3.8 cm 缩小至 2.9 cm，未见新发病灶': 'Largest liver S6 target lesion decreased from 3.8 cm to 2.9 cm; no new lesions',
    '放射科': 'Radiology Dept.',
    '化学发光': 'Chemiluminescence',
    '当时服艾司奥美拉唑（存在 PPI 干扰）': 'Taking esomeprazole at time of draw (PPI interference)',
    '基线化验单': 'Baseline Lab Report',
    '已遵医嘱停 PPI 14 天后复测': 'Retested 14 days after pausing PPI per doctor order',
    '复诊化验单': 'Follow-up Lab Report',
    '无 PPI 暴露': 'No PPI exposure',
    '近期复查': 'Recent Follow-up',
    '电化学发光': 'Electrochemiluminescence',
    '本院放射科': 'Hospital Radiology Dept.',
    '增强 MRI': 'Contrast MRI',
    '纵向对比': 'Longitudinal Comparison',
    '基线 MRI': 'Baseline MRI',
    '复查 MRI': 'Follow-up MRI',
    '近期 MRI': 'Recent MRI',
    '基线肾功': 'Baseline Renal',
    '复查肾功': 'Follow-up Renal',
    '近期肾功': 'Recent Renal',
    '血常规': 'CBC',
    '基线血常规': 'Baseline CBC',
    '复查血常规': 'Follow-up CBC',
    '近期血常规': 'Recent CBC',
    '居家日记': 'Home Diary',
    '患者自记': 'Patient Log',
    '兰瑞肽（Lanreotide）120mg 深部皮下 Q4W': 'Lanreotide 120 mg Deep Subcutaneous Q4W',
    '每 28 天规律注射 120mg，记录注射后 2–3 天轻度脂便，随餐补充胰酶后缓解。': 'Regular 120 mg injection every 28 days; mild steatorrhea days 2–3 post-dose, relieved with pancreatic enzymes.',
    '若后续转为 177Lu-DOTATATE PRRT，长效 SSA 须按核医学医嘱提前洗脱 ≥ 4 周。': 'If transitioning to 177Lu-DOTATATE PRRT, long-acting SSA must be washed out ≥4 weeks per nuclear medicine orders.',
    '神经内分泌肿瘤专科': 'NET Specialty Clinic',
    '索凡替尼（Surufatinib）300mg QD 靶向维持': 'Surufatinib 300 mg QD Targeted Maintenance',
    '抗血管生成/VEGFR/FGFR1/CSF-1R 多靶点口服治疗；每两周复查尿常规蛋白及家庭血压。': 'Multi-target oral VEGFR/FGFR1/CSF-1R inhibitor; biweekly urinalysis & home BP monitoring.',
    '监测高血压与蛋白尿，手术或有创操作前与医生核对停药窗口。': 'Monitor BP and proteinuria; verify pause window with physician before surgery or invasive procedures.',
    '肿瘤内科': 'Medical Oncology',
    '停用 PPI 后 CgA 已降至 96 ng/mL，下次复查还需查 24h 尿 5-HIAA 吗？': 'CgA dropped to 96 ng/mL after pausing PPI—is 24h urine 5-HIAA also needed next visit?',
    '兰瑞肽 120mg 注射后偶尔脂便，胰酶胶囊随餐剂量是否需要微调？': 'With occasional steatorrhea after Lanreotide 120 mg, should pancreatic enzyme dosing with meals be adjusted?',
    '如果后续考虑 177Lu-DOTATATE PRRT 或依维莫司序贯，长效 SSA 洗脱窗口怎么衔接？': 'If 177Lu-DOTATATE PRRT or Everolimus is considered next, how should the long-acting SSA washout window be timed?',
    '复旦/协和系 NEN 多学科门诊（示例）': 'NEN Multidisciplinary Clinic (Demo)',
    '主诊 MDT': 'Primary MDT',
    '每 3 个月增强 MRI + 病理/核医学联审': 'Quarterly Contrast MRI + Pathology/Nuclear Med Review',
    '胰尾穿刺病理原件.pdf': 'Pancreatic Tail Biopsy Original.pdf',
    '家庭血压 124/78 mmHg，尿蛋白阴性；停 PPI 后复测 CgA 回到 100 以下心里踏实很多。': 'Home BP 124/78 mmHg, urine protein negative; relieved to see CgA back below 100 after pausing PPI.',
    '（私密）担心长期口服索凡替尼疲乏影响带孙辈，下周想单独和家属聊聊分担安排。': '(Private) Concerned fatigue from long-term Surufatinib may affect childcare; want to discuss support with family next week.',
    '回肠神经内分泌肿瘤（小肠 NET）伴肝转移及类癌综合征 · WHO G2 · Ki-67 6% · PRRT 经治随访': 'Ileal NET (Small Bowel) with Liver Metastases & Carcinoid Syndrome · WHO G2 · Ki-67 6% · Post-PRRT Follow-up',
    '已确认回肠原发灶及肝穿刺病理：高分化 GEP-NET WHO G2，Ki-67 6%，SSTR2 强阳性（+++）': 'Confirmed ileal primary & liver biopsy: Well-differentiated GEP-NET WHO G2, Ki-67 6%, SSTR2 (+++)',
    '68Ga-DOTATATE PET/CT 示肝内多发转移灶 Krenning 4 分高摄取（PRRT 靶向条件明确）': '68Ga-DOTATATE PET/CT shows Krenning 4 uptake in multiple liver metastases',
    '功能性 · 类癌综合征（阵发性面部潮红 + 分泌性水样腹泻 + 24h 尿 5-HIAA 升高）': 'Functional · Carcinoid Syndrome (episodic facial flushing + secretory diarrhea + elevated 24h urine 5-HIAA)',
    'PRRT 前长效 SSA 洗脱窗核对：每次 177Lu-DOTATATE 给药前停用长效奥曲肽 LAR ≥ 4 周（短效奥曲肽停用 ≥ 24 小时）。': 'Pre-PRRT SSA Washout: Stop Octreotide LAR ≥4 weeks (short-acting octreotide ≥24h) before each 177Lu-DOTATATE dose.',
    '类癌危象预防红线：任何手术、肝动脉栓塞（TAE）或内镜有创操作前，务必提前告知医生备好静脉短效奥曲肽。': 'Carcinoid Crisis Redline: Notify care team to have IV short-acting octreotide ready before any surgery, TAE, or endoscopy.',
    '类癌心脏病随访：因既往 24h 尿 5-HIAA 显著升高，每 6 个月复查经胸心脏超声（重点看三尖瓣反流流速 TRV）与 NT-proBNP。': 'Carcinoid Heart Follow-up: Repeat TTE (focusing on TRV) & NT-proBNP every 6 months due to prior elevated 24h urine 5-HIAA.',
    '回肠原发灶切除及肝转移活检病理': 'Ileal Primary Resection & Liver Metastasis Biopsy',
    '回肠末端 + 肝转移': 'Terminal Ileum + Liver Metastases',
    'SSTR2（+++）弥漫强阳性': 'SSTR2 (+++) Diffuse Strong Positive',
    '类癌综合征': 'Carcinoid Syndrome',
    '回肠高分化 NET WHO G2，Ki-67 6%，CgA(+)/Syn(+)/SSTR2(3+)': 'Ileal well-differentiated NET WHO G2, Ki-67 6%, CgA(+)/Syn(+)/SSTR2(3+)',
    'PRRT 治疗前 68Ga-DOTATATE PET/CT 评估': 'Pre-PRRT 68Ga-DOTATATE PET/CT Evaluation',
    '肝多发转移灶': 'Multiple Liver Metastases',
    'Krenning 4 分（高于脾脏摄取）': 'Krenning Score 4 (Higher than Spleen Uptake)',
    '全肝主要病灶均一高表达 SSTR，SUVmax 42.1，满足 PRRT 受体显像基础': 'Uniform high SSTR expression across major liver lesions (SUVmax 42.1)',
    '经胸心脏超声（TTE · 右心瓣膜专项）': 'Transthoracic Echocardiogram (TTE · Right-Heart Valve Focus)',
    '三尖瓣 / 肺动脉瓣': 'Tricuspid / Pulmonary Valves',
    '右心随访': 'Right-Heart Follow-up',
    '类癌心脏病筛查': 'Carcinoid Heart Screening',
    '轻度三尖瓣反流（TRV 2.6 m/s），瓣叶未见明显增厚僵硬，LVEF 63%，建议 6 个月后复查': 'Mild tricuspid regurgitation (TRV 2.6 m/s), no leaflet thickening/immobility, LVEF 63%; recheck in 6 months',
    '心超室': 'Echocardiography Lab',
    '本院心超室': 'Hospital Echo Lab',
    '经胸心超': 'TTE',
    '基线心超': 'Baseline Echo',
    '复查心超': 'Follow-up Echo',
    'PRRT 前基线': 'Pre-PRRT Baseline',
    'PRRT C1 后': 'Post-PRRT C1',
    'PRRT C2 后': 'Post-PRRT C2',
    'PRRT C3 后': 'Post-PRRT C3',
    'PRRT C4 随访': 'Post-PRRT C4 Follow-up',
    '居家症状卡': 'Home Symptom Card',
    '离散计数': 'Discrete Count',
    'PRRT 前日记': 'Pre-PRRT Diary',
    'PRRT C1 日记': 'PRRT C1 Diary',
    'PRRT C2 日记': 'PRRT C2 Diary',
    'PRRT C3 日记': 'PRRT C3 Diary',
    'PRRT C4 日记': 'PRRT C4 Diary',
    '奥曲肽微球（Octreotide LAR）30mg 肌注（PRRT 前洗脱 ≥4 周）': 'Octreotide LAR 30 mg IM (≥4-Week Washout Before PRRT)',
    '长效 SSA 奥曲肽': 'Long-Acting SSA (Octreotide LAR)',
    '用于控制类癌潮红与腹泻；每次 PRRT 给药前停用长效奥曲肽 ≥4 周，核素输注后 24 小时恢复注射。': 'Controls carcinoid flushing & diarrhea; pause ≥4 weeks before each PRRT dose, resume 24h post-infusion.',
    '长效 SSA 与 PRRT 同靶点竞争 SSTR，务必严格留足 4 周洗脱窗；短效奥曲肽皮下解救须在 PRRT 前 ≥24h 停用。': 'Long-acting SSA competes with PRRT for SSTR; keep strict 4-week washout (pause SC rescue octreotide ≥24h pre-PRRT).',
    '177Lu-DOTATATE PRRT 核素肽受体靶向治疗（共 4 周期 · 每 8 周）': '177Lu-DOTATATE PRRT (4 Cycles · Every 8 Weeks)',
    '每周期 7.4 GBq，同步静滴赖氨酸/精氨酸氨基酸护肾液；第 1–4 周期均顺利完成，潮红由 6 次/日降至 1 次/日。': '7.4 GBq per cycle with lysine/arginine renal protection; all 4 cycles completed, flushing reduced from 6/day to 1/day.',
    '随访期继续监测血常规（防迟发性骨髓抑制）及 eGFR 肾功能。': 'Continue CBC (delayed marrow suppression) and eGFR renal monitoring during follow-up.',
    '类癌心脏病右心瓣膜超声与电解质随访': 'Carcinoid Heart Valve Echo & Electrolyte Follow-up',
    '复查经胸心超示轻度三尖瓣反流（TRV 2.6 m/s），NT-proBNP 168 pg/mL，保持每 6 个月心超复查。': 'Follow-up TTE shows mild TR (TRV 2.6 m/s), NT-proBNP 168 pg/mL; continue TTE every 6 months.',
    '若出现下肢水肿、活动后气促或颈静脉怒张，提前联系心内科与主诊医生复查心超。': 'Contact cardiology and primary physician promptly for echo if leg edema, exertional dyspnea, or JVD occurs.',
    '心内科 / MDT': 'Cardiology / MDT',
    '177Lu-DOTATATE 第 4 周期后血小板 132×10⁹/L，后续血常规需要多久复查一次？': 'Platelets are 132×10⁹/L after Cycle 4 of 177Lu-DOTATATE—how often should CBC be rechecked?',
    '24h 尿 5-HIAA 已从 48.5 降到 14.2 mg/24h，下次经胸心超安排在明年 4 月是否合适？': '24h urine 5-HIAA dropped from 48.5 to 14.2 mg/24h—is next April appropriate for the next TTE?',
    '核医学与 NEN 多学科随访中心（示例）': 'Nuclear Med & NEN MDT Follow-up Center (Demo)',
    'PRRT 主诊中心': 'PRRT Primary Center',
    '核医学科 + 消化肿瘤科 + 心超室协同': 'Nuclear Med + GI Oncology + Echo Coordination',
    '回肠 NET 病理与 SSTR2 免疫组化.pdf': 'Ileal NET Pathology & SSTR2 IHC.pdf',
    '177Lu-DOTATATE PRRT 第 4 周期出院小结.pdf': '177Lu-DOTATATE PRRT Cycle 4 Discharge Summary.pdf',
    '经胸心脏超声（右心瓣膜评估）.pdf': 'Transthoracic Echocardiogram (Right-Heart Valve).pdf',
    'PRRT 第 4 周期小结原件.pdf': 'PRRT Cycle 4 Summary Original.pdf',
    '完成 4 周期 PRRT 后潮红减少到每天最多 1 次，晚上能连续睡 6 小时以上。': 'After 4 PRRT cycles, flushing is down to ≤1/day and I can sleep 6+ hours continuously.',
    '（私密）家里老人还不知道我做的是核素治疗，住院后隔离那几天压力有点大。': '(Private) Elderly family members do not know about the radionuclide therapy yet; felt stressed during isolation.',
    '【合成示例】177Lu-DOTATATE 联合或序贯对比高剂量长效 SSA 用于 SSTR 阳性高分化 GEP-NET（WHO G2/G3）多中心 III 期研究': '[Synthetic Demo] Multicenter Phase III Study of 177Lu-DOTATATE vs High-Dose Long-Acting SSA in SSTR+ G2/G3 GEP-NET',
    '示例条目（非真实招募 · 未核实）': 'Demo Entry (Not Recruiting · Unverified)',
    '中国 / 多中心（示例）': 'China / Multicenter (Demo)',
    '【合成示例】索凡替尼 / 卡博替尼在既往接受 SSA 或 PRRT 进展的晚期胰腺与肠源性 GEP-NET 患者中的随访队列研究': '[Synthetic Demo] Observational Cohort of Surufatinib / Cabozantinib After SSA or PRRT in Advanced GEP-NET',
    '中国（示例）': 'China (Demo)',
    '【硬性排除对照示例】健康志愿者（Healthy Volunteers）单次给药药代动力学与预防性疫苗安全性 I 期研究': '[Hard-Exclusion Control Demo] Phase I Single-Dose PK & Preventive Vaccine Safety in Healthy Volunteers',
    '仅招募健康受试者（用于验证硬性条件不满足排除 · 未核实）': 'Healthy Volunteers Only (Exclusion Control · Unverified)',
    '对照样本（示例）': 'Control Sample (Demo)',
    '已确认胰腺穿刺病理：高分化神经内分泌肿瘤 WHO G2，核分裂象 3/2mm²，Ki-67 8%，Syn(+)/CgA(+)/SSTR2(3+)': 'Confirmed pancreatic biopsy: Well-differentiated NET WHO G2, mitotic count 3/2mm², Ki-67 8%, Syn(+)/CgA(+)/SSTR2(3+)',
    '胰腺体尾部无功能性神经内分泌肿瘤（pNET）伴肝多发转移 · WHO G2 · Ki-67 8%': 'Pancreatic Body/Tail Non-Functional NET (pNET) with Liver Metastases · WHO G2 · Ki-67 8%',

    // 指标背面与参考范围常见字段
    '按同一影像模态纵向对比': 'Compare longitudinally using the same imaging modality',
    '0 次/日（无发作）': '0 /day (no episodes)',
    'PPI 假阳性红线：奥美拉唑/艾司奥美拉唑等质子泵抑制剂、萎缩性胃炎及肾功能不全可显著拉高 CgA；采血前须与主诊医生核对 PPI 暴露与暂停窗口（常见 1–2 周），并尽量在同一检验科复查。': 'PPI False-Positive Redline: PPIs (omeprazole/esomeprazole), atrophic gastritis, and renal impairment elevate CgA; confirm PPI pause window (typically 1–2 weeks) with your doctor and use the same lab when possible.',
    '留尿前 48–72 小时须避免香蕉、牛油果、菠萝、核桃、番茄及含色氨酸食物，以免假性升高；持续明显升高者需与医生核对经胸心脏超声（排查类癌心脏病）。': 'Avoid bananas, avocados, pineapples, walnuts, tomatoes, and tryptophan-rich foods 48–72h before collection; persistent marked elevation warrants TTE check for carcinoid heart disease.',
    '溶血标本会导致 NSE 假性升高；常作为 G2 较高 Ki-67 或 G3 NET 患者的辅助动态参考，不可单独替代影像复查。': 'Hemolyzed specimens falsely elevate NSE; used as an adjunct trend marker in higher Ki-67 G2 or G3 NET, never replacing imaging.',
    '建议固定采用增强动脉期/门脉期 CT 或肝特异性对比剂 MRI，并与 68Ga-DOTATATE PET/CT 对照记录 SSTR 摄取变化。': 'Use consistent arterial/portal-phase contrast CT or liver-specific contrast MRI, correlated with 68Ga-DOTATATE PET/CT.',
    '离散计数指标（chartMode: dots）：记录诱因（饮酒、辛辣、情绪应激或热饮）及伴随心悸/低血压情况；术前或介入前须提醒医生准备短效奥曲肽防类癌危象。': 'Discrete dot metric: log triggers (alcohol, spicy food, stress, hot drinks) and palpitations/hypotension; remind team to prepare short-acting octreotide pre-op.',
    '离散计数指标（chartMode: dots）：若持续水样便伴体重下降，可向医生确认需区分肿瘤分泌性腹泻、长效 SSA 引起的胰酶外分泌不足（脂肪泻）或胆汁酸吸收不良。': 'Discrete dot metric: if watery diarrhea with weight loss persists, discuss differentiating tumor secretory diarrhea, SSA-induced steatorrhea, or bile acid malabsorption.',
    '177Lu-DOTATATE PRRT 核素治疗前必查肾功能，输注期间需同步给予赖氨酸/精氨酸氨基酸护肾液；每个周期前核对 eGFR 与肌酐。': 'Renal function is mandatory before 177Lu-DOTATATE PRRT, with lysine/arginine amino acid infusion during therapy; check eGFR & creatinine pre-cycle.',
    'PRRT 核素治疗或依维莫司/索凡替尼治疗期间需监测骨髓抑制；PRRT 每周期前通常核对血小板 ≥ 75×10⁹/L（以本院核医学科方案为准）。': 'Monitor marrow suppression during PRRT, Everolimus, or Surufatinib; pre-PRRT platelet threshold is typically ≥75×10⁹/L per institutional protocol.',
    '类癌综合征患者（尤其 24h 尿 5-HIAA 明显升高者）每 6–12 个月复查经胸心脏超声（TTE）与 NT-proBNP，重点追踪三尖瓣与肺动脉瓣形态及反流。': 'For carcinoid syndrome (especially high 24h urine 5-HIAA), obtain TTE & NT-proBNP every 6–12 months to monitor tricuspid/pulmonary valves.',
    '< 100 ng/mL（因试剂盒而异）': '< 100 ng/mL (assay-dependent)',
  };

  /* 常见短语模式替换（在精确匹配之外处理带数值或动态拼接的句子） */
  var PATTERNS = [
    [/^版本\s+(v[^\s]+)\s*·\s*仅第①层事实与第②层解释$/, 'Version $1 · Layer-1 Facts & Layer-2 Summary Only'],
    [/^当前档案[:：]\s*/, 'Active: '],
    [/\s*·\s*目录[:：]\s*/g, ' · Dir: '],
    [/^(.+)的资料$/, '$1 Profile'],
    [/^(.+)\s*·\s*核对背板$/, '$1 · Check Notes'],
    [/^CgA\s*\(ng\/mL\)$/i, 'Chromogranin A (CgA) (ng/mL)'],
    [/^5-HIAA\s*\(mg\/24h\)$/i, '24h Urine 5-HIAA (mg/24h)'],
    [/^NSE\s*\(ng\/mL\)$/i, 'NSE (ng/mL)'],
    [/较上次\s*/g, 'vs prev '],
    [/最后更新\s*/g, 'Last updated '],
    [/页码\s+/g, 'Page '],
    [/^参考[:：]\s*/, 'Ref: '],
    [/^共\s*(\d+)\s*点$/, '$1 pts'],
    [/^(\d+)\s*项$/, '$1 items'],
    [/^(\d+)\s*条$/, '$1 items'],
    [/^第\s*(\d+)\s*组[:：]?\s*/, 'Group $1: '],
    [/^已载\s*(\d+)\s*条（含\s*(\d+)\s*条示例）\/\s*快照\s*(\d+)\s*条\s*·\s*相关\s*(\d+)\s*条\s*·\s*非全库扫描\s*·\s*快照日期\s*([^·]+?)\s*·\s*登记状态未核实，以官方登记页为准。$/, 'Loaded $1 ($2 demo) / Snapshot $3 · Relevant $4 · Partial pool · Snapshot $5 · Status unverified; check official registry.'],
    [/^(\d+\s*\/\s*\d+|\d+)\s*项对得上（命中健康志愿者\/预防性疫苗硬性排除\s*·\s*仅登记字段对照，不是入组资格\s*·\s*状态未核实，以官方登记页为准）$/, '$1 field(s) aligned (Hard exclusion: healthy volunteers/vaccine · Field comparison only, not eligibility · Unverified)'],
    [/^(\d+\s*\/\s*\d+|\d+)\s*项对得上（可对照\s*(\d+)\s*项，待确认按\s*0\s*计\s*·\s*登记字段符合度不是入组资格\s*·\s*状态未核实，快照以官方登记页为准）$/, '$1 field(s) aligned ($2 comparable; pending=0 · Field match is not eligibility · Snapshot unverified)'],
    [/^[:：]\s*记录里是「([^」]*)」/, ': Recorded: "$1"'],
    [/·\s*条件要求[:：]\s*/g, ' · Criteria: '],
    [/^已收藏研究[:：]\s*/, 'Bookmarked Trial: '],
    [/^已定位报告[:：]\s*/, 'Located Report: '],
    [/^已切换至[:：]\s*/, 'Switched to: '],
    [/^已创建并切换至[:：]\s*/, 'Created & switched to: '],
    [/^已选择资料目录[:：]\s*/, 'Selected Data Dir: '],
    [/^数据目录已挂载[:：]\s*/, 'Data directory mounted: '],
    [/^已提交解析[:：]\s*/, 'Submitted for parsing: '],
    [/^已生成 AI 沟通草稿[:：]\s*/, 'Generated AI draft: '],
    [/^已核对并入库\s*(\d+)\s*条候选$/, 'Verified and saved $1 candidate(s)'],
    [/^一图秀最多同时叠加\s*(\d+)\s*项指标（已回弹勾选）$/, 'One-Chart overlays at most $1 metrics (selection reverted)'],
    [/^记录里是「([^」]*)」·\s*条件要求[:：]\s*/, 'Recorded: "$1" · Criteria: '],
    [/^标题「([^」]*)」未见 GEP-NET 相关关键词$/, 'Title "$1" lacks GEP-NET keywords'],
    [/·\s*离散点（不连折线）/g, '· Discrete dots (unconnected)'],
    [/（示例）/g, ' (Demo)'],
    [/（离散点）/g, ' (Dots)'],
    [/（离散）/g, ' (Dots)'],
    [/（(\d+)\s*点）/g, ' ($1 pts)'],
    [/次\/日/g, '/day'],
  ];

  var SORTED_DICT_KEYS = null;
  function getSortedDictKeys() {
    if (!SORTED_DICT_KEYS) {
      SORTED_DICT_KEYS = Object.keys(DICT).sort(function (a, b) { return b.length - a.length; });
    }
    return SORTED_DICT_KEYS;
  }

  function translateString(str) {
    if (currentLang !== 'en' || !str) return str;
    var trimmed = str.trim();
    if (!trimmed) return str;
    if (Object.prototype.hasOwnProperty.call(DICT, trimmed)) {
      return str.replace(trimmed, DICT[trimmed]);
    }
    var out = trimmed;
    for (var i = 0; i < PATTERNS.length; i++) {
      out = out.replace(PATTERNS[i][0], PATTERNS[i][1]);
    }
    if (/[\u4e00-\u9fa5]/.test(out)) {
      var keys = getSortedDictKeys();
      for (var j = 0; j < keys.length; j++) {
        var k = keys[j];
        if (k.length >= 2 && out.indexOf(k) !== -1) {
          out = out.split(k).join(DICT[k]);
        }
      }
    }
    return str.replace(trimmed, out);
  }

  var isTranslating = false;
  var observer = null;
  var ORIG_TEXT = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
  var ORIG_ATTRS = typeof WeakMap !== 'undefined' ? new WeakMap() : null;

  function recordOrigText(node) {
    if (ORIG_TEXT && !ORIG_TEXT.has(node)) {
      ORIG_TEXT.set(node, node.nodeValue);
    }
  }

  function recordOrigAttr(el, attr, val) {
    if (!ORIG_ATTRS) return;
    var map = ORIG_ATTRS.get(el);
    if (!map) {
      map = {};
      ORIG_ATTRS.set(el, map);
    }
    if (!Object.prototype.hasOwnProperty.call(map, attr)) {
      map[attr] = val;
    }
  }

  function translateSubtree(root) {
    if (!root || currentLang !== 'en') return;
    isTranslating = true;
    try {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      var nodes = [];
      var node;
      while ((node = walker.nextNode())) {
        var p = node.parentNode;
        if (!p) continue;
        var tag = p.nodeName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA') continue;
        if (p.id === 'lang-toggle' || (p.closest && p.closest('#lang-toggle'))) continue;
        if (/[\u4e00-\u9fa5]/.test(node.nodeValue || '')) {
          nodes.push(node);
        }
      }
      for (var i = 0; i < nodes.length; i++) {
        var curVal = nodes[i].nodeValue;
        var nextVal = translateString(curVal);
        if (nextVal !== curVal) {
          recordOrigText(nodes[i]);
          nodes[i].nodeValue = nextVal;
        }
      }
      var attrs = root.querySelectorAll ? root.querySelectorAll('[placeholder], [title], [aria-label], input[type="submit"][value], input[type="button"][value]') : [];
      for (var j = 0; j < attrs.length; j++) {
        var el = attrs[j];
        if (el.id === 'lang-toggle') continue;
        ['placeholder', 'title', 'aria-label', 'value'].forEach(function (attr) {
          if (attr === 'value' && el.tagName !== 'INPUT') return;
          var v = el.getAttribute(attr);
          if (v && /[\u4e00-\u9fa5]/.test(v)) {
            var tv = translateString(v);
            if (tv !== v) {
              recordOrigAttr(el, attr, v);
              el.setAttribute(attr, tv);
            }
          }
        });
      }
    } finally {
      isTranslating = false;
    }
  }

  function restoreSubtree(root) {
    if (!root) return;
    isTranslating = true;
    try {
      if (ORIG_TEXT) {
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
        var nodes = [];
        var node;
        while ((node = walker.nextNode())) {
          if (ORIG_TEXT.has(node)) nodes.push(node);
        }
        for (var i = 0; i < nodes.length; i++) {
          var orig = ORIG_TEXT.get(nodes[i]);
          if (nodes[i].nodeValue !== orig) nodes[i].nodeValue = orig;
        }
      }
      if (ORIG_ATTRS && root.querySelectorAll) {
        var els = root.querySelectorAll('*');
        for (var j = 0; j < els.length; j++) {
          var el = els[j];
          var map = ORIG_ATTRS.get(el);
          if (!map) continue;
          Object.keys(map).forEach(function (attr) {
            el.setAttribute(attr, map[attr]);
          });
        }
      }
    } finally {
      isTranslating = false;
    }
  }

  function ensureObserver() {
    if (typeof MutationObserver === 'undefined' || !document.body) return;
    if (currentLang === 'en') {
      if (!observer) {
        observer = new MutationObserver(function (mutations) {
          if (isTranslating || currentLang !== 'en') return;
          for (var i = 0; i < mutations.length; i++) {
            var m = mutations[i];
            if (m.type === 'childList') {
              for (var j = 0; j < m.addedNodes.length; j++) {
                var added = m.addedNodes[j];
                if (added.nodeType === 1) translateSubtree(added);
                else if (added.nodeType === 3 && added.parentNode) translateSubtree(added.parentNode);
              }
            } else if (m.type === 'characterData' && m.target && m.target.parentNode) {
              var p = m.target.parentNode;
              if (p.id !== 'lang-toggle' && /[\u4e00-\u9fa5]/.test(m.target.nodeValue || '')) {
                isTranslating = true;
                try {
                  var cur = m.target.nodeValue;
                  var tv = translateString(cur);
                  if (tv !== cur) {
                    recordOrigText(m.target);
                    m.target.nodeValue = tv;
                  }
                } finally {
                  isTranslating = false;
                }
              }
            }
          }
        });
      }
      observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    } else if (observer) {
      observer.disconnect();
    }
  }

  function applyStaticI18n() {
    var html = document.documentElement;
    if (html) html.lang = currentLang === 'en' ? 'en' : 'zh-CN';

    var toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
      toggleBtn.textContent = currentLang === 'en' ? '中文 / EN' : 'EN / 中';
      toggleBtn.setAttribute('aria-pressed', currentLang === 'en' ? 'true' : 'false');
      toggleBtn.setAttribute('title', currentLang === 'en' ? 'Switch to Chinese (切换中文)' : 'Switch to English (切换英文)');
    }

    if (currentLang === 'en') {
      document.title = 'GepNetPal · GEP-NET Patient Workbench';
      if (document.body) translateSubtree(document.body);
      ensureObserver();
    } else {
      ensureObserver();
      document.title = '小肠肽宝（GepNetPal）· 胃肠胰神经内分泌肿瘤工作台';
    }
  }

  function setLang(nextLang) {
    currentLang = normalizeLang(nextLang);
    try { global.localStorage.setItem(STORAGE_KEY, currentLang); } catch (_) {}
    if (currentLang === 'zh-CN') {
      if (observer) observer.disconnect();
      if (document.body) restoreSubtree(document.body);
    }
    applyStaticI18n();
  }

  function captureShellSnapshot() {}

  global.WB_I18N = {
    getLang: function () { return currentLang; },
    setLang: setLang,
    toggleLang: function () {
      setLang(currentLang === 'en' ? 'zh-CN' : 'en');
      return currentLang;
    },
    t: translateString,
    translateSubtree: translateSubtree,
    applyStaticI18n: applyStaticI18n,
    captureShellSnapshot: captureShellSnapshot,
  };
})(window);

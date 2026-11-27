/* 小肠肽宝（GepNetPal）· 胃肠胰神经内分泌肿瘤（GEP-NET · 罕见病 #31）· 演示数据（全部为合成示例资料） */
(function (global) {
  'use strict';

  var APP_INFO = {
    version: 'v0.1.0',
    build: '2026-11-27',
    notice: '演示数据（合成示例）· 仅做第①层事实整理与第②层患者向解释 · 不替代神经内分泌肿瘤多学科（MDT）评估与医生诊治'
  };

  var METRIC_GROUPS = [
    {
      key: 'biomarker',
      title: '神经内分泌标志物与肿瘤负荷',
      order: 1,
      desc: 'CgA（务必核对 PPI 质子泵抑制剂假阳性干扰）、24h 尿 5-HIAA、NSE、肝最大靶病灶径与 Ki-67 增殖指数'
    },
    {
      key: 'symptom',
      title: '类癌综合征离散症状追踪（离散点模式）',
      order: 2,
      desc: '面部潮红与分泌性腹泻每日离散发作次数（一图秀使用 chartMode: "dots" 离散点展示，不强行连线）'
    },
    {
      key: 'safety',
      title: 'PRRT 骨髓肾脏与类癌心脏病安全监测',
      order: 3,
      desc: '177Lu-DOTATATE PRRT 期间 eGFR/血小板骨髓毒性追踪，以及右心三尖瓣反流流速与 NT-proBNP 心脏随访'
    }
  ];

  var METRIC_DEFS = [
    {
      code: 'cga',
      title: '嗜铬粒蛋白 A（CgA）',
      shortTitle: 'CgA',
      unit: 'ng/mL',
      group: 'biomarker',
      kind: 'numeric',
      chartMode: 'line',
      refRange: '< 100 ng/mL（因试剂盒而异）',
      safetyNote: 'PPI 假阳性红线：奥美拉唑/艾司奥美拉唑等质子泵抑制剂、萎缩性胃炎及肾功能不全可显著拉高 CgA；采血前须与主诊医生核对 PPI 暴露与暂停窗口（常见 1–2 周），并尽量在同一检验科复查。'
    },
    {
      code: 'hiaa_24h',
      title: '24h 尿 5-HIAA',
      shortTitle: '24h 5-HIAA',
      unit: 'mg/24h',
      group: 'biomarker',
      kind: 'numeric',
      chartMode: 'line',
      refRange: '2.0–9.0 mg/24h',
      safetyNote: '留尿前 48–72 小时须避免香蕉、牛油果、菠萝、核桃、番茄及含色氨酸食物，以免假性升高；持续明显升高者需与医生核对经胸心脏超声（排查类癌心脏病）。'
    },
    {
      code: 'nse',
      title: '神经元特异性烯醇化酶（NSE）',
      shortTitle: 'NSE',
      unit: 'ng/mL',
      group: 'biomarker',
      kind: 'numeric',
      chartMode: 'line',
      refRange: '< 16.3 ng/mL',
      safetyNote: '溶血标本会导致 NSE 假性升高；常作为 G2 较高 Ki-67 或 G3 NET 患者的辅助动态参考，不可单独替代影像复查。'
    },
    {
      code: 'liver_lesion_cm',
      title: '肝最大靶病灶径（增强 CT/MRI）',
      shortTitle: '肝靶病灶',
      unit: 'cm',
      group: 'biomarker',
      kind: 'numeric',
      chartMode: 'line',
      refRange: '按同一影像模态纵向对比',
      safetyNote: '建议固定采用增强动脉期/门脉期 CT 或肝特异性对比剂 MRI，并与 68Ga-DOTATATE PET/CT 对照记录 SSTR 摄取变化。'
    },
    {
      code: 'flushing_cnt',
      title: '每日面部潮红发作次数',
      shortTitle: '潮红次数',
      unit: '次/日',
      group: 'symptom',
      kind: 'discrete',
      chartMode: 'dots',
      refRange: '0 次/日（无发作）',
      safetyNote: '离散计数指标（chartMode: dots）：记录诱因（饮酒、辛辣、情绪应激或热饮）及伴随心悸/低血压情况；术前或介入前须提醒医生准备短效奥曲肽防类癌危象。'
    },
    {
      code: 'diarrhea_cnt',
      title: '每日分泌性腹泻次数',
      shortTitle: '腹泻次数',
      unit: '次/日',
      group: 'symptom',
      kind: 'discrete',
      chartMode: 'dots',
      refRange: '≤ 1 次/日',
      safetyNote: '离散计数指标（chartMode: dots）：若持续水样便伴体重下降，可向医生确认需区分肿瘤分泌性腹泻、长效 SSA 引起的胰酶外分泌不足（脂肪泻）或胆汁酸吸收不良。'
    },
    {
      code: 'egfr',
      title: '估算肾小球滤过率（eGFR）',
      shortTitle: 'eGFR',
      unit: 'mL/min/1.73m²',
      group: 'safety',
      kind: 'numeric',
      chartMode: 'line',
      refRange: '≥ 60 mL/min/1.73m²',
      safetyNote: '177Lu-DOTATATE PRRT 核素治疗前必查肾功能，输注期间需同步给予赖氨酸/精氨酸氨基酸护肾液；每个周期前核对 eGFR 与肌酐。'
    },
    {
      code: 'plt',
      title: '血小板计数（PLT）',
      shortTitle: 'PLT',
      unit: '×10⁹/L',
      group: 'safety',
      kind: 'numeric',
      chartMode: 'line',
      refRange: '125–350 ×10⁹/L',
      safetyNote: 'PRRT 核素治疗或依维莫司/索凡替尼治疗期间需监测骨髓抑制；PRRT 每周期前通常核对血小板 ≥ 75×10⁹/L（以本院核医学科方案为准）。'
    },
    {
      code: 'trv_ms',
      title: '三尖瓣反流峰值流速（TRV）',
      shortTitle: '三尖瓣 TRV',
      unit: 'm/s',
      group: 'safety',
      kind: 'numeric',
      chartMode: 'line',
      refRange: '< 2.8 m/s',
      safetyNote: '类癌综合征患者（尤其 24h 尿 5-HIAA 明显升高者）每 6–12 个月复查经胸心脏超声（TTE）与 NT-proBNP，重点追踪三尖瓣与肺动脉瓣形态及反流。'
    }
  ];

  var PROFILES = {
    'gep-a': {
      profileKey: 'gep-a',
      name: '陈女士（示例）',
      tag: '胰腺无功能 NET G2 · 兰瑞肽+索凡替尼期',
      is_demo: 1,
      createdOn: '2026-03-10',
      meta: {
        stageLabel: '胰腺无功能 NET · WHO G2 · Ki-67 8%',
        subtypeNote: 'SSTR2 强阳性（+++）· 兰瑞肽 120mg Q4W + 索凡替尼 300mg QD 维持监测期',
        conditionNote: '胰腺体尾部无功能性神经内分泌肿瘤（pNET）伴肝多发转移 · WHO G2 · Ki-67 8%',
        pathologyConfirmed: '已确认胰腺穿刺病理：高分化神经内分泌肿瘤 WHO G2，核分裂象 3/2mm²，Ki-67 8%，Syn(+)/CgA(+)/SSTR2(3+)',
        sstrStatus: '68Ga-DOTATATE PET/CT 示胰尾原发灶及肝内病灶 Krenning 3–4 分高摄取，18F-FDG 低代谢',
        functionalType: '无功能性（无低血糖/顽固溃疡/类癌潮红）',
        preferInterventional: true
      },
      actionPlan: [
        'CgA 采血前 14 天核对 PPI（质子泵抑制剂）使用史，避免奥美拉唑等引起 CgA 假性升高。',
        '每 28 天按期肌注兰瑞肽 120mg（并登记注射部位），若未来评估 PRRT 须提前规划长效 SSA ≥4 周洗脱窗。',
        '索凡替尼 300mg QD 期间每周监测家庭血压与尿蛋白试纸，复诊携带肝增强 MRI 靶病灶测量对比。'
      ],
      workups: [
        {
          id: 'wa-1',
          date: '2026-03-18',
          category: '病理与免疫组化',
          title: '超声内镜引导胰尾穿刺活检（EUS-FNB）',
          primary_site: '胰腺体尾部',
          who_tier: 'WHO G2（高分化 NET）',
          ki67_index: 'Ki-67 8%',
          sstr_status: 'SSTR2（+++）强阳性',
          functional_type: '无功能性',
          result: '高分化 pNET WHO G2，Ki-67 8%，Syn(+)/CgA(+)/SSTR2(3+)，ATRX/DAXX 缺失待进一步分子复核',
          status: '已确认',
          source: '三甲医院病理科'
        },
        {
          id: 'wa-2',
          date: '2026-04-02',
          category: '核医学功能显像',
          title: '68Ga-DOTATATE + 18F-FDG 双示踪剂 PET/CT',
          primary_site: '胰腺体尾 + 肝 S4/S6',
          who_tier: 'WHO G2',
          ki67_index: 'Ki-67 8%',
          sstr_status: 'Krenning 4 分（高摄取）',
          functional_type: '无功能性',
          result: '胰尾及肝内病灶 68Ga-DOTATATE 显著高摄取（SUVmax 36.4），18F-FDG 未见明显高代谢灶',
          status: '已确认',
          source: '核医学科'
        },
        {
          id: 'wa-3',
          date: '2026-09-20',
          category: '影像纵向复查',
          title: '上腹部多期增强 MRI（肝靶病灶测量）',
          primary_site: '肝 S6 靶病灶',
          who_tier: 'WHO G2',
          ki67_index: 'Ki-67 8%',
          sstr_status: 'SSTR2 阳性',
          functional_type: '无功能性',
          result: '肝 S6 最大靶病灶由 3.8 cm 缩小至 2.9 cm，未见新发病灶',
          status: '已确认',
          source: '放射科'
        }
      ],
      labs: [
        { id: 'la-1', code: 'cga', value: 248, unit: 'ng/mL', date: '2026-04-10', org: '本院检验科', method: '化学发光', refRange: '<100', ppiNote: '当时服艾司奥美拉唑（存在 PPI 干扰）', source: '基线化验单' },
        { id: 'la-2', code: 'cga', value: 162, unit: 'ng/mL', date: '2026-06-15', org: '本院检验科', method: '化学发光', refRange: '<100', ppiNote: '已遵医嘱停 PPI 14 天后复测', source: '复诊化验单' },
        { id: 'la-3', code: 'cga', value: 124, unit: 'ng/mL', date: '2026-08-18', org: '本院检验科', method: '化学发光', refRange: '<100', ppiNote: '无 PPI 暴露', source: '复诊化验单' },
        { id: 'la-4', code: 'cga', value: 108, unit: 'ng/mL', date: '2026-10-22', org: '本院检验科', method: '化学发光', refRange: '<100', ppiNote: '无 PPI 暴露', source: '复诊化验单' },
        { id: 'la-5', code: 'cga', value: 96, unit: 'ng/mL', date: '2026-11-20', org: '本院检验科', method: '化学发光', refRange: '<100', ppiNote: '无 PPI 暴露', source: '近期复查' },

        { id: 'la-6', code: 'nse', value: 19.4, unit: 'ng/mL', date: '2026-04-10', org: '本院检验科', method: '电化学发光', refRange: '<16.3', source: '基线化验单' },
        { id: 'la-7', code: 'nse', value: 15.8, unit: 'ng/mL', date: '2026-06-15', org: '本院检验科', method: '电化学发光', refRange: '<16.3', source: '复诊化验单' },
        { id: 'la-8', code: 'nse', value: 14.1, unit: 'ng/mL', date: '2026-08-18', org: '本院检验科', method: '电化学发光', refRange: '<16.3', source: '复诊化验单' },
        { id: 'la-9', code: 'nse', value: 13.5, unit: 'ng/mL', date: '2026-10-22', org: '本院检验科', method: '电化学发光', refRange: '<16.3', source: '复诊化验单' },
        { id: 'la-10', code: 'nse', value: 12.9, unit: 'ng/mL', date: '2026-11-20', org: '本院检验科', method: '电化学发光', refRange: '<16.3', source: '近期复查' },

        { id: 'la-11', code: 'liver_lesion_cm', value: 3.8, unit: 'cm', date: '2026-04-10', org: '本院放射科', method: '增强 MRI', refRange: '纵向对比', source: '基线 MRI' },
        { id: 'la-12', code: 'liver_lesion_cm', value: 3.5, unit: 'cm', date: '2026-06-20', org: '本院放射科', method: '增强 MRI', refRange: '纵向对比', source: '复查 MRI' },
        { id: 'la-13', code: 'liver_lesion_cm', value: 3.1, unit: 'cm', date: '2026-08-24', org: '本院放射科', method: '增强 MRI', refRange: '纵向对比', source: '复查 MRI' },
        { id: 'la-14', code: 'liver_lesion_cm', value: 2.9, unit: 'cm', date: '2026-10-25', org: '本院放射科', method: '增强 MRI', refRange: '纵向对比', source: '复查 MRI' },
        { id: 'la-15', code: 'liver_lesion_cm', value: 2.8, unit: 'cm', date: '2026-11-22', org: '本院放射科', method: '增强 MRI', refRange: '纵向对比', source: '近期 MRI' },

        { id: 'la-16', code: 'egfr', value: 92, unit: 'mL/min/1.73m²', date: '2026-04-10', org: '本院检验科', method: 'CKD-EPI', refRange: '≥60', source: '基线肾功' },
        { id: 'la-17', code: 'egfr', value: 89, unit: 'mL/min/1.73m²', date: '2026-08-18', org: '本院检验科', method: 'CKD-EPI', refRange: '≥60', source: '复查肾功' },
        { id: 'la-18', code: 'egfr', value: 88, unit: 'mL/min/1.73m²', date: '2026-11-20', org: '本院检验科', method: 'CKD-EPI', refRange: '≥60', source: '近期肾功' },

        { id: 'la-19', code: 'plt', value: 224, unit: '×10⁹/L', date: '2026-04-10', org: '本院检验科', method: '血常规', refRange: '125–350', source: '基线血常规' },
        { id: 'la-20', code: 'plt', value: 196, unit: '×10⁹/L', date: '2026-08-18', org: '本院检验科', method: '血常规', refRange: '125–350', source: '复查血常规' },
        { id: 'la-21', code: 'plt', value: 188, unit: '×10⁹/L', date: '2026-11-20', org: '本院检验科', method: '血常规', refRange: '125–350', source: '近期血常规' },

        { id: 'la-22', code: 'flushing_cnt', value: 0, unit: '次/日', date: '2026-05-01', org: '居家日记', method: '患者自记', refRange: '0', source: '居家日记' },
        { id: 'la-23', code: 'flushing_cnt', value: 1, unit: '次/日', date: '2026-08-05', org: '居家日记', method: '患者自记', refRange: '0', source: '居家日记' },
        { id: 'la-24', code: 'flushing_cnt', value: 0, unit: '次/日', date: '2026-11-18', org: '居家日记', method: '患者自记', refRange: '0', source: '居家日记' },

        { id: 'la-25', code: 'diarrhea_cnt', value: 2, unit: '次/日', date: '2026-05-01', org: '居家日记', method: '患者自记', refRange: '≤1', source: '居家日记' },
        { id: 'la-26', code: 'diarrhea_cnt', value: 1, unit: '次/日', date: '2026-08-05', org: '居家日记', method: '患者自记', refRange: '≤1', source: '居家日记' },
        { id: 'la-27', code: 'diarrhea_cnt', value: 1, unit: '次/日', date: '2026-11-18', org: '居家日记', method: '患者自记', refRange: '≤1', source: '居家日记' }
      ],
      treatments: [
        {
          id: 'ta-1',
          kind: 'ssa',
          date: '2026-04-15',
          endDate: '2026-11-25',
          title: '兰瑞肽（Lanreotide）120mg 深部皮下 Q4W',
          category: '长效 SSA 兰瑞肽',
          detail: '每 28 天规律注射 120mg，记录注射后 2–3 天轻度脂便，随餐补充胰酶后缓解。',
          safetyNote: '若后续转为 177Lu-DOTATATE PRRT，长效 SSA 须按核医学医嘱提前洗脱 ≥ 4 周。',
          status: '持续维持',
          org: '神经内分泌肿瘤专科'
        },
        {
          id: 'ta-2',
          kind: 'targeted',
          date: '2026-06-25',
          endDate: '2026-11-25',
          title: '索凡替尼（Surufatinib）300mg QD 靶向维持',
          category: '靶向·索凡替尼',
          detail: '抗血管生成/VEGFR/FGFR1/CSF-1R 多靶点口服治疗；每两周复查尿常规蛋白及家庭血压。',
          safetyNote: '监测高血压与蛋白尿，手术或有创操作前与医生核对停药窗口。',
          status: '规律口服',
          org: '肿瘤内科'
        }
      ],
      questions: [
        { id: 'qa-1', date: '2026-11-24', text: '停用 PPI 后 CgA 已降至 96 ng/mL，下次复查还需查 24h 尿 5-HIAA 吗？', answered: false, is_private: false },
        { id: 'qa-2', date: '2026-11-24', text: '兰瑞肽 120mg 注射后偶尔脂便，胰酶胶囊随餐剂量是否需要微调？', answered: false, is_private: false },
        { id: 'qa-3', date: '2026-11-25', text: '如果后续考虑 177Lu-DOTATATE PRRT 或依维莫司序贯，长效 SSA 洗脱窗口怎么衔接？', answered: false, is_private: false }
      ],
      hospitals: [
        { id: 'ha-1', name: '复旦/协和系 NEN 多学科门诊（示例）', role: '主诊 MDT', note: '每 3 个月增强 MRI + 病理/核医学联审' }
      ],
      reports: [
        { id: 'ra-1', title: '胰尾穿刺病理与 SSTR2 免疫组化.pdf', date: '2026-03-18', type: '病理报告', status: '已确认', source: '三甲医院病理科' },
        { id: 'ra-2', title: '68Ga-DOTATATE 与 18F-FDG 双 PET.pdf', date: '2026-04-02', type: '核医学显像', status: '已确认', source: '核医学科' },
        { id: 'ra-3', title: '2026-11 复查 CgA/NSE/血常规/肾功.pdf', date: '2026-11-20', type: '检验报告', status: '已整理', source: '本院检验科' }
      ],
      docs: [
        { id: 'da-1', title: '胰尾穿刺病理原件.pdf', filePath: 'reports/2026-03-18-pnet-pathology.pdf', mimeType: 'application/pdf', date: '2026-03-18' }
      ],
      savedTrials: [],
      journal: [
        { id: 'ja-1', date: '2026-11-21', mood: '平稳安心', note: '家庭血压 124/78 mmHg，尿蛋白阴性；停 PPI 后复测 CgA 回到 100 以下心里踏实很多。', is_private: false },
        { id: 'ja-2', date: '2026-11-14', mood: '需要沟通', note: '（私密）担心长期口服索凡替尼疲乏影响带孙辈，下周想单独和家属聊聊分担安排。', is_private: true }
      ]
    },

    'gep-b': {
      profileKey: 'gep-b',
      name: '林先生（示例）',
      tag: '回肠类癌综合征 · 177Lu-DOTATATE PRRT 随访期',
      is_demo: 1,
      createdOn: '2026-01-12',
      meta: {
        stageLabel: '回肠 NET 伴类癌综合征 · WHO G2 · Ki-67 6%',
        subtypeNote: '68Ga-DOTATATE 强阳性 · 177Lu-DOTATATE PRRT 第 4 周期后随访与右心瓣膜监测期',
        conditionNote: '回肠神经内分泌肿瘤（小肠 NET）伴肝转移及类癌综合征 · WHO G2 · Ki-67 6% · PRRT 经治随访',
        pathologyConfirmed: '已确认回肠原发灶及肝穿刺病理：高分化 GEP-NET WHO G2，Ki-67 6%，SSTR2 强阳性（+++）',
        sstrStatus: '68Ga-DOTATATE PET/CT 示肝内多发转移灶 Krenning 4 分高摄取（PRRT 靶向条件明确）',
        functionalType: '功能性 · 类癌综合征（阵发性面部潮红 + 分泌性水样腹泻 + 24h 尿 5-HIAA 升高）',
        preferInterventional: true
      },
      actionPlan: [
        'PRRT 前长效 SSA 洗脱窗核对：每次 177Lu-DOTATATE 给药前停用长效奥曲肽 LAR ≥ 4 周（短效奥曲肽停用 ≥ 24 小时）。',
        '类癌危象预防红线：任何手术、肝动脉栓塞（TAE）或内镜有创操作前，务必提前告知医生备好静脉短效奥曲肽。',
        '类癌心脏病随访：因既往 24h 尿 5-HIAA 显著升高，每 6 个月复查经胸心脏超声（重点看三尖瓣反流流速 TRV）与 NT-proBNP。'
      ],
      workups: [
        {
          id: 'wb-1',
          date: '2026-01-20',
          category: '病理与免疫组化',
          title: '回肠原发灶切除及肝转移活检病理',
          primary_site: '回肠末端 + 肝转移',
          who_tier: 'WHO G2（高分化 NET）',
          ki67_index: 'Ki-67 6%',
          sstr_status: 'SSTR2（+++）弥漫强阳性',
          functional_type: '类癌综合征',
          result: '回肠高分化 NET WHO G2，Ki-67 6%，CgA(+)/Syn(+)/SSTR2(3+)',
          status: '已确认',
          source: '三甲医院病理科'
        },
        {
          id: 'wb-2',
          date: '2026-02-05',
          category: '核医学功能显像',
          title: 'PRRT 治疗前 68Ga-DOTATATE PET/CT 评估',
          primary_site: '肝多发转移灶',
          who_tier: 'WHO G2',
          ki67_index: 'Ki-67 6%',
          sstr_status: 'Krenning 4 分（高于脾脏摄取）',
          functional_type: '类癌综合征',
          result: '全肝主要病灶均一高表达 SSTR，SUVmax 42.1，满足 PRRT 受体显像基础',
          status: '已确认',
          source: '核医学科'
        },
        {
          id: 'wb-3',
          date: '2026-10-12',
          category: '类癌心脏病超声',
          title: '经胸心脏超声（TTE · 右心瓣膜专项）',
          primary_site: '三尖瓣 / 肺动脉瓣',
          who_tier: '右心随访',
          ki67_index: '—',
          sstr_status: '—',
          functional_type: '类癌心脏病筛查',
          result: '轻度三尖瓣反流（TRV 2.6 m/s），瓣叶未见明显增厚僵硬，LVEF 63%，建议 6 个月后复查',
          status: '已确认',
          source: '心超室'
        }
      ],
      labs: [
        { id: 'lb-1', code: 'cga', value: 680, unit: 'ng/mL', date: '2026-02-10', org: '本院检验科', method: '化学发光', refRange: '<100', ppiNote: '无 PPI 暴露', source: 'PRRT 前基线' },
        { id: 'lb-2', code: 'cga', value: 510, unit: 'ng/mL', date: '2026-04-22', org: '本院检验科', method: '化学发光', refRange: '<100', ppiNote: '无 PPI 暴露', source: 'PRRT C1 后' },
        { id: 'lb-3', code: 'cga', value: 390, unit: 'ng/mL', date: '2026-06-28', org: '本院检验科', method: '化学发光', refRange: '<100', ppiNote: '无 PPI 暴露', source: 'PRRT C2 后' },
        { id: 'lb-4', code: 'cga', value: 265, unit: 'ng/mL', date: '2026-09-04', org: '本院检验科', method: '化学发光', refRange: '<100', ppiNote: '无 PPI 暴露', source: 'PRRT C3 后' },
        { id: 'lb-5', code: 'cga', value: 195, unit: 'ng/mL', date: '2026-11-18', org: '本院检验科', method: '化学发光', refRange: '<100', ppiNote: '无 PPI 暴露', source: 'PRRT C4 随访' },

        { id: 'lb-6', code: 'hiaa_24h', value: 48.5, unit: 'mg/24h', date: '2026-02-10', org: '本院检验科', method: 'LC-MS/MS', refRange: '2.0–9.0', source: 'PRRT 前基线' },
        { id: 'lb-7', code: 'hiaa_24h', value: 36.2, unit: 'mg/24h', date: '2026-04-22', org: '本院检验科', method: 'LC-MS/MS', refRange: '2.0–9.0', source: 'PRRT C1 后' },
        { id: 'lb-8', code: 'hiaa_24h', value: 26.8, unit: 'mg/24h', date: '2026-06-28', org: '本院检验科', method: 'LC-MS/MS', refRange: '2.0–9.0', source: 'PRRT C2 后' },
        { id: 'lb-9', code: 'hiaa_24h', value: 18.4, unit: 'mg/24h', date: '2026-09-04', org: '本院检验科', method: 'LC-MS/MS', refRange: '2.0–9.0', source: 'PRRT C3 后' },
        { id: 'lb-10', code: 'hiaa_24h', value: 14.2, unit: 'mg/24h', date: '2026-11-18', org: '本院检验科', method: 'LC-MS/MS', refRange: '2.0–9.0', source: 'PRRT C4 随访' },

        { id: 'lb-11', code: 'flushing_cnt', value: 6, unit: '次/日', date: '2026-02-10', org: '居家症状卡', method: '离散计数', refRange: '0', source: 'PRRT 前日记' },
        { id: 'lb-12', code: 'flushing_cnt', value: 4, unit: '次/日', date: '2026-04-22', org: '居家症状卡', method: '离散计数', refRange: '0', source: 'PRRT C1 日记' },
        { id: 'lb-13', code: 'flushing_cnt', value: 3, unit: '次/日', date: '2026-06-28', org: '居家症状卡', method: '离散计数', refRange: '0', source: 'PRRT C2 日记' },
        { id: 'lb-14', code: 'flushing_cnt', value: 2, unit: '次/日', date: '2026-09-04', org: '居家症状卡', method: '离散计数', refRange: '0', source: 'PRRT C3 日记' },
        { id: 'lb-15', code: 'flushing_cnt', value: 1, unit: '次/日', date: '2026-11-18', org: '居家症状卡', method: '离散计数', refRange: '0', source: 'PRRT C4 日记' },

        { id: 'lb-16', code: 'diarrhea_cnt', value: 5, unit: '次/日', date: '2026-02-10', org: '居家症状卡', method: '离散计数', refRange: '≤1', source: 'PRRT 前日记' },
        { id: 'lb-17', code: 'diarrhea_cnt', value: 4, unit: '次/日', date: '2026-04-22', org: '居家症状卡', method: '离散计数', refRange: '≤1', source: 'PRRT C1 日记' },
        { id: 'lb-18', code: 'diarrhea_cnt', value: 2, unit: '次/日', date: '2026-06-28', org: '居家症状卡', method: '离散计数', refRange: '≤1', source: 'PRRT C2 日记' },
        { id: 'lb-19', code: 'diarrhea_cnt', value: 2, unit: '次/日', date: '2026-09-04', org: '居家症状卡', method: '离散计数', refRange: '≤1', source: 'PRRT C3 日记' },
        { id: 'lb-20', code: 'diarrhea_cnt', value: 1, unit: '次/日', date: '2026-11-18', org: '居家症状卡', method: '离散计数', refRange: '≤1', source: 'PRRT C4 日记' },

        { id: 'lb-21', code: 'egfr', value: 84, unit: 'mL/min/1.73m²', date: '2026-02-10', org: '本院检验科', method: 'CKD-EPI', refRange: '≥60', source: 'PRRT 前基线' },
        { id: 'lb-22', code: 'egfr', value: 80, unit: 'mL/min/1.73m²', date: '2026-06-28', org: '本院检验科', method: 'CKD-EPI', refRange: '≥60', source: 'PRRT C2 后' },
        { id: 'lb-23', code: 'egfr', value: 78, unit: 'mL/min/1.73m²', date: '2026-11-18', org: '本院检验科', method: 'CKD-EPI', refRange: '≥60', source: 'PRRT C4 随访' },

        { id: 'lb-24', code: 'plt', value: 218, unit: '×10⁹/L', date: '2026-02-10', org: '本院检验科', method: '血常规', refRange: '125–350', source: 'PRRT 前基线' },
        { id: 'lb-25', code: 'plt', value: 154, unit: '×10⁹/L', date: '2026-06-28', org: '本院检验科', method: '血常规', refRange: '125–350', source: 'PRRT C2 后' },
        { id: 'lb-26', code: 'plt', value: 132, unit: '×10⁹/L', date: '2026-11-18', org: '本院检验科', method: '血常规', refRange: '125–350', source: 'PRRT C4 随访' },

        { id: 'lb-27', code: 'trv_ms', value: 2.7, unit: 'm/s', date: '2026-02-15', org: '本院心超室', method: '经胸心超', refRange: '<2.8', source: '基线心超' },
        { id: 'lb-28', code: 'trv_ms', value: 2.6, unit: 'm/s', date: '2026-10-12', org: '本院心超室', method: '经胸心超', refRange: '<2.8', source: '复查心超' }
      ],
      treatments: [
        {
          id: 'tb-1',
          kind: 'ssa',
          date: '2026-02-18',
          endDate: '2026-11-22',
          title: '奥曲肽微球（Octreotide LAR）30mg 肌注（PRRT 前洗脱 ≥4 周）',
          category: '长效 SSA 奥曲肽',
          detail: '用于控制类癌潮红与腹泻；每次 PRRT 给药前停用长效奥曲肽 ≥4 周，核素输注后 24 小时恢复注射。',
          safetyNote: '长效 SSA 与 PRRT 同靶点竞争 SSTR，务必严格留足 4 周洗脱窗；短效奥曲肽皮下解救须在 PRRT 前 ≥24h 停用。',
          status: '规律维持',
          org: '神经内分泌肿瘤专科'
        },
        {
          id: 'tb-2',
          kind: 'prrt',
          date: '2026-03-20',
          endDate: '2026-10-08',
          title: '177Lu-DOTATATE PRRT 核素肽受体靶向治疗（共 4 周期 · 每 8 周）',
          category: '177Lu-DOTATATE PRRT',
          detail: '每周期 7.4 GBq，同步静滴赖氨酸/精氨酸氨基酸护肾液；第 1–4 周期均顺利完成，潮红由 6 次/日降至 1 次/日。',
          safetyNote: '随访期继续监测血常规（防迟发性骨髓抑制）及 eGFR 肾功能。',
          status: '4 周期完成·随访中',
          org: '核医学科'
        },
        {
          id: 'tb-3',
          kind: 'cardio',
          date: '2026-10-12',
          endDate: '2026-11-22',
          title: '类癌心脏病右心瓣膜超声与电解质随访',
          category: '类癌心脏病随访',
          detail: '复查经胸心超示轻度三尖瓣反流（TRV 2.6 m/s），NT-proBNP 168 pg/mL，保持每 6 个月心超复查。',
          safetyNote: '若出现下肢水肿、活动后气促或颈静脉怒张，提前联系心内科与主诊医生复查心超。',
          status: '定期监测',
          org: '心内科 / MDT'
        }
      ],
      questions: [
        { id: 'qb-1', date: '2026-11-22', text: '177Lu-DOTATATE 第 4 周期后血小板 132×10⁹/L，后续血常规需要多久复查一次？', answered: false, is_private: false },
        { id: 'qb-2', date: '2026-11-22', text: '24h 尿 5-HIAA 已从 48.5 降到 14.2 mg/24h，下次经胸心超安排在明年 4 月是否合适？', answered: false, is_private: false }
      ],
      hospitals: [
        { id: 'hb-1', name: '核医学与 NEN 多学科随访中心（示例）', role: 'PRRT 主诊中心', note: '核医学科 + 消化肿瘤科 + 心超室协同' }
      ],
      reports: [
        { id: 'rb-1', title: '回肠 NET 病理与 SSTR2 免疫组化.pdf', date: '2026-01-20', type: '病理报告', status: '已确认', source: '三甲医院病理科' },
        { id: 'rb-2', title: '177Lu-DOTATATE PRRT 第 4 周期出院小结.pdf', date: '2026-10-08', type: '核医学治疗', status: '已确认', source: '核医学科' },
        { id: 'rb-3', title: '经胸心脏超声（右心瓣膜评估）.pdf', date: '2026-10-12', type: '心超报告', status: '已确认', source: '心超室' }
      ],
      docs: [
        { id: 'db-1', title: 'PRRT 第 4 周期小结原件.pdf', filePath: 'reports/2026-10-08-prrt-c4.pdf', mimeType: 'application/pdf', date: '2026-10-08' }
      ],
      savedTrials: [],
      journal: [
        { id: 'jb-1', date: '2026-11-19', mood: '稳步好转', note: '完成 4 周期 PRRT 后潮红减少到每天最多 1 次，晚上能连续睡 6 小时以上。', is_private: false },
        { id: 'jb-2', date: '2026-11-12', mood: '需要沟通', note: '（私密）家里老人还不知道我做的是核素治疗，住院后隔离那几天压力有点大。', is_private: true }
      ]
    }
  };

  var FICTIONAL_TRIALS = [
    {
      trialKey: 'DEMO-GEPNET-001',
      title: '【合成示例】177Lu-DOTATATE 联合或序贯对比高剂量长效 SSA 用于 SSTR 阳性高分化 GEP-NET（WHO G2/G3）多中心 III 期研究',
      studyType: 'Interventional',
      status: '示例条目（非真实招募 · 未核实）',
      country: '中国 / 多中心（示例）',
      sourceUrl: 'https://clinicaltrials.gov/search?cond=Gastroenteropancreatic+Neuroendocrine+Tumor',
      snapshotDate: '2026-11-27',
      fictional: true
    },
    {
      trialKey: 'DEMO-GEPNET-002',
      title: '【合成示例】索凡替尼 / 卡博替尼在既往接受 SSA 或 PRRT 进展的晚期胰腺与肠源性 GEP-NET 患者中的随访队列研究',
      studyType: 'Observational',
      status: '示例条目（非真实招募 · 未核实）',
      country: '中国（示例）',
      sourceUrl: 'https://clinicaltrials.gov/search?cond=Neuroendocrine+Tumors',
      snapshotDate: '2026-11-27',
      fictional: true
    },
    {
      trialKey: 'DEMO-HV-EXCLUSION-003',
      title: '【硬性排除对照示例】健康志愿者（Healthy Volunteers）单次给药药代动力学与预防性疫苗安全性 I 期研究',
      studyType: 'Interventional',
      status: '仅招募健康受试者（用于验证硬性条件不满足排除 · 未核实）',
      country: '对照样本（示例）',
      sourceUrl: 'https://clinicaltrials.gov/',
      snapshotDate: '2026-11-27',
      fictional: true
    }
  ];

  var SNAPSHOT_META = {
    snapshotDate: '2026-11-27',
    recordCount: 0,
    relevant: 0,
    channels: ['ClinicalTrials.gov v2 API']
  };

  var REAL_SAMPLE_TRIALS = [];

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  global.DEMO_DATA = {
    APP_INFO: APP_INFO,
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    PROFILES: PROFILES,
    FICTIONAL_TRIALS: FICTIONAL_TRIALS,
    REAL_SAMPLE_TRIALS: REAL_SAMPLE_TRIALS,
    SNAPSHOT_META: SNAPSHOT_META,
    clone: clone
  };
})(typeof window !== 'undefined' ? window : globalThis);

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

  /* 精确短语词典（覆盖壳层、导航、看板、指标、一图秀、治疗泳道、临床研究、照护日记、设置与弹窗） */
  var DICT = {
    '小肠肽宝（GepNetPal）· 胃肠胰神经内分泌肿瘤工作台': 'GepNetPal · GEP-NET Patient Workbench',
    '小肠肽宝（GepNetPal）· 胃肠胰神经内分泌肿瘤（GEP-NET · 罕见病 #31）患者信息整理工具 · 不替代医生诊治': 'GepNetPal · GEP-NET (Rare Disease #31) Patient Record Organizer · Not a substitute for clinical care',
    '小肠肽宝 GepNetPal · 交互原型': 'GepNetPal · Interactive Prototype',
    '模拟资料': 'Synthetic Demo Data',
    '演示模式 · 未挂载': 'Demo Mode · Unmounted',
    '演示模式（只读演示，未挂本机目录）': 'Demo Mode (Read-only, no local data dir)',
    '小肠肽宝': 'GepNetPal',
    'GepNetPal · 胃肠胰神经内分泌肿瘤': 'GepNetPal · GEP-NET Workbench',
    '小肠肽宝工作台': 'GepNetPal Workbench',
    '小 X 宝家族 · 罕见病 #31': 'xtra-care Family · Rare Disease #31',
    '守住 CgA/PPI 干扰核对、PRRT 前长效 SSA 洗脱与类癌危象预防红线。': 'Guardrails: CgA/PPI interference check, long-acting SSA washout before PRRT, and carcinoid crisis prevention.',
    '使用指南与说明 ↗': 'User Guide & Notes ↗',
    '跳到主要内容': 'Skip to main content',
    '资料目录': 'Data Dir',
    '未挂载': 'Unmounted',
    '已挂载': 'Mounted',
    '已连接': 'Connected',
    '设置': 'Settings',
    '已激活': 'Active',
    '本机 SQLite 已连接': 'Local SQLite connected',
    '演示模式': 'Demo Mode',
    '目录': 'Dir',
    '陈女士': 'Ms. Chen',
    '疾病概要（?）': 'Disease Primer (?)',
    '疾病概要': 'Disease Primer',
    '潮红腹泻': 'Flushing / Diarrhea',
    'CgA / 5-HIAA / NSE / 潮红腹泻 / eGFR': 'CgA / 5-HIAA / NSE / Flushing & Diarrhea / eGFR',
    '大字 Aa': 'Large Aa',
    'AI 对话': 'AI Chat',
    '切换或新建档案': 'Switch or create profile',
    '切换档案': 'Switch Profile',
    '关闭': 'Close',
    '当前档案': 'Active',
    '切换': 'Switch',
    '查看': 'View',
    '保存': 'Save',
    '取消': 'Cancel',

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
    '疾病概要 (?)': 'Disease Primer (?)',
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
    '一图秀 · 生物标志物、靶病灶与潮红/腹泻离散点归一化时间轴': 'One-Chart · Normalized Biomarkers, Target Lesions & Discrete Symptoms',
    '每条数值曲线按全期 min/max 独立归一化；潮红/腹泻采用离散点模式（chartMode: dots）不强行连线；右侧留白充足（padR=176）完整展示末端读数；开关顶部 SSA/靶向/PRRT 泳道不改变曲线坐标。': 'Each curve is min/max normalized independently; flushing & diarrhea use discrete dots (chartMode: dots); padR=176 keeps right-side labels unclipped; toggling top treatment lanes never alters curve coordinates.',
    '显示顶部 SSA / 索凡替尼 / 177Lu-DOTATATE PRRT 治疗泳道（开关不改变数值曲线坐标）': 'Show top SSA / Surufatinib / 177Lu-DOTATATE PRRT lanes (toggling never alters curve coordinates)',
    '长效 SSA 兰瑞肽': 'Long-Acting SSA (Lanreotide)',
    '靶向·索凡替尼': 'Targeted · Surufatinib',
    '肝靶病灶': 'Liver Lesion',
    '潮红次数': 'Flushing',
    '腹泻次数': 'Diarrhea',
    '三尖瓣 TRV': 'Tricuspid TRV',
    '胰腺无功能 NET · WHO G2 · Ki-67 8% · SSTR2 强阳性（+++）· 兰瑞肽 120mg Q4W + 索凡替尼 300mg QD 维持监测期': 'Pancreatic Non-Functional NET · WHO G2 · Ki-67 8% · SSTR2 (+++) · Lanreotide 120mg Q4W + Surufatinib 300mg QD Maintenance',
    '小肠肽宝 GepNetPal · 胃肠胰神经内分泌肿瘤（GEP-NET · 罕见病 #31）': 'GepNetPal · Gastroenteropancreatic Neuroendocrine Tumor (GEP-NET · Rare Disease #31)',
    '核心指标与翻转卡': 'Metrics & Flip Cards',
    '查看一图秀': 'Open One-Chart',
    '疾病概要 (?)': 'Disease Primer (?)',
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
    '已归档': 'Archived',
    'GEP-NET 照护双安全红线': 'GEP-NET Dual Safety Redlines',
    '1. 嗜铬/CgA 与 PPI 干扰红线：停用质子泵抑制剂（PPI）未满 1–2 周测得的 CgA 升高须标注干扰，不直接判为进展；同时排除萎缩性胃炎与肾衰干扰': '1. CgA & PPI Interference: CgA elevation measured <1–2 weeks after stopping PPIs must be flagged for false-positive interference (also check atrophic gastritis / renal impairment).',
    '2. PRRT 前长效 SSA 洗脱与类癌危象预防：177Lu-DOTATATE 每次给药前 4–6 周停用长效 SSA；有创操作/麻醉/介入前备妥静脉奥曲肽防类癌危象': '2. PRRT SSA Washout & Carcinoid Crisis: Stop long-acting SSA 4–6 weeks before each 177Lu-DOTATATE dose; have IV octreotide ready before surgery/anesthesia/procedures.',
    '3. 仅记录 Ki-67 / 分裂象 / SSTR 显像与症状客观频率，不自动作 WHO 分级裁定': '3. Record Ki-67, mitotic count, SSTR imaging, and symptom frequency objectively—no automated WHO grading.',

    // 患者档案
    '陈女士（示例）的资料': 'Ms. Chen (Demo) Profile',
    '陈女士（示例）': 'Ms. Chen (Demo)',
    '周先生（示例）的资料': 'Mr. Zhou (Demo) Profile',
    '周先生（示例）': 'Mr. Zhou (Demo)',
    '胰腺无功能 NET · WHO G2 · Ki-67 8%': 'Pancreatic Non-Functional NET · WHO G2 · Ki-67 8%',

    // 指标与 3D 翻转卡
    '新增 GEP-NET 指标与离散症状节点（写库闭环）': 'Add GEP-NET Biomarker or Discrete Symptom Point',
    '指标': 'Metric',
    '数值': 'Value',
    '检测机构 / 场景': 'Lab / Context',
    '保存指标记录': 'Save Record',
    '血清嗜铬粒蛋白 A (CgA)': 'Serum Chromogranin A (CgA)',
    '嗜铬粒蛋白 A (CgA)': 'Chromogranin A (CgA)',
    '24h 尿 5-羟吲哚乙酸 (5-HIAA)': '24h Urine 5-HIAA',
    '神经元特异性烯醇化酶 (NSE)': 'Neuron-Specific Enolase (NSE)',
    '最大肝转移灶径': 'Largest Liver Lesion Diameter',
    'Ki-67 增殖指数': 'Ki-67 Proliferation Index',
    '血清肌酐 (SCr)': 'Serum Creatinine (SCr)',
    '每日潮红发作次数': 'Daily Flushing Episodes',
    '每日腹泻排便次数': 'Daily Diarrhea Frequency',
    '潮红发作次数': 'Flushing Episodes',
    '腹泻排便次数': 'Diarrhea Frequency',
    '参考内': 'Within Ref',
    '客观追踪': 'Objective Track',
    '高于参考 · 核对 PPI 干扰': 'Above Ref · Check PPI',
    '点击翻转查看安全核对与趋势 ↻': 'Click to flip for safety check & trend ↻',
    '再次点击翻回正面 ↺': 'Click again to flip back ↺',

    // 一图秀
    '一图秀 · 连续肿瘤负荷/生化趋势与潮红腹泻离散点归一化时间轴': 'One-Chart · Normalized Tumor/Biomarker Curves & Discrete Symptom Dots',
    '连续数值指标按全期 min/max 独立归一化；潮红与腹泻次数采用离散点模式（chartMode: dots）不强行连线；右侧留白充足（padR=188）完整展示末端读数；开关顶部 4 条治疗泳道不改变数值曲线坐标。': 'Continuous metrics are min/max normalized independently; flushing & diarrhea use discrete dots (no line connection); padR=188 prevents right-edge clipping; toggling the 4 treatment lanes never shifts curve coordinates.',
    '显示顶部 4 条治疗泳道（兰瑞肽 / 奥曲肽 / PRRT / 依维莫司，开关不改变数值曲线坐标）': 'Show top 4 treatment lanes (Lanreotide / Octreotide / PRRT / Everolimus; toggling never alters curve coordinates)',
    '长效生长抑素类似物 (SSA)': 'Long-Acting SSA',
    '177Lu-DOTATATE PRRT': '177Lu-DOTATATE PRRT',
    '依维莫司 / 舒尼替尼': 'Everolimus / Sunitinib',
    '肝动脉栓塞 / 局部治疗': 'Hepatic Embolization / Local Rx',

    // 临床研究
    '全部类型': 'All Study Types',
    '干预性试验 (Interventional)': 'Interventional Trials',
    '观察性/登记研究': 'Observational / Registry',
    '仅显示干预性临床试验': 'Interventional Trials Only',
    '收藏并跟进': 'Bookmark Trial',
    '已收藏': 'Bookmarked',
    '带入 AI 就诊提问': 'Ask AI About Trial',
    '官方登记页 ↗': 'Official Registry ↗',
    '忽略此条': 'Dismiss',
    '硬性条件不满足': 'Hard Exclusion',
    '高度匹配': 'Strong Match',
    '潜在相关': 'Potentially Relevant',
    '低匹配': 'Low Match',

    // 照护与日记 / 设置
    '全部时间': 'All Time',
    '通过浏览器/宿主选择目录': 'Choose Directory via Host / Browser',
    '确认入库': 'Commit Import',
    '本机数据不上传': 'Local-First · Never Uploaded',
    '0 患者访谈 · 0 临床审核 · 解读归主诊医生': '0 Patient Interviews · 0 Clinical Sign-off · Interpretation by Physician',
  };

  /* 常见短语模式替换（在精确匹配之外处理带数值的句子） */
  var PATTERNS = [
    [/^当前档案[:：]\s*/, 'Active: '],
    [/\s*·\s*目录[:：]\s*/g, ' · Dir: '],
    [/^CgA\s*\(ng\/mL\)$/i, 'Chromogranin A (CgA) (ng/mL)'],
    [/^5-HIAA\s*\(mg\/24h\)$/i, '24h Urine 5-HIAA (mg/24h)'],
    [/^NSE\s*\(ng\/mL\)$/i, 'NSE (ng/mL)'],
    [/^较上次\s*/, 'vs prev '],
    [/^参考[:：]\s*/, 'Ref: '],
    [/^共\s*(\d+)\s*点$/, '$1 pts'],
    [/^(\d+)\s*项$/, '$1 items'],
    [/^(\d+)\s*条$/, '$1 items'],
    [/^第\s*(\d+)\s*组[:：]?\s*/, 'Group $1: '],
    [/·\s*离散点（不连折线）/g, '· Discrete dots (unconnected)'],
    [/（示例）/g, ' (Demo)'],
    [/（离散点）/g, ' (Dots)'],
    [/（离散）/g, ' (Dots)'],
    [/次\/日/g, '/day'],
  ];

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
    // Partial dictionary replacements inside longer composite sentences (longest keys first!)
    if (/[\u4e00-\u9fa5]/.test(out)) {
      var keys = Object.keys(DICT).sort(function (a, b) { return b.length - a.length; });
      for (var j = 0; j < keys.length; j++) {
        var k = keys[j];
        if (k.length >= 2 && out.indexOf(k) !== -1) {
          out = out.split(k).join(DICT[k]);
        }
      }
    }
    return str.replace(trimmed, out);
  }

  function translateSubtree(root) {
    if (!root || currentLang !== 'en') return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var node;
    while ((node = walker.nextNode())) {
      var p = node.parentNode;
      if (!p) continue;
      var tag = p.nodeName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA') continue;
      if (/[\u4e00-\u9fa5]/.test(node.nodeValue || '')) {
        nodes.push(node);
      }
    }
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].nodeValue = translateString(nodes[i].nodeValue);
    }
    var attrs = root.querySelectorAll('[placeholder], [title], [aria-label]');
    for (var j = 0; j < attrs.length; j++) {
      var el = attrs[j];
      ['placeholder', 'title', 'aria-label'].forEach(function (attr) {
        var v = el.getAttribute(attr);
        if (v && /[\u4e00-\u9fa5]/.test(v)) {
          el.setAttribute(attr, translateString(v));
        }
      });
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
      translateSubtree(document.querySelector('.prototype-bar'));
      translateSubtree(document.querySelector('.sidebar'));
      translateSubtree(document.querySelector('.topbar'));
      translateSubtree(document.querySelector('.app-footer'));
    } else {
      document.title = '小肠肽宝（GepNetPal）· 胃肠胰神经内分泌肿瘤工作台';
    }
  }

  function setLang(nextLang) {
    currentLang = normalizeLang(nextLang);
    try { global.localStorage.setItem(STORAGE_KEY, currentLang); } catch (_) {}
    if (currentLang === 'zh-CN') {
      // Reload clean Chinese DOM from original template state if needed by app.js re-render,
      // or let caller reload shell strings cleanly.
      var bar = document.querySelector('.prototype-bar');
      var side = document.querySelector('.sidebar');
      var topbar = document.querySelector('.topbar');
      var footer = document.querySelector('.app-footer');
      if (SHELL_SNAPSHOT) {
        if (bar && SHELL_SNAPSHOT.bar) bar.innerHTML = SHELL_SNAPSHOT.bar;
        if (side && SHELL_SNAPSHOT.side) side.innerHTML = SHELL_SNAPSHOT.side;
        if (topbar && SHELL_SNAPSHOT.topbar) topbar.innerHTML = SHELL_SNAPSHOT.topbar;
        if (footer && SHELL_SNAPSHOT.footer) footer.innerHTML = SHELL_SNAPSHOT.footer;
      }
    }
    applyStaticI18n();
  }

  var SHELL_SNAPSHOT = null;
  function captureShellSnapshot() {
    if (SHELL_SNAPSHOT) return;
    var bar = document.querySelector('.prototype-bar');
    var side = document.querySelector('.sidebar');
    var topbar = document.querySelector('.topbar');
    var footer = document.querySelector('.app-footer');
    SHELL_SNAPSHOT = {
      bar: bar ? bar.innerHTML : '',
      side: side ? side.innerHTML : '',
      topbar: topbar ? topbar.innerHTML : '',
      footer: footer ? footer.innerHTML : '',
    };
  }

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

/* 36 号 · 疾病概要数据（小肠肽宝 GepNetPal · 胃肠胰神经内分泌肿瘤 GEP-NET · 罕见病 #31） */
(function (global) {
  'use strict';

  global.DISEASE_PRIMER = {
    brand: '小肠肽宝 GepNetPal',
    name: '胃肠胰神经内分泌肿瘤（GEP-NET）',
    en: 'Gastroenteropancreatic Neuroendocrine Tumors',
    updated: '2026-11-27',
    title: '胃肠胰神经内分泌肿瘤（Gastroenteropancreatic Neuroendocrine Tumors, GEP-NET）',
    subtitle: '第 ② 层患者向解释 · 不构成诊断或治疗选择 · 具体方案请以神经内分泌肿瘤多学科团队（MDT）评估为准',
    disclaimer: '本页仅用于帮助患者与照护者理解公开医学指南与就诊沟通背景；「选哪个方案 / 何时调整用药或评估 PRRT」固定出口：这一句需要问你的医生。',
    sections: [
      {
        id: 'definition',
        title: '定义',
        intro: '胃肠胰神经内分泌肿瘤（GEP-NET，中国《第二批罕见病目录》第 31 号）是一类起源于胃、十二指肠、空回肠、结直肠及胰腺等部位神经内分泌细胞的异质性肿瘤，既包含无激素分泌症状的无功能性肿瘤，也包含可引起类癌综合征（面部潮红、分泌性腹泻）或胰岛素瘤/胃泌素瘤等功能性亚型。',
        points: [
          'WHO 组织学分化与增殖分级：依据 2019/2022 WHO 消化系统神经内分泌肿瘤分类，高分化神经内分泌肿瘤（NET）按核分裂象数与 Ki-67 增殖指数划分为 G1（Ki-67 < 3%）、G2（Ki-67 3%–20%）与 G3（Ki-67 > 20%），并与低分化神经内分泌癌（NEC）严格区分。',
          '生长抑素受体（SSTR）特征：多数高分化 G1/G2 GEP-NET 细胞表面高表达生长抑素受体（尤其是 SSTR2），这是 68Ga-DOTATATE PET/CT 功能显像、长效生长抑素类似物（SSA）及 177Lu-DOTATATE PRRT 核素靶向治疗的生物学基础。',
          '本工作台仅用于整理已确认的原发部位、WHO 分级与 Ki-67、SSTR 显像、生物标志物（CgA/24h 尿 5-HIAA/NSE）与症状日记事实，不替代神经内分泌肿瘤 MDT 诊断。'
        ],
        sources: [
          {
            org: 'Orphanet',
            doc: 'Gastroenteropancreatic neuroendocrine tumor (ORPHA:100093)',
            version: '官方罕见病知识库条目',
            url: 'https://www.orpha.net/en/disease/detail/100093',
            entry: true,
            kind: 'hub',
            note: 'Orphanet 公开罕见病分类与概述入口'
          },
          {
            org: 'PubMed / WHO',
            doc: 'WHO Classification of Tumours of the Digestive System: Neuroendocrine Neoplasms (PMID 31489606)',
            version: 'WHO 分级规范文献 · PubMed',
            url: 'https://pubmed.ncbi.nlm.nih.gov/31489606/',
            original: true,
            kind: 'fulltext',
            note: 'PubMed 官方消化系统神经内分泌肿瘤 WHO 分类文献条目'
          }
        ]
      },
      {
        id: 'evidence',
        title: '医学资料规范和指南情况',
        intro: 'NCCN《神经内分泌与肾上腺肿瘤临床实践指南》、欧洲神经内分泌肿瘤学会（ENETS）共识指南及 ESMO《胃肠胰神经内分泌肿瘤临床实践指南》均对病理分级建档、生物标志物干扰核对与核素治疗安全窗口作出了明确规范。',
        points: [
          '标准建档四要素：原发部位（胰腺/小肠/胃/直肠等）、WHO 分级与 Ki-67 百分数、功能性状态（是否伴类癌综合征等激素症状）以及 SSTR 功能显像（68Ga-DOTATATE PET/CT 或 SSTR2 免疫组化）。',
          '安全红线一（CgA 采血 PPI 假阳性干扰与长效 SSA 洗脱窗）：奥美拉唑等质子泵抑制剂（PPI）可引起嗜铬粒蛋白 A（CgA）显著假性升高；接受 177Lu-DOTATATE PRRT 治疗前，长效 SSA（奥曲肽微球/兰瑞肽）通常须停用洗脱 ≥ 4 周、短效奥曲肽停用 ≥ 24 小时，具体时间以核医学医嘱为准。',
          '安全红线二（类癌危象预防与类癌心脏病监测）：伴类癌综合征或 24h 尿 5-HIAA 升高者在接受手术、麻醉或肝动脉栓塞前须提前与医生核对静脉奥曲肽预防类癌危象，并按指南定期复查经胸心脏超声（TTE）与 NT-proBNP 追踪右心瓣膜。'
        ],
        table: {
          head: ['指南/机构', '核心规范范围', '原件与官方入口'],
          rows: [
            [
              'NCCN Guidelines',
              'Neuroendocrine and Adrenal Tumors（GEP-NET 分级、SSA、靶向与 PRRT 路径）',
              { text: 'NCCN 官方指南入口（需自行注册）', kind: 'hub', note: 'NCCN 临床版需在官网免费注册登录后查阅全文', url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1448' }
            ],
            [
              'ESMO Clinical Practice Guidelines',
              'Gastroenteropancreatic neuroendocrine neoplasms: ESMO Guidelines (Ann Oncol 2020, PMID 32272208)',
              { text: 'PubMed 文献条目', kind: 'fulltext', url: 'https://pubmed.ncbi.nlm.nih.gov/32272208/' }
            ],
            [
              'ENETS Guidance Papers',
              'European Neuroendocrine Tumor Society 消化胰腺 NEN 与类癌综合征管理共识',
              { text: 'ENETS 官方指南入口', kind: 'hub', note: 'ENETS 学会公开指南目录页，部分全文需通过期刊平台查阅', url: 'https://www.enets.org/enets_guidelines.html' }
            ]
          ]
        },
        sources: [
          {
            org: 'NCCN',
            doc: 'NCCN Clinical Practice Guidelines in Oncology: Neuroendocrine and Adrenal Tumors',
            version: '官方临床指南入口',
            url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1448',
            entry: true,
            kind: 'hub',
            note: '需在 NCCN 官网注册登录后查阅全文'
          },
          {
            org: 'ESMO / PubMed',
            doc: 'Gastroenteropancreatic neuroendocrine neoplasms: ESMO Clinical Practice Guidelines (PMID 32272208)',
            version: 'ESMO 共识指南 · PubMed',
            url: 'https://pubmed.ncbi.nlm.nih.gov/32272208/',
            original: true,
            kind: 'fulltext',
            note: 'ESMO 胃肠胰神经内分泌肿瘤指南 PubMed 官方条目'
          },
          {
            org: 'ENETS',
            doc: 'ENETS Consensus Guidelines for Gastroenteropancreatic Neuroendocrine Neoplasms',
            version: 'ENETS 学会指南目录',
            url: 'https://www.enets.org/enets_guidelines.html',
            entry: true,
            kind: 'hub',
            note: 'ENETS 官方指南汇总入口，具体共识全文请按年份在对应期刊页打开'
          }
        ]
      },
      {
        id: 'landscape',
        title: '目前治疗全景概要',
        ordering: {
          mode: 'source-order',
          sourceUrl: 'https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=208700',
          rationale: '按外科/局部介入减瘤、长效生长抑素类似物（SSA）症状与增殖控制、分子靶向治疗、以及 SSTR 阳性肽受体放射性核素治疗（PRRT）的指南常规顺序列出，不作方案优劣排序。'
        },
        intro: 'GEP-NET 的多学科治疗路径高度依赖原发部位、WHO 分级、SSTR 表达及是否伴随激素分泌症状。',
        points: [
          '外科手术与肝脏局部治疗：局限期患者优先评估根治性切除；伴肝转移且以肝脏负荷为主者，MDT 常讨论减瘤手术、射频/微波消融或经动脉栓塞（TAE/TACE，类癌综合征者术前须备奥曲肽防危象）。',
          '生长抑素类似物（SSA）：奥曲肽微球（Octreotide LAR）与兰瑞肽（Lanreotide）兼具控制类癌潮红/腹泻症状与抑制 SSTR 阳性高分化 GEP-NET 肿瘤增殖的双重作用；伴难治性类癌腹泻者指南亦列出口服色氨酸羟化酶抑制剂特罗司他乙酯（Telotristat）。',
          '分子靶向治疗与化疗：mTOR 抑制剂依维莫司（Everolimus）、抗血管生成多靶点抑制剂索凡替尼（Surufatinib）/舒尼替尼（Sunitinib）/卡博替尼（Cabozantinib），以及胰腺 NET G2/G3 常用的替莫唑胺联合卡培他滨（CAPTEM）方案。',
          '肽受体放射性核素治疗（PRRT）：177Lu-DOTATATE（Lutathera）适用于 SSTR 阳性 GEP-NET，输注期间联合氨基酸液护肾、治疗前停用长效 SSA 洗脱并定期随访血常规与肾功能。以上全景仅列公开医学路径，不代表任何一项适合你，具体「选择何种序贯方案或何时评估 PRRT」，这一句需要问你的医生。'
        ],
        table: {
          head: ['管理维度', '公开指南常见路径（不替代个体化医嘱）'],
          rows: [
            ['症状控制与一线抗增殖', '长效 SSA（兰瑞肽 / 奥曲肽微球）+ 必要时短效奥曲肽解救或胰酶补充'],
            ['分子靶向与系统化疗', '索凡替尼 / 依维莫司 / 舒尼替尼 / 卡博替尼；pNET 可讨论 CAPTEM 方案'],
            ['SSTR 核素靶向（PRRT）', '177Lu-DOTATATE 4 周期 + 氨基酸护肾 + 长效 SSA 洗脱窗 + 骨髓肾功随访']
          ]
        },
        sources: [
          {
            org: 'FDA / DailyMed',
            doc: 'LUTATHERA (lutetium Lu 177 dotatate) — Prescribing Information',
            version: 'FDA 官方批准说明书入口',
            url: 'https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=208700',
            entry: true,
            kind: 'hub',
            note: 'FDA 官方药物说明书查询入口（含长效 SSA 洗脱 ≥4 周与氨基酸护肾说明）'
          }
        ]
      },
      {
        id: 'trend',
        title: '发展趋势',
        intro: '以下仅列已发表文献或已公开登记的客观事件与版本更替，不作疗效推断或医疗建议。',
        points: [
          'NETTER-2 研究数据发表与一线扩展记录（2024 年发表于 The Lancet，PMID 38851203）：公开登记并报告了 177Lu-DOTATATE 联合长效奥曲肽用于新诊断 SSTR 阳性高分级 G2（Ki-67 10%–20%）及 G3 GEP-NET 的 III 期临床结果。',
          '多靶点抗血管生成靶向药物获批与适应证扩展记录：索凡替尼（Surufatinib）已在国内获批用于非胰腺及胰腺来源晚期高分化 NET（SANET-ep / SANET-p III 期研究）；卡博替尼（Cabozantinib）基于 CABINET III 期研究于 2025 年获 FDA 批准用于既往经治的局部晚期或转移性 pNET 与胰外 NET。',
          '新型放射性核素登记动向：ClinicalTrials.gov 已公开登记多项 α 粒子发射体 PRRT（如 212Pb-DOTAMTATE、225Ac-DOTATATE）及 SSTR 拮抗剂核素显像/治疗的早期至 III 期临床试验。'
        ],
        sources: [
          {
            org: 'PubMed / The Lancet',
            doc: 'NETTER-2 Phase 3 Trial of [177Lu]Lu-DOTA-TATE in Newly Diagnosed Grade 2–3 GEP-NET (PMID 38851203)',
            version: 'III 期研究发表记录 · PubMed',
            url: 'https://pubmed.ncbi.nlm.nih.gov/38851203/',
            original: true,
            kind: 'fulltext',
            note: 'PubMed 官方 NETTER-2 论文摘要页'
          },
          {
            org: 'ClinicalTrials.gov',
            doc: 'Gastroenteropancreatic Neuroendocrine Tumor Clinical Trials Registry',
            version: '官方临床试验登记检索入口',
            url: 'https://clinicaltrials.gov/search?cond=Gastroenteropancreatic+Neuroendocrine+Tumor',
            entry: true,
            kind: 'hub',
            note: 'ClinicalTrials.gov GEP-NET 官方公开登记列表'
          }
        ]
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);

import { existsSync, readFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openTrialSnapshotDb } from './store.js';
import { loadDemoData } from './demo.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export function synthId(prefix, rowid) {
  return `${prefix}-${String(rowid).padStart(4, '0')}`;
}

export function alertHint(code, value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  if (code === 'cga' && value >= 100) return 'CgA 高于参考值（务必核对近期 PPI 质子泵抑制剂假阳性干扰与同院复测）';
  if (code === 'hiaa_24h' && value >= 25) return '24h 尿 5-HIAA 明显升高（建议与医生核对经胸心脏超声监测右心瓣膜）';
  if (code === 'egfr' && value < 60) return 'eGFR < 60 mL/min/1.73m²（PRRT 前须由核医学科评估肾功能与氨基酸护肾方案）';
  if (code === 'plt' && value < 75) return 'PLT < 75×10⁹/L（PRRT/靶向治疗前须由主诊医生核对骨髓安全阈值）';
  if (code === 'trv_ms' && value >= 2.8) return '三尖瓣反流流速 TRV ≥ 2.8 m/s（建议心内科联合复核类癌心脏病随访）';
  return null;
}

export function readSnapshotMeta(rootDir = ROOT) {
  const mf = join(rootDir, 'research', 'gep-net', 'manifest.json');
  if (!existsSync(mf)) return { snapshotDate: '未采集', recordCount: 0, relevant: 0, channels: [] };
  try {
    const j = JSON.parse(readFileSync(mf, 'utf8'));
    return {
      snapshotDate: j.snapshotDate || '未知',
      recordCount: j.recordCount || 0,
      relevant: j.relevantCount || 0,
      channels: j.channels || []
    };
  } catch {
    return { snapshotDate: '解析失败', recordCount: 0, relevant: 0, channels: [] };
  }
}

export function trialMatch(keyword = '', rootDir = ROOT) {
  const honestyNote = '快照记录仅代表历史登记字段，状态未核实、需人工核对官方登记原文，且快照会过期，不构成入组资格或医疗建议。';
  const db = openTrialSnapshotDb(rootDir);
  if (!db) {
    return { total: 0, items: [], keyword: String(keyword || ''), honestyNote };
  }
  try {
    const total = db.prepare('SELECT COUNT(*) AS n FROM trials').get().n;
    const kw = String(keyword || '').trim();
    const rows = kw
      ? db.prepare('SELECT record_id, source_id, title, study_type, sponsors, registry_numbers, dates, source_url, status_note, snapshot_date FROM trials WHERE title LIKE ? LIMIT 50').all(`%${kw}%`)
      : db.prepare('SELECT record_id, source_id, title, study_type, sponsors, registry_numbers, dates, source_url, status_note, snapshot_date FROM trials LIMIT 50').all();
    const items = rows.map((r) => ({
      trialKey: r.record_id,
      sourceId: r.source_id,
      title: r.title,
      studyType: r.study_type,
      sponsor: r.sponsors ? JSON.parse(r.sponsors) : null,
      registryNumbers: r.registry_numbers ? JSON.parse(r.registry_numbers) : [],
      dates: r.dates ? JSON.parse(r.dates) : null,
      sourceUrl: r.source_url,
      statusNote: r.status_note,
      status: r.status_note,
      snapshotDate: r.snapshot_date,
      fictional: false
    }));
    return { total, items, keyword: kw, honestyNote };
  } finally {
    db.close();
  }
}

export function readBootstrap(db, rootDir = ROOT) {
  const D = loadDemoData();
  const metricGroups = db.prepare('SELECT group_key AS key, title, sort_order AS "order", description AS desc FROM metric_groups ORDER BY sort_order').all();
  const metricDefs = db.prepare('SELECT code, title, unit, group_key AS "group", kind, chart_mode AS chartMode, ref_range AS refRange, ref_rule AS refRule FROM metric_defs ORDER BY rowid').all();
  const subjects = db.prepare('SELECT profile_key, name, tag, meta_json, action_plan_json, is_demo, created_on FROM subjects ORDER BY rowid').all();

  const profiles = {};
  for (const s of subjects) {
    const pk = s.profile_key;
    const facts = db.prepare('SELECT fact_key, fact_value FROM profile_facts WHERE profile_key = ? ORDER BY rowid').all(pk);
    const meta = JSON.parse(s.meta_json || '{}');
    for (const f of facts) meta[f.fact_key] = f.fact_value;

    const workups = db.prepare('SELECT rowid, recorded_on AS date, category, title, primary_site, who_tier, ki67_index, sstr_status, functional_type, result_summary AS result, status_label AS status, source FROM pathology_workups WHERE profile_key = ? ORDER BY rowid DESC').all(pk)
      .map((r) => ({ ...r, id: synthId('workup', r.rowid) }));
    const labs = db.prepare('SELECT rowid, code, value, unit, measured_on AS date, org, method, ref_range AS refRange, ppi_note AS ppiNote, source FROM lab_results WHERE profile_key = ? ORDER BY rowid').all(pk)
      .map((r) => ({ ...r, id: synthId('lab', r.rowid), alert: alertHint(r.code, r.value) }));
    const treatments = db.prepare('SELECT rowid, kind, start_on AS date, end_on AS endDate, title, category, detail, safety_note AS safetyNote, status_label AS status, org FROM treatments WHERE profile_key = ? ORDER BY rowid').all(pk)
      .map((r) => ({ ...r, id: synthId('treatment', r.rowid) }));
    const questions = db.prepare('SELECT rowid, asked_on AS date, body AS text, status_label AS status, is_private FROM questions WHERE profile_key = ? ORDER BY rowid DESC').all(pk)
      .map((r) => ({ ...r, id: synthId('question', r.rowid), is_private: Boolean(r.is_private) }));
    const hospitals = db.prepare('SELECT rowid, name, role_label AS role, note FROM hospitals WHERE profile_key = ? ORDER BY rowid').all(pk)
      .map((r) => ({ ...r, id: synthId('hospital', r.rowid) }));
    const reports = db.prepare('SELECT rowid, title, reported_on AS date, report_type AS type, status_label AS status, source FROM reports WHERE profile_key = ? ORDER BY rowid DESC').all(pk)
      .map((r) => ({ ...r, id: synthId('report', r.rowid) }));
    const docs = db.prepare('SELECT rowid, title, file_path AS filePath, mime_type AS mimeType, created_on AS date FROM docs WHERE profile_key = ? ORDER BY rowid DESC').all(pk)
      .map((r) => ({ ...r, id: synthId('doc', r.rowid) }));
    const mind = db.prepare('SELECT rowid, kind, author_role AS role, recorded_on AS date, body AS text, impact, is_private FROM mind_entries WHERE profile_key = ? ORDER BY rowid DESC').all(pk)
      .map((r) => ({ ...r, id: synthId('mind', r.rowid), mood: r.role, note: r.text, is_private: Boolean(r.is_private) }));
    const savedTrials = db.prepare('SELECT trial_key AS trialKey, saved_on AS savedOn, state_label AS state FROM saved_trials WHERE profile_key = ? ORDER BY rowid').all(pk);

    profiles[pk] = {
      profileKey: pk,
      name: s.name,
      tag: s.tag,
      is_demo: s.is_demo,
      createdOn: s.created_on,
      meta,
      actionPlan: JSON.parse(s.action_plan_json || '[]'),
      workups,
      labs,
      treatments,
      questions,
      hospitals,
      reports,
      docs,
      mind,
      journal: mind,
      savedTrials
    };
  }

  const snapMeta = readSnapshotMeta(rootDir);
  const tm = trialMatch('', rootDir);

  return {
    profiles,
    metricGroups,
    metricDefs,
    snapshotMeta: snapMeta,
    fictionalTrials: D.FICTIONAL_TRIALS,
    realSampleTrials: tm.items.slice(0, 6)
  };
}

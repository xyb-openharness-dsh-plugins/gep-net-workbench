import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Workbench } from '../dsh/workbench.js';

test('多档案建档（is_demo=0）、各类条目写入、隐私标记与导出排除私密记录', () => {
  const dir = mkdtempSync(join(tmpdir(), 'gep-net-wb-'));
  const wb = new Workbench({ root: dir });
  try {
    const initProfiles = wb.listProfiles();
    assert.ok(initProfiles.some((p) => p.profileKey === 'gep-a' && p.is_demo === 1));
    assert.ok(initProfiles.some((p) => p.profileKey === 'gep-b' && p.is_demo === 1));

    const created = wb.createProfile({ name: '王女士（真实测试）', tag: '胰腺 NET G1', facts: { conditionNote: '胰腺 NET G1' } });
    assert.equal(created.ok, true);
    assert.equal(created.is_demo, 0);

    const wRes = wb.addEntry(created.profileKey, 'workup', {
      title: '胰腺穿刺病理', who_tier: 'WHO G1', ki67_index: 'Ki-67 2%', sstr_status: 'SSTR2(+++)', result: '高分化 pNET G1'
    });
    assert.equal(wRes.ok, true);

    const lRes = wb.addEntry(created.profileKey, 'lab', { code: 'cga', value: 82.5, date: '2026-11-27', ppiNote: '无 PPI 暴露' });
    assert.equal(lRes.ok, true);

    const qPub = wb.addEntry(created.profileKey, 'question', { text: '公开待问问题', is_private: false });
    const qPriv = wb.addEntry(created.profileKey, 'question', { text: '私密问题不导出', is_private: true });
    assert.equal(qPub.ok, true);
    assert.equal(qPriv.ok, true);

    const exp = wb.exportProfile(created.profileKey);
    assert.equal(exp.questions.length, 1);
    assert.equal(exp.questions[0].text, '公开待问问题');

    const toggle = wb.setPrivacy(created.profileKey, 'question', qPub.id, true);
    assert.equal(toggle.isPrivate, true);
    const exp2 = wb.exportProfile(created.profileKey);
    assert.equal(exp2.questions.length, 0);
  } finally {
    wb.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

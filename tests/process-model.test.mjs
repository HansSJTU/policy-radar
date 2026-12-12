import test from 'node:test';
import assert from 'node:assert/strict';

import { getProcessTrack } from '../app/policy-data.ts';
import { getCurrentStage, getProcessStageState } from '../app/process-model.ts';

test('all federal rulemaking policies share one process bar', () => {
  const ids = [
    'opt-fee',
    'h1b-fee',
    'h1b-weighted-selection',
    'duration-status',
    'prevailing-wage',
    'h1b-reform',
    'grace-period',
    'ead-discretion',
    'h4-ead',
    'perm-modernization',
  ];
  const tracks = ids.map((id) => getProcessTrack(id));

  assert.ok(tracks.every((track) => track.kind === 'federal-rulemaking'));
  for (const track of tracks.slice(1)) {
    assert.deepEqual(track.stages, tracks[0].stages);
  }
});

test('H-1B weighted selection is a completed federal rulemaking now in effect', () => {
  const track = getProcessTrack('h1b-weighted-selection');

  assert.equal(track.kind, 'federal-rulemaking');
  assert.equal(track.stages[track.lastCompletedStage], '生效');
  assert.match(track.detail, /2026-02-27/);
  assert.equal(track.litigation.length, 0);
});

test('comment-closed proposals complete comments while the final rule remains a future event', () => {
  for (const id of ['ead-discretion']) {
    const track = getProcessTrack(id);
    assert.equal(track.stages[track.lastCompletedStage], '公众评论');
    assert.match(track.currentSummary, /评论期.*结束/);
    assert.equal(track.activeStage, null);
    assert.equal(track.nextStage, 4);
    assert.equal(getProcessStageState(track, 4), 'upcoming');
  }
});


test('wage final rule is published and awaits effectiveness', async () => {
  const { getPolicy } = await import('../app/policy-data.ts');
  for (const language of ['zh', 'en']) {
    const track = getProcessTrack('prevailing-wage', language);
    assert.equal(track.lastCompletedStage, 4);
    assert.equal(track.activeStage, null);
    assert.equal(track.nextStage, 5);
    assert.equal(getProcessStageState(track, 3), 'complete');
    assert.equal(getProcessStageState(track, 4), 'complete');
    assert.equal(getProcessStageState(track, 5), 'upcoming');
    const policy = getPolicy('prevailing-wage', language);
    assert.equal(policy.effectState, 'not-in-effect');
    assert.match(policy.sources[0].href, /govinfo\.gov\/content\/pkg\/FR-2026-12-11\/pdf\/2026-25225\.pdf$/);
    assert.ok(policy.milestones.some(({ date }) => date === '2026-12-08'));
    assert.ok(policy.milestones.some(({ date }) => date === '2026-12-10'));
    assert.ok(policy.milestones.some(({ date }) => date === '2026-12-11'));
    assert.ok(!policy.next.some(({ date }) => date === '2026-12-11'));
    assert.ok(policy.next.some(({ date, estimate }) => date === '2027-02-09' && !estimate));
    assert.match(track.waitingFor, /2027 年 2 月 9 日|February 9, 2027/);
    assert.ok(policy.milestones.some(({ date }) => date === '2026-11-06'));
    const cpt = getProcessTrack('cpt-guidance', language);
    assert.equal(cpt.litigation.at(-1).status, 'filed');
    const cptPolicy = getPolicy('cpt-guidance', language);
    assert.ok(cptPolicy.milestones.some(({ date }) => date === '2026-11-06'));
    assert.ok(!cptPolicy.next.some(({ date }) => date === '2026-11-06'));
  }
});

test('D/S fixed-duration rule remains federal rulemaking with litigation overlaid', () => {
  const track = getProcessTrack('duration-status');
  const englishTrack = getProcessTrack('duration-status', 'en');

  assert.equal(track.name, '联邦规则制定流程');
  assert.equal(track.stages[track.lastCompletedStage], '最终规则');
  assert.deepEqual(
    track.litigation.map(({ date, label }) => ({ date, label })),
    [
      { date: '8·18', label: '提起诉讼' },
      { date: '9·02', label: '政府反对' },
      { date: '9·03', label: '听证，未当庭裁定' },
      { date: '9·14', label: '全国暂缓' },
      { date: '10·30', label: '双方请求判决' },
      { date: '11·02', label: '政府交回复' },
      { date: '11·16', label: '法院撤销整项规则' },
    ],
  );
  assert.deepEqual(
    track.litigation.map(({ afterStage, progress }) => ({
      afterStage,
      progress,
    })),
    [
      { afterStage: 4, progress: 53 },
      { afterStage: 4, progress: 70 },
      { afterStage: 4, progress: 80 },
      { afterStage: 4, progress: 90 },
      { afterStage: 4, progress: 98 },
      { afterStage: 4, progress: 99 },
      { afterStage: 4, progress: 100 },
    ],
  );
  assert.deepEqual(
    track.litigation.map(({ lane }) => lane),
    ['base', 'raised', 'base', 'raised', 'base', 'raised', 'base'],
  );
  assert.deepEqual(
    englishTrack.litigation.map(({ date, label }) => ({ date, label })),
    [
      { date: '8·18', label: 'Lawsuit filed' },
      { date: '9·02', label: 'Government opposes' },
      { date: '9·03', label: 'Hearing; no ruling yet' },
      { date: '9·14', label: 'Nationwide stay' },
      { date: '10·30', label: 'Both sides seek judgment' },
      { date: '11·02', label: 'Government reply filed' },
      { date: '11·16', label: 'Court vacates entire rule' },
    ],
  );
  assert.match(track.currentSummary, /撤销整项规则/);
  assert.match(englishTrack.currentSummary, /Entire rule vacated/);
});

test('administrative guidance has its own process and color family', () => {
  const track = getProcessTrack('cpt-guidance');

  assert.equal(track.kind, 'administrative-guidance');
  assert.equal(track.name, 'SEVP 行政指引流程');
  assert.notDeepEqual(track.stages, getProcessTrack('opt-fee').stages);
});

test('grace-period comments are complete while the final rule remains upcoming', () => {
  for (const language of ['zh', 'en']) {
    const track = getProcessTrack('grace-period', language);
    assert.equal(track.lastCompletedStage, 3);
    assert.equal(track.activeStage, null);
    assert.equal(track.nextStage, 4);
    assert.equal(getProcessStageState(track, 2), 'complete');
    assert.equal(getProcessStageState(track, 3), 'complete');
    assert.equal(getProcessStageState(track, 4), 'upcoming');
    assert.match(track.currentSummary, /公众评论已结束|Public comments closed/);
    assert.match(track.waitingFor, /最终规则|final rule/);
  }
});

test('an ongoing review is distinct from a completed review and a future proposal', () => {
  const track = getProcessTrack('h1b-reform');
  assert.equal(getProcessStageState(track, 0), 'complete');
  assert.equal(getProcessStageState(track, 1), 'active');
  assert.equal(getProcessStageState(track, 2), 'upcoming');
});

test('all tracks keep completed, active and future stages disjoint and languages aligned', async () => {
  const { POLICY_IDS } = await import('../app/policy-ids.ts');
  for (const id of POLICY_IDS) {
    const zh = getProcessTrack(id, 'zh');
    const en = getProcessTrack(id, 'en');
    for (const field of ['lastCompletedStage', 'activeStage', 'nextStage']) {
      assert.equal(zh[field], en[field]);
      assert.ok(
        zh[field] === null || (zh[field] >= 0 && zh[field] < zh.stages.length),
      );
    }
    if (zh.activeStage !== null)
      assert.ok(zh.activeStage > (zh.lastCompletedStage ?? -1));
    if (zh.nextStage !== null) {
      assert.ok(zh.nextStage > (zh.activeStage ?? zh.lastCompletedStage ?? -1));
      assert.equal(getProcessStageState(zh, zh.nextStage), 'upcoming');
      assert.ok(zh.waitingFor && en.waitingFor);
    }
    assert.equal('currentStage' in zh, false);
  }
});

test('OPT records both comment deadlines as complete while the final rule is pending', () => {
  for (const language of ['zh', 'en']) {
    const track = getProcessTrack('opt-fee', language);
    assert.equal(track.lastCompletedStage, 3);
    assert.equal(track.activeStage, null);
    assert.equal(track.nextStage, 4);
    assert.equal(getProcessStageState(track, 2), 'complete');
    assert.equal(getProcessStageState(track, 3), 'complete');
    assert.equal(getProcessStageState(track, 4), 'upcoming');
    assert.equal(getProcessStageState(track, 5), 'upcoming');
    assert.match(track.detail, /11 月 9 日|November 9/);
    assert.match(track.detail, /12 月 7 日|December 7/);
    assert.match(track.waitingFor, /最终规则|final rule/);
    assert.match(track.currentSummary, /均已结束|have closed/);
  }
});

test('home cards highlight the active stage, or the last stage reached while waiting', async () => {
  const { buildHomeView } = await import('../app/home-view.ts');
  const expected = {
    'opt-fee': 3,
    'h1b-fee': 3,
    'duration-status': 4,
    'h1b-weighted-selection': 5,
    'cpt-guidance': 1,
    'prevailing-wage': 4,
    'h1b-reform': 1,
    'grace-period': 3,
    'ead-auto-extension': 5,
    'nonimmigrant-deference': 3,
    'ead-discretion': 3,
    'h4-ead': 0,
    'perm-modernization': 3,
    'h1b-program-integrity': 1,
  };
  for (const language of ['zh', 'en']) {
    for (const policy of buildHomeView(language).policies) {
      assert.equal(policy.process.current, expected[policy.id], policy.id);
      assert.equal(policy.process.current, getCurrentStage(getProcessTrack(policy.id, language)));
    }
  }
});

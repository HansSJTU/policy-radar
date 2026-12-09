import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { policyHref, legacyPolicyHref } from '../app/policy-links.ts';
import { buildShareContent } from '../app/share-model.ts';
import { getPolicy, getProcessTrack } from '../app/policy-data.ts';
import { POLICY_IDS } from '../app/policy-ids.ts';

test('policy links retain language and target the requested detail section', () => {
  assert.equal(policyHref('opt-fee', 'zh'), '/policies/opt-fee?lang=zh');
  assert.equal(
    policyHref('duration-status', 'en', 'timeline'),
    '/policies/duration-status?lang=en#timeline',
  );
});

test('policy links name the canonical URL unless a stage filter is set', () => {
  assert.equal(
    policyHref('h1b-program-integrity', 'en', undefined, 'all'),
    '/policies/h1b-program-integrity?lang=en',
  );
  assert.equal(
    policyHref('opt-fee', 'zh', undefined, 'OPT'),
    '/policies/opt-fee?lang=zh&from=OPT',
  );
});

test('only known legacy policy fragments become detail URLs', () => {
  assert.equal(legacyPolicyHref('#opt-fee', 'en'), '/policies/opt-fee?lang=en');
  assert.equal(legacyPolicyHref('#cpt-schools', 'zh'), null);
  assert.equal(legacyPolicyHref('#ranking', 'zh'), null);
  assert.equal(legacyPolicyHref('#not-a-policy', 'en'), null);
  assert.equal(legacyPolicyHref('#%zz', 'en'), null);
});

test('policy sharing uses its own summary and drops acquisition and navigation parameters', () => {
  const content = buildShareContent(
    'https://example.com/policies/opt-fee?utm_source=xhs&from=H-1B&path=H-1B#outlook',
    'en',
    'OPT fee',
    'Potential impact on the first job.',
  );
  assert.equal(
    content.url,
    'https://example.com/policies/opt-fee?lang=en#outlook',
  );
  assert.equal(
    content.text,
    'OPT fee\nPotential impact on the first job.\nhttps://example.com/policies/opt-fee?lang=en#outlook',
  );
});

test('detail selection does not fall back to a different policy or language', () => {
  assert.equal(getPolicy('unknown-policy', 'zh'), undefined);
  const english = getPolicy('h4-ead', 'en');
  assert.equal(english.id, 'h4-ead');
  assert.doesNotMatch(JSON.stringify(english), /[㐀-鿿]/u);
  assert.equal(getPolicy('opt-fee', 'zh').title, 'OPT 拟收费：首次 7 万美元、后续 3 万美元');
});

test('all existing policy IDs resolve with complete analysis and valid related links', () => {
  for (const language of ['zh', 'en'])
    for (const id of POLICY_IDS) {
      const policy = getPolicy(id, language);
      assert.equal(policy.id, id);
      assert.equal(policy.scenarios.length, 3);
      const process = getProcessTrack(id, language);
      assert.ok(
        process.stages[process.activeStage ?? process.lastCompletedStage],
      );
      assert.equal(process.descriptions.length, process.stages.length);
      assert.ok(
        policy.sources.every(
          (source) => source.label && source.href.startsWith('https://'),
        ),
      );
      assert.ok(policy.next.length > 0, `${id} has no next step`);
      for (const related of policy.related)
        assert.ok(getPolicy(related, language), `${id} → ${related}`);
    }
});

test('the first non-forum source is the primary government document', () => {
  const primary = (id) =>
    getPolicy(id, 'zh').sources.find(({ href }) => !href.includes('uscardforum.com')).href;
  assert.match(primary('duration-status'), /2026-11-16-District-Judge-dckt-73_0\.pdf/);
  assert.match(primary('h1b-fee'), /federalregister\.gov\/documents\/2026\/08\/25/);
  assert.match(primary('cpt-guidance'), /nafsa\.org\/.*Preliminary-Injuntion-11-17\.pdf$/);
});

test('examples sit under the impact they illustrate in both languages', () => {
  for (const language of ['zh', 'en']) {
    const { impacts } = getPolicy('h1b-program-integrity', language);
    for (const term of language === 'en'
      ? ['visa interview', 'secondary inspection']
      : ['面签', '二次检查']) {
      assert.ok(impacts[0].examples.some((text) => text.includes(term)));
    }
    assert.equal(impacts[1].examples, undefined);
    assert.ok(
      impacts[2].examples.some((text) =>
        text.includes(language === 'en' ? 'LCA data' : 'LCA 数据'),
      ),
    );
  }
});

test('federal details share one process while litigation remains separate', () => {
  for (const language of ['zh', 'en']) {
    const federal = getProcessTrack('opt-fee', language).stages;
    for (const id of [
      'h1b-fee',
      'duration-status',
      'h1b-weighted-selection',
      'prevailing-wage',
      'h1b-reform',
      'grace-period',
      'ead-discretion',
      'h4-ead',
      'perm-modernization',
    ]) {
      assert.deepEqual(getProcessTrack(id, language).stages, federal);
    }
    const litigation = getProcessTrack('duration-status', language);
    assert.equal(litigation.lastCompletedStage, 4);
    assert.equal(litigation.litigation.length, 7);
    assert.notDeepEqual(
      getProcessTrack('cpt-guidance', language).stages,
      federal,
    );
  }
});

const impactStrings = (policy) =>
  policy.impacts.flatMap(({ title, text, examples = [] }) => [title, text, ...examples]);

test('emphasis markers in detail copy are balanced and never render literally', () => {
  for (const id of POLICY_IDS) {
    for (const language of ['zh', 'en']) {
      const policy = getPolicy(id, language);
      const fields = [
        policy.summary,
        policy.background,
        policy.analysis,
        policy.teaser,
        policy.headline,
        policy.outlook,
        policy.caveat,
        policy.keyPoint?.label,
        policy.keyPoint?.text,
        ...impactStrings(policy),
        ...policy.scope.flatMap(({ label, text }) => [label, text]),
        ...policy.scenarios.flatMap(Object.values),
      ].filter(Boolean);
      for (const field of fields)
        assert.equal(
          (field.match(/\*\*/g) ?? []).length % 2,
          0,
          `${id} (${language}) has an unclosed emphasis marker: ${field.slice(0, 60)}`,
        );
    }
  }

  const { analysis, keyPoint, impacts } = getPolicy('h1b-program-integrity', 'zh');
  assert.ok(keyPoint?.label && keyPoint.text);
  assert.match(keyPoint.text, /\*\*签证和入境审查\*\*/);
  assert.match(impacts[0].text, /\*\*这三个条件决定是否进入审查范围\*\*/);
  assert.match(analysis, /\*\*把裁员写进审查清单，而没有规定处理结果\*\*/);
  // Emphasis on this page stays restrained: one short phrase per section, and
  // nothing else marked.
  const count = (text) => (text.match(/\*\*/g) ?? []).length / 2;
  const impactTexts = (list) => list.flatMap(({ title, text }) => [title, text]).join(' ');
  assert.equal(count(analysis), 1);
  assert.equal(count(keyPoint.text), 1);
  assert.equal(count(impacts[0].text), 1);
  assert.equal(count(impactTexts(impacts)), 1);

  const english = getPolicy('h1b-program-integrity', 'en');
  assert.match(english.keyPoint.text, /\*\*visa and entry review\*\*/);
  assert.match(english.analysis, /\*\*a factor on the review checklist, without a set outcome\*\*/);
  assert.match(
    english.impacts[0].text,
    /\*\*These conditions decide whether a case falls inside the review scope\*\*/,
  );
  assert.equal(count(english.analysis), 1);
  assert.equal(count(impactTexts(english.impacts)), 1);
});

test('emphasis stays restrained on every detail in both languages', () => {
  for (const id of POLICY_IDS) {
    for (const language of ['zh', 'en']) {
      const policy = getPolicy(id, language);
      const fields = [
        policy.analysis,
        policy.keyPoint?.text,
        ...policy.impacts.flatMap(({ title, text }) => [title, text]),
      ];
      const marks = fields.reduce(
        (total, field) => total + (field?.match(/\*\*/g) ?? []).length / 2,
        0,
      );
      assert.ok(marks <= 4, `${id} (${language}) marks ${marks} phrases`);
    }
  }
});

test('every detail has an explicit effect, audience, caveat and distinct background in both languages', () => {
  for (const id of POLICY_IDS) {
    for (const language of ['zh', 'en']) {
      const policy = getPolicy(id, language);
      for (const field of [
        'status',
        'effectLabel',
        'audience',
        'caveat',
        'summary',
        'background',
      ])
        assert.ok(policy[field]);
      assert.notEqual(policy.summary, policy.background);
      if (language === 'en')
        assert.doesNotMatch(JSON.stringify(policy), /[㐀-鿿]/u);
      const expected =
        (id === 'h1b-weighted-selection' || id === 'ead-auto-extension')
          ? 'in-effect'
          : id === 'cpt-guidance'
            ? 'not-in-effect'
            : id === 'h1b-program-integrity'
              ? 'executive-order-issued'
            : 'not-in-effect';
      assert.equal(policy.effectState, expected);
    }
  }
  const opt = getPolicy('opt-fee', 'zh');
  assert.match(opt.effectLabel, /尚未生效/);
  assert.match(opt.summary, /70,000.*30,000/);
  assert.match(opt.summary, /学校.*缴费/);
  assert.match(opt.scope[0].text, /成本转给.*学生.*雇主/);
  assert.ok(opt.milestones.some(({ date }) => date === '2026-11-09'));
  assert.ok(!opt.next.some(({ date }) => date === '2026-11-09'));
  for (const language of ['zh', 'en']) {
    const policy = getPolicy('opt-fee', language);
    assert.ok(policy.milestones.some(({ date }) => date === '2026-12-07'));
    assert.ok(!policy.next.some(({ date }) => date === '2026-12-07'));
    assert.equal(policy.commentUrl, undefined);
  }
  assert.match(opt.status, /评论已截止/);
  assert.match(getPolicy('grace-period', 'en').effectLabel, /Current rule unchanged/);
});

test('grace-period publication is distinct from final effectiveness', () => {
  for (const language of ['zh', 'en']) {
    const policy = getPolicy('grace-period', language);
    assert.equal(policy.effectState, 'not-in-effect');
    assert.ok(policy.sources.some(({ href }) => href.endsWith('/2026-18631.pdf')));
    assert.ok(policy.milestones.some(({ date }) => date === '2026-09-10'));
    assert.ok(policy.milestones.some(({ date }) => date === '2026-11-10'));
    assert.ok(!policy.next.some(({ date }) => date === '2026-11-10'));
    assert.match(policy.status, /评论已结束|Comment period closed/);
    assert.match(policy.background, /USCIS|DHS/);
    assert.doesNotMatch(policy.background, /提案尚未公开|proposal is not yet public/);
  }
});

test('PERM proposal terms cite formal publication and preserve settlement history', () => {
  for (const language of ['zh', 'en']) {
    const policy = getPolicy('perm-modernization', language);
    assert.equal(policy.possibilities.items.length, 5);
    assert.equal(
      policy.possibilities.items.filter(([, text]) => text.length > 0).length,
      5,
    );
    const text = JSON.stringify(policy.possibilities);
    assert.match(text, /OpenAI/);
    assert.match(text, /ATS/);
    assert.ok(
      policy.sources.some(({ href }) =>
        href.includes('justice.gov/opa/pr/civil-rights-division-secures-settlement-openai'),
      ),
    );
    assert.ok(policy.milestones.some(({ date }) => date === '2026-08-04'));
  }
  assert.match(getPolicy('perm-modernization', 'zh').possibilities.note, /11·17 正式刊登/);
  assert.match(getPolicy('perm-modernization', 'zh').possibilities.items[0][1], /两年/);
  assert.match(getPolicy('perm-modernization', 'en').possibilities.items[0][1], /two years/);
  assert.match(getPolicy('perm-modernization', 'en').sources[0].href, /federalregister\.gov\/d\/2026-23370$/);
  assert.match(getPolicy('perm-modernization', 'en').possibilities.heading, /proposal/i);
});

test('D/S relief is consistent across details, homepage and share copy', async () => {
  const { getPolicyShareItem } = await import('../app/policy-share.ts');
  const { buildItemShareContent } = await import('../app/share-model.ts');
  const { buildHomeView } = await import('../app/home-view.ts');
  for (const language of ['zh', 'en']) {
    const policy = getPolicy('duration-status', language);
    assert.equal(policy.effectState, 'not-in-effect');
    assert.equal(policy.next.some(({ date }) => date === '2026-10-02'), false);
    assert.ok(policy.milestones.some(({ date }) => date === '2026-10-02'));
    assert.ok(policy.milestones.some(({ date }) => date === '2026-10-09'));
    assert.ok(policy.sources.some(source => source.href.endsWith('.51.0.pdf')));
    const text = buildItemShareContent(getPolicyShareItem('duration-status', language), language).text;
    const expression = language === 'zh' ? /撤销整项规则/ : /vacated entire rule/;
    assert.match(text, expression);
    const home = buildHomeView(language);
    assert.match(home.policies.find(({ id }) => id === 'duration-status').status, expression);
    assert.match(home.paths[0].policies[0].status, expression);
  }
});

test('policy detail page displays community score and provides rating sidebar and mobile trigger', () => {
  const css = readFileSync(new URL('../app/policies/[policyId]/policy-detail.css', import.meta.url), 'utf8');
  assert.match(css, /\.pd-status-shell/);
  assert.match(css, /container-name:\s*pdstatus/);
  assert.match(css, /@container\s+pdstatus\s+\(min-width:\s*710px\)/);
  assert.match(css, /\.pd-rate-action-btn/);
  assert.match(css, /\.pd-sidebar-rating/);
  assert.match(css, /scrollbar-gutter:\s*stable/);
  assert.match(css, /\.pd-rating-modal-dialog/);
  assert.match(css, /\.pd-rating-modal-sheet/);

  const pageSource = readFileSync(new URL('../app/policies/[policyId]/page.tsx', import.meta.url), 'utf8');
  assert.match(pageSource, /PolicyRatingProvider/);
  assert.match(pageSource, /PolicyDetailStatusScore/);
  assert.match(pageSource, /PolicyDetailSidebarRating/);
  assert.match(pageSource, /pd-status-shell/);
  assert.match(pageSource, /isForumLink/);
});

/**
 * Minimal brace-aware CSS splitter. Good enough for these stylesheets: it
 * skips `/* *​/` comments and strings, then walks braces to separate top-level
 * rules from at-rules that carry nested blocks (`@media`, `@container`).
 */
function parseCss(css) {
  const source = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const rules = [];
  let index = 0;
  while (index < source.length) {
    const open = source.indexOf('{', index);
    if (open === -1) break;
    const prelude = source.slice(index, open).trim();
    let depth = 1;
    let cursor = open + 1;
    while (cursor < source.length && depth > 0) {
      const char = source[cursor];
      if (char === '{') depth += 1;
      else if (char === '}') depth -= 1;
      cursor += 1;
    }
    const body = source.slice(open + 1, cursor - 1);
    if (prelude.startsWith('@')) {
      const at = prelude.match(/^@([\w-]+)\s*(.*)$/);
      const conditions = (at?.[2] ?? '')
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean);
      for (const nested of parseCss(body)) {
        rules.push({
          at: at?.[1] ?? '',
          conditions,
          selector: nested.selector,
          declarations: nested.declarations,
        });
      }
    } else {
      const declarations = new Map();
      for (const chunk of body.split(';')) {
        const colon = chunk.indexOf(':');
        if (colon === -1) continue;
        const property = chunk.slice(0, colon).trim().toLowerCase();
        const value = chunk.slice(colon + 1).trim().replace(/^["']|["']$/g, '');
        if (property) declarations.set(property, value);
      }
      rules.push({ at: '', conditions: [], selector: prelude, declarations });
    }
    index = cursor;
  }
  return rules;
}

/** Selectors carrying `container-type: inline-size`, mapped to their container names. */
function containerDeclarations(rules) {
  const declared = new Map();
  for (const rule of rules) {
    if (rule.at || !rule.declarations.has('container-type')) continue;
    const name = rule.declarations.get('container-name');
    if (!name) continue;
    for (const selector of rule.selector.split(',').map((part) => part.trim())) {
      if (!selector) continue;
      if (!declared.has(selector)) declared.set(selector, new Set());
      declared.get(selector).add(name);
    }
  }
  return declared;
}

test('the pd-status container query cannot target its own container element', () => {
  // A container query is evaluated against an element's ancestor containers, so a
  // rule inside `@container` can never style the very element that declares it.
  // The status row previously set `container-type` on `.pd-status` while also
  // querying `pdstatus` for `.pd-status`, which silently made the 4-column rule
  // dead and left the desktop status bar at two columns. This guards that shape.
  const css = readFileSync(
    new URL('../app/policies/[policyId]/policy-detail.css', import.meta.url),
    'utf8',
  );
  const rules = parseCss(css);
  const declared = containerDeclarations(rules);

  const queried = new Map();
  for (const rule of rules) {
    if (rule.at !== 'container') continue;
    const names = rule.conditions
      .map((condition) => condition.match(/^([\w-]+)/)?.[1])
      .filter(Boolean);
    for (const selector of rule.selector.split(',').map((part) => part.trim())) {
      if (!selector) continue;
      if (!queried.has(selector)) queried.set(selector, new Set());
      for (const name of names) queried.get(selector).add(name);
    }
  }

  const selfReferencing = [...queried.entries()]
    .filter(([selector, names]) =>
      [...names].some((name) => declared.get(selector)?.has(name)),
    )
    .map(([selector, names]) => `${selector} (${[...names].join(', ')})`);
  assert.deepEqual(
    selfReferencing,
    [],
    'these selectors both declare and query the same container, so the query never applies',
  );

  // The container and the grid must stay on separate elements for the above to hold.
  assert.ok(declared.has('.pd-status-shell'), '.pd-status-shell must declare the container');
  assert.ok(
    !containerDeclarations(rules).has('.pd-status'),
    '.pd-status must not declare the container it is styled by',
  );
});

test('the status row collapses to one column on narrow screens and four on wide ones', () => {
  const css = readFileSync(
    new URL('../app/policies/[policyId]/policy-detail.css', import.meta.url),
    'utf8',
  );
  const rules = parseCss(css);
  // `repeat(2, minmax(0, 1fr))` and a bare `minmax(0, 1fr)` both contain exactly
  // one `minmax`, so the repeat count — not a substring count — is what matters.
  const columns = (value) => {
    const repeat = value.match(/^repeat\(\s*(\d+)\s*,/);
    if (repeat) return Number(repeat[1]);
    return value.split(/\s+/).filter((part) => part.startsWith('minmax(')).length;
  };

  const base = rules.find(
    (rule) => !rule.at && rule.selector === '.pd-status' && rule.declarations.has('grid-template-columns'),
  );
  assert.ok(base, '.pd-status must set an explicit grid-template-columns');
  assert.equal(columns(base.declarations.get('grid-template-columns')), 2);

  const wide = rules.find(
    (rule) =>
      rule.at === 'container' &&
      rule.selector === '.pd-status' &&
      rule.declarations.has('grid-template-columns'),
  );
  assert.ok(wide, 'the container query must redefine the status grid columns');
  assert.equal(columns(wide.declarations.get('grid-template-columns')), 4);

  const narrow = rules.find(
    (rule) =>
      rule.at === 'media' &&
      rule.selector === '.pd-status' &&
      rule.declarations.has('grid-template-columns'),
  );
  assert.ok(narrow, 'narrow screens must override the status grid columns');
  assert.equal(columns(narrow.declarations.get('grid-template-columns')), 1);
  // `flex-direction` is inert on a grid container; the old mobile rule relied on it.
  assert.equal(
    narrow.declarations.has('flex-direction'),
    false,
    'stacking must use grid-template-columns, not flex-direction',
  );
});

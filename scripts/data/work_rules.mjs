// Read and verify the cited clauses. --apply changes only these records.
// --verify compares them against the model in a fresh process.
import assert from 'node:assert/strict';
import { keepEach, records } from '../world/records.mjs';
import {
  asFact,
  chinaCompensation,
  chinaRule,
  debtRule,
  descriptionEU,
  permitRules,
  publications,
  singlePermits,
} from './lib/work-rules.mjs';

const [us, category, year, source, where, note] = debtRule();
const [cn, indicator, c, rate, unit, since, cnSource, locator, extra] = chinaRule();
const facts = [
  asFact([
    us,
    'budget_rule_state',
    category,
    1,
    'share',
    year,
    source,
    where,
    'measured',
    'm_budget_rules',
    note,
  ]),
  asFact([cn, indicator, c, rate, unit, since, cnSource, locator, 'measured', '', extra]),
  ...permitRules().map(([country, value, date, id, place, quality, method, comment]) =>
    asFact([
      country,
      'must_leave_months',
      '',
      value,
      'months',
      date,
      id,
      place,
      quality,
      method,
      comment,
    ]),
  ),
];
const key = f => [f.iso3, f.indicator, f.category].join('/');
const all = await records('facts');
const current = new Map(all.map(f => [key(f), f]));
const oldShare = 'BHR/job_tied_stay_share/';
const ids = new Set(facts.map(key));
assert.equal(ids.size, 29);
assert.equal(current.get('CHN/jobless_support_months/').value, '24');
assert(
  !all.some(
    f =>
      f.iso3 === 'USA' &&
      ['budget_rule_limit', 'budget_rule_years', 'spending_growth_limit'].includes(f.indicator),
  ),
);
assert.deepEqual(
  all
    .filter(f => f.method_id === 'm_must_leave_eu')
    .map(f => f.iso3)
    .sort(),
  singlePermits,
);
for (const f of facts) {
  assert.equal(Number(f.value), Number(current.get(key(f)).value), key(f));
}

const by = 'lead',
  checked_on = '2027-01-02';
const comparisons = [1, 5, 10].map(n => {
  const row = current.get('CHN/severance_months/y' + n);
  const amount = chinaCompensation({
    reason: 'redundancy',
    months: 12 * n,
    averagePay: 1,
    localAverage: 1,
  });
  assert.equal(Number(row.value), amount);
  return {
    iso3: 'CHN',
    indicator: 'severance_months',
    category: row.category,
    check: 'second_source',
    second_source_id: cnSource,
    second_value: String(amount),
    difference_pct: '0',
    result: 'agrees',
    checked_by: by,
    checked_on,
    second_year: '2008',
    note: 'Article 47, ordinary pay under the cap, qualifying redundancy and full years since 2008. This reproduces the World Bank example. The comparison cannot settle exceptional cases.',
  };
});
const checks = facts.map(f => {
  const row = {
    iso3: f.iso3,
    indicator: f.indicator,
    category: f.category,
    checked_by: by,
    checked_on,
  };
  if (f.iso3 === 'BHR') {
    return {
      ...row,
      check: 'second_source',
      second_source_id: 'bhr_employees_guide',
      second_value: '0.99',
      difference_pct: '0',
      result: 'agrees',
      note: 'The authority’s guide confirms 30 days without work. For notice use the enacted wording in article 7, including working days.',
    };
  }
  if (f.indicator === 'budget_rule_state') {
    return {
      ...row,
      check: 'second_source',
      second_source_id: 'usa_debt_increase_2025',
      second_year: '2025',
      second_value: '1',
      difference_pct: '0',
      result: 'agrees',
      note: 'The Act gives the dollar increase, Treasury the resulting level. Both support the classification only.',
    };
  }
  return {
    ...row,
    check: 'source_reread',
    result: 'no_second_source',
    note:
      f.method_id === 'm_must_leave_eu'
        ? 'Participation checked separately from the Parliament summary. This is an estimate pending national evidence.'
        : 'Re-read in the dated primary text. A different reader must check the revised citation.',
  };
});
const methods = (await records('methods'))
  .filter(m => ['m_job_tied_stay', 'm_must_leave', 'm_must_leave_eu'].includes(m.method_id))
  .map(m => ({
    ...m,
    title:
      m.method_id === 'm_must_leave_eu'
        ? 'Estimated protection against withdrawal of an EU single permit'
        : m.method_id === 'm_must_leave'
          ? 'How long a permit holder may have to find another job'
          : m.title,
    explanation:
      m.method_id === 'm_must_leave_eu'
        ? descriptionEU
        : m.explanation
            .replace(
              'The law ties every worker from abroad to an employer, so we take all.',
              'In Singapore and the four Gulf estimates we use all as an upper bound. Bahrain has no estimate. The transfer rule alone cannot tell us how many workers qualify.',
            )
            .replace(
              'The law gives a number of days after the job or the permit ends. We turn it into months of 30.4 days.',
              'The rule for the permit class gives a period after the job or permit ends. We divide days by 30.4375 and round to two decimals. A deadline alone does not establish that someone leaves.',
            ),
  }));
const formulas = (await records('formulas'))
  .filter(f => f.method_id.startsWith('m_must_leave'))
  .map(f => ({
    ...f,
    where: f.where.replace(
      'months without a job until they have to leave',
      'months under the stated rule for eligible workers',
    ),
  }));
assert.equal(formulas.length, 2);
assert.equal(methods.length, 3);
if (process.argv.includes('--apply')) {
  await keepEach([
    { by, mine: () => false, checks: comparisons },
    {
      by,
      mine: f => ids.has(key(f)) || key(f) === oldShare,
      facts,
      checks,
      sources: publications,
      methods,
      formulas,
    },
  ]);
}
if (process.argv.includes('--verify')) {
  assert(!current.has(oldShare));
  for (const f of facts) {
    assert.deepEqual(current.get(key(f)), f, key(f));
  }
  const links = new Map((await records('sources')).map(s => [s.source_id, s]));
  for (const s of publications) {
    assert.deepEqual(links.get(s.source_id), s);
  }
  const saved = await records('checks');
  for (const item of [...comparisons, ...checks]) {
    assert(
      saved.some(r => Object.entries(item).every(([k, v]) => v === r[k])),
      key(item),
    );
  }
  assert(!saved.some(r => key(r) === oldShare));
}
console.log(
  facts.length,
  'dated rules,',
  comparisons.length,
  'severance examples,',
  publications.length,
  'publications.',
);

// Reproduce the 1 January 2027 reading in docs/research/care_occupations.md.
// No new download. Norway uses a fourth-quarter count, all hours, both sexes.
import assert from 'node:assert/strict';
import { keep, records } from '../world/records.mjs';
import { divide, NORWAY, partOfChildren } from './lib/care/two_kinds.ts';
const iso3 = 'NOR',
  indicator = 'employment_by_occupation';
const original = (await records('facts')).find(
  f => f.iso3 === iso3 && f.indicator === indicator && f.category === 'care_personal',
);
assert(original);
const { jobs, previous } = NORWAY;
const now = divide(+original.value, partOfChildren(jobs));
const prior = divide(+original.value, previous.children / previous.all);
const keys = Object.keys(now).map(category => ({ iso3, indicator, category }));
assert.equal(
  Math.round((now.child_carers + now.health_carers) * 1e6),
  Math.round(+original.value * 1e6),
);
const source_id = 'ssb_care_12542';
const by = 'lead';
await keep({
  by,
  mine: r => r.iso3 === iso3 && r.indicator === indicator && Object.hasOwn(now, r.category),
  facts: keys.map(row => ({
    ...row,
    value: now[row.category],
    unit: original.unit,
    year: original.year,
    source_id,
    quality: 'estimated',
    method_id: 'm_carers_own_count',
    locator:
      'Statistics Norway, table 12542, fourth quarter 2025, both sexes, all hours (P000-100). Group ' +
      (row.category === 'child_carers' ? '531 (5311 and 5312)' : '532 (5321, 5322 and 5329)') +
      ' within 53.',
    note: 'We split the model total by the national count of 105,748 childcare workers and teaching aides and 178,438 health carers among 284,186 workers. Statistics Norway masks counts of one and two. The health group gets the rounding remainder. We used the reading of 1 January 2027.',
  })),
  errors: keys.map(row => ({
    ...row,
    low: Math.min(now[row.category], prior[row.category]),
    high: Math.max(now[row.category], prior[row.category]),
    locator:
      'The alternative uses the fourth quarter of 2024, when group 531 accounted for 105,563 out of 284,418.',
  })),
  checks: keys.map(row => ({
    ...row,
    checked_by: by,
    checked_on: '2027-01-02',
    check: 'total',
    result: 'agrees',
    note: 'Checked the five occupations against both groups and the 2025 total, and the two estimates against the unchanged model total.',
  })),
  sources: [
    {
      source_id,
      title:
        'Employed persons by four-digit occupation, sex and working hours, fourth quarter. Table 12542',
      publisher: 'Statistics Norway (SSB)',
      url: NORWAY.table,
      accessed: NORWAY.read,
      licence: 'CC BY 4.0. Statistics Norway. Shares calculated from published counts.',
    },
  ],
});
console.log('Norway, current and previous splits', now, prior);

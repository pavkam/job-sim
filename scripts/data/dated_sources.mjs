// Reconcile the frozen source editions with the recorded values. No requests.
// node scripts/data/dated_sources.mjs [--apply | --verify] [data/raw/dated_sources]
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keepEach, records } from '../world/records.mjs';
import { rbi, readIndianDebt, agreement, objective } from './lib/india-bulletin.mjs';
import {
  nationalRent,
  nigeria,
  laws,
  lawFacts,
  lagosAdvance,
  traceRent,
  fundCases,
  fundValue,
} from './lib/national-cases.mjs';
const args = process.argv.slice(2);
const folder = args.find(s => !s.startsWith('--')) ?? 'data/raw/dated_sources';
const apply = args.includes('--apply'),
  verify = args.includes('--verify');
assert(!(apply && verify));
const indian = readIndianDebt(folder);
assert.deepEqual(indian.totals, [12816323, 7437756, 798628]);
assert.equal(indian.rounded, 0.99989);
assert.equal(indian.portfolio.toFixed(6), '0.020393');
assert.equal(indian.debt.toFixed(2), '3293721285529.76');
const gdp = new Map();
for (const line of readFileSync(folder + '/weo_debt.csv', 'utf8').split('\n')) {
  const [, country, code, frequency, year, amount] = line.split(',', 6);
  const f = fundCases[country];
  if (f?.code === code && frequency === 'A' && f.year === +year) {
    assert(!gdp.has(country));
    gdp.set(country, Number(amount));
  }
}
const key = ({ iso3, indicator, category }) => [iso3, indicator, category ?? ''].join('/');
const all = await records('facts');
const before = new Map(all.map(f => [key(f), f]));
const changes = new Map();
const add = (iso3, indicator, category, value, year, fields) => {
  const k = key({ iso3, indicator, category });
  const f = before.get(k);
  assert(f && !changes.has(k), k);
  assert.equal(+f.value, value, k + ' value');
  assert.equal(+f.year, year, k + ' year');
  changes.set(k, { ...f, ...fields });
};
for (const [category, v] of Object.entries(indian.parts)) {
  add('IND', 'public_debt_held_by', category, Number(v.toPrecision(4)), 2026, {
    locator: indian.locator,
    note: indian.note[category],
  });
}
add('IND', 'inflation_target_since', '', 2015, 2015, agreement);
add('IND', 'inflation_target', '', 0.04, 2026, objective);
for (const [indicator, category, value] of [
  ['budget_rule_limit', 'national|deficit', 0.03],
  ['budget_rule_state', 'number', 1],
]) {
  add('NGA', indicator, category, value, 2007, {
    locator: nigeria.budgetAt,
    note: nigeria.budgetNote,
  });
}
add('NGA', 'rent_advance_months_max', '', lagosAdvance(true, 'sitting yearly'), 2011, {
  locator: nigeria.rentAt,
  note: nigeria.rentNote,
});
for (const iso of ['VNM', 'IRN']) {
  for (const f of lawFacts(iso)) {
    add(iso, f.indicator, f.category, f.value, f.year, f);
  }
}
for (const [indicator, category, value] of [
  ['company_loss_share', '', 0.8],
  ['company_loss_ends', 'no', 1],
]) {
  add('ITA', indicator, category, value, 2011, { locator: laws.ITA.locator, note: laws.ITA.note });
}
for (const [iso, { year, locator, note }] of Object.entries(fundCases)) {
  const indicator =
    iso === 'NOR'
      ? 'swf_out_per_in'
      : iso === 'SGP'
        ? 'fund_returns_share_revenue'
        : 'swf_assets_share_gdp';
  const value = fundValue(iso, gdp.get(iso));
  add(iso, indicator, '', value, year, { locator, note });
  assert.equal(
    !!before.get(iso + '/' + indicator + '/').method_id,
    iso !== 'SGP',
    'Only the Singapore percentage is published directly',
  );
}
const { method, formula, error } = nationalRent;
add('IND', 'home_tenure_share', 'rent_market', 0.131, 2018, {
  locator: nationalRent.locator,
  note: nationalRent.note,
  source_id: nationalRent.source.source_id,
  method_id: method.method_id,
  quality: 'estimated',
});
const rentInputs = all.filter(
  f =>
    f.iso3 === 'IND' &&
    ['home_tenure_by_income', 'actual_rent_share_by_income', 'actual_rent_share'].includes(
      f.indicator,
    ),
);
assert.equal(rentInputs.length, 11);
const fifths = rentInputs.filter(f => f.indicator === 'home_tenure_by_income');
assert.equal(fifths.length, 5);
assert(Math.abs(fifths.reduce((a, f) => a + Number(f.value), 0) / 5 - 0.131) < 0.00006);
for (const f of rentInputs) {
  assert.equal(f.quality, 'estimated');
  add(
    f.iso3,
    f.indicator,
    f.category,
    +f.value,
    f.indicator === 'actual_rent_share' ? 2024 : 2018,
    { note: traceRent(f.iso3, f.indicator, f.note) },
  );
}
const sources = [
  ...Object.values(rbi),
  nigeria.deficit,
  nigeria.exception,
  nigeria.lagos,
  laws.VNM.source,
  laws.VNM.account,
  laws.IRN.source,
  laws.ITA.source,
  laws.ITA.account,
  nationalRent.source,
  ...Object.values(fundCases).map(f => f.cited),
];
assert.equal(changes.size, 38);
const check = {
  iso3: 'IND',
  indicator: 'home_tenure_share',
  category: 'rent_market',
  check: 'source_reread',
  result: 'no_second_source',
  checked_by: 'lead',
  checked_on: '2027-01-02',
  seen_year: '2018',
  seen_value: '0.131',
  note: 'Report 584, Statement 20. The national share of hired dwellings is an upper bound on the market-rate share. The Delhi summary is drawn from the same survey.',
};
if (apply) {
  const mine = f => key(f) === key(error);
  await keepEach([
    {
      by: 'lead',
      mine: f => changes.has(key(f)) && !mine(f),
      facts: [...changes.values()].filter(f => !mine(f)),
      sources,
    },
    {
      by: 'lead',
      mine,
      facts: [changes.get(key(error))],
      checks: [check],
      methods: [method],
      formulas: [formula],
      errors: [error],
    },
  ]);
}
if (verify) {
  for (const [k, f] of changes) {
    const actual = before.get(k);
    for (const field of ['locator', 'source_id', 'method_id', 'quality', 'note']) {
      assert.equal(actual[field] ?? '', f[field] ?? '', k + ' ' + field);
    }
  }
  const catalog = new Map((await records('sources')).map(s => [s.source_id, s]));
  for (const source of sources) {
    assert.deepEqual(catalog.get(source.source_id), source);
  }
  const interval = (await records('errors')).find(f => key(f) === key(error));
  assert(interval && +interval.low === 0 && +interval.high === 0.131);
}
console.log(
  'Reconciled',
  changes.size,
  'records including the two derived end months. Five holder estimates total',
  indian.rounded,
  'with gap',
  (1 - indian.rounded).toFixed(5) + '.',
);

// One dated edition shared by the partial and full imports. No IMF requests.
// node scripts/data/bank_rules.mjs [--refresh] [--apply | --verify]
// --refresh checks public pages. It never advances an observation or its date.
import assert from 'node:assert/strict';
import { keep, records } from '../world/records.mjs';
import {
  countries,
  debt,
  peerDetails,
  publications,
  rates,
  readPublication,
  targets,
} from './lib/bank-publications.mjs';
import { comparison } from './lib/company-rates.mjs';
import { readTable } from './lib/csv.mjs';
import { moneyOf, trade } from './lib/moneys.mjs';

const refresh = process.argv.includes('--refresh');
const apply = process.argv.includes('--apply');
const verify = process.argv.includes('--verify');
assert(!(apply && verify));
for (const { source_id } of publications) {
  const status = readPublication(source_id, { refresh });
  console.log(source_id, status);
  assert.notEqual(status, 'changed', 'Recheck the wording before updating ' + source_id);
}

const all = await records('facts');
const column = indicator =>
  new Map(all.filter(f => f.indicator === indicator && !f.category).map(f => [f.iso3, f]));
const policy = column('policy_rate');
const loans = column('lending_rate_companies');
const level = new Map(readTable('data/taxonomy/countries.csv').map(r => [r.iso3, r.income_level]));
const key = f => [f.iso3, f.indicator, f.category].join(':');
const existing = new Map(all.map(f => [key(f), f]));
const changes = new Map();
const facts = [],
  checks = [],
  errors = [];
function add(f, source, sourceYear, reading) {
  const { iso3, indicator, category, value, year } = f;
  const cell = { iso3, indicator, category };
  const old = existing.get(key(f));
  assert(old && !changes.has(key(f)), key(f));
  assert.equal(old.quality, f.quality);
  if (+old.value !== +value) {
    console.log(iso3, indicator, old.value, 'to', value);
  }
  changes.set(key(f), f);
  facts.push(f);
  checks.push({
    ...cell,
    check: source ? 'second_source' : 'range',
    second_source_id: source ?? '',
    second_year: sourceYear ?? '',
    second_value: source ? value : '',
    difference_pct: source ? 0 : '',
    result: source ? 'agrees' : 'no_second_source',
    checked_by: 'lead',
    checked_on: '2027-01-02',
    seen_value: value,
    seen_year: year,
    note: reading ?? f.locator,
  });
}
function dated(iso3, indicator, value, source_id, locator, note) {
  const cell = { iso3, indicator, category: '' };
  const previous = existing.get(key(cell));
  assert.equal(previous.quality, 'measured');
  assert.equal(previous.year, '2026');
  if (iso3 !== 'BHR') {
    assert.equal(+previous.value, value);
  }
  return { ...previous, value, source_id, locator, note };
}

for (const [iso, [amount, locator, note]] of Object.entries(targets)) {
  add(dated(iso, 'inflation_target', amount, 'cb_target_' + iso.toLowerCase(), locator, note));
}
for (const [iso, [amount, source, locator, note]] of Object.entries(rates)) {
  const input = dated(iso, 'policy_rate', amount, source, locator, note);
  add(input);
  policy.set(iso, input);
}
for (const iso3 of countries) {
  for (const [indicator, category, value] of [
    ['budget_rule_limit', 'union|debt', 0.6],
    ['budget_rule_state', 'number', 1],
  ]) {
    const row = existing.get(key({ iso3, indicator, category }));
    assert.equal(+row.value, value);
    assert.equal(row.method_id, 'm_budget_rules');
    add(
      { ...row, source_id: debt.source, locator: debt.locator, note: debt.note },
      'atg_budget_2023',
      '2023',
      debt.locator + ' ' + debt.note,
    );
  }
}

// The original comparison uses percentage points. Round once, after adding
// the gap. The limits use the unrounded estimate and the current held-out errors.
const { usual, usualScore, method } = comparison(loans, policy, level);
console.log('Comparison of published rates', usualScore);
const r4 = v => Number(v.toFixed(4));
for (const row of loans.values()) {
  if (row.method_id !== method.method_id) {
    continue;
  }
  const { iso3, indicator, category } = row;
  const input = policy.get(iso3);
  const { gap, count } = usual(iso3);
  const estimate = (100 * Number(input.value) + gap) / 100;
  const value = r4(estimate);
  assert(value > Number(input.value));
  add({
    ...row,
    source_id: input.source_id,
    year: input.year,
    value,
    locator: peerDetails(iso3, Number(input.value), gap / 100, count),
  });
  const spread = usualScore.within;
  errors.push({
    iso3,
    indicator,
    category,
    low: r4(estimate * (1 - spread)),
    high: r4(estimate * (1 + spread)),
    covers: '',
    source_id: '',
    locator:
      Math.round(100 * spread) +
      '% off either way. Eight in ten of the countries we tried this on are closer.',
  });
  if (iso3 in rates) {
    console.log(iso3, count, gap, 'points, giving', value);
  }
}
assert.equal(changes.get('BHR:lending_rate_companies:').value, 0.0666);
assert.equal(changes.get('MMR:lending_rate_companies:').value, 0.1395);
assert.equal(changes.get('PAK:lending_rate_companies:').value, 0.1695);
assert.equal(changes.get('TUN:lending_rate_companies:').value, 0.1195);

// Subtract each country's entire currency area from the global totals. This
// gives a second calculation of the export- and import-weighted rate abroad.
assert.equal(moneyOf('BHR'), 'USA');
const weighted = new Map(
  [...trade].map(([money, weight]) => [
    money,
    weight * Number(policy.get(money === 'EUR' ? 'DEU' : money).value),
  ]),
);
const total = m => [...m.values()].reduce((a, b) => a + b, 0);
const interest = total(weighted),
  commerce = total(trade);
const foreign = column('policy_rate_abroad');
let stale = 0;
for (const [iso, row] of foreign) {
  const mine = moneyOf(iso);
  const expected = (interest - (weighted.get(mine) ?? 0)) / (commerce - (trade.get(mine) ?? 0));
  if (+row.value !== Number(expected.toFixed(5))) {
    if (stale < 4) {
      console.log(iso, 'foreign', row.value, expected.toFixed(5));
    }
    stale++;
  }
}
console.log(
  facts.length,
  'dated or derived entries,',
  errors.length,
  'loan intervals and',
  foreign.size,
  'external rates,',
  stale,
  'different.',
);
assert.equal(stale, 0);
if (apply) {
  await keep({
    by: 'lead',
    mine: f => changes.has(key(f)),
    facts,
    checks,
    errors,
    sources: publications,
    methods: [method],
  });
}
if (verify) {
  for (const [table, expected, identify, fields] of [
    [
      'facts',
      facts,
      key,
      ['value', 'year', 'source_id', 'locator', 'note', 'quality', 'method_id'],
    ],
    [
      'sources',
      publications,
      f => f.source_id,
      ['title', 'publisher', 'url', 'accessed', 'licence'],
    ],
    ['methods', [method], f => f.method_id, ['title', 'explanation', 'formula']],
    ['errors', errors, key, ['low', 'high', 'locator']],
    [
      'checks',
      checks,
      f => [key(f), f.checked_by, f.check, f.second_source_id].join(':'),
      ['checked_on', 'second_year', 'second_value', 'note', 'result'],
    ],
  ]) {
    const found = new Map((await records(table)).map(f => [identify(f), f]));
    for (const f of expected) {
      const saved = found.get(identify(f));
      assert(saved, table + ' ' + identify(f));
      for (const field of fields) {
        assert.equal(
          saved[field] ?? '',
          String(f[field] ?? ''),
          table + ' ' + identify(f) + ' ' + field,
        );
      }
    }
  }
  console.log('Saved entries, error limits, sources, comparison method and checks match.');
}

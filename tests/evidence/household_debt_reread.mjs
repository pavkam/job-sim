// Mortgage and consumer debt (data/facts/economy_household_debt.csv) must add up to the IMF Global Debt Database household total, which is read afresh here.
// Usage: node tests/evidence/household_debt_reread.mjs   Writes data/checks/economy_review_household_debt.csv
import { readCsv, save, writeCsv, getText } from './lib.mjs';
const today = new Date().toISOString().slice(0, 10);
const facts = readCsv('data/facts/economy_household_debt.csv');
const xml = await getText(
  'https://api.imf.org/external/sdmx/2.1/data/IMF.FAD,GDD/*.F3T4_S14_POGDP_PT.A?startPeriod=2015&endPeriod=2025&format=sdmx-json',
);
const gdd = {};
for (const m of (xml ?? '').matchAll(/<Series COUNTRY="([A-Z]{3})"[^>]*>(.*?)<\/Series>/g)) {
  for (const o of m[2].matchAll(/<Obs TIME_PERIOD="(\d{4})"[^>]*?OBS_VALUE="([^"]+)"/g)) {
    gdd[m[1] + '|' + o[1]] = Number(o[2]);
  }
}
const by = {};
for (const f of facts) {
  (by[f.iso3] ||= {})[f.indicator] = f;
}
const rows = [];
const tally = {};
const push = (f, check, sid, theirs, result, diff, note) => {
  tally[check + ' ' + result] = (tally[check + ' ' + result] || 0) + 1;
  rows.push({
    iso3: f.iso3,
    indicator: f.indicator,
    category: f.category,
    check,
    second_source_id: sid,
    second_value: theirs ?? '',
    difference_pct: diff ?? '',
    result,
    checked_by: 'reviewer-1',
    checked_on: today,
    note,
  });
};
for (const [iso, p] of Object.entries(by)) {
  const m = p.mortgage_debt;
  const c = p.consumer_debt;
  if (!m || !c) {
    continue;
  }
  const total = gdd[iso + '|' + m.year];
  const mine = (+m.value + +c.value) * 100;
  for (const f of [m, c]) {
    if (total === undefined) {
      push(
        f,
        'total',
        'imf_gdd',
        null,
        'differs_open',
        '',
        'No IMF Global Debt Database household total for this country and year in a fresh read (F3T4_S14_POGDP_PT).',
      );
    } else {
      push(
        f,
        'total',
        'imf_gdd',
        total,
        Math.abs(mine - total) < 0.01 ? 'agrees' : 'differs_open',
        (mine - total).toFixed(3),
        'Mortgage plus consumer debt, as percent of GDP, against the fresh IMF GDD household total for the same year; difference in percentage points.',
      );
    }
    push(
      f,
      'range',
      '',
      '',
      +f.value >= 0 && +f.value * 100 <= 150 ? 'agrees' : 'differs_open',
      '',
      'Percent of GDP between 0 and 150.',
    );
  }
}
writeCsv(
  'data/checks/economy_review_household_debt.csv',
  [
    'iso3',
    'indicator',
    'category',
    'check',
    'second_source_id',
    'second_value',
    'difference_pct',
    'result',
    'checked_by',
    'checked_on',
    'note',
  ],
  rows,
);
console.warn(tally);
console.warn(
  rows
    .filter(r => r.result !== 'agrees')
    .slice(0, 20)
    .map(r => [r.iso3, r.indicator, r.check, r.second_value, r.difference_pct].join(' '))
    .join('\n'),
);
await save();

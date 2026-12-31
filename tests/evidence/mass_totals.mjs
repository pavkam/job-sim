// Totals checks for the big tables: the parts must add up to a published or stored whole.
//  tax_share_by_band: the ten shares add up to 1.
//  exports_to: exports to all partners cannot exceed exports of goods and services (the partner table counts goods, from another source and year).
//  tax_by_type: the types add up to total tax revenue.
//  sector_value_added: the sectors add up to the UN total value added as a share of GDP, same year.
// Usage: node tests/evidence/mass_totals.mjs data/raw/un_sna/f2.bin
import { readCsv, save, writeCsv } from './lib.mjs';
import { loadUn } from './un_sna_lib.mjs';

const { un, iso } = loadUn(process.argv[2]);
const rows = [];
const tally = {};
const open = {};
const add = (iso3, indicator, theirs, diff, result, note) => {
  const k = indicator + ' ' + result;
  tally[k] = (tally[k] || 0) + 1;
  if (result === 'differs_open') {
    (open[indicator] ||= []).push(iso3 + ' ' + diff);
  }
  rows.push({
    iso3,
    indicator,
    category: '',
    check: 'total',
    second_source_id: '',
    second_value: theirs,
    difference_pct: diff,
    result,
    checked_by: 'reviewer-1',
    checked_on: '2026-12-29',
    note,
  });
};
const sum = (facts, ind, key = f => f.iso3) => {
  const o = {};
  for (const f of facts.filter(x => x.indicator === ind)) {
    o[key(f)] = (o[key(f)] || 0) + Number(f.value);
  }
  return o;
};
const income = readCsv('data/facts/economy_income.csv');
for (const [c, s] of Object.entries(sum(income, 'tax_share_by_band'))) {
  add(
    c,
    'tax_share_by_band',
    1,
    (s - 1).toFixed(4),
    Math.abs(s - 1) <= 0.01 ? 'agrees' : 'differs_open',
    'The ten shares of tax paid by each tenth of households add up to 1.',
  );
}
const economy = readCsv('data/facts/economy.csv');
const exv = Object.fromEntries(
  economy.filter(f => f.indicator === 'exports').map(f => [f.iso3, Number(f.value)]),
);
for (const [c, s] of Object.entries(sum(readCsv('data/facts/economy_trade.csv'), 'exports_to'))) {
  if (exv[c] === undefined) {
    continue;
  }
  const r = s / exv[c];
  add(
    c,
    'exports_to',
    exv[c],
    r.toFixed(3),
    r <= 1.02 ? 'agrees' : 'differs_open',
    'Exports to all listed partners (goods) as a share of GDP, divided by exports of goods and services as a share of GDP (' +
      exv[c].toFixed(3) +
      '): must not exceed 1.',
  );
}
const taxv = Object.fromEntries(
  economy
    .concat(readCsv('data/facts/economy_tax.csv'))
    .filter(f => f.indicator === 'tax_revenue')
    .map(f => [f.iso3, Number(f.value)]),
);
for (const [c, s] of Object.entries(sum(readCsv('data/facts/economy_tax.csv'), 'tax_by_type'))) {
  if (taxv[c] === undefined) {
    continue;
  }
  const d = s - taxv[c];
  add(
    c,
    'tax_by_type',
    taxv[c],
    d.toFixed(4),
    Math.abs(d) <= 0.005 ? 'agrees' : 'differs_open',
    'The tax types add up to ' +
      s.toFixed(3) +
      ' of GDP; total tax revenue is ' +
      taxv[c].toFixed(3) +
      '. Difference in share of GDP, tolerance 0.005.',
  );
}
const sectors = [
  ...readCsv('data/facts/economy_sectors.csv'),
  ...readCsv('data/facts/economy_wiod.csv'),
].filter(f => f.indicator === 'sector_value_added');
const bySY = {};
const measured = {};
for (const f of sectors) {
  if (f.quality !== 'estimated') {
    measured[f.iso3 + '|' + f.year] = true;
  }
  const k = f.iso3 + '|' + f.year;
  bySY[k] = (bySY[k] || 0) + Number(f.value);
}
for (const [k, s] of Object.entries(bySY)) {
  const [c, y] = k.split('|');
  const u = un[iso[c]];
  let uy = y;
  if (!u?.['Gross Domestic Product (GDP)']?.[uy] && u?.['Gross Domestic Product (GDP)']?.[uy - 1]) {
    uy = String(Number(y) - 1); // the UN file ends one year before ours
  }
  const gdp = u?.['Gross Domestic Product (GDP)']?.[uy];
  const va = u?.['Total Value Added']?.[uy];
  if (!gdp || !va) {
    continue;
  }
  const d = s - va / gdp;
  const fits = Math.abs(d) <= 0.05;
  const filled = !measured[k];
  add(
    c,
    'sector_value_added',
    (va / gdp).toFixed(4),
    d.toFixed(4),
    fits ? 'agrees' : filled ? 'differs_explained' : 'differs_open',
    'The sectors add up to ' +
      s.toFixed(3) +
      ' of GDP in ' +
      y +
      '; the UN national accounts give total value added of ' +
      (va / gdp).toFixed(3) +
      ' of GDP in ' +
      uy +
      (uy === y ? '' : ' (the UN file ends one year earlier)') +
      ' (second source un_sna_main_aggregates). Difference in share of GDP, tolerance 0.05.' +
      (!fits && filled
        ? ' None of this country sectors is measured: they are the median of other countries, scaled, so the total is that of a typical country and not of this one.'
        : ''),
  );
}
for (const file of ['economy_sector_households.csv', 'economy_wiod.csv', 'economy_sut.csv']) {
  const byC = {};
  for (const f of readCsv('data/facts/' + file).filter(
    x => x.indicator === 'sector_household_share',
  )) {
    const v = Number(f.value);
    const e = (byC[f.iso3] ||= { n: 0, bad: [] });
    e.n++;
    if (!(v >= 0 && v <= 1)) {
      e.bad.push(f.category + ' ' + v.toFixed(2));
    }
  }
  for (const [c, e] of Object.entries(byC)) {
    add(
      c,
      'sector_household_share',
      1,
      e.bad.length,
      e.bad.length === 0 ? 'agrees' : 'differs_open',
      e.bad.length === 0
        ? 'All ' + e.n + ' shares of what households buy themselves are between 0 and 1.'
        : 'Outside 0 to 1: ' + e.bad.join(', ') + '.',
    );
  }
}
const header = [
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
];
writeCsv('data/checks/economy_review_totals.csv', header, rows);
process.stdout.write(
  JSON.stringify(tally, null, 1) +
    '\n' +
    Object.entries(open)
      .map(([k, v]) => k + ': ' + v.join('; '))
      .join('\n') +
    '\n',
);
await save();

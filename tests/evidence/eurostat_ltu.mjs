// Second source for the long-term unemployed share (unemployed for 12 months or more, as a share of all unemployed): Eurostat une_ltu_a, unit PC_UNE, age 15 to 74, both sexes.
import { readCsv, save, writeCsv, getText } from './lib.mjs';

const facts = readCsv('data/facts/labour_more.csv').filter(
  f => f.indicator === 'long_term_unemployed_share' && f.quality !== 'estimated',
);
const countries = readCsv('data/taxonomy/countries.csv');
const norm = s => s.toLowerCase().replace(/[^a-z]/g, '');
const alias = { czechia: 'CZE', turkiye: 'TUR' };
const byName = new Map(countries.map(c => [norm(c.name), c.iso3]));
const j = JSON.parse(
  (await getText(
    'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/une_ltu_a?format=JSON&lang=EN&indic_em=LTU&age=Y15-74&sex=T&unit=PC_UNE&time=2019&time=2020&time=2021&time=2022&time=2023&time=2024&time=2025',
  )) ?? '{}',
);
const geoIdx = j.dimension.geo.category.index;
const geoLab = j.dimension.geo.category.label;
const timeIdx = j.dimension.time.category.index;
const nTime = Object.keys(timeIdx).length;
const eu = {};
for (const g of Object.keys(geoIdx)) {
  const iso = alias[norm(geoLab[g])] ?? byName.get(norm(geoLab[g]));
  if (!iso) {
    continue;
  }
  for (const t of Object.keys(timeIdx)) {
    const v = j.value?.[geoIdx[g] * nTime + timeIdx[t]];
    if (v !== undefined && v !== null) {
      eu[iso + '|' + t] = v;
    }
  }
}
const rows = [];
const tally = {};
const worst = [];
for (const f of facts) {
  const e = eu[f.iso3 + '|' + f.year];
  if (e === undefined) {
    continue;
  }
  const mine = Number(f.value) * 100;
  const d = mine - e;
  const result = Math.abs(d) <= 3 ? 'agrees' : 'differs_open';
  tally[result] = (tally[result] || 0) + 1;
  if (result !== 'agrees') {
    worst.push([f.iso3, f.year, mine.toFixed(1), e, d.toFixed(1)].join(' '));
  }
  rows.push({
    iso3: f.iso3,
    indicator: f.indicator,
    category: '',
    check: 'second_source',
    second_source_id: 'eurostat_une_ltu',
    second_value: e,
    difference_pct: d.toFixed(3),
    result,
    checked_by: 'reviewer-1',
    checked_on: '2026-12-29',
    note:
      'Eurostat une_ltu_a, long-term unemployment as a percentage of unemployment, age 15 to 74, both sexes, ' +
      f.year +
      '. Difference in percentage points, tolerance 3.',
  });
}
writeCsv(
  'data/checks/labour_review_eurostat_ltu.csv',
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
process.stdout.write(
  JSON.stringify({ facts: facts.length, tally }) + '\n' + worst.join('\n') + '\n',
);
await save();

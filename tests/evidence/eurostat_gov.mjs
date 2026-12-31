// Second source for general government balance, gross debt and total expenditure (percent of GDP) of the EU countries and others in Eurostat:
// Eurostat gov_10dd_edpt1 (EDP notifications), sector S13, unit PC_GDP, against the IMF WEO figures we store.
import { readCsv, save, writeCsv, getText } from './lib.mjs';

const today = '2026-12-29';
const wanted = { government_balance: 'B9', public_debt: 'GD', government_spending: 'TE' };
const dataset = {
  government_balance: 'gov_10dd_edpt1',
  public_debt: 'gov_10dd_edpt1',
  government_spending: 'gov_10a_main',
};
const facts = readCsv('data/facts/economy_imf.csv').filter(f => wanted[f.indicator]);
const countries = readCsv('data/taxonomy/countries.csv');
const norm = s => s.toLowerCase().replace(/[^a-z]/g, '');
const alias = { czechia: 'CZE', turkiye: 'TUR', kosovounderunscr1244: 'XKX' };
const byName = new Map(countries.map(c => [norm(c.name), c.iso3]));
const eu = {};
const unknown = new Set();
for (const [ind, item] of Object.entries(wanted)) {
  const j = JSON.parse(
    (await getText(
      'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/' +
        dataset[ind] +
        '?format=JSON&lang=EN&unit=PC_GDP&sector=S13&na_item=' +
        item +
        '&time=2022&time=2023&time=2024&time=2025',
    )) ?? '{}',
  );
  const geoIdx = j.dimension?.geo?.category?.index ?? {};
  const geoLab = j.dimension?.geo?.category?.label ?? {};
  const timeIdx = j.dimension?.time?.category?.index ?? {};
  const times = Object.keys(timeIdx);
  for (const g of Object.keys(geoIdx)) {
    const iso = alias[norm(geoLab[g])] ?? byName.get(norm(geoLab[g]));
    if (!iso) {
      unknown.add(geoLab[g]);
      continue;
    }
    for (const t of times) {
      const v = j.value?.[geoIdx[g] * times.length + timeIdx[t]];
      if (v !== undefined && v !== null) {
        eu[ind + '|' + iso + '|' + t] = v;
      }
    }
  }
}
const rows = [];
const tally = {};
const worst = [];
for (const f of facts) {
  const e = eu[f.indicator + '|' + f.iso3 + '|' + f.year];
  if (e === undefined) {
    continue;
  }
  const mine = Number(f.value) * 100;
  const d = mine - e;
  const result = Math.abs(d) <= 1 ? 'agrees' : 'differs_open';
  tally[f.indicator + ' ' + result] = (tally[f.indicator + ' ' + result] || 0) + 1;
  if (result !== 'agrees') {
    worst.push([f.iso3, f.indicator, f.year, mine.toFixed(1), e, d.toFixed(1)].join(' '));
  }
  rows.push({
    iso3: f.iso3,
    indicator: f.indicator,
    category: '',
    check: 'second_source',
    second_source_id: 'eurostat_edp',
    second_value: e,
    difference_pct: d.toFixed(3),
    result,
    checked_by: 'reviewer-1',
    checked_on: today,
    note:
      'Eurostat ' +
      dataset[f.indicator] +
      ' ' +
      wanted[f.indicator] +
      ', general government (S13), percent of GDP, same year ' +
      f.year +
      '; the IMF figure may be an estimate where Eurostat has the notified value; difference in percentage points of GDP.',
  });
}
writeCsv(
  'data/checks/economy_review_eurostat_gov.csv',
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
  JSON.stringify({ tally, rows: rows.length, unknown: [...unknown] }) +
    '\n' +
    worst.join('\n') +
    '\n',
);
await save();

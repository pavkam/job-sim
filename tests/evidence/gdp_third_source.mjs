// Third source for GDP: the UN national accounts (GDP at current prices in national currency, file 1 of the AMA downloads), for the last year the UN has (2024).
// Compared in national currency so that the exchange rate each publisher uses does not hide whether the national accounts agree.
// Every GDP fact gets a second_source row (UN against the World Bank's own series for that year). For countries with an open difference
// between the World Bank and the IMF WEO, the IMF value for the same year is shown beside them, so one can see which source the UN sides with.
// Usage: node tests/evidence/gdp_third_source.mjs data/raw/un_sna/f1.bin
import { readdirSync } from '../../scripts/data/lib/tables.mjs';
import { readCsv, save, writeCsv, getText, wdi, pool } from './lib.mjs';
import { loadUn } from './un_sna_lib.mjs';

const { un, iso } = loadUn(process.argv[2]);
const facts = readCsv('data/facts/economy.csv').filter(
  f => f.indicator === 'gdp' && f.quality !== 'estimated',
);
const openIn = new Set();
for (const f of readdirSync('data/checks').filter(
  f => f.endsWith('.csv') && f !== 'economy_review_gdp_un.csv',
)) {
  for (const r of readCsv('data/checks/' + f)) {
    if (r.indicator === 'gdp' && r.result === 'differs_open') {
      openIn.add(r.iso3);
    }
  }
}
const weo = {};
const xml = await getText(
  'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/*.NGDP.A?startPeriod=2020&endPeriod=2025&format=sdmx-json',
);
for (const m of xml.matchAll(/<Series COUNTRY="([A-Z]{3})"[^>]*>(.*?)<\/Series>/g)) {
  for (const o of m[2].matchAll(/<Obs TIME_PERIOD="(\d{4})" OBS_VALUE="([^"]+)"/g)) {
    weo[m[1] + '|' + o[1]] = Number(o[2]) * 1e9;
  }
}
const rows = [];
const tally = {};
const sides = { world_bank: [], imf: [], neither: [] };
await pool(facts, 8, async f => {
  const y = Number(f.year) - 1;
  const g = un[iso[f.iso3]]?.['Gross Domestic Product (GDP)']?.[y];
  const s = await wdi('NY.GDP.MKTP.CN', f.iso3);
  const wb = s?.[y];
  if (!g || !wb) {
    tally.none = (tally.none || 0) + 1;
    return;
  }
  const d = ((g - wb) / wb) * 100;
  const ok = Math.abs(d) <= 2;
  let note =
    'UN national accounts, GDP at current prices in national currency, ' +
    y +
    ' (the last year the UN has) against the World Bank own series for ' +
    y +
    '; our row is for ' +
    f.year +
    '. Tolerance 2 percent.';
  let result = ok ? 'agrees' : 'differs_open';
  const i = weo[f.iso3 + '|' + y];
  if (openIn.has(f.iso3) && i) {
    const dI = ((g - i) / i) * 100;
    note +=
      ' For ' +
      y +
      ' the IMF WEO gives ' +
      (i / 1e9).toFixed(1) +
      ' billion against UN ' +
      (g / 1e9).toFixed(1) +
      ' (' +
      dI.toFixed(1) +
      ' percent), World Bank ' +
      (wb / 1e9).toFixed(1) +
      '.';
    sides[
      ok && Math.abs(dI) > 2 ? 'world_bank' : !ok && Math.abs(dI) <= 2 ? 'imf' : 'neither'
    ].push(f.iso3);
  }
  tally[result] = (tally[result] || 0) + 1;
  rows.push({
    iso3: f.iso3,
    indicator: 'gdp',
    category: '',
    check: 'second_source',
    second_source_id: 'un_sna_main_aggregates',
    second_value: g,
    difference_pct: d.toFixed(3),
    result,
    checked_by: 'reviewer-1',
    checked_on: '2026-12-29',
    note,
  });
});
rows.sort((a, b) => (a.iso3 < b.iso3 ? -1 : 1));
writeCsv(
  'data/checks/economy_review_gdp_un.csv',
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
  JSON.stringify({
    tally,
    openCountries: openIn.size,
    world_bank: sides.world_bank.length,
    imf: sides.imf.length,
    neither: sides.neither.length,
  }) +
    '\nIMF side: ' +
    sides.imf.join(' ') +
    '\nNeither: ' +
    sides.neither.join(' ') +
    '\nWorld Bank side: ' +
    sides.world_bank.join(' ') +
    '\n',
);
await save();

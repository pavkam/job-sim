// Inflation that the IMF expects, year by year, so that a country far above its target for years isn't taken to be at it.
// Its average over the years is inflation_expected (economy_inflation_expected.mjs).
// Run: node scripts/data/inflation_path.mjs (RESUME=1 reuses the download in data/raw/inflation_path)
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const RAW = 'data/raw/inflation_path/';
const URL = 'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/*.PCPIPCH.A?startPeriod=2026&endPeriod=2031';
mkdirSync(RAW, { recursive: true });
if (!(process.env.RESUME === '1' && existsSync(RAW + 'weo.csv'))) {
  curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0', '-o', RAW + 'weo.csv', URL]);
}
const [head, ...rows] = readFileSync(RAW + 'weo.csv', 'utf8').trim().split(/\r?\n/);
const names = parseLine(head);
const at = Object.fromEntries(names.map((n, i) => [n, i]));
const average = {};
const thisYear = {};
for (const file of readdirSync('data/facts').filter((f) => f.endsWith('.csv'))) {
  for (const r of readTable('data/facts/' + file)) {
    if (r.indicator === 'inflation_expected') {
      average[r.iso3] = Number(r.value);
    } else if (r.indicator === 'inflation_this_year') {
      thisYear[r.iso3] = Number(r.value);
    }
  }
}
const path = {};
for (const line of rows) {
  const r = line.split(',');
  const iso = r[at.COUNTRY] === 'KOS' ? 'XKX' : r[at.COUNTRY];
  if (line.startsWith('IMF.') && r[at.INDICATOR] === 'PCPIPCH' && r[at.OBS_VALUE] !== '' && average[iso] !== undefined) {
    (path[iso] ??= {})[r[at.TIME_PERIOD]] = Number(r[at.OBS_VALUE]) / 100;
  }
}
const facts = [];
const checks = [];
let differ = 0;
for (const [iso, years] of Object.entries(path).sort()) {
  const list = Object.keys(years).sort();
  const mean = list.reduce((a, y) => a * (1 + years[y]), 1) ** (1 / list.length) - 1;
  const fits = Math.abs(mean - average[iso]) < 0.0005;
  differ += fits ? 0 : 1;
  for (const y of list) {
    facts.push([iso, 'inflation_expected_by_year', y, Number(years[y].toPrecision(5)), 'share', y, 'imf_weo', 'WEO PCPIPCH (inflation, average consumer prices), ' + y, 'modelled', '', "The IMF's own projection, October 2026" + (list.length < 6 ? '. It stops after ' + list.at(-1) : '')]);
    checks.push([iso, 'inflation_expected_by_year', y, 'total', '', '', '', fits ? 'agrees' : 'differs_open', 'researcher-2', READ, 'The years average to ' + (100 * mean).toFixed(2) + '% a year, our record of the average has ' + (100 * average[iso]).toFixed(2) + '%', '', '']);
  }
  if (thisYear[iso] !== undefined && years[2026] !== undefined && Math.abs(years[2026] - thisYear[iso]) > 0.0005) {
    throw new Error(iso + ': 2026 is not inflation_this_year');
  }
}
if (Object.keys(path).length < 185) {
  throw new Error('Only ' + Object.keys(path).length + ' places');
}
const csv = (list) => list.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
writeFileSync('data/facts/economy_inflation_path.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...facts]));
writeFileSync('data/checks/economy_inflation_path.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...checks]));
const text = (iso) => iso + ' ' + Object.entries(path[iso]).map(([y, v]) => y + ' ' + (100 * v).toFixed(1)).join(', ');
console.log(Object.keys(path).length + ' places, ' + facts.length + ' records, ' + differ + ' averages differ\n' + ['TUR', 'ARG', 'NGA', 'ROU', 'VEN'].filter((i) => path[i]).map(text).join('\n'));
await save();

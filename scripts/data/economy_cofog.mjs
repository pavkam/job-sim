// Public spending by function (police, prisons, unemployment benefits, social protection, health) from the IMF Government Finance Statistics, COFOG.
// Run: node scripts/data/economy_cofog.mjs. General government (S13), percent of GDP, newest year up to 2025.
// Writes data/facts/economy_cofog.csv and data/checks/economy_cofog.csv.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { readTable } from './lib/csv.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const MAP = [
  ['GF0310_T', 'police_spending', 'Police services'],
  ['GF0340_T', 'prison_spending', 'Prisons'],
  ['GF1050_T', 'unemployment_spending', 'Unemployment benefits'],
  ['GF10_T', 'welfare_spending', 'Social protection (health is under its own heading)'],
  ['GF07_T', 'health_spending', 'Health'],
];
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/economy', { recursive: true });
const url = 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,GFS_COFOG/*.S13.G2MF.' + MAP.map((m) => m[0]).join('+') + '.POGDP_PT.A?startPeriod=2012';
let text = '';
for (let a = 0; a < 4 && !text; a++) {
  try {
    text = execFileSync('curl', ['-s', '-f', '-m', '180', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0', url], { maxBuffer: 1 << 28 }).toString();
  } catch {
    /* retry */
  }
}
if (!text) {
  throw new Error('IMF COFOG download failed');
}
writeFileSync('data/raw/economy/imf_cofog.csv', text);
const lines = text.split('\n');
const h = (lines[0] ?? '').split(',');
const ix = (n) => h.indexOf(n);
const keep = new Set(JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')));
const best = new Map();
const byYear = new Map();
for (const l of lines.slice(1)) {
  const c = l.split(',');
  if (c.length < 10 || c[ix('OBS_VALUE')] === '') {
    continue;
  }
  const iso = c[ix('COUNTRY')] ?? '';
  const code = c[ix('INDICATOR')] ?? '';
  const y = Number(c[ix('TIME_PERIOD')]);
  if (!keep.has(iso) || y > 2025) {
    continue;
  }
  byYear.set(iso + '|' + code + '|' + y, Number(c[ix('OBS_VALUE')]));
  const k = iso + '|' + code;
  const o = best.get(k);
  if (!o || y > o.y) {
    best.set(k, { y, v: Number(c[ix('OBS_VALUE')]) });
  }
}
// Unemployment: where the IMF has nothing or only zeros (Korea, New Zealand, Costa Rica), the OECD's social spending data may have it.
const socxFile = 'data/raw/economy/oecd_socx.csv';
if (!existsSync(socxFile)) {
  execFileSync('curl', ['-s', '-f', '-m', '300', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv', '-o', socxFile, 'https://sdmx.oecd.org/public/rest/data/OECD.ELS.SPD,DSD_SOCX_AGG@DF_SOCX_AGG/all?startPeriod=2018&dimensionAtObservation=AllDimensions']);
}
const socx = new Map(); // iso -> newest { y, v }
for (const l of readFileSync(socxFile, 'utf8').split('\n')) {
  const [, iso = '', , measure, unit, source, type, programme, price, year, value] = l.split(',');
  if (measure !== 'SOCX' || unit !== 'PT_B1GQ' || source !== 'ES10' || type !== '_T' || programme !== 'TP71' || price !== '_Z' || !(Number(value) > 0) || !keep.has(iso)) {
    continue;
  }
  if (!(socx.get(iso)?.y >= Number(year))) {
    socx.set(iso, { y: Number(year), v: Number(value) });
  }
}
const covered = new Map(readTable('data/facts/economy_ilo.csv').filter((f) => f.indicator === 'benefit_coverage').map((f) => [f.iso3, Number(f.value)]));
const facts = [];
const checks = [];
for (const [iso, o] of [...socx].sort()) {
  const imf = best.get(iso + '|GF1050_T');
  if (imf && imf.v !== 0) {
    continue;
  }
  best.delete(iso + '|GF1050_T');
  facts.push([iso, 'unemployment_spending', '', +(o.v / 100).toPrecision(6), 'share_of_gdp', o.y, 'oecd_socx', 'OECD Social Expenditure (DF_SOCX_AGG), public (ES10), all types of spending, TP71 Unemployment, % of GDP', 'measured', '', (imf ? 'The IMF reports 0 for ' + imf.y : 'The IMF has no figure for this country') + (iso === 'KOR' ? '. 2022 is far above the years before the pandemic (0.42% in 2019), so it is probably not typical.' : '')].map(q).join(','));
  checks.push([iso, 'unemployment_spending', '', 'range', '', '', '', o.v < 40 ? 'agrees' : 'differs_open', 'job-shock-dev-2', today, 'Between 0 and 40% of GDP'].map(q).join(','));
  checks.push([iso, 'unemployment_spending', '', 'second_source', '', '', '', 'no_second_source', 'job-shock-dev-2', today, imf ? 'The IMF reports 0, which can’t be all, as the OECD lists spending' : 'The IMF has no figure'].map(q).join(','));
}
for (const [k, o] of [...best].sort()) {
  const [iso = '', code = ''] = k.split('|');
  const m = MAP.find((x) => x[0] === code);
  if (!m || m[1] === 'health_spending' || (o.v === 0 && ['police_spending', 'prison_spending'].includes(m[1]))) {
    continue;
  }
  facts.push([iso, m[1], '', +(o.v / 100).toPrecision(6), 'share_of_gdp', o.y, 'imf_gfs_cofog', 'IMF GFS_COFOG, ' + code + ' (' + m[2] + '), sector S13 general government, % of GDP', 'measured', '', m[1] === 'unemployment_spending' && o.v === 0 && covered.get(iso) > 0 ? 'The country itself reports 0 to the IMF, although ' + Math.max(1, Math.round(covered.get(iso) * 100)) + '% of the unemployed get benefits there. The money is probably booked under another heading, so read this as not shown separately' : ''].map(q).join(','));
  checks.push([iso, m[1], '', 'range', '', '', '', o.v >= 0 && o.v < 40 ? 'agrees' : 'differs_open', 'job-shock-research-2', today, 'Between 0 and 40% of GDP'].map(q).join(','));
  checks.push([iso, m[1], '', 'second_source', '', '', '', 'no_second_source', 'job-shock-research-2', today, 'Only the IMF GFS series was read'].map(q).join(','));
}
// Health: the World Bank series (wider coverage) is the fact; the IMF COFOG series is its second source, same year.
const wbHealth = readFileSync('data/facts/economy.csv', 'utf8').split('\n').filter((l) => l.includes(',health_spending,'));
let hAgree = 0;
let hDiff = 0;
for (const l of wbHealth) {
  const [iso = '', , , val = '', , year = ''] = l.split(',');
  const s = byYear.get(iso + '|GF07_T|' + year);
  if (s === undefined) {
    checks.push([iso, 'health_spending', '', 'second_source', 'imf_gfs_cofog', '', '', 'no_second_source', 'job-shock-research-2', today, 'IMF COFOG has no health value for this country and year'].map(q).join(','));
    continue;
  }
  const d = s / 100 - Number(val);
  const ok = Math.abs(d) <= 0.01;
  hAgree += ok ? 1 : 0;
  hDiff += ok ? 0 : 1;
  checks.push([iso, 'health_spending', '', 'second_source', 'imf_gfs_cofog', +(s / 100).toPrecision(6), (d * 100).toFixed(2), ok ? 'agrees' : 'differs_open', 'job-shock-research-2', today,
    'Difference in percentage points of GDP; agrees within 1. World Bank (WHO health accounts) counts government and compulsory insurance, IMF counts general government functions'].map(q).join(','));
}
console.log('health second source', hAgree, 'agree', hDiff, 'differ');
writeFileSync('data/facts/economy_cofog.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_cofog.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
console.log(MAP.map((m) => m[1] + ' ' + facts.filter((f) => f.split(',')[1] === m[1]).length).join(', '));

// Unemployment benefit generosity from the OECD tax-benefit model (net replacement rates): benefit_replacement and benefit_months.
// Run: node scripts/data/economy_oecd.mjs. Newest year per country. Writes data/facts/economy_oecd.csv and data/checks/economy_oecd.csv.
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/economy', { recursive: true });
const file = 'data/raw/economy/oecd_nrr.csv';
if (!existsSync(file)) {
  const t = curl(['-s', '-f', '-m', '300', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv', 'https://sdmx.oecd.org/public/rest/data/OECD.ELS.JAI,DSD_TAXBEN_NRR@DF_NRR/all?startPeriod=2022&dimensionAtObservation=AllDimensions'], { maxBuffer: 1 << 30 });
  writeFileSync(file, t);
}
const lines = readFileSync(file, 'utf8').split('\n');
const h = (lines[0] ?? '').split(',');
const ix = (n) => h.indexOf(n);
const keep = new Set(JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')));
const by = new Map(); // iso|year -> Map(month -> rate)
for (const l of lines.slice(1)) {
  const c = l.split(',');
  if (c.length < h.length || c[ix('HOUSEHOLD_TYPE')] !== 'S_C0' || c[ix('INCOME_PREV')] !== 'AW100' || c[ix('INCOME_PART')] !== '_Z' || c[ix('SOC_ASS_BENEFIT')] !== 'YES' || c[ix('HOUSE_BENEFIT')] !== 'NO' || c[ix('OBS_VALUE')] === '') {
    continue;
  }
  const iso = c[ix('REF_AREA')] ?? '';
  if (!keep.has(iso)) {
    continue;
  }
  const k = iso + '|' + c[ix('TIME_PERIOD')];
  if (!by.has(k)) {
    by.set(k, new Map());
  }
  by.get(k).set(Number((c[ix('UNEMP_DURATION')] ?? '').slice(1)), Number(c[ix('OBS_VALUE')]) / 100);
}
const newest = new Map();
for (const k of by.keys()) {
  const [iso = '', y = ''] = k.split('|');
  if (!newest.has(iso) || Number(y) > newest.get(iso)) {
    newest.set(iso, Number(y));
  }
}
const facts = [];
const checks = [];
const loc = 'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, unemployment duration month';
for (const [iso, y] of [...newest].sort()) {
  const m = by.get(iso + '|' + y);
  const first = m.get(2) ?? m.get(1);
  if (first === undefined) {
    continue;
  }
  const months = [...m.keys()].filter((d) => (m.get(d) ?? 0) >= 0.9 * first).reduce((a, b) => Math.max(a, b), 0);
  facts.push([iso, 'benefit_replacement', '', +first.toFixed(4), 'share', y, 'oecd_nrr', loc + ' 2 (else 1), net of tax, with social assistance', 'modelled', '', 'Calculated by the OECD tax-benefit model from the rules in force'].map(q).join(','));
  facts.push([iso, 'benefit_months', '', months, 'months', y, 'oecd_nrr', loc + 's 1 to 60; last month with a rate of at least 90% of the month-2 rate', 'modelled', 'm_benefit_months', 'Every month the OECD gives, from 1 to 60'].map(q).join(','));
  checks.push([iso, 'benefit_replacement', '', 'range', '', '', '', first >= 0 && first <= 1.2 ? 'agrees' : 'differs_open', 'researcher-2', today, 'Between 0 and 1.2'].map(q).join(','));
  checks.push([iso, 'benefit_months', '', 'range', '', '', '', months >= 0 && months <= 60 ? 'agrees' : 'differs_open', 'researcher-2', today, 'Between 0 and 60 months'].map(q).join(','));
  for (const ind of ['benefit_replacement', 'benefit_months']) {
    checks.push([iso, ind, '', 'second_source', '', '', '', 'no_second_source', 'researcher-2', today, 'Only the OECD tax-benefit model was read'].map(q).join(','));
  }
}
writeFileSync('data/facts/economy_oecd.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_oecd.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
console.log('countries', facts.length / 2);
await save();

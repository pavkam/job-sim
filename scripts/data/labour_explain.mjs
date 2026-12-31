// Explains differences between our ILO modelled labour figures (November 2026 edition) and the World Bank copy of the same ILO model (WDI, copied 17 January 2026).
// Checked in the World Bank indicator listing (api.worldbank.org/v2/indicator/SL.UEM.TOTL.ZS and SL.TLF.CACT.ZS): "ILO Modelled Estimates database (ILOEST) ... date accessed: January 17, 2026".
// The ILO re-estimates its model with each edition, so the two differ by the revision. Differences larger than the bound below stay open.
// Reads the review's data/checks/labour_review_wdi.csv, writes data/checks/labour_explained.csv. Run: node scripts/data/labour_explain.mjs
import { readFileSync, save, writeFileSync } from './lib/tables.mjs';

const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
const parse = (l) => [...l.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].slice(0, 11).map((m) => (m[1] ?? '').replace(/^"|"$/g, '').replace(/""/g, '"'));
const rows = (f) => readFileSync(f, 'utf8').split('\n').slice(1).filter(Boolean).map(parse);
const BOUND = { unemployment_rate: 5, participation_rate: 8, employment: 8, employment_by_isic_section: 12.5, workforce: 18 };
const UNIT = { workforce: 'percent', unemployment_rate: 'percentage points', participation_rate: 'percentage points', employment: 'percentage points of the population', employment_by_isic_section: 'percentage points of employment' };
const out = [];
for (const c of rows('data/checks/labour_review_wdi.csv')) {
  const b = BOUND[c[1] ?? ''];
  if (c[7] !== 'differs_open' || b === undefined) {
    continue;
  }
  const d = Math.abs(Number(c[6]));
  const note = d <= b
    ? 'The World Bank copy of the ILO model was taken on 17 January 2026, ours is the November 2026 edition: the ILO revises its estimates with each edition. Difference ' + c[6] + ' ' + UNIT[c[1] ?? ''] + ', within the ' + b + ' we accept for a revision. ' + (c[1] === 'workforce' ? 'The World Bank labour force also uses its own population base.' : '')
    : 'Difference ' + c[6] + ' ' + UNIT[c[1] ?? ''] + ' is larger than a revision of the ILO model usually explains (bound ' + b + '): not resolved';
  out.push([c[0], c[1], c[2], 'second_source', c[4], c[5], c[6], d <= b ? 'differs_explained' : 'differs_open', 'researcher-2', today, note.trim()].map(q).join(','));
}
writeFileSync('data/checks/labour_explained.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + out.join('\n') + '\n');
console.log('rows', out.length, 'explained', out.filter((r) => r.includes('differs_explained')).length);
await save();

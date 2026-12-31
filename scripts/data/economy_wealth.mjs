// Share of all household wealth held by each tenth of households (d1 = poorest), for the countries in the OECD wealth distribution database (31).
// Measured: share of the bottom 40% (SH_BOT40) and of the top 10% (SH_TOP10). The top tenth is measured as it is; the nine others grow by one steady factor
// Run: node scripts/data/economy_wealth.mjs. Writes data/facts/economy_wealth.csv and data/checks/economy_wealth.csv.
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/economy', { recursive: true });
const FILE = 'data/raw/economy/oecd_wealth.csv';
if (!existsSync(FILE)) {
  writeFileSync(FILE, curl(['-s', '-m', '200', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv', 'https://sdmx.oecd.org/public/rest/data/OECD.WISE.INE,DSD_WEALTH@DF_WEALTH/?dimensionAtObservation=AllDimensions'], { maxBuffer: 1 << 28 }));
}
const keep = new Set(JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')));
const lines = readFileSync(FILE, 'utf8').split('\n');
const h = (lines[0] ?? '').split(',');
const ix = (n) => h.indexOf(n);
const got = new Map(); // iso|year -> measure -> value
for (const l of lines.slice(1)) {
  const c = l.split(',');
  if (c.length < h.length || c[ix('UNIT_MEASURE')] !== 'PT_B90_S14' || c[ix('OBS_VALUE')] === '') {
    continue;
  }
  const k = c[ix('REF_AREA')] + '|' + c[ix('TIME_PERIOD')];
  (got.get(k) ?? got.set(k, new Map()).get(k)).set(c[ix('MEASURE')], Number(c[ix('OBS_VALUE')]) / 100);
}
const facts = [];
const checks = [];
const chk = (iso, cat, check, res, note, sv = '', diff = '') => checks.push([iso, 'wealth_share_by_band', cat, check, '', sv, diff, res, 'researcher-2', today, note].map(q).join(','));
const best = new Map();
for (const [k, m] of got) {
  const [iso = '', y = ''] = k.split('|');
  if (keep.has(iso) && m.has('SH_BOT40') && m.has('SH_TOP10') && (!best.has(iso) || Number(y) > best.get(iso).y)) {
    best.set(iso, { y: Number(y), b: m.get('SH_BOT40') ?? 0, t: m.get('SH_TOP10') ?? 0 });
  }
}
for (const [iso, o] of [...best].sort()) {
  // d1..d9 grow by one steady factor g from tenth to tenth; g is chosen so that the first four add up to the published bottom 40%
  const want = o.b / (1 - o.t);
  const ratio = (g) => {
    let lo4 = 0;
    let all = 0;
    for (let k = 1; k <= 9; k++) {
      all += g ** k;
      lo4 += k <= 4 ? g ** k : 0;
    }
    return lo4 / all;
  };
  let lo = 1.0001;
  let hi = 12;
  if (want <= 0 || want >= ratio(lo) || want <= ratio(hi)) {
    continue; // the data do not fit a rising pattern: show nothing for this country
  }
  for (let i = 0; i < 80; i++) {
    const g = (lo + hi) / 2;
    if (ratio(g) > want) {
      lo = g;
    } else {
      hi = g;
    }
  }
  const g = (lo + hi) / 2;
  let tot9 = 0;
  for (let k = 1; k <= 9; k++) {
    tot9 += g ** k;
  }
  const d = [];
  for (let k = 1; k <= 9; k++) {
    d.push(((1 - o.t) * g ** k) / tot9);
  }
  d.push(o.t);
  const sum = d.reduce((p, c) => p + c, 0);
  d.forEach((v, i) => {
    const band = 'd' + (i + 1);
    const measured = i === 9;
    facts.push([iso, 'wealth_share_by_band', band, +v.toPrecision(5), 'share', o.y, 'oecd_wealth_db', 'OECD Wealth Distribution Database, DF_WEALTH: SH_TOP10 (share of net wealth of the top 10%) and SH_BOT40 (bottom 40%), ' + (measured ? 'top tenth as published' : 'split by method'), measured ? 'measured' : 'estimated', measured ? '' : 'm_wealth_deciles', measured ? '' : 'The OECD publishes the shares of the bottom 40% and the top 10% of households; the split into tenths in between is ours'].map(q).join(','));
    chk(iso, band, 'range', v >= 0 && v <= 1 ? 'agrees' : 'differs_open', 'Between 0 and 100% of all wealth');
    chk(iso, band, 'second_source', 'no_second_source', 'Only the OECD database was read');
    chk(iso, band, 'total', Math.abs(sum - 1) < 0.001 ? 'agrees' : 'differs_open', 'The ten tenths add up to ' + sum.toFixed(3), sum.toFixed(4), (((sum - 1) * 100)).toFixed(2));
  });
}
writeFileSync('data/facts/economy_wealth.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_wealth.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
console.log('wealth countries', facts.length / 10);
await save();

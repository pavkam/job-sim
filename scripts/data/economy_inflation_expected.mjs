// Inflation that the IMF expects over the next six years, for the real interest on new state debt (docs/MONEY.md, section 1).
// Run: node scripts/data/economy_inflation_expected.mjs. Downloads WEO PCPIPCH (average consumer prices, percent change) into
// data/raw/economy/imf_weo_inflation.csv if it is not there, and writes data/facts/economy_inflation_expected.csv,
// data/methods/money.csv and data/checks/economy_inflation_expected.csv. Gaps stay gaps: where a place has no projection, the run keeps the nominal rate.
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const FIRST = 2026;
const LAST = 2031;
const RAW = 'data/raw/economy/imf_weo_inflation.csv';
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
function parseCsv(t) {
  const out = [];
  let row = [];
  let f = '';
  let inq = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (inq) {
      if (c === '"') {
        if (t[i + 1] === '"') {
          f += '"';
          i++;
        } else {
          inq = false;
        }
      } else {
        f += c;
      }
    } else if (c === '"') {
      inq = true;
    } else if (c === ',') {
      row.push(f);
      f = '';
    } else if (c === '\n') {
      row.push(f);
      out.push(row);
      row = [];
      f = '';
    } else if (c !== '\r') {
      f += c;
    }
  }
  if (f || row.length) {
    row.push(f);
    out.push(row);
  }
  return out;
}

if (!existsSync(RAW)) {
  mkdirSync('data/raw/economy', { recursive: true });
  const url = 'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/*.PCPIPCH.A?startPeriod=' + FIRST + '&endPeriod=' + LAST;
  let text = '';
  for (let a = 0; a < 5 && !text; a++) {
    try {
      text = curl(['-s', '-f', '-m', '180', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0', url], { maxBuffer: 1 << 28 }).toString();
    } catch {
      // retry
    }
  }
  if (!text) {
    throw new Error('IMF download failed');
  }
  writeFileSync(RAW, text);
}
const rows = parseCsv(readFileSync(RAW, 'utf8'));
const h = rows[0] ?? [];
const ix = (n) => h.indexOf(n);
// Every place we keep economy facts for; IMF country groups (G001 and the like) are left out.
const places = new Set();
for (const file of ['data/facts/economy.csv', 'data/facts/economy_taiwan.csv']) {
  for (const line of readFileSync(file, 'utf8').split('\n').slice(1)) {
    const iso = line.split(',')[0] ?? '';
    if (/^[A-Z]{3}$/.test(iso) && iso !== 'WLD') {
      places.add(iso);
    }
  }
}
// The IMF's codes that differ from ISO 3166.
const ISO = { KOS: 'XKX' };
const byPlace = new Map();
let published = '';
for (const r of rows.slice(1)) {
  if (r.length < 10 || r[ix('INDICATOR')] !== 'PCPIPCH') {
    continue;
  }
  const code = r[ix('COUNTRY')] ?? '';
  const iso = ISO[code] ?? code;
  const y = Number(r[ix('TIME_PERIOD')]);
  const v = r[ix('OBS_VALUE')] ?? '';
  if (!places.has(iso) || v === '' || y < FIRST || y > LAST) {
    continue;
  }
  published = (r[ix('PUBLICATION_DATE')] ?? '').slice(0, 10) || published;
  const years = byPlace.get(iso) ?? new Map();
  years.set(y, Number(v) / 100);
  byPlace.set(iso, years);
}
const facts = [];
const checks = [];
const yearsWanted = LAST - FIRST + 1;
for (const iso of [...byPlace.keys()].sort()) {
  // Where the IMF stops projecting early (Venezuela after 2027), the years it gives are used, and the note says so.
  // A place without any projection stays without the fact.
  const years = byPlace.get(iso);
  let growth = 1;
  for (const v of years.values()) {
    growth *= 1 + v;
  }
  const value = Math.pow(growth, 1 / years.size) - 1;
  const path = [...years].sort((a, b) => a[0] - b[0]).map(([y, v]) => y + ' ' + (v * 100).toFixed(1) + '%').join(', ');
  facts.push(
    [iso, 'inflation_expected', '', String(+value.toPrecision(6)), 'share', String(LAST), 'imf_weo', 'WEO PCPIPCH (inflation, average consumer prices), IMF staff projections ' + FIRST + '-' + LAST + ', edition published ' + published, 'modelled', 'm_inflation_expected', (years.size < yearsWanted ? 'Only ' + years.size + ' of ' + yearsWanted + ' years projected by the IMF. ' : '') + 'Yearly projections: ' + path].map(q).join(','),
  );
  const inRange = value > -0.05 && value < 0.5;
  checks.push(
    [iso, 'inflation_expected', '', 'range', '', '', '', inRange ? 'no_second_source' : 'differs_open', 'model-architect-2', today, inRange ? 'Between -5% and 50% a year. Central banks and Consensus publish expectations for few countries; not compared yet' : 'Outside -5% to 50% a year'].map(q).join(','),
  );
}
writeFileSync('data/facts/economy_inflation_expected.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_inflation_expected.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
writeFileSync(
  'data/methods/money.csv',
  'method_id,title,explanation,formula,inputs\n' +
    [
      'm_inflation_expected',
      'Inflation expected over the next six years',
      'How fast prices are expected to rise each year, on average, over the six years after the data. We take the IMF staff projections of consumer price inflation for ' + FIRST + ' to ' + LAST + ' from the World Economic Outlook and average them the way prices add up. Where the IMF projects fewer years, we average those it gives. The state pays interest in money, while the model counts in today\'s prices, so this part of the interest only makes up for rising prices.',
      'inflation_expected = ((1 + p' + FIRST + ') x ... x (1 + p' + LAST + '))^(1/n) - 1, p = WEO PCPIPCH / 100, n = number of years projected',
      'PCPIPCH',
    ].map(q).join(',') +
    '\n',
);
console.log('inflation_expected', facts.length, 'of', places.size, 'places, edition', published);
await save();

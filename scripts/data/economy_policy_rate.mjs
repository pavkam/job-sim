// Central bank policy rates, the newest month, for the money block (docs/MONEY.md, sections 3 and 4).
// Run: node scripts/data/economy_policy_rate.mjs. Reads the BIS bulk file WS_CBPOL (downloaded into data/raw/money/ if missing)
// and the World Bank country list for two-letter codes, and writes data/facts/economy_policy_rate.csv and
// data/checks/economy_policy_rate.csv (the source row is data/sources/economy_policy_rate.csv). Euro members get the euro
// area's rate, as the BIS publishes it for the area.
import { createReadStream, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createInterface } from 'node:readline';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const LAST = '2026-12';
const RAW = 'data/raw/money/bis/WS_CBPOL_csv_flat.csv';
const COUNTRIES = 'data/raw/money/wb_countries.json';
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
const get = (url, file) => curl(['-s', '-f', '-m', '600', '-A', UA, '-o', file, url]);
mkdirSync('data/raw/money/bis', { recursive: true });
if (!existsSync(RAW)) {
  get('https://data.bis.org/static/bulk/WS_CBPOL_csv_flat.zip', 'data/raw/money/WS_CBPOL_csv_flat.zip');
  execFileSync('unzip', ['-o', '-q', 'data/raw/money/WS_CBPOL_csv_flat.zip', '-d', 'data/raw/money/bis']);
}
if (!existsSync(COUNTRIES)) {
  get('https://api.worldbank.org/v2/country?format=json&per_page=400', COUNTRIES);
}
const iso2to3 = new Map(JSON.parse(readFileSync(COUNTRIES, 'utf8'))[1].map((c) => [c.iso2Code, c.id]));
// The euro area's members, from the World Bank's own grouping (EMU).
const members = JSON.parse(curl(['-s', '-f', '-m', '120', '-A', UA, 'https://api.worldbank.org/v2/region/EMU/country?format=json&per_page=100']).toString())[1].map((c) => c.id);

/** One CSV line into fields, quotes allowed. */
function fields(line) {
  const out = [];
  let f = '';
  let inq = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (inq) {
      if (c === '"') {
        if (line[i + 1] === '"') {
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
      out.push(f);
      f = '';
    } else {
      f += c;
    }
  }
  out.push(f);
  return out;
}

const latest = new Map();
const lines = createInterface({ input: createReadStream(RAW, 'utf8'), crlfDelay: Infinity });
for await (const line of lines) {
  if (!line.startsWith('dataflow,') || !line.includes(',M: Monthly,')) {
    continue;
  }
  const f = fields(line);
  const area = (f[4] ?? '').split(':')[0];
  const period = f[5] ?? '';
  const value = f[6] ?? '';
  if (value === '' || period > LAST) {
    continue;
  }
  const seen = latest.get(area);
  if (!seen || period > seen.period) {
    latest.set(area, { period, value: Number(value), name: (f[4] ?? '').split(': ')[1] ?? area });
  }
}
const facts = [];
const checks = [];
const add = (iso3, o, how) => {
  const year = o.period.slice(0, 4);
  facts.push([iso3, 'policy_rate', '', String(+(o.value / 100).toPrecision(6)), 'share', year, 'bis_cbpol', 'BIS WS_CBPOL, monthly, end of period, ' + o.period + ', ' + how, 'measured', '', ''].map(q).join(','));
  const inRange = o.value > -1 && o.value < 100;
  checks.push([iso3, 'policy_rate', '', 'range', '', '', '', inRange ? 'no_second_source' : 'differs_open', 'model-architect-2', today, inRange ? 'Between -1% and 100% a year; compared with no second source yet' : 'Outside -1% to 100% a year'].map(q).join(','));
};
for (const [area, o] of [...latest].sort()) {
  if (area === 'XM') {
    for (const iso3 of members) {
      add(iso3, o, 'euro area (XM), the rate of the euro area for a member');
    }
    continue;
  }
  const iso3 = iso2to3.get(area);
  if (iso3 && !members.includes(iso3)) {
    add(iso3, o, area + ' ' + o.name);
  }
}
facts.sort();
checks.sort();
writeFileSync('data/facts/economy_policy_rate.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_policy_rate.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
console.log('policy_rate', facts.length, 'places; euro area', latest.get('XM')?.period, latest.get('XM')?.value);
await save();

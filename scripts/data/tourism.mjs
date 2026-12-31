// Tourism: what foreign visitors spend in a country, and what its people spend travelling abroad, as shares of GDP.
// Run: node scripts/data/tourism.mjs (RESUME=1 reuses the raw copies)   (reads the live sources, keeps raw copies in data/raw/tourism/)
// Facts: data/facts/tourism.csv. First checks (by the researcher who entered them): data/checks/tourism.csv.
// Main source: IMF Balance of Payments (BPM6), indicator SD "Travel", credit (CD_T) and debit (DB_T), US dollars, annual.
// GDP of the same year: World Bank WDI NY.GDP.MKTP.CD. Second source: WDI ST.INT.TVLR.CD and ST.INT.TVLX.CD
// (UN Tourism, travel items), compared in the newest year both publish.
import { mkdirSync } from 'node:fs';
import { toCsv, parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const RAW = 'data/raw/tourism';
const today = new Date().toISOString().slice(0, 10);
mkdirSync(RAW, { recursive: true });

function fetchTo(file, url, accept) {
  const path = RAW + '/' + file;
  if (!(process.env.RESUME && existsSync(path))) {
    const args = ['-s', '-f', '-L', '-m', '300', '-A', UA, '-o', path];
    if (accept) {args.push('-H', 'Accept: ' + accept);}
    curl([...args, url]);
  }
  return readFileSync(path, 'utf8');
}

// 1. IMF travel credit and debit, every country, 2015 on
const imfCsv = fetchTo(
  'imf_bop_travel.csv',
  'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,BOP/*.CD_T+DB_T.SD.USD.A?startPeriod=2015',
  'application/vnd.sdmx.data+csv;version=1.0.0',
);
const lines = imfCsv.split(/\r?\n/).filter(Boolean);
const head = parseLine(lines[0]);
const col = (name) => head.indexOf(name);
const [cC, cE, cI, cU, cY, cV] = ['COUNTRY', 'BOP_ACCOUNTING_ENTRY', 'INDICATOR', 'UNIT', 'TIME_PERIOD', 'OBS_VALUE'].map(col);
const imf = new Map(); // iso3 -> entry -> year -> value
for (const l of lines.slice(1)) {
  const c = parseLine(l);
  if (c[cI] !== 'SD' || c[cU] !== 'USD' || c[cV] === '') {continue;}
  const v = Number(c[cV]);
  if (!Number.isFinite(v)) {continue;}
  const iso = c[cC];
  if (!imf.has(iso)) {imf.set(iso, { CD_T: new Map(), DB_T: new Map() });}
  imf.get(iso)[c[cE]]?.set(Number(c[cY]), v);
}

// 2. World Bank series, all years 2015-2025
function wb(code) {
  const text = fetchTo(code + '.json', 'https://api.worldbank.org/v2/country/all/indicator/' + code + '?format=json&per_page=20000&date=2015:2025');
  const j = JSON.parse(text);
  const out = new Map();
  for (const r of j[1] ?? []) {
    if (r.value === null || !r.countryiso3code) {continue;}
    if (!out.has(r.countryiso3code)) {out.set(r.countryiso3code, new Map());}
    out.get(r.countryiso3code).set(Number(r.date), r.value);
  }
  return out;
}
const gdp = wb('NY.GDP.MKTP.CD');
const wbTravel = { CD_T: wb('ST.INT.TVLR.CD'), DB_T: wb('ST.INT.TVLX.CD') };

// Countries of the app: those in data/taxonomy/countries.csv
const countries = new Set(
  readFileSync('data/taxonomy/countries.csv', 'utf8').split(/\r?\n/).slice(1).filter(Boolean).map((l) => parseLine(l)[0]),
);

const IND = {
  CD_T: { id: 'tourism_receipts_share_gdp', what: 'credit (spending of foreign visitors in the country)', wb: 'ST.INT.TVLR.CD' },
  DB_T: { id: 'tourism_spending_abroad_share_gdp', what: 'debit (spending of residents travelling abroad)', wb: 'ST.INT.TVLX.CD' },
};
const facts = [];
const checks = [];
const round = (x) => Number(x.toPrecision(6));
for (const [iso, entries] of [...imf].sort()) {
  if (!countries.has(iso)) {continue;}
  for (const entry of ['CD_T', 'DB_T']) {
    const series = entries[entry];
    const years = [...series.keys()].filter((y) => gdp.get(iso)?.has(y)).sort((a, b) => b - a);
    if (years.length === 0) {continue;}
    const y = years[0];
    const share = series.get(y) / gdp.get(iso).get(y);
    const ind = IND[entry];
    const covid = y >= 2020 && y <= 2021 ? 'Newest year is ' + y + ', when travel had collapsed: not a normal year.' : '';
    facts.push({
      iso3: iso, indicator: ind.id, category: '', value: round(share), unit: 'share_of_gdp', year: y,
      source_id: 'imf_bop_travel', quality: 'measured', method_id: 'm_travel_share_gdp',
      locator: 'IMF BOP (BPM6) SD Travel, ' + entry + ' ' + ind.what + ', USD, ' + y + ', divided by WDI NY.GDP.MKTP.CD ' + y,
      note: covid,
    });
    // Range check
    checks.push({
      iso3: iso, indicator: ind.id, category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '',
      result: share >= 0 && share <= 1.5 ? 'agrees' : 'differs_open', checked_by: 'researcher-1', checked_on: today,
      note: 'Plausible range 0 to 1.5 of GDP: no country takes in more from visitors than 1.5 times what it produces',
    });
    // Second source: WDI (UN Tourism), newest year that both have
    const other = wbTravel[entry].get(iso);
    const common = other ? [...other.keys()].filter((yy) => series.has(yy)).sort((a, b) => b - a) : [];
    if (common.length === 0) {
      checks.push({
        iso3: iso, indicator: ind.id, category: '', check: 'second_source', second_source_id: 'wb_wdi_2', second_value: '', difference_pct: '',
        result: 'no_second_source', checked_by: 'researcher-1', checked_on: today,
        note: 'WDI ' + ind.wb + ' has no year in common with the IMF series',
      });
      continue;
    }
    const yy = common[0];
    const a = series.get(yy);
    const b = other.get(yy);
    const diff = a === 0 && b === 0 ? 0 : (100 * (b - a)) / a;
    checks.push({
      iso3: iso, indicator: ind.id, category: '', check: 'second_source', second_source_id: 'wb_wdi_2',
      second_value: round(b / (gdp.get(iso)?.get(yy) ?? NaN)), difference_pct: Number(diff.toFixed(2)),
      result: Math.abs(diff) <= 5 ? 'agrees' : 'differs_open', checked_by: 'researcher-1', checked_on: today,
      note: 'Same flow in ' + yy + ' (the newest year both publish' + (yy === y ? ', the year of the fact' : '; the fact is of ' + y) + '): IMF ' + Math.round(a / 1e6) + ' against WDI ' + ind.wb + ' ' + Math.round(b / 1e6) + ' million USD' + (Math.abs(diff) <= 5 ? '' : '. UN Tourism takes these from the same national balances of payments, so a gap most likely means a revision since it copied them; not confirmed'),
    });
  }
}
const FACT_COLS = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CHECK_COLS = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
writeFileSync('data/facts/tourism.csv', toCsv(FACT_COLS, facts));
writeFileSync('data/checks/tourism.csv', toCsv(CHECK_COLS, checks));
const count = (r) => checks.filter((c) => c.check === 'second_source' && c.result === r).length;
console.log(facts.length + ' facts; second source: ' + count('agrees') + ' agree, ' + count('differs_open') + ' differ, ' + count('no_second_source') + ' without');
await save();

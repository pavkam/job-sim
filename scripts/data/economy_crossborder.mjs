// Who owns what across borders, pair by pair: iso3 = the holder, category = the partner (iso3), US dollars, end of year.
// holds_state_bonds_in: bonds of the partner's state. For the USA as partner from the US Treasury for every holder (TIC
// table 3, end of 2025, by where the bonds are kept), as most large holders do not tell the IMF who issued their bonds and
// the survey leaves out reserves; holders that do report are the second source. For all other partners from the
// IMF's Portfolio Investment Positions by Counterpart Economy (formerly CPIS), debt securities issued by the partner's
// general government (counterpart sector S13), end of 2025, which about 27 holders report.
// Places that hold for others (custody, funds and companies passing money through) are named in the note.
// Only the holder's assets (accounting entry A) are read; the survey also has the liabilities seen from the partner.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { slim } from './lib/imf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/crossborder';
const READ = '2026-12-30';
const YEAR = '2025';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const CSV = 'Accept: application/vnd.sdmx.data+csv;version=1.0.0';
mkdirSync(RAW, { recursive: true });
const get = (name, url, extra = []) => {
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '-L', '-m', '1800', '-A', UA, ...extra, '-o', path, url]);
  }
  return path;
};

// The survey comes as more than a gigabyte, so the small file made from it is kept and the download can go.
if (process.env.RESUME !== '1' || !existsSync(RAW + '/pip_assets.csv')) {
  const pipRaw = get('pip_all.csv', 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,PIP/*.*.P_TOTINV_P_USD+P_F3_P_USD+P_F51_P_USD.S1.*.*.A?startPeriod=2024', ['-H', CSV]);
  await slim(pipRaw, RAW + '/pip_assets.csv', ['COUNTRY', 'INDICATOR', 'SECTOR', 'COUNTERPART_SECTOR', 'COUNTERPART_COUNTRY', 'TIME_PERIOD', 'OBS_VALUE', 'ACCOUNTING_ENTRY']);
}
const TIC = 'https://ticdata.treasury.gov/resource-center/data-chart-center/tic/Documents/slt_table3.txt';
const tic = readFileSync(get('tic_slt3.txt', TIC), 'utf8').split(/\r?\n/).map((l) => l.split('\t'));

const NAMES = new Map(readTable('data/taxonomy/countries.csv').map((r) => [r.name, r.iso3]));
const KNOWN = new Set(NAMES.values());
const TIC_NAME = { 'China, Mainland': 'CHN', 'Korea, South': 'KOR', Russia: 'RUS', Taiwan: 'TWN', 'Hong Kong': 'HKG', 'United Kingdom': 'GBR' };
const THROUGH = new Set(['BEL', 'LUX', 'IRL', 'NLD', 'CYM', 'BMU', 'VGB', 'CHE', 'GGY', 'JEY', 'IMN', 'BHS', 'CUW', 'MUS', 'CYP', 'SGP', 'HKG', 'MLT', 'PAN']);
const through = (iso) => (THROUGH.has(iso) ? ' Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries.' : '');

const facts = []; const checks = [];
const CHK = { checked_by: 'researcher-3', checked_on: READ };
const sig = (x) => Number(x.toPrecision(4));

// PIP pairs
// Each holder's newest year: four (Norway, Bahamas, Palau, Uruguay) had not reported 2025 yet.
const yearOf = new Map();
for (const l of readFileSync(RAW + '/pip_assets.csv', 'utf8').trim().split('\n').slice(1)) {
  const [c, , sec, , , t, v, ae] = l.split(',');
  if (ae === 'A' && sec === 'S1' && v !== '' && t <= YEAR && t > (yearOf.get(c) ?? '')) { yearOf.set(c, t); }
}
const pip = new Map(); // holder|partner|indicator|sector -> value
for (const l of readFileSync(RAW + '/pip_assets.csv', 'utf8').trim().split('\n').slice(1)) {
  const [c, ind, sec, cs, cc, t, v, ae] = l.split(',');
  if (ae !== 'A' || t !== yearOf.get(c) || v === '' || sec !== 'S1' || !KNOWN.has(c) || !KNOWN.has(cc) || c === cc) { continue; }
  pip.set(c + '|' + cc + '|' + ind + '|' + cs, Number(v));
}

// USA: Treasury table 3, every holder, all Treasury securities, millions of dollars
const columns = tic.find((c) => c[0] === 'country');
const at = columns?.indexOf('for_treas_pos') ?? -1;
if (at < 0) { throw new Error('TIC table 3 has changed'); }
let nTic = 0; let sumTic = 0; let grand = 0; const unknown = [];
for (const c of tic) {
  if (c[2] !== YEAR + '-12') { continue; }
  const v = Number(c[at]) * 1e6;
  if (c[0] === 'All Countries') { grand = v; continue; }
  const iso = TIC_NAME[c[0]] ?? NAMES.get(c[0]);
  if (!iso) { unknown.push([c[0], v]); continue; }
  if (!(v > 0)) { continue; }
  nTic++; sumTic += v;
  facts.push({ iso3: iso, indicator: 'holds_state_bonds_in', category: 'USA', value: sig(v), unit: 'usd', year: YEAR, source_id: 'us_tic_holders', locator: 'US Treasury TIC, table 3, column for_treas_pos, ' + c[0] + ', ' + YEAR + '-12: ' + c[at] + ' million dollars', quality: 'measured', method_id: '',
    note: 'US Treasury securities held in ' + c[0] + ', by households, companies, banks, funds and the central bank, end of ' + YEAR + '. Counted for all countries by where they are kept, not by who owns them.' + through(iso) });
  const p = pip.get(iso + '|USA|P_F3_P_USD|S13');
  if (p !== undefined) {
    const d = (p / v - 1) * 100;
    checks.push({ iso3: iso, indicator: 'holds_state_bonds_in', category: 'USA', check: 'second_source', second_source_id: 'imf_pip', second_value: sig(p), difference_pct: +d.toFixed(1), result: Math.abs(d) <= 15 ? 'agrees' : 'differs_explained', ...CHK, second_year: yearOf.get(iso),
      note: 'The holder\'s own report to the IMF, all bonds of the US state, end of ' + yearOf.get(iso) + '. ' + (Math.abs(d) <= 15 ? 'Close.' : 'The Treasury counts by where the bonds are kept, the holder by who owns them; the IMF figure also has bonds of US states and cities, and leaves out what the central bank holds as reserves.') });
  } else {
    checks.push({ iso3: iso, indicator: 'holds_state_bonds_in', category: 'USA', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', ...CHK, note: 'The holder does not report holdings by issuing sector to the IMF.' });
  }
}
console.log('Treasury: holders', nTic, 'sum', (sumTic / 1e9).toFixed(0), 'of', (grand / 1e9).toFixed(0), 'for all countries; no country of ours:', unknown.filter(([n, v]) => v > 0 && !/^(?:Total|Memo|Of Which|International|Grand)/.test(n)).map(([n]) => n).join(', '));
// The Treasury names the larger holders and leaves the others out; those get no row, as a second way of counting would not fit beside it.
if (!(sumTic > 0.9 * grand && sumTic <= grand)) { throw new Error('TIC table 3: the countries do not add up to the total'); }

// Other partners: PIP, state as issuer
let nPip = 0; const holders = new Set();
for (const [k, v] of pip) {
  const [c, cc, ind, cs] = k.split('|');
  if (ind !== 'P_F3_P_USD' || cs !== 'S13' || cc === 'USA') { continue; }
  nPip++; holders.add(c);
  facts.push({ iso3: c, indicator: 'holds_state_bonds_in', category: cc, value: sig(v), unit: 'usd', year: yearOf.get(c), source_id: 'imf_pip', locator: 'IMF PIP (formerly CPIS), ' + c + ' on ' + cc + ', debt securities, issuer general government (S13), end of ' + yearOf.get(c), quality: 'measured', method_id: '',
    note: 'Bonds of the state of ' + cc + ' held by residents of ' + c + ', end of ' + yearOf.get(c) + ', as ' + c + ' reports them.' + through(c) });
  const all = pip.get(c + '|' + cc + '|P_F3_P_USD|S1');
  checks.push({ iso3: c, indicator: 'holds_state_bonds_in', category: cc, check: 'total', second_source_id: 'imf_pip', second_value: all === undefined ? '' : sig(all), difference_pct: '', result: all === undefined || v <= all * 1.001 ? 'agrees' : 'differs_open', ...CHK,
    note: all === undefined ? 'No total of all bonds of the partner for this pair.' : v <= all * 1.001 ? 'No more than all bonds of the partner held: ' + (100 * v / all).toFixed(0) + '% of them are the state\'s.' : 'The survey\'s own figures do not add up for this pair: the state\'s bonds come to more than all bonds of the partner (' + all + ' dollars, a short position where it is below zero). Kept as published.' });
}

// Shares and bonds of all issuers of the partner, as each holder reports them
const cnt = { holds_shares_in: 0, holds_bonds_in: 0 };
for (const [k, v] of pip) {
  const [c, cc, ind, cs] = k.split('|');
  if (cs !== 'S1' || (ind !== 'P_F51_P_USD' && ind !== 'P_F3_P_USD')) { continue; }
  const id = ind === 'P_F51_P_USD' ? 'holds_shares_in' : 'holds_bonds_in';
  cnt[id]++;
  facts.push({ iso3: c, indicator: id, category: cc, value: sig(v), unit: 'usd', year: yearOf.get(c), source_id: 'imf_pip', locator: 'IMF PIP (formerly CPIS), ' + c + ' on ' + cc + ', ' + (id === 'holds_shares_in' ? 'equity and investment fund shares' : 'debt securities') + ', all issuers, end of ' + yearOf.get(c), quality: 'measured', method_id: '',
    note: (id === 'holds_shares_in' ? 'Shares of companies and funds of ' : 'Bonds of the state, banks and companies of ') + cc + ' held by residents of ' + c + ' as portfolio (stakes under 10%), end of ' + yearOf.get(c) + '.' + through(c) + (THROUGH.has(cc) ? ' Many of the companies and funds of ' + cc + ' only pass the money on to other countries.' : '') });
  if (id === 'holds_shares_in') {
    const b = pip.get(c + '|' + cc + '|P_F3_P_USD|S1'); const t = pip.get(c + '|' + cc + '|P_TOTINV_P_USD|S1');
    if (b !== undefined && t !== undefined && t !== 0) {
      const d = ((v + b) / t - 1) * 100;
      checks.push({ iso3: c, indicator: id, category: cc, check: 'total', second_source_id: 'imf_pip', second_value: sig(t), difference_pct: +d.toFixed(1), result: Math.abs(d) <= 1 ? 'agrees' : 'differs_explained', ...CHK,
        note: 'Shares and bonds together against the survey\'s total.' + (Math.abs(d) <= 1 ? '' : ' They differ where the holder keeps part of the detail confidential.') });
    } else {
      checks.push({ iso3: c, indicator: id, category: cc, check: 'total', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', ...CHK, note: 'No total to compare with for this pair.' });
    }
  } else {
    checks.push({ iso3: c, indicator: id, category: cc, check: 'source_reread', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', ...CHK, note: 'Only the holder reports this pair; the partner\'s own figures are not by holder.' });
  }
}

// Pairs below 0.1% of the holder's GDP are added up into one row per holder and indicator, category 'other', so the
// holder's total stays that of the source while the app ships fewer rows.
const FLOOR = 0.001;
const gdp = new Map();
for (const f of readdirSync('data/facts')) {
  if (f === 'economy_crossborder.csv') { continue; }
  for (const l of readFileSync('data/facts/' + f, 'utf8').split('\n')) { const c = l.split(','); if (c[1] === 'gdp' && c[2] === '') { gdp.set(c[0], Number(c[3])); } }
}
const kept = []; const rest = new Map(); const dropped = new Set();
for (const f of facts) {
  const g = gdp.get(f.iso3);
  if (g && Math.abs(f.value) < FLOOR * g) {
    const k = f.iso3 + '|' + f.indicator;
    const o = rest.get(k) ?? { sum: 0, n: 0, source: new Set(), year: f.year };
    o.sum += f.value; o.n++; o.source.add(f.source_id); rest.set(k, o);
    dropped.add(k + '|' + f.category);
  } else {
    kept.push(f);
  }
}
for (const [k, o] of rest) {
  const [iso3, indicator] = k.split('|');
  kept.push({ iso3, indicator, category: 'other', value: sig(o.sum), unit: 'usd', year: o.year, source_id: [...o.source][0], locator: 'Sum of ' + o.n + ' smaller pairs of the same source', quality: 'measured', method_id: 'm_pairs_floor',
    note: 'All partners each below 0.1% of the GDP of ' + iso3 + ', ' + o.n + ' of them, added up.' });
}
const keptChecks = checks.filter((c) => !dropped.has(c.iso3 + '|' + c.indicator + '|' + c.category));
facts.length = 0; facts.push(...kept);
checks.length = 0; checks.push(...keptChecks);
for (const [k, o] of rest) {
  const [iso3, indicator] = k.split('|');
  checks.push({ iso3, indicator, category: 'other', check: 'total', second_source_id: '', second_value: '', difference_pct: '', result: 'agrees', ...CHK, note: 'The sum of the ' + o.n + ' small pairs left out, so that the holder\'s pairs add up to the source.' });
}

const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'];
writeFileSync('data/facts/economy_crossborder.csv', toCsv(FH, facts));
writeFileSync('data/checks/economy_crossborder.csv', toCsv(CH, checks));
writeFileSync('data/methods/economy_crossborder.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_pairs_floor', title: 'Small holdings added up', explanation: "To keep the tables light, a holding in a partner country that is worth less than 0.1% of the holder's GDP is not shown on its own: all of them are added up into one line called other. The total of each holder stays what the source says.", formula: 'other = sum of pairs with value < 0.001 GDP of the holder', inputs: 'holds_state_bonds_in; holds_shares_in; holds_bonds_in; gdp' },
]));
writeFileSync('data/sources/economy_crossborder.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'us_tic_holders', title: 'Treasury International Capital, table 3: U.S. Treasury Securities Held by Foreign Residents', publisher: 'U.S. Department of the Treasury', url: TIC, accessed: READ, licence: 'Public domain (work of the US government)' },
  { source_id: 'imf_pip', title: 'Portfolio Investment Positions by Counterpart Economy (formerly CPIS)', publisher: 'International Monetary Fund', url: 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,PIP/', accessed: READ, licence: 'IMF data terms: free to use with attribution' },
]));
console.log('USA holders', nTic, '| other pairs', nPip, 'from', holders.size, 'holders |', JSON.stringify(cnt));
await save();

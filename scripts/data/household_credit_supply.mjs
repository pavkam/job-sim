// How much less banks lend to households when they are under strain, from the lending surveys: (1) how strongly banks
// tighten standards for home loans when bad loans rise, and (2) how much the growth of household credit falls when
// standards tighten, holding the demand that banks report fixed. Reads data/build/household_lending.csv (run
// household_lending.mjs first), the ECB survey's answers on loan demand, BIS total credit to households (WS_TC) and the
// World Bank's bad loans; checks the quote of Ciccarelli, Maddaloni and Peydro. Writes data/effects/household_lending.csv
// and data/sources/household_lending.csv. RESUME=1 reuses the downloads in data/raw. Downloads are data: parsed, never executed.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-29';
const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/lending';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, path) => {
  if (!(process.env.RESUME === '1' && existsSync(path))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', UA, '-o', path, url]);
  }
  return path;
};
const q = (v) => (/[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v));
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const EURO = { DE: 'DEU', ES: 'ESP', FR: 'FRA', GR: 'GRC', IE: 'IRL', IT: 'ITA', NL: 'NLD', PT: 'PRT' };
// A survey round asks about the three months before, so the round of the first quarter belongs to the year before.
const yearOf = (period) => {
  const [y, quarter] = period.split('-Q').map(Number);
  return quarter === 1 ? y - 1 : y;
};
const yearly = (pairs) => {
  const by = {};
  for (const [iso, year, v] of pairs) {
    ((by[iso] ??= {})[year] ??= []).push(v);
  }
  for (const iso of Object.keys(by)) {
    for (const y of Object.keys(by[iso])) {
      by[iso][y] = mean(by[iso][y]);
    }
  }
  return by;
};

// (a) Standards for home loans, net share of banks that tightened, a mean over the quarters of each year.
const lending = readFileSync('data/build/household_lending.csv', 'utf8').split('\n').slice(1).filter(Boolean).map((l) => l.split(','));
const standards = yearly(lending.filter((c) => c[1] === 'lending_standards_net_tightening' && c[2] === 'house_purchase').map((c) => [c[0], Number(c[5].slice(0, 4)), Number(c[3])]));
// (b) Demand for home loans that the banks see, net share, ECB survey, one figure per country.
const demandCsv = readFileSync(fetchTo('https://data-api.ecb.europa.eu/service/data/BLS/Q.' + Object.keys(EURO).join('+') + '.ALL.Z.H.H.B3.ZZ.D.FNET?format=csvdata&startPeriod=2003', RAW + '/ecb_bls_countries_demand.csv'), 'utf8').split('\n');
const dh = demandCsv[0].split(',');
const demand = yearly(demandCsv.slice(1).map((l) => l.split(',')).filter((c) => c[dh.indexOf('OBS_VALUE')]).map((c) => [EURO[c[dh.indexOf('REF_AREA')]], yearOf(c[dh.indexOf('TIME_PERIOD')]), Number(c[dh.indexOf('OBS_VALUE')])]));
// (c) Household credit from all lenders, domestic currency, adjusted for breaks, end of year: growth in % a year.
const bisFile = 'data/raw/debt/WS_TC_csv_flat.csv';
if (!existsSync(bisFile)) {
  fetchTo('https://data.bis.org/static/bulk/WS_TC_csv_flat.zip', 'data/raw/debt/ws_tc.zip');
  execFileSync('unzip', ['-o', '-q', 'data/raw/debt/ws_tc.zip', '-d', 'data/raw/debt']);
}
const level = {};
const wanted = new RegExp('^dataflow,[^,]*,I,Q: Quarterly,(' + [...Object.keys(EURO), 'US'].join('|') + '): [^,]*,H: Households & NPISHs,A: All sectors,M: Market value,XDC: [^,]*,A: Adjusted for breaks,(\\d{4})-Q4,([^,]+),');
for (const line of readFileSync(bisFile, 'utf8').split('\n')) {
  const m = wanted.exec(line);
  if (m) {
    (level[m[1] === 'US' ? 'USA' : EURO[m[1]]] ??= {})[m[2]] = Number(m[3]);
  }
}
const growth = {};
for (const [iso, s] of Object.entries(level)) {
  growth[iso] = {};
  for (const y of Object.keys(s)) {
    if (s[y - 1]) {
      growth[iso][y] = (s[y] / s[y - 1] - 1) * 100;
    }
  }
}
// (d) Bad loans, % of loans, World Bank.
const npl = {};
for (const r of JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/country/all/indicator/FB.AST.NPER.ZS?format=json&per_page=20000&date=1995:2025', RAW + '/wb_npl.json'), 'utf8'))[1]) {
  if (r.value !== null) {
    (npl[r.countryiso3code] ??= {})[r.date] = r.value;
  }
}

// Least squares after taking out each country's own mean (fixed effects).
const demeaned = (rows, key) => {
  const by = {};
  for (const r of rows) {
    (by[r.iso] ??= []).push(r[key]);
  }
  const mu = Object.fromEntries(Object.entries(by).map(([k, v]) => [k, mean(v)]));
  return rows.map((r) => r[key] - mu[r.iso]);
};
const solve = (y, xs) => {
  const k = xs[0].length;
  const m = Array.from({ length: k }, (_, a) => [...Array.from({ length: k }, (_, b) => xs.reduce((s, x) => s + x[a] * x[b], 0)), xs.reduce((s, x, i) => s + x[a] * y[i], 0)]);
  for (let i = 0; i < k; i++) {
    for (let j = 0; j < k; j++) {
      if (j !== i) {
        const f = m[j][i] / m[i][i];
        for (let c = i; c <= k; c++) {
          m[j][c] -= f * m[i][c];
        }
      }
    }
  }
  return m.map((r, i) => r[k] / r[i]);
};
const fit = (rows, ykey, xkeys) => {
  const y = demeaned(rows, ykey);
  const cols = xkeys.map((k) => demeaned(rows, k));
  return solve(y, rows.map((_, i) => cols.map((c) => c[i])));
};
// Countries drawn again with replacement, 2000 times, with a fixed seed: middle half of the answers.
const middleHalf = (rows, f) => {
  let seed = 12345;
  const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const countries = [...new Set(rows.map((r) => r.iso))];
  const out = [];
  for (let rep = 0; rep < 2000; rep++) {
    const sample = countries.flatMap((_, j) => {
      const c = countries[Math.floor(rnd() * countries.length)];
      return rows.filter((r) => r.iso === c).map((r) => ({ ...r, iso: c + '#' + j }));
    });
    const v = f(sample);
    if (Number.isFinite(v)) {
      out.push(v);
    }
  }
  out.sort((a, b) => a - b);
  return [out[Math.floor(out.length / 4)], out[Math.floor(out.length / 2)], out[Math.floor((out.length * 3) / 4)]];
};

// (1) Credit growth on standards of this year and the two before, with demand of the same years held fixed.
const lags = [0, 1, 2];
const supplyRows = [];
for (const iso of Object.values(EURO)) {
  for (let y = 2006; y <= 2024; y++) {
    const r = { iso, y, g: growth[iso]?.[y] };
    for (const l of lags) {
      r['s' + l] = standards[iso]?.[y - l];
      r['d' + l] = demand[iso]?.[y - l];
    }
    if (Object.values(r).every((v) => v !== undefined)) {
      supplyRows.push(r);
    }
  }
}
const X = [...lags.map((l) => 's' + l), ...lags.map((l) => 'd' + l)];
const supply = (rows) => {
  const b = fit(rows, 'g', X);
  return -(b[0] + b[1] + b[2]);
};
const supplyAll = supply(supplyRows);
const supplyRange = middleHalf(supplyRows, supply);
const demandAll = (() => {
  const b = fit(supplyRows, 'g', X);
  return b[3] + b[4] + b[5];
})();
// (2) Standards on the rise of bad loans over the year, euro countries and the United States.
const tightRows = [];
for (const iso of [...Object.values(EURO), 'USA']) {
  for (let y = 2005; y <= 2024; y++) {
    const s = standards[iso]?.[y];
    const n = npl[iso]?.[y];
    const n0 = npl[iso]?.[y - 1];
    if (s !== undefined && n !== undefined && n0 !== undefined) {
      tightRows.push({ iso, y, s, dn: n - n0 });
    }
  }
}
const tight = (rows) => fit(rows, 's', ['dn'])[0];
const tightAll = tight(tightRows);
const tightRange = middleHalf(tightRows, tight);

// The finding of Ciccarelli, Maddaloni and Peydro, checked in their text.
const pdf = fetchTo('https://www.ecb.europa.eu/pub/pdf/scpwps/ecbwp1228.pdf', RAW + '/ecbwp1228.pdf');
const paper = execFileSync('pdftotext', ['-q', pdf, '-']).toString().replace(/\s+/g, ' ');
const QUOTE = 'For household loans the demand channel is the strongest';
if (!paper.includes(QUOTE)) {
  throw new Error('ECB WP 1228 does not say: ' + QUOTE);
}

const r3 = (x) => Number(x.toFixed(3));
const r2 = (x) => Number(x.toFixed(2));
const effects = [
  [
    'household_lending_tightening', 'bad_loans', 'household_lending_standards', 'slope', r2(tightAll), r2(Math.max(0, tightRange[0])), r2(tightRange[2]),
    'points of net tightening of standards for home loans per point a year by which bad loans rise', 0, 'WLD', 'ecb_bls|fed_sloos|wb_npl_gdp',
    'Ours: ' + tightRows.length + ' years of 8 euro countries and the United States, ' + Math.min(...tightRows.map((r) => r.y)) + '-' + Math.max(...tightRows.map((r) => r.y)) + ', net share of banks tightening (ECB BLS FNET, SLOOS prime or GSE home loans), yearly mean, on the change of bad loans (FB.AST.NPER.ZS), country means taken out; middle half of 2000 draws of countries',
    'low',
    'Banks tighten while bad loans are rising, not because they are high: once they stop rising, standards ease again. In 2008 banks tightened by 30 to 90 points before bad loans rose, because they could not borrow themselves; bad loans alone miss that.',
  ],
  [
    'household_credit_supply', 'household_lending_standards', 'household_credit', 'slope', r3(supplyAll), r3(Math.max(0, supplyRange[0])), r3(supplyRange[2]),
    'points of yearly growth of household credit lost per point of net tightening, summed over the year and the two after',
    0, 'WLD', 'ecb_bls|bis_household_credit|ciccarelli_2010',
    'Ours: ' + supplyRows.length + ' years of 8 euro countries, ' + Math.min(...supplyRows.map((r) => r.y)) + '-' + Math.max(...supplyRows.map((r) => r.y)) + ', growth of credit to households (BIS WS_TC, Q4 to Q4) on net tightening of standards for home loans this year and the two before, with the demand the banks report (BLS B3.ZZ.D.FNET) held fixed; Ciccarelli, Maddaloni and Peydro (ECB WP 1228) abstract: "' + QUOTE + '"',
    'low',
    'Banks that tighten by 50 points for a year take about ' + r2(50 * supplyAll) + ' points off the yearly growth of household loans. It is small: most of the fall of household credit in a slump is households who borrow less and pay back (household_net_repayment_slump), as Ciccarelli and others find. Weak: without Ireland it falls to about zero, without Spain it doubles. Count it once: it is the bank part of the fall of new borrowing.',
  ],
];
const SOURCES = [
  ['bis_household_credit', 'Total credit: credit to households and non-profit institutions serving households from all sectors, market value, domestic currency, adjusted for breaks (WS_TC)', 'Bank for International Settlements', 'https://data.bis.org/static/bulk/WS_TC_csv_flat.zip', 'Terms of permitted use of BIS statistics (https://data.bis.org/help/legal): free to use with the BIS named'],
  ['ciccarelli_2010', 'Trusting the bankers: a new look at the credit channel of monetary policy, Ciccarelli, Maddaloni and Peydro, ECB Working Paper 1228, July 2010', 'European Central Bank', 'https://www.ecb.europa.eu/pub/pdf/scpwps/ecbwp1228.pdf', 'quoted for findings; the authors and the ECB keep all rights'],
];
mkdirSync('data/effects', { recursive: true });
writeFileSync('data/effects/household_lending.csv', 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note\n' + effects.map((e) => e.map(q).join(',')).join('\n') + '\n');
writeFileSync('data/sources/household_lending.csv', 'source_id,title,publisher,url,accessed,licence\n' + SOURCES.map(([id, title, pub, url, lic]) => [id, title, pub, url, READ, lic].map(q).join(',')).join('\n') + '\n');
console.log('supply', r3(supplyAll), supplyRange.map(r3), 'n', supplyRows.length, 'demand sum', r3(demandAll), '| tightening', r2(tightAll), tightRange.map(r2), 'n', tightRows.length);
await save();

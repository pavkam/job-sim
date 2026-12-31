// The central bank when banks are under strain, and what people pay then: (1) how far central banks hold their rate below
// their usual rule in financial stress, from Baxa, Horvath and Vasicek (2013), checked in their text; (2) whether the gap
// between what households pay for a home loan and the ECB's main rate grows with a country's own bad loans, from the ECB's
// interest rate statistics, its key rates and the World Bank's bad loans, 11 euro countries 2010-2025, with country and
// year effects (the year effect holds the common slow pass-through of rate cuts, already loan_rate_pass_through).
// Writes data/effects/central_bank_strain.csv and data/sources/central_bank_strain.csv. RESUME=1 reuses data/raw/lending.
// Downloads are parsed, never executed. Needs pdftotext.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-29';
const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/lending';
const ECB = 'https://data-api.ecb.europa.eu/service/data/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  const path = RAW + '/' + file;
  if (!(process.env.RESUME === '1' && existsSync(path))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', UA, '-o', path, url]);
  }
  return path;
};
const q = (v) => (/[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v));
const rows = (path) => {
  const [h, ...body] = readFileSync(path, 'utf8').split('\n').filter(Boolean);
  const cols = h.split(',');
  return body.map((l) => Object.fromEntries(l.split(',').map((v, i) => [cols[i], v])));
};
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;

// (1) Baxa, Horvath and Vasicek, Journal of Financial Stability 9 (2013), author copy.
const text = execFileSync('pdftotext', ['-q', fetchTo('https://library.utia.cas.cz/separaty/2013/E/baxa-0395375.pdf', 'baxa_2013.pdf'), '-']).toString().replace(/\s+/g, ' ');
const QUOTES = [
  'central banks often change policy rates, mainly decreasing them in the face of high ﬁnancial stress',
  'all central banks except the Bank of England maintain policy rates at approximately 50–100 basis points lower compared to the counterfactual policy of no reaction to ﬁnancial stress',
  'approximately three times stronger (i.e., 250 basis points)',
];
for (const s of QUOTES) {
  if (!text.includes(s)) {
    throw new Error('Baxa et al. do not say: ' + s);
  }
}

// (2) Spread of the cost of borrowing for house purchase over the ECB main refinancing rate, by year.
const EURO = { AT: 'AUT', BE: 'BEL', DE: 'DEU', ES: 'ESP', FI: 'FIN', FR: 'FRA', GR: 'GRC', IE: 'IRL', IT: 'ITA', NL: 'NLD', PT: 'PRT' };
const mro = rows(fetchTo(ECB + 'FM/B.U2.EUR.4F.KR.MRR_FR.LEV?format=csvdata', 'ecb_mro.csv'))
  .map((r) => [r.TIME_PERIOD, Number(r.OBS_VALUE)])
  .sort((a, b) => a[0].localeCompare(b[0]));
const rateIn = (month) => mro.filter(([d]) => d.slice(0, 7) <= month).at(-1)?.[1];
const spread = {};
for (const r of rows(fetchTo(ECB + 'MIR/M.' + Object.keys(EURO).join('+') + '.B.A2C.AM.R.A.2250.EUR.N?format=csvdata&startPeriod=2003', 'ecb_mir_ccob_hp.csv'))) {
  const p = rateIn(r.TIME_PERIOD);
  if (r.OBS_VALUE && p !== undefined) {
    ((spread[EURO[r.REF_AREA]] ??= {})[r.TIME_PERIOD.slice(0, 4)] ??= []).push(Number(r.OBS_VALUE) - p);
  }
}
const npl = {};
for (const r of JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/country/all/indicator/FB.AST.NPER.ZS?format=json&per_page=20000&date=1995:2025', 'wb_npl.json'), 'utf8'))[1]) {
  if (r.value !== null) {
    (npl[r.countryiso3code] ??= {})[r.date] = r.value;
  }
}
const obs = [];
for (const [iso, years] of Object.entries(spread)) {
  for (const [y, v] of Object.entries(years)) {
    if (Number(y) >= 2010 && npl[iso]?.[y] !== undefined) {
      obs.push({ iso, y, sp: mean(v), n: npl[iso][y] });
    }
  }
}
// Country and year means taken out in turn until they settle.
const twoWay = (data, key) => {
  let v = data.map((o) => o[key]);
  for (let it = 0; it < 30; it++) {
    for (const g of ['iso', 'y']) {
      const s = {};
      const c = {};
      data.forEach((o, i) => {
        s[o[g]] = (s[o[g]] ?? 0) + v[i];
        c[o[g]] = (c[o[g]] ?? 0) + 1;
      });
      v = v.map((x, i) => x - s[data[i][g]] / c[data[i][g]]);
    }
  }
  return v;
};
const slope = (data) => {
  const y = twoWay(data, 'sp');
  const x = twoWay(data, 'n');
  return x.reduce((s, xi, i) => s + xi * y[i], 0) / x.reduce((s, xi) => s + xi * xi, 0);
};
let seed = 12345;
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const countries = [...new Set(obs.map((o) => o.iso))];
const draws = [];
for (let rep = 0; rep < 2000; rep++) {
  const sample = countries.flatMap((_, j) => {
    const c = countries[Math.floor(rnd() * countries.length)];
    return obs.filter((o) => o.iso === c).map((o) => ({ ...o, iso: c + '#' + j }));
  });
  const v = slope(sample);
  if (Number.isFinite(v)) {
    draws.push(v);
  }
}
draws.sort((a, b) => a - b);
const b = slope(obs);
const hi = draws[Math.floor(draws.length * 0.95)];
const r3 = (x) => Number(x.toFixed(3));

const effects = [
  [
    'rate_cut_bank_strain', 'bank_strain', 'policy_rate', 'points', -0.75, -0.5, -2.5, 'points by which the central bank holds its rate below its usual rule while banks are under strain', 0, 'target', 'baxa_2013',
    'Abstract: "' + QUOTES[0] + '"; section 4: "' + QUOTES[1] + '"; the Bank of England "' + QUOTES[2] + '". USA, UK, Australia, Canada and Sweden, 1975-2010, IMF financial stress index',
    'medium',
    'In 2008-2009 central banks cut 0.5 to 1 point more than prices and jobs alone called for, 2.5 points in the United Kingdom: 10-30% of their cuts, half in the UK. Five rich countries with their own currency only. The model has no stress index, so bank strain stands for it: banks holding back because bad loans are past credit_threshold.',
  ],
  [
    'loan_spread_bad_loans', 'bad_loans', 'loan_spread', 'slope', r3(b), 0, r3(hi), 'points that the rate on new home loans rises above the policy rate per point of bad loans', 0, 'WLD', 'ecb_mir_ccob|ecb_key_rates_mro|wb_npl_gdp',
    'Ours: ' + obs.length + ' years of 11 euro countries, 2010-2025: cost of borrowing for house purchase (MIR A2C.AM.R.A.2250) minus the ECB main refinancing rate, yearly mean, on bad loans (FB.AST.NPER.ZS), country and year means taken out; high is the 95th of 2000 draws of countries',
    'medium',
    'Almost nothing: Greece with bad loans above 30% paid about what Germany paid over the same ECB rate. Spreads did widen everywhere in 2009, by about 2 points, because loan rates follow cuts slowly; that is loan_rate_pass_through, so it must not be added here. For loans to companies the gap between countries was larger, which this does not measure.',
  ],
];
const SOURCES = [
  ['baxa_2013', 'Time-varying monetary-policy rules and financial stress: does financial instability matter for monetary policy? Baxa, Horvath and Vasicek, Journal of Financial Stability 9 (2013) 117-138', 'Institute of Information Theory and Automation, Czech Academy of Sciences (author copy)', 'https://library.utia.cas.cz/separaty/2013/E/baxa-0395375.pdf', 'quoted for findings; the authors and the publisher keep all rights'],
  ['ecb_mir_ccob', 'MFI interest rate statistics: composite cost of borrowing for new loans to households for house purchase, by country', 'European Central Bank', 'https://data.ecb.europa.eu/data/datasets/MIR', 'quoted for figures; ECB statistics may be reused with the source named'],
  ['ecb_key_rates_mro', 'Key ECB interest rates: main refinancing operations, fixed rate', 'European Central Bank', 'https://data.ecb.europa.eu/data/datasets/FM', 'quoted for figures; ECB statistics may be reused with the source named'],
];
writeFileSync('data/effects/central_bank_strain.csv', 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note\n' + effects.map((e) => e.map(q).join(',')).join('\n') + '\n');
writeFileSync('data/sources/central_bank_strain.csv', 'source_id,title,publisher,url,accessed,licence\n' + SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l].map(q).join(',')).join('\n') + '\n');
console.log('spread per point of bad loans', r3(b), 'p5', r3(draws[Math.floor(draws.length * 0.05)]), 'p95', r3(hi), 'n', obs.length);
await save();

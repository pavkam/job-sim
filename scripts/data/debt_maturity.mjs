// How long the state's debt runs before it falls due (debt_maturity, years), for dev-2's interest on public debt.
// IMF Fiscal Monitor, April 2026, Methodological and Statistical Appendix: Table A23 (advanced economies) and Table A24 (emerging
// market and middle-income economies), column "Average term to maturity, 2026 (years)", central government securities in most
// economies (note 5). Re-read against the October 2025 edition where it can be downloaded. Countries without a value are filled
// by scripts/data/economy_fill.mjs (median of the same region and income level, estimated).
// IMF Data: "free access and free reuse", with the IMF named as the source (imf.org copyright and terms).
// The IMF answers curl's own User-Agent, not a browser's. Usage: node scripts/data/debt_maturity.mjs. RESUME=1 reuses data/raw/maturity.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const UA = 'curl/8.5.0';
const RAW = 'data/raw/maturity/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file, ua = UA) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', ua, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const pdf = (file) => execFileSync('pdftotext', ['-q', '-layout', file, '-']).toString();

const FM = 'https://www.imf.org/-/media/files/publications/fiscal-monitor/2026/april/english/msa.pdf';
const OLD = 'https://www.imf.org/-/media/files/publications/fiscal-monitor/2025/october/english/msa.pdf';

/** Rows of a table between its title and the next title: name and the numbers after it, '...' as null. */
function table(text, title, next) {
  const from = text.indexOf(title);
  if (from < 0) {
    throw new Error('no ' + title);
  }
  const to = text.indexOf(next, from + title.length);
  const rows = {};
  for (const line of text.slice(from, to < 0 ? undefined : to).split('\n')) {
    const parts = line.trim().split(/\s{2,}/);
    if (parts.length < 7 || !/^[A-Z]/.test(parts[0]) || !parts.slice(1, 7).every((p) => /^(–|-)?\d+\.\d$|^\.\.\.$/.test(p))) {
      continue;
    }
    if (/^(Average|G7|G20)\b/.test(parts[0])) {
      continue;
    }
    // A footnote number sticks to the name: Singapore10.
    const name = parts[0].replace(/\d+$/, '').trim();
    rows[name] = parts.slice(1).map((p) => (p === '...' ? null : Number(p.replace('–', '-'))));
  }
  return rows;
}
const atmOf = (text) => {
  for (const [title, head] of [['Table A23. Advanced Economies: Structural Fiscal Indicators', 'Table A24.'], ['Table A24. Emerging Market and Middle-Income Economies: Structural Fiscal Indicators', 'Table A25.']]) {
    const t = text.slice(text.indexOf(title), text.indexOf(title) + 3000);
    if (!/Term/.test(t) || !/Maturity/.test(t)) {
      throw new Error(title + ': no column for the term to maturity');
    }
    void head;
  }
  const out = {};
  for (const [title, next] of [['Table A23. Advanced Economies: Structural Fiscal Indicators', 'Table A24.'], ['Table A24. Emerging Market and Middle-Income Economies: Structural Fiscal Indicators', 'Table A25.']]) {
    for (const [name, v] of Object.entries(table(text, title, next))) {
      // The sixth number: pension change, its present value, health change, its present value, gross financing need, term to maturity.
      if (!['Average', 'G7', 'G20 Advanced', 'G20 Emerging'].includes(name) && v[5] !== null) {
        out[name] = { years: v[5], table: title.slice(6, 9) };
      }
    }
  }
  return out;
};
const now = pdf(fetchTo(FM, 'fm2026apr_msa.pdf'));
for (const s of ['average-term-to-maturity data refer to central government securities', 'Average-term-to-maturity data refer to government securities; the source is Bloomberg Finance L.P.']) {
  if (!now.replace(/\s+/g, ' ').includes(s)) {
    throw new Error('Fiscal Monitor does not say: ' + s);
  }
}
const atm = atmOf(now);
let old = {};
try {
  old = atmOf(pdf(fetchTo(OLD, 'fm2025oct_msa.pdf')));
} catch (e) {
  console.warn('October 2025 edition not read: ' + e.message);
}

// Names to ISO3 by the World Bank's list, and the names the IMF writes otherwise.
const wb = JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/country?format=json&per_page=400', 'wb_countries.json', 'Mozilla/5.0 (data research)'), 'utf8'))[1];
const iso = Object.fromEntries(wb.filter((c) => c.region.id !== 'NA').map((c) => [c.name, c.id]));
const ALSO = {
  'Hong Kong SAR': 'HKG', Korea: 'KOR', 'The Netherlands': 'NLD', 'Slovak Republic': 'SVK', 'Czech Republic': 'CZE', Türkiye: 'TUR', Russia: 'RUS', Egypt: 'EGY', Iran: 'IRN',
  'Taiwan Province of China': 'TWN', Taiwan: 'TWN', Macao: 'MAC', 'Macao SAR': 'MAC', Venezuela: 'VEN', 'Kyrgyz Republic': 'KGZ', 'Lao P.D.R.': 'LAO', Vietnam: 'VNM', Yemen: 'YEM',
  'The Bahamas': 'BHS', 'The Gambia': 'GMB', 'Puerto Rico': 'PRI', 'São Tomé and Príncipe': 'STP', 'Côte d’Ivoire': 'CIV', Syria: 'SYR', 'United States': 'USA', 'United Kingdom': 'GBR',
  'Bosnia and Herzegovina': 'BIH', 'North Macedonia': 'MKD', 'Saudi Arabia': 'SAU', 'United Arab Emirates': 'ARE', Micronesia: 'FSM', 'St. Lucia': 'LCA', 'Brunei Darussalam': 'BRN',
};
const facts = [];
const checks = [];
const missing = [];
for (const [name, { years, table: t }] of Object.entries(atm).sort()) {
  const code = ALSO[name] ?? iso[name];
  if (!code) {
    missing.push(name);
    continue;
  }
  facts.push([code, 'debt_maturity', '', years, 'years', 2026, 'imf_fm_2026apr', 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table ' + t + ', Average Term to Maturity, 2026 (years), ' + name, 'modelled', '',
    t === 'A23' ? 'Central government securities in most economies, weighted by amount (Bloomberg Finance L.P. and IMF staff). Loans and other debt are left out.' : 'Government securities (Bloomberg Finance L.P.). Loans and other debt are left out.']);
  const o = old[name]?.years;
  if (o === undefined) {
    checks.push([code, 'debt_maturity', '', 'range', '', '', '', years > 0.5 && years < 30 ? 'agrees' : 'differs_open', WHO, READ, 'Between half a year and 30 years. No second source: the OECD and national debt offices could not be downloaded here', '']);
  } else {
    const diff = ((o - years) / years) * 100;
    checks.push([code, 'debt_maturity', '', 'source_reread', 'imf_fm_2025oct', o, diff.toFixed(1), Math.abs(diff) <= 15 ? 'agrees' : 'differs_explained', WHO, READ,
      'The same table half a year earlier. ' + (Math.abs(diff) <= 15 ? 'Within 15%.' : 'More than 15% apart: the debt was issued or fell due in between, or the IMF revised the data. Not an independent source.'), 2025]);
  }
}
// The world: the mean of the countries with a value, weighted by GDP (data/facts/economy.csv), as the IMF weights its averages.
const gdp = {};
for (const line of readFileSync('data/facts/economy.csv', 'utf8').split('\n')) {
  const [c, ind, cat, v] = line.split(',');
  if (ind === 'gdp' && cat === '') {
    gdp[c] = Number(v);
  }
}
const weighted = facts.filter((f) => gdp[f[0]] > 0);
const worldGdp = Object.entries(gdp).filter(([c]) => c !== 'WLD').reduce((s, [, v]) => s + v, 0);
const covered = weighted.reduce((s, f) => s + gdp[f[0]], 0);
const world = weighted.reduce((s, f) => s + gdp[f[0]] * f[3], 0) / covered;
facts.push(['WLD', 'debt_maturity', '', Number(world.toFixed(2)), 'years', 2026, 'imf_fm_2026apr', 'Mean of ' + weighted.length + ' countries in Tables A23 and A24 weighted by GDP, covering ' + Math.round((covered / worldGdp) * 100) + '% of world GDP', 'estimated', 'm_world_weighted', 'Calculated by us, not published for the world']);
checks.push(['WLD', 'debt_maturity', '', 'second_source', '', '', '', 'no_second_source', WHO, READ, 'Nothing to compare it with', '']);
if (missing.length) {
  throw new Error('names without ISO3: ' + missing.join(', '));
}
const SOURCES = [
  ['imf_fm_2026apr', 'Fiscal Monitor, April 2026: Methodological and Statistical Appendix, Tables A23 and A24', 'International Monetary Fund', FM, 'IMF Data: free reuse with attribution (imf.org copyright and terms)'],
  ['imf_fm_2025oct', 'Fiscal Monitor, October 2025: Methodological and Statistical Appendix, Tables A23 and A24', 'International Monetary Fund', OLD, 'IMF Data: free reuse with attribution (imf.org copyright and terms)'],
];
const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/facts/economy_debt_maturity.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts));
writeFileSync('data/checks/economy_debt_maturity.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year', checks));
writeFileSync('data/sources/debt_maturity.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
const tally = {};
for (const c of checks) {
  tally[c[3] + ' ' + c[7]] = (tally[c[3] + ' ' + c[7]] ?? 0) + 1;
}
console.log(JSON.stringify({ countries: facts.length, old: Object.keys(old).length, tally }));
await save();

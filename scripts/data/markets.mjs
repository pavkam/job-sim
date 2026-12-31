// Markets: the value of shares listed at home, as a share of GDP.
// Run: node scripts/data/markets.mjs   (RESUME=1 reuses the raw copy in data/raw/markets/)
// Facts: data/facts/markets.csv; first checks: data/checks/markets.csv.
// Source: World Bank WDI CM.MKT.LCAP.GD.ZS (World Federation of Exchanges), checked against the World Bank's own listing of the code.
import { mkdirSync } from 'node:fs';
import { toCsv, parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const RAW = 'data/raw/markets';
const today = new Date().toISOString().slice(0, 10);
mkdirSync(RAW, { recursive: true });
const CODE = 'CM.MKT.LCAP.GD.ZS';

function fetchTo(file, url) {
  const path = RAW + '/' + file;
  if (!(process.env.RESUME && existsSync(path))) {
    curl(['-s', '-f', '-L', '-m', '300', '-A', UA, '-o', path, url]);
  }
  return JSON.parse(readFileSync(path, 'utf8'));
}
const meta = fetchTo('indicator.json', 'https://api.worldbank.org/v2/indicator/' + CODE + '?format=json');
const name = meta[1]?.[0]?.name ?? '';
if (!/Market capitalization of listed domestic companies \(% of GDP\)/.test(name)) {
  throw new Error('The World Bank no longer lists ' + CODE + ' as market capitalization: ' + name);
}
const data = fetchTo(CODE + '.json', 'https://api.worldbank.org/v2/country/all/indicator/' + CODE + '?format=json&per_page=20000&date=2015:2025');
const countries = new Set(readFileSync('data/taxonomy/countries.csv', 'utf8').split(/\r?\n/).slice(1).filter(Boolean).map((l) => parseLine(l)[0]));
const newest = new Map();
for (const r of data[1] ?? []) {
  if (r.value === null || !countries.has(r.countryiso3code)) {continue;}
  const y = Number(r.date);
  if (!newest.has(r.countryiso3code) || newest.get(r.countryiso3code).y < y) {newest.set(r.countryiso3code, { y, v: r.value });}
}
// Values far above the size of the economy, where companies run mostly abroad are listed at home (our reading, not checked company by company)
const HIGH = {
  HKG: 'Includes many companies from mainland China listed in Hong Kong',
  ZAF: 'Includes large companies listed in Johannesburg that earn most of their profit abroad',
};
const facts = [];
const checks = [];
// India: the World Bank adds the National Stock Exchange and the BSE, which list mostly the same companies. NSE's own
// ratio for the listed companies of India, Market Pulse January 2026 (press release of 1 January 2026), Table 1.2
const NSE_IND = { v: 1.35, y: 2025 };
for (const [iso3, { y, v }] of [...newest].sort()) {
  if (iso3 === 'IND') {
    facts.push({ iso3, indicator: 'stock_market_cap_share_gdp', category: '', value: NSE_IND.v, unit: 'share_of_gdp', year: NSE_IND.y, source_id: 'nse_market_pulse', locator: 'NSE, press release of 1 January 2026 (Market Pulse), Table 1.2: market cap to GDP ratio 135% on 31 December 2025 (three-month average market cap, nominal GDP of the last four quarters); Rs 474 lakh crore', quality: 'measured', method_id: '', note: 'Companies listed on the National Stock Exchange, where nearly all large Indian companies are listed. The World Bank figure adds the BSE, which lists mostly the same companies, and so counts them twice' });
    checks.push({ iso3, indicator: 'stock_market_cap_share_gdp', category: '', check: 'second_source', second_source_id: 'wb_wdi_2', second_value: Number((v / 100).toPrecision(6)), difference_pct: Math.round((NSE_IND.v / (v / 100) - 1) * 1000) / 10, result: 'differs_explained', checked_by: 'researcher-1', checked_on: today, note: 'WDI ' + CODE + ' ' + y + ' is ' + Math.round(v) + '%, twice the NSE ratio: the World Federation of Exchanges counts both exchanges, NSE and BSE, which list mostly the same companies' });
    continue;
  }
  facts.push({ iso3, indicator: 'stock_market_cap_share_gdp', category: '', value: Number((v / 100).toPrecision(6)), unit: 'share_of_gdp', year: y, source_id: 'wb_wdi_2', locator: 'WDI ' + CODE + ' (World Federation of Exchanges), ' + y + ', divided by 100', quality: 'measured', method_id: '', note: [y < 2022 ? 'Newest year published is ' + y : '', HIGH[iso3] ?? ''].filter(Boolean).join('. ') });
  checks.push({ iso3, indicator: 'stock_market_cap_share_gdp', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: v >= 0 && v <= 2000 ? 'agrees' : 'differs_open', checked_by: 'researcher-1', checked_on: today, note: 'Between 0 and 20 times GDP; Hong Kong, where many companies from mainland China are listed, is the highest at about 14 times' });
  checks.push({ iso3, indicator: 'stock_market_cap_share_gdp', category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: 'researcher-1', checked_on: today, note: 'The exchanges themselves are the only publisher; no independent count was opened' });
}
// government_bond_yield_10y: OECD long-term interest rates (DSD_STES@DF_FINMARK, IRLT, yearly average, percent a year), newest year.
// Where the OECD has no yearly value for the newest year, the mean of its published quarters (method m_yield_from_quarters).
// Second source for the EU: Eurostat irt_lt_mcby_a, the yields the EU uses for the euro convergence criterion.
// Türkiye is in neither: the Treasury's average cost of its new cash borrowing in lira, January to October 2025, marked estimated.
const OECD = 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.STES,DSD_STES@DF_FINMARK,/';
function fetchText(file, url, accept) {
  const path = RAW + '/' + file;
  if (!(process.env.RESUME && existsSync(path))) {
    curl(['-s', '-f', '-L', '-m', '300', '-A', UA, '-H', 'Accept: ' + accept, '-o', path, url]);
  }
  return readFileSync(path, 'utf8');
}
const SDMX_CSV = 'application/vnd.sdmx.data+csv;version=1.0';
const yearly = new Map();
const quarterly = new Map();
for (const [file, key, into] of [['oecd_irlt.csv', '.A.IRLT.......?startPeriod=2020', yearly], ['oecd_irlt_q.csv', '.Q.IRLT.......?startPeriod=2024-Q1', quarterly]]) {
  const ls = fetchText(file, OECD + key, SDMX_CSV).split(/\r?\n/).filter(Boolean);
  const h = parseLine(ls[0]);
  const [cA, cT, cV] = ['REF_AREA', 'TIME_PERIOD', 'OBS_VALUE'].map((n) => h.indexOf(n));
  for (const l of ls.slice(1)) {
    const c = parseLine(l);
    if (c[cV] === '' || !countries.has(c[cA])) {continue;}
    if (!into.has(c[cA])) {into.set(c[cA], new Map());}
    into.get(c[cA]).set(c[cT], Number(c[cV]));
  }
}
const es = JSON.parse(fetchText('eurostat_irt_lt_mcby_a.json', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/irt_lt_mcby_a?sinceTimePeriod=2020', 'application/json'));
const geoIdx = es.dimension.geo.category.index;
const timeIdx = es.dimension.time.category.index;
const nTime = Object.keys(timeIdx).length;
const EL = { EL: 'GRC' };
const wbIso = new Map(JSON.parse(fetchText('wb_countries.json', 'https://api.worldbank.org/v2/country?format=json&per_page=400', 'application/json'))[1].map((c) => [c.iso2Code, c.id]));
const eurostat = new Map();
for (const [g, gi] of Object.entries(geoIdx)) {
  const iso3 = EL[g] ?? wbIso.get(g);
  if (!iso3 || !countries.has(iso3)) {continue;}
  for (const [t, ti] of Object.entries(timeIdx)) {
    const v = es.value[String(gi * nTime + ti)];
    if (v !== undefined && v !== null) {
      if (!eurostat.has(iso3)) {eurostat.set(iso3, new Map());}
      eurostat.get(iso3).set(t, v);
    }
  }
}
const YIELD_NOTE = 'Yearly average of the market yield on the state\'s bonds of about 10 years, the rate it would pay on new long-term debt';
const yieldRows = new Map();
for (const iso3 of countries) {
  const ys = yearly.get(iso3);
  const qs = quarterly.get(iso3);
  const yNew = ys ? Math.max(...[...ys.keys()].map(Number)) : -1;
  const qYears = qs ? [...qs.keys()].map((q) => Number(q.slice(0, 4))) : [];
  const qNew = qYears.length ? Math.max(...qYears) - ([...qs.keys()].filter((q) => q.startsWith(String(Math.max(...qYears)))).length < 3 ? 1 : 0) : -1;
  if (yNew > 0 && (yNew >= qNew || yNew >= 2025)) {
    yieldRows.set(iso3, { v: ys.get(String(yNew)) / 100, y: yNew, locator: 'OECD DSD_STES@DF_FINMARK IRLT, ' + yNew + ', percent a year divided by 100', method_id: '', note: YIELD_NOTE });
  } else if (qNew > 0) {
    const inYear = [...qs].filter(([q]) => q.startsWith(String(qNew)));
    const mean = inYear.reduce((s, [, v]) => s + v, 0) / inYear.length;
    yieldRows.set(iso3, { v: mean / 100, y: qNew, locator: 'OECD DSD_STES@DF_FINMARK IRLT quarterly, mean of ' + inYear.map(([q]) => q).sort().join(' ') + ', divided by 100', method_id: 'm_yield_from_quarters', note: YIELD_NOTE + (inYear.length < 4 ? '; the OECD publishes ' + inYear.length + ' of 4 quarters of ' + qNew : '') });
  }
}
// Eurostat-only countries (in the EU but not in the OECD series)
for (const [iso3, ys] of eurostat) {
  if (yieldRows.has(iso3)) {continue;}
  const y = Math.max(...[...ys.keys()].map(Number));
  yieldRows.set(iso3, { v: ys.get(String(y)) / 100, y, locator: 'Eurostat irt_lt_mcby_a (EMU convergence criterion bond yields), ' + y + ', divided by 100', method_id: '', note: YIELD_NOTE, src: 'eurostat_irt_lt_mcby_a' });
}
yieldRows.set('TUR', { v: 0.39, y: 2025, locator: 'Hazine ve Maliye Bakanlığı, 2026 Yılı Finansman Programı (October 2025), PDF p. 2: average cost of cash domestic borrowing, January to October 2025, 39.0%', method_id: 'm_yield_tur_new_borrowing', note: 'Not a 10-year yield: the average cost of all new lira borrowing by the Treasury, whose average maturity was 33.9 months. Fixed-coupon lira borrowing cost 39.4%', src: 'tr_hmb_finance_programme_2026', quality: 'estimated' });
for (const [iso3, r] of [...yieldRows].sort()) {
  facts.push({ iso3, indicator: 'government_bond_yield_10y', category: '', value: Number(r.v.toPrecision(6)), unit: 'share', year: r.y, source_id: r.src ?? 'oecd_finmark', locator: r.locator, quality: r.quality ?? 'measured', method_id: r.method_id, note: r.note });
  checks.push({ iso3, indicator: 'government_bond_yield_10y', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: r.v > -0.01 && r.v < 0.6 ? 'agrees' : 'differs_open', checked_by: 'researcher-1', checked_on: today, note: 'Between -1% and 60% a year' });
  const e = eurostat.get(iso3)?.get(String(r.y));
  if (e !== undefined && !r.src) {
    const diff = (100 * (e / 100 - r.v)) / r.v;
    checks.push({ iso3, indicator: 'government_bond_yield_10y', category: '', check: 'second_source', second_source_id: 'eurostat_irt_lt_mcby_a', second_value: Number((e / 100).toPrecision(6)), difference_pct: Number(diff.toFixed(2)), result: Math.abs(diff) <= 5 || Math.abs(e / 100 - r.v) <= 0.0015 ? 'agrees' : 'differs_open', checked_by: 'researcher-1', checked_on: today, note: 'Eurostat convergence yield ' + r.y + '; agrees means within 5% or 0.15 percentage points; the OECD takes its EU values from the same central banks, so close agreement is expected' });
  } else {
    checks.push({ iso3, indicator: 'government_bond_yield_10y', category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: 'researcher-1', checked_on: today, note: r.src ? 'Only one publisher found' : 'Outside the EU; the IMF interest rate dataflow publishes no government bond yield for this country' });
  }
}

// equity_price_per_profit: Damodaran (NYU Stern), Country Averages, data as of January 2026: the median trailing price-to-earnings
// ratio of the listed companies of each country. A median of companies, not the ratio of the whole market; kept only for 10 companies or more.
const dHtml = fetchText('damodaran_countrystats.html', 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/countrystats.html', 'text/html');
const unTag = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const dRows = [...dHtml.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map((m) => [...m[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((c) => unTag(c[1])));
const dHead = dRows.find((r) => r[0] === 'Country');
const cTrail = dHead.findIndex((h) => /median\(Trailing PE\)/.test(h));
const cCount = dHead.indexOf('count');
if (cTrail < 0 || cCount < 0) {throw new Error('Damodaran table changed: ' + dHead.join(' | '));}
const wbNames = new Map(JSON.parse(fetchText('wb_countries.json', 'https://api.worldbank.org/v2/country?format=json&per_page=400', 'application/json'))[1].map((c) => [c.name.toLowerCase(), c.id]));
const NAME = { 'korea': 'KOR', 'south korea': 'KOR', 'taiwan': 'TWN', 'russia': 'RUS', 'egypt': 'EGY', 'turkey': 'TUR', 'türkiye': 'TUR', 'vietnam': 'VNM', 'hong kong': 'HKG', 'macau': 'MAC', 'slovakia': 'SVK', 'czech republic': 'CZE', 'iran': 'IRN', 'venezuela': 'VEN', 'kyrgyzstan': 'KGZ', 'laos': 'LAO', 'syria': 'SYR', 'yemen': 'YEM', 'gambia': 'GMB', 'bahamas': 'BHS', 'ivory coast': 'CIV', "cote d'ivoire": 'CIV', 'congo': 'COG', 'democratic republic of congo': 'COD', 'united states': 'USA', 'united kingdom': 'GBR', 'st. lucia': 'LCA', 'macedonia': 'MKD', 'north macedonia': 'MKD', 'brunei': 'BRN', 'micronesia': 'FSM', 'trinidad & tobago': 'TTO', 'palestinian authority': 'PSE', 'guernsey': 'GGY', 'jersey': 'JEY' };
const unmatched = [];
for (const r of dRows) {
  if (r === dHead || r.length <= cTrail) {continue;}
  const name = r[0].toLowerCase();
  const iso3 = NAME[name] ?? wbNames.get(name);
  const n = Number(r[cCount].replace(/,/g, ''));
  const pe = Number(r[cTrail]);
  if (!iso3 || !countries.has(iso3)) {if (n >= 10 && r[0] !== 'Global') {unmatched.push(r[0]);} continue;}
  if (!(n >= 10) || !(pe > 0)) {continue;}
  facts.push({ iso3, indicator: 'equity_price_per_profit', category: '', value: pe, unit: 'ratio', year: 2026, source_id: 'damodaran_country_averages', locator: 'Damodaran, Country Averages (data as of January 2026), column median(Trailing PE), row ' + r[0], quality: 'measured', method_id: '', note: 'Median of the trailing price-to-earnings ratios of ' + n + ' listed companies; a median of companies, not the price of the whole market over its profits' });
  checks.push({ iso3, indicator: 'equity_price_per_profit', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: pe >= 3 && pe <= 60 ? 'agrees' : 'differs_open', checked_by: 'researcher-1', checked_on: today, note: 'Between 3 and 60 times profits' });
  checks.push({ iso3, indicator: 'equity_price_per_profit', category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: 'researcher-1', checked_on: today, note: 'No open second source for price over profit by country was found; index providers publish theirs only as fact sheets of their own indexes' });
}
if (unmatched.length) {console.log('Damodaran countries not matched: ' + unmatched.join(', '));}

const FACT_COLS = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CHECK_COLS = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
writeFileSync('data/facts/markets.csv', toCsv(FACT_COLS, facts));
writeFileSync('data/checks/markets.csv', toCsv(CHECK_COLS, checks));
console.log(facts.length + ' facts');
await save();

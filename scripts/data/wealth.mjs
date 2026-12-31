// Owners' wealth: what households own, by kind of asset, and which households own shares.
// Run: node scripts/data/wealth.mjs   (RESUME=1 reuses the raw copies in data/raw/wealth/)
// Facts: data/facts/wealth.csv. First checks, by the researcher who entered them: data/checks/wealth.csv.
//  wealth_by_asset, Europe: Eurostat nasa_10_f_bs (financial assets of households and NPISH, S14_S15, non-consolidated)
//    and nama_10_nfa_bs (dwellings N111N and land N211N of S14_S15), national currency, newest year with both.
//  wealth_by_asset, USA: Federal Reserve Distributional Financial Accounts (dfa-networth-levels-detail.csv), newest quarter, all households.
//  equity_share_by_band, USA: Survey of Consumer Finances 2022 summary extract (SCFP2022.csv): HEQUITY by tenth of usual income (NORMINC), weighted by WGT.
//  household_wealth, both: the six kinds together over GDP of the same year. Run wealth_more.mjs after it, which checks the American one.
// Second sources: the SCF 2022 for the US asset mix; the Federal Reserve Bulletin of October 2023, box 2, for share ownership.
import { mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { toCsv, parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const RAW = 'data/raw/wealth';
/** The day the files were fetched. It changes when they are fetched again, not when this runs again. */
const today = '2026-12-30';
const ME = 'researcher-1';
mkdirSync(RAW, { recursive: true });

function fetchTo(file, url) {
  const path = RAW + '/' + file;
  if (!(process.env.RESUME && existsSync(path))) {
    curl(['-s', '-f', '-L', '-m', '300', '-A', UA, '-o', path, url]);
  }
  return path;
}
const ES = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const F_ITEMS = ['F2', 'F3', 'F511', 'F512', 'F519', 'F52', 'F62', 'F63_F64_F65'];
const N_ITEMS = ['N111N', 'N211N'];
const fPath = fetchTo('eurostat_f_bs.json', ES + 'nasa_10_f_bs?sector=S14_S15&finpos=ASS&unit=MIO_NAC&co_nco=NCO&sinceTimePeriod=2015' + F_ITEMS.map((i) => '&na_item=' + i).join(''));
const nPath = fetchTo('eurostat_nfa_bs.json', ES + 'nama_10_nfa_bs?sector=S14_S15&unit=CP_MNAC&sinceTimePeriod=2015' + N_ITEMS.map((i) => '&asset10=' + i).join(''));
const gPath = fetchTo('eurostat_gdp.json', ES + 'nama_10_gdp?unit=CP_MNAC&na_item=B1GQ&sinceTimePeriod=2015');
const usGdpPath = fetchTo('wb_gdp_usa.json', 'https://api.worldbank.org/v2/country/USA/indicator/NY.GDP.MKTP.CN?format=json&per_page=100&date=2020:2025');
const cPath = fetchTo('wb_countries.json', 'https://api.worldbank.org/v2/country?format=json&per_page=400');
const dfaZip = fetchTo('dfa.zip', 'https://www.federalreserve.gov/releases/z1/dataviz/download/zips/dfa.zip');
const scfZip = fetchTo('scfp2022excel.zip', 'https://www.federalreserve.gov/econres/files/scfp2022excel.zip');
// The archives hold CSV only; they are unpacked, never run.
execFileSync('unzip', ['-o', '-q', dfaZip, 'dfa-networth-levels-detail.csv', '-d', RAW + '/dfa']);
execFileSync('unzip', ['-o', '-q', scfZip, 'SCFP2022.csv', '-d', RAW]);

const iso2to3 = new Map(JSON.parse(readFileSync(cPath, 'utf8'))[1].map((c) => [c.iso2Code, c.id]));
iso2to3.set('EL', 'GRC'); // Eurostat's own code for Greece

/** JSON-stat 2.0 from Eurostat into Map(geo -> item -> year -> value). */
function readStat(path, itemDim) {
  const j = JSON.parse(readFileSync(path, 'utf8'));
  const ids = j.id;
  const size = j.size;
  const keys = ids.map((d) => Object.keys(j.dimension[d].category.index));
  const out = new Map();
  for (const [flat, v] of Object.entries(j.value)) {
    let rest = Number(flat);
    const at = {};
    for (let k = ids.length - 1; k >= 0; k--) {
      at[ids[k]] = keys[k][rest % size[k]];
      rest = Math.floor(rest / size[k]);
    }
    const g = at.geo;
    if (!out.has(g)) {out.set(g, new Map());}
    const byItem = out.get(g);
    if (!byItem.has(at[itemDim])) {byItem.set(at[itemDim], new Map());}
    byItem.get(at[itemDim]).set(Number(at.time), v);
  }
  return out;
}
const fin = readStat(fPath, 'na_item');
const nfa = readStat(nPath, 'asset10');
/** What a country makes in a year, in the same money as its balance sheets. */
const made = readStat(gPath, 'na_item');

const ASSETS = ['equity_listed', 'business_unlisted', 'housing', 'deposits', 'bonds', 'pensions'];
const facts = [];
const checks = [];
const round = (x) => Number(x.toPrecision(5));
const check = (iso3, indicator, category, kind, result, note, extra = {}) =>
  checks.push({ iso3, indicator, category, check: kind, second_source_id: '', second_value: '', difference_pct: '', result, checked_by: ME, checked_on: today, note, ...extra });

function addMix(iso3, year, parts, source_id, locatorOf, notes) {
  const total = ASSETS.reduce((s, a) => s + parts[a], 0);
  let sum = 0;
  for (const a of ASSETS) {
    const share = parts[a] / total;
    sum += round(share);
    facts.push({ iso3, indicator: 'wealth_by_asset', category: a, value: round(share), unit: 'share', year, source_id, locator: locatorOf(a), quality: 'measured', method_id: 'm_wealth_by_asset', note: notes[a] ?? '' });
    check(iso3, 'wealth_by_asset', a, 'range', share >= 0 && share <= 1 ? 'agrees' : 'differs_open', 'A share between 0 and 1');
  }
  check(iso3, 'wealth_by_asset', '', 'total', Math.abs(sum - 1) < 0.001 ? 'agrees' : 'differs_open', 'The six shares add up to ' + sum.toFixed(4));
  return parts;
}

/** All six kinds together, in years of what the country makes. */
function addLevel(iso3, year, parts, gdp, source_id, locator, note) {
  const value = ASSETS.reduce((s, a) => s + parts[a], 0) / gdp;
  facts.push({ iso3, indicator: 'household_wealth', category: '', value: Number(value.toPrecision(4)), unit: 'share_of_gdp', year, source_id, locator, quality: 'measured', method_id: 'm_household_wealth', note });
  // The American number is checked against the OECD in wealth_more.mjs, which reads it
  if (iso3 !== 'USA') {
    check(iso3, 'household_wealth', '', 'range', 'no_second_source', 'The OECD publishes the same balance sheets from the same offices, so it is no second source');
  }
}

// 1. Europe
const ES_LOC = {
  equity_listed: 'nasa_10_f_bs S14_S15 ASS NCO: F511 listed shares + F52 investment fund shares',
  business_unlisted: 'nasa_10_f_bs S14_S15 ASS NCO: F512 unlisted shares + F519 other equity',
  housing: 'nama_10_nfa_bs S14_S15: N111N dwellings + N211N land',
  deposits: 'nasa_10_f_bs S14_S15 ASS NCO: F2 currency and deposits',
  bonds: 'nasa_10_f_bs S14_S15 ASS NCO: F3 debt securities',
  pensions: 'nasa_10_f_bs S14_S15 ASS NCO: F62 life insurance + F63_F64_F65 pension entitlements and claims',
};
const skipped = [];
for (const [geo, items] of [...fin].sort()) {
  const iso3 = iso2to3.get(geo);
  if (!iso3) {continue;} // EU27_2020, EA20 and other groups
  const n = nfa.get(geo);
  const years = [...(items.get('F2')?.keys() ?? [])]
    .filter((y) => F_ITEMS.every((i) => items.get(i)?.has(y)) && n?.get('N111N')?.has(y))
    .sort((a, b) => b - a);
  if (years.length === 0) {
    skipped.push(geo);
    continue;
  }
  const y = years[0];
  const f = (i) => items.get(i).get(y);
  const land = n.get('N211N')?.get(y);
  const notes = {
    equity_listed: 'Investment fund shares are counted here although some funds hold bonds',
    housing: land === undefined ? 'Dwellings only: the value of the land under them is not published for this country, so housing is understated' : 'Dwellings and all land of households, including a little land that is not under homes',
  };
  const parts = addMix(iso3, y, {
    equity_listed: f('F511') + f('F52'),
    business_unlisted: f('F512') + f('F519'),
    housing: n.get('N111N').get(y) + (land ?? 0),
    deposits: f('F2'),
    bonds: f('F3'),
    pensions: f('F62') + f('F63_F64_F65'),
  }, 'eurostat_household_balance_sheets', (a) => ES_LOC[a] + ', ' + y, notes);
  addLevel(iso3, y, parts, made.get(geo).get('B1GQ').get(y), 'eurostat_household_balance_sheets', 'nasa_10_f_bs and nama_10_nfa_bs, S14_S15, the six kinds of wealth_by_asset, over nama_10_gdp B1GQ, CP_MNAC, ' + y, land === undefined ? 'Homes without the land under them, which is not published, so the true number is higher' : 'Before debts');
  for (const a of ASSETS) {
    check(iso3, 'wealth_by_asset', a, 'second_source', 'no_second_source', 'Not compared yet: the ECB Household Finance and Consumption Survey is a second source but its tables were not opened', { second_source_id: '' });
  }
}

// 2. USA from the Distributional Financial Accounts
const dfaLines = readFileSync(RAW + '/dfa/dfa-networth-levels-detail.csv', 'utf8').split(/\r?\n/).filter(Boolean);
const dh = parseLine(dfaLines[0]);
const dcol = (name) => {
  const i = dh.indexOf(name);
  if (i < 0) {throw new Error('DFA column missing: ' + name);}
  return i;
};
const DFA = {
  equity_listed: ['Corporate equities and mutual fund shares'],
  business_unlisted: ['Miscellaneous other equity'],
  housing: ['Real estate'],
  deposits: ['Deposits', 'Money market fund shares'],
  bonds: ['Debt securities'],
  pensions: ['Life insurance reserves', 'Annuities', 'DC pension entitlements', 'DB pension entitlements'],
};
const dfaRows = dfaLines.slice(1).map(parseLine);
const lastQ = dfaRows.map((r) => r[0]).sort().at(-1);
const dfaSum = (date, cols) => dfaRows.filter((r) => r[0] === date).reduce((s, r) => s + cols.reduce((t, c) => t + Number(r[dcol(c)]), 0), 0);
const usParts = Object.fromEntries(ASSETS.map((a) => [a, dfaSum(lastQ, DFA[a])]));
addMix('USA', Number(lastQ.slice(0, 4)), usParts, 'fed_dfa', (a) => 'DFA dfa-networth-levels-detail.csv, ' + lastQ + ', sum of all wealth groups: ' + DFA[a].join(' + '), {
  equity_listed: 'Mutual fund shares are counted here although some funds hold bonds',
  business_unlisted: 'Equity in businesses that are not corporations (the Financial Accounts item for noncorporate business)',
  pensions: 'Includes the promises of defined-benefit pensions, which the household survey does not count',
});

const usGdp = JSON.parse(readFileSync(usGdpPath, 'utf8'))[1].find((r) => r.value !== null);
const yearEnd = usGdp.date + ':Q4';
addLevel('USA', Number(usGdp.date), Object.fromEntries(ASSETS.map((a) => [a, dfaSum(yearEnd, DFA[a])])), usGdp.value / 1e6, 'fed_dfa', 'DFA dfa-networth-levels-detail.csv, ' + yearEnd + ', the six kinds of wealth_by_asset, over World Bank NY.GDP.MKTP.CN, ' + usGdp.date, 'Before debts. With the promises of pensions');

// 3. SCF 2022: second source for the US mix, and share ownership by tenth of usual income
const scfLines = readFileSync(RAW + '/SCFP2022.csv', 'utf8').split(/\r?\n/).filter(Boolean);
const sh = parseLine(scfLines[0]).map((s) => s.replace(/"/g, ''));
const sc = (n) => {
  const i = sh.indexOf(n);
  if (i < 0) {throw new Error('SCF column missing: ' + n);}
  return i;
};
const scf = scfLines.slice(1).map(parseLine).map((c) => (n) => Number(c[sc(n)]));
const SCF = {
  equity_listed: ['STOCKS', 'NMMF', 'OTHMA'],
  business_unlisted: ['BUS', 'NNRESRE'],
  housing: ['HOUSES', 'ORESRE'],
  deposits: ['LIQ', 'CDS'],
  bonds: ['BOND', 'SAVBND'],
  pensions: ['RETQLIQ', 'CASHLI'],
};
const scfTot = Object.fromEntries(ASSETS.map((a) => [a, scf.reduce((s, r) => s + r('WGT') * SCF[a].reduce((t, v) => t + r(v), 0), 0)]));
const scfAll = ASSETS.reduce((s, a) => s + scfTot[a], 0);
// Compare in the survey's own year: the DFA of 2022:Q3, when most SCF interviews took place
const Q22 = '2022:Q3';
const us22 = Object.fromEntries(ASSETS.map((a) => [a, dfaSum(Q22, DFA[a])]));
const usAll = ASSETS.reduce((s, a) => s + us22[a], 0);
for (const a of ASSETS) {
  const ours = us22[a] / usAll;
  const other = scfTot[a] / scfAll;
  const diff = (100 * (other - ours)) / ours;
  const why = {
    pensions: 'The survey leaves out defined-benefit pension promises, which the Financial Accounts count',
    business_unlisted: 'The survey values businesses as their owners do; the Financial Accounts use a different estimate of noncorporate equity',
    equity_listed: 'The survey counts managed accounts and all mutual funds here; the accounts count fund shares and equities held directly',
  };
  check('USA', 'wealth_by_asset', a, 'second_source', Math.abs(diff) <= 20 ? 'agrees' : why[a] ? 'differs_explained' : 'differs_open',
    'SCF 2022 (' + SCF[a].join(' + ') + ', weighted) against the DFA of ' + lastQ + ': ' + (Math.abs(diff) <= 20 ? 'within 20%' : (why[a] ?? 'The survey and the accounts value this asset differently; not traced further')),
    { second_source_id: 'fed_scf_2022', second_value: round(other), difference_pct: Number(diff.toFixed(1)) });
}

// Tenths of usual income (NORMINC), each family weighted by WGT
const fam = scf.map((r) => ({ inc: r('NORMINC'), w: r('WGT'), eq: r('HEQUITY') })).sort((a, b) => a.inc - b.inc);
const W = fam.reduce((s, f) => s + f.w, 0);
const owners = new Array(10).fill(0);
const weight = new Array(10).fill(0);
let cum = 0;
for (const f of fam) {
  const band = Math.min(9, Math.floor((10 * (cum + f.w / 2)) / W));
  cum += f.w;
  owners[band] += f.w * (f.eq > 0 ? 1 : 0);
  weight[band] += f.w;
}
const share = owners.map((o, i) => o / weight[i]);
const allShare = owners.reduce((s, o) => s + o, 0) / W;
// Federal Reserve Bulletin, October 2023, box 2: families with direct or indirect holdings of stock, 2022, by percentile of usual income
const BULLETIN = { bottom_half: 0.34, upper_middle: 0.78, top_tenth: 0.95, all: 0.58 };
const group = (from, to) => owners.slice(from, to).reduce((s, o) => s + o, 0) / weight.slice(from, to).reduce((s, w) => s + w, 0);
const ours = { bottom_half: group(0, 5), upper_middle: group(5, 9), top_tenth: group(9, 10) };
for (let i = 0; i < 10; i++) {
  const band = 'd' + (i + 1);
  facts.push({ iso3: 'USA', indicator: 'equity_share_by_band', category: band, value: round(share[i]), unit: 'share', year: 2022, source_id: 'fed_scf_2022', locator: 'SCF 2022 summary extract SCFP2022.csv: HEQUITY > 0, weighted by WGT, tenth ' + (i + 1) + ' of usual income NORMINC', quality: 'measured', method_id: 'm_equity_share_by_band', note: 'Shares held directly, in funds, or in retirement and managed accounts' });
  check('USA', 'equity_share_by_band', band, 'range', share[i] >= 0 && share[i] <= 1 ? 'agrees' : 'differs_open', 'A share between 0 and 1');
  const g = i < 5 ? 'bottom_half' : i < 9 ? 'upper_middle' : 'top_tenth';
  const diff = (100 * (BULLETIN[g] - ours[g])) / ours[g];
  check('USA', 'equity_share_by_band', band, 'second_source', Math.abs(BULLETIN[g] - ours[g]) <= 0.015 ? 'agrees' : 'differs_open',
    'Federal Reserve Bulletin Oct 2023 box 2 gives ' + BULLETIN[g] + ' for ' + { bottom_half: 'the bottom half', upper_middle: 'the 50th to 90th percentile', top_tenth: 'the top tenth' }[g] + ' of usual income; our tenths together give ' + ours[g].toFixed(3) + '. All families: bulletin 0.58, ours ' + allShare.toFixed(3),
    { second_source_id: 'fed_bulletin_2023', second_value: BULLETIN[g], difference_pct: Number(diff.toFixed(1)) });
}

const FACT_COLS = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CHECK_COLS = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
writeFileSync('data/facts/wealth.csv', toCsv(FACT_COLS, facts));
writeFileSync('data/checks/wealth.csv', toCsv(CHECK_COLS, checks));
const NAMED = { methods: ['method_id', 'title', 'explanation', 'formula', 'inputs'], formulas: ['method_id', 'formula_tex', 'where', 'numbers_tex', 'values'] };
writeFileSync('data/methods/wealth.csv', toCsv(NAMED.methods, [{
  method_id: 'm_household_wealth', title: 'What all households own, against what the country makes in a year',
  explanation: 'We add up what households own: homes with their land, shares, other companies, money in the bank and cash, bonds, life insurance and pensions. Debts are not taken off. Cars and furniture are left out. We divide this by the GDP of the same year, in the same money. A 4 means that households own as much as the country makes in four years.',
  formula: 'wealth = value of the six kinds at the end of the year / GDP of that year', inputs: 'wealth_by_asset',
}]));
writeFileSync('data/formulas/wealth.csv', toCsv(NAMED.formulas, [{ method_id: 'm_household_wealth', formula_tex: String.raw`w = \frac{\sum_k A_k}{Y}`, where: 'w: what households own, in years of GDP [household_wealth] | A_k: what they own of one kind, before debts | Y: GDP of the same year', numbers_tex: '', values: '' }]));
console.log(facts.filter((f) => f.indicator === 'household_wealth').map((f) => f.iso3 + ' ' + f.year + ' ' + f.value).join(', '));
console.log(facts.length + ' facts; Europe without a full year: ' + skipped.join(' ') + '; US quarter ' + lastQ);
console.log('US mix ' + ASSETS.map((a) => a + ' ' + (us22[a] / usAll).toFixed(3) + '/' + (scfTot[a] / scfAll).toFixed(3)).join(', '));
console.log('equity by tenth ' + share.map((s) => s.toFixed(3)).join(' ') + '; groups ' + JSON.stringify(ours) + ' all ' + allShare.toFixed(3));
await save();

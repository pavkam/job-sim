// Four facts on what a fall of the currency or a rise of the rate does to banks and to who owes them:
// loans in foreign money by who borrowed, new home loans whose rate moves, the central bank's reserves where they were missing,
// and debt owed abroad that falls due within a year.
// Run: node scripts/data/bank_currency.mjs (RESUME=1 reuses the downloads in data/raw/bank_currency)
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/bank_currency/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file, extra = []) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', ...extra, '-o', RAW + file, url]);
  }
  return readFileSync(RAW + file, 'utf8');
};
const round = (x, n = 4) => Number(x.toPrecision(n));
const COUNTRIES = new Set(readTable('data/taxonomy/countries.csv').map((c) => c.iso3).filter((c) => c !== 'WLD'));
const facts = [];
const checks = [];
const none = (iso, indicator, category, note) => checks.push([iso, indicator, category, 'range', '', '', '', 'no_second_source', WHO, READ, note, '', '']);

/** Facts that the project already has: value and year by country. */
const known = (indicator, category = '') => {
  const out = {};
  for (const name of ['economy', 'economy_foreign_positions', 'economy_taiwan']) {
    for (const r of readTable('data/facts/' + name + '.csv')) {
      if (r.indicator === indicator && r.category === category) {
        out[r.iso3] ??= { value: Number(r.value), year: r.year };
      }
    }
  }
  return out;
};
const gdp = known('gdp');
const loansAbroad = known('foreign_assets_share_gdp', 'loans');
const reserves = known('foreign_assets_share_gdp', 'reserves');
if (Object.keys(gdp).length < 150 || Object.keys(loansAbroad).length < 100) {
  throw new Error('GDP or foreign positions not found in data/facts');
}

const bank = (id) => JSON.parse(fetchTo('https://api.worldbank.org/v2/country/all/indicator/' + id + '?format=json&per_page=20000&date=2020:2026', id + '.json'))[1];
// Loans of banks to people and companies, share of GDP. The World Bank lists the newest year first.
const credit = {};
for (const r of bank('FD.AST.PRVT.GD.ZS')) {
  if (r.value) {
    credit[r.countryiso3code] ??= { value: r.value / 100, year: r.date };
  }
}

// ---- the ECB: loans of banks to people and companies at home, by currency
const ISO = { AT: 'AUT', BE: 'BEL', BG: 'BGR', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', ES: 'ESP', FI: 'FIN', FR: 'FRA', GB: 'GBR', GR: 'GRC', HR: 'HRV', HU: 'HUN', IE: 'IRL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', MT: 'MLT', NL: 'NLD', PL: 'POL', PT: 'PRT', RO: 'ROU', SE: 'SWE', SI: 'SVN', SK: 'SVK' };
const ecb = (path, file) => {
  const [head, ...rows] = fetchTo('https://data-api.ecb.europa.eu/service/data/' + path, file, ['-H', 'Accept: text/csv']).trim().split(/\r?\n/).map(parseLine);
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]]))).filter((r) => r.OBS_VALUE !== '' && Number.isFinite(Number(r.OBS_VALUE)));
};
const BORROWER = { 2240: 'companies', 2250: 'households' };
const balance = {};
for (const r of ecb('BSI/M..N.A.A20.A.1.U6.2240+2250.Z01+Z06+Z41.E?lastNObservations=1&detail=dataonly', 'loans.csv')) {
  (balance[r.REF_AREA + ' ' + r.BS_COUNT_SECTOR] ??= {})[r.CURRENCY_TRANS] = [r.TIME_PERIOD, Number(r.OBS_VALUE), r.KEY];
}
const direct = new Set();
/** Countries whose own central bank says it. Their rows come from running_loans_brazil.mjs and running_loans_turkey.mjs. */
const OWN_SOURCE = new Set(['BRA', 'TUR']);
for (const [key, by] of Object.entries(balance)) {
  const [area, sector] = key.split(' ');
  const iso = ISO[area];
  const foreign = by.Z41 ?? by.Z06;
  if (!iso || !by.Z01 || !foreign || by.Z01[0] !== foreign[0]) {
    continue;
  }
  if (sector === '2240') {
    direct.add(iso);
  }
  const old = foreign[0] < '2025' ? 'Last published in ' + foreign[0] + ', when its reports to the ECB ended. ' : '';
  facts.push([iso, 'loans_in_foreign_currency_by_borrower', BORROWER[sector], round(foreign[1] / by.Z01[1]), 'share', foreign[0].slice(0, 4), 'ecb_bsi_loans', foreign[2] + ' / ' + by.Z01[2] + ', ' + foreign[0], 'measured', 'm_loans_foreign_money', old + (by.Z41 ? "Every currency but the country's own, the euro included" : 'Every currency but the euro')]);
}

// ---- where the ECB has nothing: the IMF's share for all loans, for companies only
const series = (text) =>
  [...text.matchAll(/<(?:\w+:)?Series ([^>]*)>([\s\S]*?)<\/(?:\w+:)?Series>/g)].map((m) => ({
    ...Object.fromEntries([...m[1].matchAll(/(\w+)="([^"]*)"/g)].map((a) => [a[1], a[2]])),
    values: [...m[2].matchAll(/<(?:\w+:)?Obs ([^>]*?)\/?>/g)].map((o) => [/TIME_PERIOD="([^"]*)"/.exec(o[1])?.[1], Number(/OBS_VALUE="([^"]*)"/.exec(o[1])?.[1] ?? NaN)]).filter((o) => Number.isFinite(o[1])).sort((a, b) => (a[0] < b[0] ? -1 : 1)),
  }));
const FSI = 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,FSIC/';
const total = {};
for (const s of series(fetchTo(FSI + '..FSI131_AFSI_PT.A?startPeriod=2021', 'fsi.xml'))) {
  const iso = { KOS: 'XKX', WBG: 'PSE' }[s.COUNTRY] ?? s.COUNTRY;
  const last = s.values.at(-1);
  if (last && (total[iso] === undefined || last[0] > total[iso][0])) {
    total[iso] = last;
  }
}
// These use the dollar as their own money, and the West Bank and Gaza has none of its own: "foreign" says nothing there.
const NO_OWN = new Set(['SLV', 'TLS', 'ECU', 'PAN', 'FSM', 'PLW', 'MHL', 'PSE']);
const dropped = { noOwn: [], zero: [], noPosition: [], abroad: [] };
for (const [iso, [year, percent]] of Object.entries(total).sort()) {
  if (!COUNTRIES.has(iso) || direct.has(iso) || OWN_SOURCE.has(iso)) {
    continue;
  }
  if (NO_OWN.has(iso)) {
    dropped.noOwn.push(iso);
    continue;
  }
  if (percent === 0) {
    dropped.zero.push(iso);
    continue;
  }
  if (!loansAbroad[iso] || !credit[iso]) {
    dropped.noPosition.push(iso);
    continue;
  }
  // The IMF's share counts loans to people abroad too. Where the country lends far more abroad than all its loans in foreign money, it says little about companies at home.
  const abroad = loansAbroad[iso].value / ((percent / 100) * credit[iso].value);
  if (abroad > 2) {
    dropped.abroad.push(iso);
    continue;
  }
  facts.push([iso, 'loans_in_foreign_currency_by_borrower', 'companies', round(percent / 100), 'share', year, 'imf_fsi_loans', 'IMF FSIC, FSI131_AFSI_PT (foreign-currency loans to total loans), ' + year, 'estimated', 'm_loans_foreign_money_filled', 'The share in all loans of the banks, those to people and abroad included. We use it for companies']);
  none(iso, 'loans_in_foreign_currency_by_borrower', 'companies', 'Its lending abroad is ' + abroad.toFixed(1) + ' times its loans in foreign money, below our limit of 2');
}
for (const f of facts.filter((x) => x[6] === 'ecb_bsi_loans')) {
  const other = total[f[0]];
  if (f[2] === 'companies' && other) {
    checks.push([f[0], f[1], f[2], 'second_source', 'imf_fsi_loans', round(other[1] / 100), round((100 * (f[3] - other[1] / 100)) / (other[1] / 100), 3), Math.abs(f[3] - other[1] / 100) <= 0.05 ? 'agrees' : 'differs_explained', WHO, READ, "The IMF's share counts all loans of the banks, also those to people and to borrowers abroad", other[0], '']);
  } else {
    none(f[0], f[1], f[2], 'We found no second source by borrower');
  }
}

// ---- new home loans whose rate moves
const moving = {};
for (const r of ecb('RAI/M..SVLHPHH.EUR+U1.MIR.Z?startPeriod=2025-01&detail=dataonly', 'moving.csv')) {
  if (ISO[r.REF_AREA]) {
    (moving[ISO[r.REF_AREA]] ??= []).push([r.TIME_PERIOD, Number(r.OBS_VALUE), r.KEY]);
  }
}
const newest = Object.values(moving).flat().map((v) => v[0]).sort().at(-1);
const from = String(Number(newest.slice(0, 4)) - 1) + newest.slice(4);
for (const [iso, all] of Object.entries(moving).sort()) {
  // After the same month of last year: twelve months. Some months are withheld, and we need half of them.
  const last = all.filter((v) => v[0] > from).sort((a, b) => (a[0] < b[0] ? -1 : 1));
  if (last.length < 6) {
    dropped.moving = [...(dropped.moving ?? []), iso];
    continue;
  }
  const values = last.map((v) => v[1]);
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  facts.push([iso, 'home_loans_moving_rate', '', round(mean / 100), 'share', last.at(-1)[0].slice(0, 4), 'ecb_rai_moving', last.at(-1)[2] + ', mean of ' + last[0][0] + ' to ' + last.at(-1)[0], 'measured', 'm_home_loans_moving', 'New loans of ' + (last.length < 12 ? last.length + ' of the last twelve months, the others are withheld' : 'the last twelve months') + ', from ' + Math.min(...values).toFixed(1) + ' to ' + Math.max(...values).toFixed(1) + '% by month. Older loans can differ']);
  none(iso, 'home_loans_moving_rate', '', 'The ECB is the only publisher that we found for all these countries');
}

// ---- reserves where the IMF's positions lack them
const gdpBy = {};
for (const r of bank('NY.GDP.MKTP.CD')) {
  if (r.value) {
    (gdpBy[r.countryiso3code] ??= {})[r.date] = r.value;
  }
}
const held = {};
for (const r of bank('FI.RES.TOTL.CD')) {
  if (r.value) {
    (held[r.countryiso3code] ??= {})[r.date] = r.value;
  }
}
let added = 0;
for (const [iso, by] of Object.entries(held).sort()) {
  const year = Object.keys(by).filter((y) => gdpBy[iso]?.[y]).sort().at(-1);
  if (!COUNTRIES.has(iso) || reserves[iso] || !year || year < '2022') {
    continue;
  }
  added++;
  facts.push([iso, 'foreign_assets_share_gdp', 'reserves', round(by[year] / gdpBy[iso][year]), 'share_of_gdp', year, 'wb_reserves', 'FI.RES.TOTL.CD / NY.GDP.MKTP.CD, ' + year, 'measured', 'm_reserves_wb', 'Gold included. The IMF has no foreign position for this country']);
  none(iso, 'foreign_assets_share_gdp', 'reserves', 'The World Bank takes it from the IMF, so there is no second source');
}

// ---- debt owed abroad that falls due within a year
const quarterly = {};
const q = JSON.parse(fetchTo('https://api.worldbank.org/v2/sources/22/country/all/series/DT.DOD.DSTC.CD.US/time/all/data?format=json&per_page=30000', 'short_quarterly.json'));
if (q.pages !== 1) {
  throw new Error('More than one page of quarterly debt');
}
for (const r of q.source.data) {
  const at = (concept) => r.variable.find((v) => v.concept === concept);
  if (r.value) {
    (quarterly[at('Country').id] ??= {})[at('Time').id.slice(2)] = r.value;
  }
}
const yearly = {};
for (const r of bank('DT.DOD.DSTC.CD')) {
  if (r.value) {
    (yearly[r.countryiso3code] ??= {})[r.date] = r.value;
  }
}
for (const iso of [...COUNTRIES].sort()) {
  const years = ['2025', '2024', '2023'];
  const a = years.find((y) => quarterly[iso]?.[y + 'Q4'] && gdpBy[iso]?.[y]);
  const b = years.find((y) => yearly[iso]?.[y] && gdpBy[iso]?.[y]);
  if (!a && !b) {
    continue;
  }
  // Both are the least a country owes. Where the quarterly one is less than half of the yearly one, some of its debtors don't report there.
  const partial = a && yearly[iso]?.[a] && quarterly[iso][a + 'Q4'] < yearly[iso][a] / 2;
  const useQuarter = a && !partial;
  const year = a ?? b;
  const value = useQuarter ? quarterly[iso][a + 'Q4'] : yearly[iso][year];
  facts.push([iso, 'short_debt_abroad_share_gdp', '', round(value / gdpBy[iso][year]), 'share_of_gdp', year, useQuarter ? 'wb_qeds' : 'wb_ids_short', (useQuarter ? 'DT.DOD.DSTC.CD.US, ' + year + 'Q4' : 'DT.DOD.DSTC.CD, ' + year) + ' / NY.GDP.MKTP.CD, ' + year, 'measured', 'm_short_debt_abroad', 'Debt that was made for a year or less. Long debt that ends within the year comes on top, so this is the least']);
  if (a && yearly[iso]?.[a]) {
    const second = (useQuarter ? yearly[iso][a] : quarterly[iso][a + 'Q4']) / gdpBy[iso][a];
    const first = value / gdpBy[iso][a];
    checks.push([iso, 'short_debt_abroad_share_gdp', '', 'second_source', useQuarter ? 'wb_ids_short' : 'wb_qeds', round(second), round((100 * (first - second)) / second, 3), Math.abs(first - second) <= 0.02 ? 'agrees' : partial ? 'differs_explained' : 'differs_open', WHO, READ, partial ? 'The quarterly statistics have less than half of it, so we take it that some debtors do not report there. We use the yearly ones' : 'The quarterly and the yearly debt statistics of the World Bank, reported apart by the countries', a, '']);
  } else {
    none(iso, 'short_debt_abroad_share_gdp', '', 'Only one of the two debt statistics has this country');
  }
}

const order = (rows) => rows.sort((a, b) => (a[1] + a[0] + a[2] < b[1] + b[0] + b[2] ? -1 : 1));
const csv = (rows) => rows.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
writeFileSync('data/facts/economy_bank_currency.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...order(facts)]));
writeFileSync('data/checks/economy_bank_currency.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...order(checks)]));
writeFileSync(
  'data/sources/bank_currency.csv',
  csv([
    ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'],
    ['ecb_bsi_loans', 'Balance sheet items of banks: loans to residents, by currency', 'European Central Bank', 'https://data.ecb.europa.eu/data/datasets/BSI', READ, 'ECB terms: free use with attribution'],
    ['ecb_rai_moving', 'Risk assessment indicators: share of new loans for house purchase at a floating rate or fixed for up to a year', 'European Central Bank', 'https://data.ecb.europa.eu/data/datasets/RAI', READ, 'ECB terms: free use with attribution'],
    ['imf_fsi_loans', 'Financial Soundness Indicators: foreign-currency-denominated loans to total loans', 'International Monetary Fund', FSI, READ, 'IMF data terms: free to use with attribution'],
    ['wb_reserves', 'Total reserves, gold included', 'World Bank', 'https://data.worldbank.org/indicator/FI.RES.TOTL.CD', READ, 'CC BY 4.0'],
    ['wb_qeds', 'Quarterly External Debt Statistics SDDS: short-term debt, all sectors', 'World Bank', 'https://databank.worldbank.org/source/quarterly-external-debt-statistics-sdds', READ, 'CC BY 4.0'],
    ['wb_ids_short', 'International Debt Statistics: short-term external debt', 'World Bank', 'https://data.worldbank.org/indicator/DT.DOD.DSTC.CD', READ, 'CC BY 4.0'],
  ]),
);
const methods = [
  ['m_loans_foreign_money', 'Loans in foreign money', "Loans of banks to borrowers in the country, in any money but its own, over all their loans to the same borrowers.\n\nWhen the currency falls, these debts grow in the borrower's own money while the income stays as it is.", 'loans in foreign money / all loans', 'f = \\dfrac{L^{f}}{L}', 'f: share in foreign money [loans_in_foreign_currency_by_borrower] | L^f: loans in foreign money | L: all loans of the same borrowers'],
  ['m_loans_foreign_money_filled', 'Loans in foreign money, filled in for companies', "For countries outside the ECB's statistics nobody publishes who borrowed. The IMF has the share of foreign money in all loans of the banks. We take it for companies, since in the 28 countries where we know who borrowed, people have at most 6% of their loans in foreign money.\n\nThe true share of companies can be higher: in Romania and Poland it is, because loans to people are in the IMF's number and are almost all in the country's own money.\n\nThe IMF's share counts loans to borrowers abroad too. So we leave out a country whose lending abroad is more than twice its loans in foreign money: there the number tells us about foreigners. We also leave out countries that use another country's money, those that report exactly 0, and those whose lending abroad we don't know.\n\nFor people we fill in nothing.", 'the share of all loans, where lending abroad is at most twice the loans in foreign money', 'f = f_{\\text{all}}', 'f: share for companies [loans_in_foreign_currency_by_borrower] | f_all: share of foreign money in all loans of the banks'],
  ['m_home_loans_moving', 'New home loans whose rate moves', 'Of the home loans made in the last twelve months, the share whose rate can change within a year. We take the mean of the months.\n\nIt says how fast a rise of the rate reaches those who bought a home lately. Loans made earlier can have other terms.', 'mean of the last 12 months', 'm = \\dfrac{1}{n} \\sum_{t=1}^{n} m_t', 'm: share of new home loans whose rate moves [home_loans_moving_rate] | m_t: the same in month t | n: number of months, at most 12'],
  ['m_reserves_wb', "The central bank's reserves", 'Foreign money and gold that the central bank holds, over GDP of the same year. Taken from the World Bank where the IMF has no list of what a country owns abroad.', 'reserves / GDP', 'r = \\dfrac{R}{Y}', 'r: reserves as a share of GDP [foreign_assets_share_gdp] | R: reserves in dollars | Y: GDP in dollars [gdp]'],
  ['m_short_debt_abroad', 'Debt abroad that falls due within a year', "What the state, banks and companies owe abroad and must pay back within a year, over GDP. If lenders abroad stop renewing it, this is what the country must find in foreign money.\n\nIt counts debt that was made for a year or less. Longer debt that happens to end this year isn't in it. Where a country reports nothing there is no number, which doesn't mean that it owes nothing.", 'short-term debt abroad / GDP', 's = \\dfrac{D}{Y}', 's: debt abroad due within a year, as a share of GDP [short_debt_abroad_share_gdp] | D: that debt in dollars | Y: GDP in dollars [gdp]'],
];
writeFileSync('data/methods/bank_currency.csv', csv([['method_id', 'title', 'explanation', 'formula', 'inputs'], ...methods.map((m) => [...m.slice(0, 4), m[0] === 'm_loans_foreign_money_filled' ? 'foreign_assets_share_gdp' : m[5].includes('[gdp]') ? 'gdp' : ''])]));
const FORMULAS = 'data/formulas/methods.csv';
const have = readFileSync(FORMULAS, 'utf8');
const formulas = methods.filter((m) => !have.includes('\n' + m[0] + ',')).map((m) => [m[0], m[4], m[5], '', '']);
if (formulas.length > 0) {
  writeFileSync(FORMULAS, have + csv(formulas));
}
const count = {};
for (const f of facts) {
  const key = f[1] + (f[2] ? ':' + f[2] : '') + ' ' + f[8];
  count[key] = (count[key] ?? 0) + 1;
}
for (const [key, least] of [['loans_in_foreign_currency_by_borrower:companies measured', 28], ['loans_in_foreign_currency_by_borrower:households measured', 28], ['home_loans_moving_rate measured', 25], ['short_debt_abroad_share_gdp measured', 150]]) {
  if ((count[key] ?? 0) < least) {
    throw new Error('Too few rows of ' + key + ': ' + (count[key] ?? 0));
  }
}
const results = {};
for (const c of checks) {
  results[c[7]] = (results[c[7]] ?? 0) + 1;
}
console.log(JSON.stringify({ count, results, dropped, added }));
await save();

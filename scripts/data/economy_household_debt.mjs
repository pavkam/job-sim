// Household debt, split into loans for homes and other debt. Writes data/{facts,checks,sources}/economy_household_debt.csv.
// The total is from the Global Debt Database of the IMF. Its site asks programs to stay out, so the edition we have is kept:
// the total is read from our own file and never fetched. A newer edition needs a person or the permission of the IMF.
// The share of home loans: OECD (every lender), else the ECB (banks), Norway and Korea from their own offices.
// Brazil's two amounts are quoted for Brazil alone: the tables of its central bank are under the Open Database License,
// which would pass on to what is made from them, so no median reads them. The others get the median of similar countries.
// Run: node scripts/data/economy_household_debt.mjs, before economy_fill.mjs.
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { donors, median } from './lib/fill.mjs';
import { readFileSync, readTable, save, writeTable } from './lib/tables.mjs';

const RAW = 'data/raw/who_owes';
const OUT = 'economy_household_debt.csv';
const today = new Date().toISOString().slice(0, 10);
const EUROPE = { AT: 'AUT', BE: 'BEL', BG: 'BGR', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', ES: 'ESP', FI: 'FIN', FR: 'FRA', GB: 'GBR', GR: 'GRC', HR: 'HRV', HU: 'HUN', IE: 'IRL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', MT: 'MLT', NL: 'NLD', PL: 'POL', PT: 'PRT', RO: 'ROU', SE: 'SWE', SI: 'SVN', SK: 'SVK' };
mkdirSync(RAW, { recursive: true });
const load = (name, url, ...headers) => {
  curl(['-sSL', '--fail', '-m', '300', ...headers, '-o', RAW + '/' + name, url]);
  return RAW + '/' + name;
};
const percent = (v) => (v * 100).toFixed(1) + '%';
const countries = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, { region: c.region, income: c.income_level }]));

// 1. All household debt, as we have it
const TOTAL = /all household debt ([\d.]+) of GDP/;
const debt = new Map();
for (const { iso3, indicator, value, year, locator } of readTable('data/facts/' + OUT)) {
  const d = debt.get(iso3) ?? { value: 0, year, whole: TOTAL.exec(locator)?.[1] };
  d.value += indicator === 'mortgage_debt' || indicator === 'consumer_debt' ? Number(value) : 0;
  debt.set(iso3, d);
}
for (const d of debt.values()) {
  d.value = Number(d.whole ?? d.value.toPrecision(5));
}

// 2. The share of loans for homes, by publisher
const oecd = new Map();
const byQuarter = {};
for (const r of readTable(load('t7hh.csv', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASEC20@DF_T7HH_Q,/all?startPeriod=2025-Q1&dimensionAtObservation=AllDimensions', '-H', 'Accept: application/vnd.sdmx.data+csv; charset=utf-8'))) {
  const item = r.INSTR_ASSET + r.MATURITY;
  // The download also includes annual rows for two sectors. Keep the quarterly household and NPISH series together.
  if (r.FREQ === 'Q' && r.SECTOR === 'S1M' && r.ACCOUNTING_ENTRY === 'L' && r.TRANSACTION === 'LE' && r.UNIT_MEASURE === 'USD' && (item === 'F4BL' || item === 'F4T') && r.OBS_VALUE !== '') {
    ((byQuarter[r.REF_AREA] ??= {})[r.TIME_PERIOD] ??= {})[item] = Number(r.OBS_VALUE);
  }
}
for (const [iso3, quarters] of Object.entries(byQuarter)) {
  const at = Object.keys(quarters).sort().findLast((t) => quarters[t].F4BL > 0 && quarters[t].F4T > 0);
  if (at) {
    oecd.set(iso3, { value: quarters[at].F4BL / quarters[at].F4T, at, source: 'oecd_household_loans', words: 'of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4)' });
  }
}
const ecb = new Map();
const loans = {};
for (const r of readTable(load('bsi-homes.csv', 'https://data-api.ecb.europa.eu/service/data/BSI/M.' + Object.keys(EUROPE).join('+') + '.N.A.A20+A22.A.1.U6.2250.Z01.E?lastNObservations=1&detail=dataonly&format=csvdata'))) {
  (loans[EUROPE[r.REF_AREA]] ??= {})[r.BS_ITEM] = { value: Number(r.OBS_VALUE), at: r.TIME_PERIOD };
}
for (const [iso3, { A20, A22 }] of Object.entries(loans)) {
  if (A20 && A22 && A20.at === A22.at) {
    ecb.set(iso3, { value: A22.value / A20.value, at: A22.at, source: 'ecb_bsi', words: 'of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250)' });
  }
}
const norway = JSON.parse(readFileSync(load('ssb8101.json', 'https://data.ssb.no/api/pxwebapi/v2/tables/08101/data?lang=en&outputFormat=json-stat2&valueCodes%5BFinansForetak%5D=02,03,04,05&valueCodes%5BUtlanstype%5D=00b,30,70&valueCodes%5BLantaker2%5D=E_HUSH&valueCodes%5BContentsCode%5D=*&valueCodes%5BTid%5D=2025M12'), 'utf8'));
const nor = [0, 0, 0];
norway.value.forEach((v, i) => {
  nor[i % 3] += v ?? 0;
});
const own = new Map([
  ['NOR', { value: (nor[1] + nor[2]) / nor[0], at: '2025-12', source: 'ssb_loans', words: 'of loans to households from banks and other lenders at home, secured on a home (Statistics Norway, table 08101)' }],
  // Read in the article: 1,202.3 trillion won of home loans, 2,030.5 trillion won of all household credit
  ['KOR', { value: 1202.3 / 2030.5, at: '2026-09', source: 'korea_household_credit', words: 'of all household credit with purchases on card (1,202.3 of 2,030.5 trillion won, Bank of Korea)' }],
]);
const share = new Map([...own, ...ecb, ...oecd]);
/** What the median may read: everything but Brazil's quoted amounts. */
const known = new Map([...share].map(([iso3, s]) => [iso3, s.value]));
share.set('BRA', { value: 1475985 / 4756827, at: '2026-11', source: 'bcb_credit_quoted', words: 'of what banks lent to people (1,475,985 of 4,756,827 million reais, Banco Central do Brasil)' });
// The New York Fed counts what stands in credit records: 13.17 and 0.433 of 18.8 trillion dollars
const second = new Map([...ecb, ['USA', { value: (13.17 + 0.433) / 18.8, at: '2025-12', source: 'nyfed_hhdc_2025q4', words: 'of the debt in credit records, home equity lines among the home loans (New York Fed, p. 2)' }]]);

// 3. Similar countries for the rest. Home loans are rarer where incomes are lower, so rich countries never stand in for others.
const rich = (iso3) => countries.get(iso3)?.income === 'High income';
const below = [...known].filter(([iso3]) => !rich(iso3)).map(([c, v]) => ({ c, v }));
const alike = (iso3) => (rich(iso3) ? donors(iso3, known, countries, 3) : { d: below, label: 'all below high income that publish it (' + below.map(({ c }) => c).join(', ') + ')' });

const facts = [];
const checks = [];
for (const [iso3, { value, year }] of [...debt].sort()) {
  const s = share.get(iso3);
  const like = s ? undefined : alike(iso3);
  const part = s ? s.value : median(like.d.map(({ v }) => v));
  const note = s
    ? 'Loans for homes are ' + percent(part) + ' ' + s.words + ', ' + s.at
    : 'This country publishes no split that we may read. Loans for homes are taken as ' + percent(part) + ' of the debt, the median of ' + like.d.length + ' countries: ' + like.label;
  const locator = 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt ' + value + ' of GDP';
  const other = second.get(iso3);
  for (const [indicator, times, words] of [['mortgage_debt', part, 'times the share of home loans'], ['consumer_debt', 1 - part, 'times one minus the share of home loans']]) {
    facts.push({ iso3, indicator, category: '', value: +(value * times).toPrecision(5), unit: 'share_of_gdp', year, source_id: 'imf_gdd', locator: locator + ', ' + words, quality: s ? 'modelled' : 'estimated', method_id: 'm_household_split', note });
    const row = { iso3, indicator, category: '', checked_by: 'researcher-1', checked_on: today };
    checks.push({ ...row, check: 'range', result: value > 0 && value < 2.5 ? 'agrees' : 'differs_open', note: 'Household debt between 0 and 250% of GDP' });
    if (s && other && other.source !== s.source) {
      const theirs = value * (indicator === 'mortgage_debt' ? other.value : 1 - other.value);
      const off = (value * times) / theirs - 1;
      checks.push({ ...row, check: 'second_source', second_source_id: other.source, second_value: +theirs.toPrecision(4), difference_pct: (off * 100).toFixed(1), result: Math.abs(off) < 0.1 ? 'agrees' : 'differs_explained', note: 'The same total with another share of home loans: ' + percent(other.value) + ' ' + other.words + ', ' + other.at });
    } else {
      checks.push({ ...row, check: 'second_source', result: 'no_second_source', note: s ? 'Only one publisher of the split was read' : 'A guess from other countries: there is nothing to compare it with' });
    }
  }
}
writeTable('data/facts/' + OUT, ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
writeTable('data/checks/' + OUT, ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks);
writeTable('data/sources/' + OUT, ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  ['oecd_household_loans', "Households' financial assets and liabilities (table 7HH): loans for homes and all loans", 'OECD', 'https://data-explorer.oecd.org/', 'OECD terms: free reuse with the source named'],
  ['ssb_loans', 'Loans by type and sector, from financial corporations (table 08101)', 'Statistics Norway (SSB)', 'https://www.ssb.no/en/statbank/table/08101', 'CC BY 4.0'],
  ['bcb_credit_quoted', 'Loans of the banking system in Brazil: home loans, all loans to people, and loans to companies against GDP, November 2026', 'Banco Central do Brasil', 'https://dadosabertos.bcb.gov.br/dataset/20541-saldo-da-carteira-de-credito---pessoas-fisicas---total', 'quoted for three figures; its tables are under the Open Database License (ODbL) and none is taken'],
  ['korea_household_credit', 'Household credit growth slows in Q3 amid high market rate, 18 November 2026, on figures of the Bank of Korea', 'The Korea Times', 'https://www.koreatimes.co.kr/economy/20261118/household-credit-growth-slows-in-q3-amid-high-market-rate', 'quoted for two figures; the publisher keeps its rights'],
].map(([source_id, title, publisher, url, licence]) => ({ source_id, title, publisher, url, accessed: today, licence })));
console.log('debt', debt.size, 'own split', facts.filter(({ quality }) => quality === 'modelled').length / 2, 'estimated', facts.filter(({ quality }) => quality === 'estimated').length / 2);
await save();

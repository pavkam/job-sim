/**
 * What the forms of failing companies, banks that lend less and homes that wear out need from each country:
 * the rate companies pay on new bank loans, bank loans to companies, banks' capital, and the stock of dwellings with
 * how fast it wears out. See docs/research/theory_first.md.
 * Euro area: ECB MIR (cost of borrowing for corporations) and BSI (loans to companies by banks, also for six countries
 * with a currency of their own). Norway: Statistics Norway. Brazil: one quoted figure, which no median reads.
 * Elsewhere: World Bank WDI and GFDD. Dwellings: Eurostat balance sheets for non-financial assets and capital stocks.
 * Gaps: the median of the measured countries of the same income level, marked estimated.
 * Writes data/{facts,checks,sources,methods}/labour_banks.csv.
 * Run: node scripts/data/labour_banks.mjs  (RESUME=1 reuses data/raw/banks/)
 */
import { allCurrencyBalance } from './lib/company-balances.mjs';
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/banks';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const ME = 'researcher-1';
const today = new Date().toISOString().slice(0, 10);
const EU = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const WB = (code, from) => 'https://api.worldbank.org/v2/country/all/indicator/' + code + '?format=json&per_page=20000&date=' + from + ':2025';
const ECB = 'https://data-api.ecb.europa.eu/service/data/';
const years = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => '&time=' + (a + i)).join('');
const EURO = ['AT', 'BE', 'CY', 'DE', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'IE', 'IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PT', 'SI', 'SK', 'BG'];
const ISO2 = { AT: 'AUT', BE: 'BEL', BG: 'BGR', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', EL: 'GRC', GR: 'GRC', ES: 'ESP', FI: 'FIN', FR: 'FRA', HR: 'HRV', HU: 'HUN', IE: 'IRL', IS: 'ISL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', MT: 'MLT', NL: 'NLD', NO: 'NOR', PL: 'POL', PT: 'PRT', RO: 'ROU', SE: 'SWE', SI: 'SVN', SK: 'SVK', CH: 'CHE', ME: 'MNE', MK: 'MKD', AL: 'ALB', RS: 'SRB', BA: 'BIH', TR: 'TUR' };
const FILES = {
  'lend.json': WB('FR.INR.LEND', 2015),
  'cap_rwa.json': WB('GFDD.SI.05', 2015),
  'cap_assets.json': WB('FB.BNK.CAPA.ZS', 2015),
  'mir.csv': ECB + 'MIR/M.' + EURO.join('+') + '.B.A2I.AM.R.A.2240.EUR.N?startPeriod=2025-01&endPeriod=2025-12',
  'bsi.csv': ECB + 'BSI/M.' + EURO.join('+') + '.N.A.A20.A.1.U2.2240.Z01.E?startPeriod=2025-12&endPeriod=2025-12',
  // Outside the euro each country reports what its banks lend at home (U6)
  'bsi_own.csv': ECB + 'BSI/M.CZ+DK+HU+PL+RO+SE.N.A.A20.A.1.U6.2240.Z01.E?startPeriod=2025-12&endPeriod=2025-12',
  'ssb8101.json': 'https://data.ssb.no/api/pxwebapi/v2/tables/08101/data?lang=en&outputFormat=json-stat2&valueCodes%5BFinansForetak%5D=02,03,04,05&valueCodes%5BUtlanstype%5D=00b&valueCodes%5BLantaker2%5D=A_IKKE-FIN&valueCodes%5BContentsCode%5D=*&valueCodes%5BTid%5D=2025M12',
  // The last month before the United Kingdom stopped reporting, with the exchange rate of its last day
  'bsi_uk.csv': ECB + 'BSI/M.GB.N.A.A20.A.1.U6.2240.Z01.E?startPeriod=2021-12&endPeriod=2021-12',
  'pound.csv': ECB + 'EXR/D.GBP.EUR.SP00.A?startPeriod=2021-12-31&endPeriod=2021-12-31',
  'credit.json': WB('FD.AST.PRVT.GD.ZS', 2020),
  'gdp.json': EU + 'nama_10_gdp?format=JSON&lang=EN&unit=CP_MNAC&unit=CP_MEUR&na_item=B1GQ' + years(2015, 2025),
  'oecd.csv': 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASEC20@DF_T720R_A,/A..USA+JPN+KOR+CAN+AUS+GBR+MEX+CHL+COL+ISR+NZL+TUR+CHE+NOR..S11.....F2+F4........?startPeriod=2021',
  'gdp_lcu.json': WB('NY.GDP.MKTP.CN', 2020),
  'fbs.json': EU + 'nasa_10_f_bs?format=JSON&lang=EN&sector=S11&co_nco=NCO&unit=MIO_NAC&finpos=ASS&finpos=LIAB&na_item=F2&na_item=F4' + years(2020, 2024),
  'nfa.json': EU + 'nama_10_nfa_bs?format=JSON&lang=EN&unit=CP_MNAC&sector=S1&asset10=N111N' + years(2015, 2024),
  'stock.json': EU + 'nama_10_nfa_st?format=JSON&lang=EN&unit=CLV15_MNAC&nace_r2=TOTAL&asset10=N111N' + years(2010, 2024),
  'gfcf.json': EU + 'nama_10_a64_p5?format=JSON&lang=EN&unit=CLV15_MNAC&nace_r2=TOTAL&asset10=N111G&na_item=P51G' + years(2010, 2024),
};
mkdirSync(RAW, { recursive: true });
for (const [name, url] of Object.entries(FILES)) {
  if (process.env.RESUME && existsSync(RAW + '/' + name)) {
    continue;
  }
  const accept = name === 'oecd.csv' ? ['-H', 'Accept: application/vnd.sdmx.data+csv; charset=utf-8'] : name.endsWith('.csv') ? ['-H', 'Accept: text/csv'] : [];
  curl(['-sSL', '--fail', '--retry', '3', '-A', UA, ...accept, '-o', RAW + '/' + name, url]);
}

const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
const r4 = (v) => Math.round(v * 1e4) / 1e4;
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        quoted = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') {
        i++;
      }
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  const [head, ...body] = rows.filter((r) => r.length > 1);
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}
const countries = parseCsv(readFileSync('data/taxonomy/countries.csv', 'utf8'));
const levelOf = new Map(countries.map((c) => [c.iso3, c.income_level]));

/** Latest value of a World Bank indicator for each country, 2015 or later. */
function latestWb(name) {
  const [, rows] = JSON.parse(readFileSync(RAW + '/' + name, 'utf8'));
  const out = new Map();
  for (const r of rows ?? []) {
    if (r.value === null || !levelOf.has(r.countryiso3code)) {
      continue;
    }
    const prev = out.get(r.countryiso3code);
    if (!prev || Number(r.date) > prev.year) {
      out.set(r.countryiso3code, { value: r.value / 100, year: Number(r.date) });
    }
  }
  return out;
}
function eurostat(name) {
  const j = JSON.parse(readFileSync(RAW + '/' + name, 'utf8'));
  const dims = j.id;
  const at = (want) => {
    let index = 0;
    for (let d = 0; d < dims.length; d++) {
      const cats = j.dimension[dims[d]].category.index;
      const k = cats[want[dims[d]] ?? Object.keys(cats)[0]];
      if (k === undefined) {
        return undefined;
      }
      index = index * j.size[d] + k;
    }
    return j.value[String(index)];
  };
  return { at, geos: Object.keys(j.dimension.geo.category.index), times: Object.keys(j.dimension.time.category.index) };
}
const median = (a) => {
  const s = [...a].sort((x, y) => x - y);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};
const FILL_SOURCE = {
  lending_rate_companies: 'wb_lending_rate',
  bank_loans_companies: 'ecb_bsi_companies',
  dwellings_stock: 'eurostat_nfa_dwellings',
  dwellings_wear: 'eurostat_nfa_dwellings',
  company_cash: 'eurostat_fin_accounts',
  bank_capital_to_risk_assets: 'wb_gfdd_capital',
  bank_capital_to_assets: 'wb_bank_capital',
};
const facts = [];
const checks = [];
const fact = (iso3, indicator, value, unit, year, source, locator, quality, method = '', note = '') =>
  facts.push([iso3, indicator, '', r4(value), unit, year, source, q(locator), quality, method, q(note)].join(','));
const check = (iso3, indicator, kind, second, secondValue, ours, result, note, secondYear = '') =>
  checks.push([iso3, indicator, '', kind, second, secondValue === '' ? '' : r4(secondValue), secondValue === '' ? '' : Math.round((ours / secondValue - 1) * 1000) / 10, result, ME, today, q(note), secondYear].join(','));

// GDP in euro, for the ECB's stocks
const gdp = eurostat('gdp.json');
const gdpOf = (geo, unit, year) => gdp.at({ geo, unit, time: String(year) });

// 1. The rate on new loans to companies
const lend = latestWb('lend.json');
const mir = new Map();
for (const r of parseCsv(readFileSync(RAW + '/mir.csv', 'utf8'))) {
  const v = Number(r.OBS_VALUE);
  if (Number.isFinite(v)) {
    (mir.get(r.REF_AREA) ?? mir.set(r.REF_AREA, []).get(r.REF_AREA)).push(v / 100);
  }
}
const rateOf = new Map();
for (const [geo, list] of mir) {
  const iso3 = ISO2[geo];
  if (list.length >= 6 && iso3) {
    const v = list.reduce((a, b) => a + b, 0) / list.length;
    rateOf.set(iso3, v);
    fact(iso3, 'lending_rate_companies', v, 'share', 2025, 'ecb_mir_companies', 'ECB MIR.M.' + geo + '.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of ' + list.length + ' months of 2025', 'measured', 'm_lending_rate_mean', 'What companies pay a year on new bank loans in euro, all sizes and terms');
    const wb = lend.get(iso3);
    check(iso3, 'lending_rate_companies', 'second_source', 'wb_lending_rate', wb ? wb.value : '', v, wb ? (Math.abs(v - wb.value) < 0.01 ? 'agrees' : 'differs_explained') : 'no_second_source', wb ? 'World Bank FR.INR.LEND: the rate banks ask of the best private borrowers, not the mean of new loans to companies' : 'The World Bank has no lending rate for this euro country', wb ? wb.year : '');
  }
}
for (const [iso3, { value, year }] of lend) {
  if (!rateOf.has(iso3)) {
    rateOf.set(iso3, value);
    fact(iso3, 'lending_rate_companies', value, 'share', year, 'wb_lending_rate', 'World Bank WDI FR.INR.LEND, lending interest rate (%), ' + year, 'measured', '', value > 0.25 ? 'The mean rate on new loans as the central bank reports it, with loans to households and overdrafts: far above what most companies pay where consumer credit is dear, as in Brazil' : 'The rate banks ask of private borrowers, usually the best ones, as each central bank reports it: a floor for what most companies pay');
    check(iso3, 'lending_rate_companies', 'range', '', '', value, value > 0 && value < 0.6 ? 'no_second_source' : 'differs_open', 'Between 0 and 60% a year; no second source for this country');
  }
}

// 2. Banks' capital
for (const [indicator, name, source, code, words] of [
  ['bank_capital_to_risk_assets', 'cap_rwa.json', 'wb_gfdd_capital', 'GFDD.SI.05', 'Banks\' regulatory capital against their assets weighted by risk, the ratio rules set a floor to'],
  ['bank_capital_to_assets', 'cap_assets.json', 'wb_bank_capital', 'FB.BNK.CAPA.ZS', 'Banks\' capital and reserves against all their assets, not weighted by risk'],
]) {
  for (const [iso3, { value, year }] of latestWb(name)) {
    if (!(value > 0 && value < 1)) {
      continue;
    }
    fact(iso3, indicator, value, 'share', year, source, 'World Bank ' + code + ', ' + year + ' (from the IMF Financial Soundness Indicators)', 'measured', '', words);
  }
}

// 3. Bank loans to companies, % of GDP
const fbs = eurostat('fbs.json');
const latestFbs = (geo, finpos, item) => {
  for (const y of [2024, 2023, 2022, 2021, 2020]) {
    const v = fbs.at({ geo, finpos, na_item: item, time: String(y) });
    const g = gdpOf(geo, 'CP_MNAC', y);
    if (Number.isFinite(v) && Number.isFinite(g) && g > 0) {
      return { v: v / g, y };
    }
  }
  return undefined;
};
const loansOf = new Map();
const ratios = [];
for (const r of ['bsi.csv', 'bsi_own.csv'].flatMap((name) => parseCsv(readFileSync(RAW + '/' + name, 'utf8')))) {
  const iso3 = ISO2[r.REF_AREA];
  const geo = r.REF_AREA === 'GR' ? 'EL' : r.REF_AREA;
  const g = gdpOf(geo, 'CP_MEUR', 2025) ?? gdpOf(geo, 'CP_MEUR', 2024);
  const v = Number(r.OBS_VALUE);
  if (!iso3 || !Number.isFinite(v) || !g) {
    continue;
  }
  loansOf.set(iso3, v / g);
  fact(iso3, 'bank_loans_companies', v / g, 'share_of_gdp', 2025, 'ecb_bsi_companies', 'ECB ' + r.KEY + ', loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)', 'measured', 'm_bank_loans_companies_ecb', 'What companies outside finance owe to banks, without bonds and loans within groups');
  const all = latestFbs(geo, 'LIAB', 'F4');
  if (all) {
    ratios.push((v / g) / all.v);
    check(iso3, 'bank_loans_companies', 'second_source', 'eurostat_fin_accounts', all.v, v / g, 'differs_explained', 'All loans that companies owe (Eurostat nasa_10_f_bs, S11, F4, liabilities): also loans from other companies, from abroad and from finance other than banks', all.y);
  }
}
const norway = JSON.parse(readFileSync(RAW + '/ssb8101.json', 'utf8')).value.reduce((sum, v) => sum + (v ?? 0), 0) / gdpOf('NO', 'CP_MNAC', 2025);
loansOf.set('NOR', norway);
fact('NOR', 'bank_loans_companies', norway, 'share_of_gdp', 2025, 'ssb_loans', 'Statistics Norway, table 08101, all loans to non-financial corporations from banks, mortgage and finance companies and state lenders, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MNAC)', 'measured', 'm_bank_loans_companies_ecb', 'What companies outside finance owe to banks and other lenders in Norway');
const norwayAll = latestFbs('NO', 'LIAB', 'F4');
check('NOR', 'bank_loans_companies', 'second_source', 'eurostat_fin_accounts', norwayAll.v, norway, 'differs_explained', 'All loans that companies owe (Eurostat nasa_10_f_bs, S11, F4, liabilities): also loans from other companies and from abroad', norwayAll.y);
const [, gdpLcuRows] = JSON.parse(readFileSync(RAW + '/gdp_lcu.json', 'utf8'));
const gdpLcu = (iso3, year) => gdpLcuRows?.find((r) => r.countryiso3code === iso3 && Number(r.date) === year && r.value !== null)?.value;
const [ukLoans, pound] = ['bsi_uk.csv', 'pound.csv'].map((name) => Number(parseCsv(readFileSync(RAW + '/' + name, 'utf8'))[0].OBS_VALUE));
const uk = (ukLoans * 1e6 * pound) / gdpLcu('GBR', 2021);
loansOf.set('GBR', uk);
fact('GBR', 'bank_loans_companies', uk, 'share_of_gdp', 2021, 'ecb_bsi_companies', 'ECB BSI.M.GB.N.A.A20.A.1.U6.2240.Z01.E, loans to companies by banks, December 2021, the last month reported, at ' + pound + ' pounds a euro (ECB EXR.D.GBP.EUR.SP00.A, 31 December 2021), over GDP (World Bank NY.GDP.MKTP.CN)', 'measured', 'm_bank_loans_companies_ecb', 'What companies outside finance owe to banks, without bonds and loans within groups');
// Brazil: a single figure, quoted for Brazil alone. The tables of its central bank are under the Open Database License,
// which would pass on to what is made from them, so it stays out of every median.
const QUOTED = new Map([['bank_loans_companies', new Map([['BRA', 0.2028]])]]);
fact('BRA', 'bank_loans_companies', 0.2028, 'share_of_gdp', 2026, 'bcb_credit_quoted', 'Banco Central do Brasil, series 20623, loans of the banking system to companies against the GDP of twelve months, November 2026: 20.28%', 'measured', '', 'All loans of banks to legal persons, also under rules on what they are for, so a few that work in finance are among them');

// Where nobody publishes who borrowed: what banks lend to people and companies together, times the part that companies
// owe in the middle measured country. So companies never owe banks more than banks lend.
const credit = latestWb('credit.json');
const parts = [...loansOf].filter(([iso3]) => credit.has(iso3)).map(([iso3, v]) => v / credit.get(iso3).value);
const companyPart = median(parts);
for (const [iso3, { value, year }] of credit) {
  if (loansOf.has(iso3) || iso3 === 'BRA') {
    continue;
  }
  loansOf.set(iso3, value * companyPart);
  fact(iso3, 'bank_loans_companies', value * companyPart, 'share_of_gdp', year, 'wb_bank_credit', 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, ' + (value * 100).toFixed(1) + '% of GDP in ' + year + ', times ' + r4(companyPart) + ', the median part that companies owe in ' + parts.length + ' countries', 'estimated', 'm_bank_loans_companies_credit', 'What banks lend to people and companies, times the part that companies owe in the middle country');
}
const bankPart = median(ratios);
for (const geo of fbs.geos) {
  const iso3 = ISO2[geo];
  const all = latestFbs(geo, 'LIAB', 'F4');
  if (!iso3 || loansOf.has(iso3) || !all) {
    continue;
  }
  loansOf.set(iso3, all.v * bankPart);
  fact(iso3, 'bank_loans_companies', all.v * bankPart, 'share_of_gdp', all.y, 'eurostat_fin_accounts', 'Eurostat nasa_10_f_bs, S11, F4 (loans), liabilities, ' + all.y + ', over GDP, times ' + r4(bankPart) + ', the median share that banks hold of companies\' loans in ' + ratios.length + ' euro countries', 'estimated', 'm_bank_loans_companies_part', 'All loans of companies outside finance, times the part banks hold in the euro area');
}
// Outside the EU: OECD financial balance sheets of companies, in national currency, over GDP in national currency
const oecd = {};
for (const r of parseCsv(readFileSync(RAW + '/oecd.csv', 'utf8'))) {
  if (!allCurrencyBalance(r) || r.MATURITY !== 'T' || r.CONSOLIDATION !== 'N') {
    continue;
  }
  const k = r.ACCOUNTING_ENTRY + r.INSTR_ASSET;
  const y = Number(r.TIME_PERIOD);
  const g = gdpLcu(r.REF_AREA, y);
  const v = Number(r.OBS_VALUE) * 10 ** Number(r.UNIT_MULT || 0);
  const prev = oecd[r.REF_AREA]?.[k];
  if (g && Number.isFinite(v) && (!prev || prev.y < y)) {
    (oecd[r.REF_AREA] ??= {})[k] = { v: v / g, y };
  }
}
for (const [iso3, o] of Object.entries(oecd)) {
  if (!loansOf.has(iso3) && o.LF4) {
    loansOf.set(iso3, o.LF4.v * bankPart);
    fact(iso3, 'bank_loans_companies', o.LF4.v * bankPart, 'share_of_gdp', o.LF4.y, 'oecd_fin_bs', 'OECD DSD_NASEC20@DF_T720R_A, ' + iso3 + ', S11, F4 (loans), liabilities, non-consolidated, ' + o.LF4.y + ', over GDP in national currency (World Bank NY.GDP.MKTP.CN), times ' + r4(bankPart) + ', the part banks hold in the euro area', 'estimated', 'm_bank_loans_companies_part', 'All loans of companies outside finance, times the part banks hold in the euro area');
  }
}

// Cash of companies: deposits and currency they hold, the opening cash of the companies' account
const cashOf = new Map();
for (const [iso3, o] of Object.entries(oecd)) {
  if (o.AF2) {
    cashOf.set(iso3, o.AF2.v);
    fact(iso3, 'company_cash', o.AF2.v, 'share_of_gdp', o.AF2.y, 'oecd_fin_bs', 'OECD DSD_NASEC20@DF_T720R_A, ' + iso3 + ', S11, F2 (currency and deposits), assets, non-consolidated, ' + o.AF2.y + ', over GDP in national currency (World Bank NY.GDP.MKTP.CN)', 'measured', 'm_company_cash', 'Cash and deposits that companies outside finance hold, at home and abroad');
  }
}
for (const geo of fbs.geos) {
  const iso3 = ISO2[geo];
  const c = latestFbs(geo, 'ASS', 'F2');
  if (iso3 && c && !cashOf.has(iso3)) {
    cashOf.set(iso3, c.v);
    fact(iso3, 'company_cash', c.v, 'share_of_gdp', c.y, 'eurostat_fin_accounts', 'Eurostat nasa_10_f_bs, S11, F2 (currency and deposits), assets, non-consolidated, ' + c.y + ', over nama_10_gdp B1GQ CP_MNAC', 'measured', 'm_company_cash', 'Cash and deposits that companies outside finance hold, at home and abroad');
  }
}

// 4. Dwellings: the stock, % of GDP, and how fast it wears out
const nfa = eurostat('nfa.json');
const stock = eurostat('stock.json');
const gfcf = eurostat('gfcf.json');
const wearOf = new Map();
const homesOf = new Map();
for (const geo of nfa.geos) {
  const iso3 = ISO2[geo];
  if (!iso3) {
    continue;
  }
  const year = [2024, 2023, 2022, 2021, 2020].find((y) => Number.isFinite(nfa.at({ geo, time: String(y) })) && Number.isFinite(gdpOf(geo, 'CP_MNAC', y)));
  if (year) {
    const v = nfa.at({ geo, time: String(year) }) / gdpOf(geo, 'CP_MNAC', year);
    homesOf.set(iso3, v);
    fact(iso3, 'dwellings_stock', v, 'share_of_gdp', year, 'eurostat_nfa_dwellings', 'Eurostat nama_10_nfa_bs, S1, N111N (dwellings, net), CP_MNAC, ' + year + ', over nama_10_gdp B1GQ CP_MNAC', 'measured', 'm_dwellings_stock', 'What all homes are worth after wear, without the land under them, in years of GDP');
  }
  const rates = [];
  for (let y = 2011; y <= 2024; y++) {
    const k0 = stock.at({ geo, time: String(y - 1) });
    const k1 = stock.at({ geo, time: String(y) });
    const inv = gfcf.at({ geo, time: String(y) });
    if ([k0, k1, inv].every(Number.isFinite) && k0 > 0) {
      rates.push((inv - (k1 - k0)) / k0);
    }
  }
  if (rates.length >= 5) {
    const v = rates.reduce((a, b) => a + b, 0) / rates.length;
    if (v > 0 && v < 0.1) {
      wearOf.set(iso3, v);
      fact(iso3, 'dwellings_wear', v, 'share', 2024, 'eurostat_nfa_dwellings', 'Eurostat nama_10_nfa_st (N111N, all industries, CLV15_MNAC) and nama_10_a64_p5 (N111G, P51G, CLV15_MNAC), ' + rates.length + ' years to 2024', 'measured', 'm_dwellings_wear', 'Share of the stock of homes that wears out in a year: what is built less what the stock grew');
    }
  }
}

// 5. Gaps by the median of the same income level
for (const [indicator, map, unit, low] of [
  ['lending_rate_companies', rateOf, 'share', 3],
  ['bank_loans_companies', loansOf, 'share_of_gdp', 3],
  ['dwellings_stock', homesOf, 'share_of_gdp', 3],
  ['dwellings_wear', wearOf, 'share', 3],
  ['company_cash', cashOf, 'share_of_gdp', 3],
]) {
  const pool = {};
  const all = [];
  for (const [iso3, v] of map) {
    (pool[levelOf.get(iso3)] ??= []).push(v);
    all.push(v);
  }
  for (const c of countries) {
    if (map.has(c.iso3) || QUOTED.get(indicator)?.has(c.iso3)) {
      continue;
    }
    const own = pool[c.income_level] ?? [];
    const use = own.length >= low ? own : all;
    fact(c.iso3, indicator, median(use), unit, 2025, FILL_SOURCE[indicator], 'median of the ' + use.length + (indicator === 'bank_loans_companies' ? ' countries with a figure ' : ' measured countries ') + (own.length >= low ? 'of ' + c.income_level.toLowerCase() + ' ' : '') + 'in this file', 'estimated', 'm_banks_fill', 'Not published for this country');
  }
}
for (const [indicator, source] of [
  ['bank_capital_to_risk_assets', 'wb_gfdd_capital'],
  ['bank_capital_to_assets', 'wb_bank_capital'],
]) {
  const have = new Set(facts.filter((f) => f.split(',')[1] === indicator).map((f) => f.split(',')[0]));
  const vals = facts.filter((f) => f.split(',')[1] === indicator).map((f) => [f.split(',')[0], Number(f.split(',')[3])]);
  const pool = {};
  for (const [iso3, v] of vals) {
    (pool[levelOf.get(iso3)] ??= []).push(v);
  }
  for (const c of countries) {
    if (!have.has(c.iso3)) {
      const own = pool[c.income_level] ?? vals.map((x) => x[1]);
      fact(c.iso3, indicator, median(own), 'share', 2025, FILL_SOURCE[indicator], 'median of the ' + own.length + ' measured countries of ' + c.income_level.toLowerCase() + ' in ' + source, 'estimated', 'm_banks_fill', 'Not published for this country');
    }
  }
}

// Where the rate of loans is old or missing, today's central bank rate leads to a nearer one: company_loan_gap.mjs answers for those
const nearer = new Set(readFileSync('data/facts/company_loan_gap.csv', 'utf8').split('\n').slice(1).map((line) => line.split(',')[0]));
for (const list of [facts, checks]) {
  list.splice(0, list.length, ...list.filter((row) => row.split(',')[1] !== 'lending_rate_companies' || !nearer.has(row.split(',')[0])));
}

// Every record gets a check: a range for its kind, and a second source where one exists (above)
const RANGE = {
  lending_rate_companies: [0, 0.6, 'Between 0 and 60% a year'],
  bank_loans_companies: [0, 2, 'Between nothing and twice GDP'],
  bank_capital_to_risk_assets: [0.08, 0.6, 'At least the 8% that the Basel rules ask for, at most 60%'],
  bank_capital_to_assets: [0.02, 0.4, 'Between 2% and 40% of assets'],
  company_cash: [0.02, 1.5, 'Between 2% and 150% of GDP'],
  dwellings_stock: [0.2, 4, 'Between a fifth of GDP and four times GDP'],
  dwellings_wear: [0.005, 0.08, 'Between 0.5% and 8% of the stock a year'],
};
const checked = new Set(checks.map((c) => c.split(',').slice(0, 2).join(',')));
for (const f of facts) {
  const [iso3, indicator, , value] = f.split(',');
  const [lo, hi, words] = RANGE[indicator];
  const v = Number(value);
  const estimated = f.includes(',estimated,');
  checks.push([iso3, indicator, '', 'range', '', '', '', v >= lo && v <= hi ? 'agrees' : 'differs_open', ME, today, q(words + (f.includes('m_bank_loans_companies_credit') ? '; worked out with the part of other countries, so no second source' : estimated ? '; filled by the median of other countries, so no second source' : checked.has(iso3 + ',' + indicator) ? '' : '; no second source for this country')), ''].join(','));
}

const sources = [
  ['ecb_mir_companies', 'MFI interest rate statistics (MIR): cost of borrowing for corporations', 'European Central Bank', 'https://data.ecb.europa.eu/data/datasets/MIR', today, 'ECB reuse: free with the source named'],
  ['ecb_bsi_companies', 'Balance sheet items of banks (BSI): loans to non-financial corporations', 'European Central Bank', 'https://data.ecb.europa.eu/data/datasets/BSI', today, 'ECB reuse: free with the source named'],
  ['wb_lending_rate', 'World Development Indicators: lending interest rate (%), FR.INR.LEND', 'World Bank', 'https://data.worldbank.org/indicator/FR.INR.LEND', today, 'CC BY 4.0'],
  ['wb_gfdd_capital', 'Global Financial Development Database: bank regulatory capital to risk-weighted assets (%), GFDD.SI.05', 'World Bank', 'https://api.worldbank.org/v2/indicator/GFDD.SI.05', today, 'CC BY 4.0'],
  ['wb_bank_capital', 'World Development Indicators: bank capital to assets ratio (%), FB.BNK.CAPA.ZS', 'World Bank', 'https://data.worldbank.org/indicator/FB.BNK.CAPA.ZS', today, 'CC BY 4.0'],
  ['oecd_fin_bs', 'Financial balance sheets by sector, non-consolidated (Table 720R), non-financial corporations', 'OECD', 'https://data-explorer.oecd.org/', today, 'OECD terms: free reuse with the source named'],
  ['wb_bank_credit', 'World Development Indicators: domestic credit to private sector by banks (% of GDP), FD.AST.PRVT.GD.ZS, from statistics of the IMF', 'World Bank', 'https://data.worldbank.org/indicator/FD.AST.PRVT.GD.ZS', today, 'CC BY 4.0'],
  ['wb_gdp_lcu', 'World Development Indicators: GDP in current local currency, NY.GDP.MKTP.CN', 'World Bank', 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CN', today, 'CC BY 4.0'],
  ['eurostat_fin_accounts', 'Financial balance sheets of non-financial corporations (nasa_10_f_bs): currency and deposits (F2), loans (F4)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/nasa_10_f_bs/default/table', today, 'Eurostat reuse policy: free with attribution'],
  ['eurostat_nfa_dwellings', 'Balance sheets for non-financial assets (nama_10_nfa_bs) and capital stocks by industry and asset (nama_10_nfa_st)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_nfa_bs/default/table', today, 'Eurostat reuse policy: free with attribution'],
];
const methods = [
  ['m_lending_rate_mean', 'Rate on new loans to companies', 'The mean of the twelve months of 2025 of the rate euro-area banks charge companies on new loans, as the ECB publishes it for each country.', 'r = mean of the monthly rates', 'lending_rate_companies'],
  ['m_bank_loans_companies_ecb', 'Bank loans to companies against GDP', 'What companies outside finance owe to banks at the end of 2025 (the United Kingdom: 2021), as the central bank or the office of statistics publishes it, divided by the GDP of the year.', 'L / GDP', 'bank_loans_companies'],
  ['m_bank_loans_companies_part', 'Bank loans to companies, elsewhere in Europe', 'All loans that companies outside finance owe, from the financial accounts, times the part of them that banks hold in the middle euro country. The rest is owed to other companies, to lenders abroad and to finance other than banks.', 'L_bank / GDP = L_all / GDP x median over euro countries of (L_bank / L_all)', 'bank_loans_companies'],
  ['m_bank_loans_companies_credit', 'Bank loans to companies, from all that banks lend', 'The World Bank publishes how much banks lend to people and companies together. We take the part of it that companies owe in the middle one of the ' + parts.length + ' countries that publish it: ' + Math.round(companyPart * 100) + '%. It runs from ' + Math.round(Math.min(...parts) * 100) + '% to ' + Math.round(Math.max(...parts) * 100) + '% there. All of them are European, so the guess is weaker elsewhere: in Brazil, whose own figure we quote, it would come out about one and a half times too high. Bonds and loans from abroad are not in it.', 'L_companies / GDP = credit of banks / GDP x median of (L_companies / credit of banks)', 'bank_loans_companies'],
  ['m_company_cash', 'Cash of companies against GDP', 'The currency and deposits that companies outside finance hold at the end of the year, divided by GDP of that year. It is the cash a company can spend before it must borrow or stop paying.', 'C / GDP', 'company_cash'],
  ['m_dwellings_stock', 'Homes as years of GDP', 'What all dwellings are worth after wear, without the land, divided by GDP of the same year, both in current prices.', 'H / GDP', 'dwellings_stock'],
  ['m_dwellings_wear', 'How fast homes wear out', 'Each year, what was built in new homes and repairs less how much the stock of homes grew, as a share of the stock at the start of the year, all in prices of 2015; the mean of the years since 2011.', 'delta = mean of (I_t - (K_t - K_{t-1})) / K_{t-1}', 'dwellings_wear'],
  ['m_banks_fill', 'Countries without a figure', 'The median of the countries in the same income group that have one. If fewer than three have one, the median of all.', 'median', 'lending_rate_companies|bank_loans_companies|dwellings_stock|dwellings_wear|bank_capital_to_risk_assets|bank_capital_to_assets|company_cash'],
];
const head = 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note';
writeFileSync('data/facts/labour_banks.csv', head + '\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/labour_banks.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year\n' + checks.join('\n') + '\n');
writeFileSync('data/sources/labour_banks.csv', 'source_id,title,publisher,url,accessed,licence\n' + sources.map((s) => s.map(q).join(',')).join('\n') + '\n');
writeFileSync('data/methods/labour_banks.csv', 'method_id,title,explanation,formula,inputs\n' + methods.map((m) => m.map(q).join(',')).join('\n') + '\n');
const count = (ind, quality) => facts.filter((f) => f.split(',')[1] === ind && f.includes(',' + quality + ',')).length;
for (const ind of ['company_cash', 'lending_rate_companies', 'bank_loans_companies', 'bank_capital_to_risk_assets', 'bank_capital_to_assets', 'dwellings_stock', 'dwellings_wear']) {
  console.log(ind, 'measured', count(ind, 'measured'), 'estimated', count(ind, 'estimated'));
}
for (const iso3 of ['USA', 'DEU', 'GRC', 'ESP', 'IRL', 'IND', 'BRA', 'NOR', 'ROU']) {
  console.log(iso3, facts.filter((f) => f.startsWith(iso3 + ',')).map((f) => f.split(',').slice(1, 4).join(' ').replace(' ,', ' ')).join(' | '));
}
await save();

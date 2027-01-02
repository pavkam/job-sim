// What banks lend for a home, how homes are sold, and the yearly tax on homes.
//   home_loan_to_price: loan over price for a usual new home loan. home_loan_years: its length. home_cash_share: homes bought without a loan.
//   homes_sold_share: homes sold in a year. home_sale_months: from the claim in court until the home is taken back.
//   home_tax_gdp: yearly tax on homes.// FHFA, Eurostat, MLIT Japan, Ministry of Justice, OECD, BEA. Only publishers whose terms allow their numbers to be passed on.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed. A sentence that is no longer in its source stops the script.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { parseLine, toCsv } from './lib/csv.mjs';
import { donors, median } from './lib/fill.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';
import { housingRelease } from '../sources/housing.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

// One verified BEA release supplies both tax ratios and upkeep.
const usa = housingRelease();
const RAW = 'data/raw/home_lending';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const FILES = {
  moj: ['foreclosure/moj.html', 'https://www.gov.uk/government/statistics/mortgage-and-landlord-possession-statistics-april-to-june-2026/mortgage-and-landlord-possession-statistics-april-to-june-2026'],
  nmdb: ['usa/new_nat.zip', 'https://www.fhfa.gov/document/d/nmdb/nmdb-new-mortgage-statistics-national-census-areas-annual.zip'],
  sales: ['estat/hsna.json', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/prc_hpi_hsna?lang=EN&unit=NR&purchase=TOTAL'],
  homes: ['estat/dw21.json', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/cens_21dwop_r3?lang=EN&geoLevel=country&housing=DW&y_const=TOTAL'],
  acpr: ['national/fra.pdf', 'https://acpr.banque-france.fr/system/files/2026-07/202607_AS183_Financement_habitat_2025.pdf'],
  banca_italia: ['national/ita.html', 'https://www.bancaditalia.it/pubblicazioni/economie-regionali/2026/2026-0021/index.html'],
  banco_portugal: ['national/prt.pdf', 'https://www.bportugal.pt/sites/default/files/documents/2025-05/acompanhamento_recomendacao_macroprudencial_2025_en.pdf'],
  banka_slovenije: ['national/svn.html', 'https://www.bsi.si/en/media/posts/banka-slovenije-s-measures-mean-that-credit-standards-remain-adequate-despite-the-many-external-risks-and-shocks'],
  banka_slovenije_2026: ['national/svn2026.html', 'https://www.bsi.si/en/publications/p/financial-stability-review-october-2026'],
  latvijas_banka: ['national/lva.pdf', 'https://datnes.latvijasbanka.lv/fsp/FSP_2026_EN.pdf'],
  suomen_pankki: ['national/fin.html', 'https://www.suomenpankki.fi/en/statistics/statistical-news/mfi-balance-sheet/2026/housing-loan-maturities-have-lengthened/'],
  ine: ['national/esp.html', 'https://www.ine.es/dyngs/Prensa/H1225.htm'],
  irl_means: ['national/irl_means.csv', 'https://opendata.centralbank.ie/dataset/19a3f8f6-d20d-421f-8818-591780225567/resource/27faa93b-5c22-49ab-886b-50a911139da8/download/meanloancharacteristics.csv'],
  irl_loans: ['national/irl_loans.csv', 'https://opendata.centralbank.ie/dataset/19a3f8f6-d20d-421f-8818-591780225567/resource/0c86bb22-83c4-47ee-973e-07736b36a021/download/newmortgagelendingoverview.csv'],
  mlit: ['jpn/rep3.pdf', 'https://www.mlit.go.jp/report/press/content/002012180.pdf'],
  revenue: ['tax/rev.csv', 'https://sdmx.oecd.org/public/rest/data/OECD.CTP.TPS,DSD_REV_COMP_GLOBAL@DF_RSGLOBAL,/..S13.T_4100+T_4110+T_4120._T.XDC+PT_B1GQ.A?dimensionAtObservation=AllDimensions&startPeriod=2020&endPeriod=2025'],
};
const path = (id) => {
  const [name, url] = FILES[id];
  const at = RAW + '/' + name;
  if (url === undefined) {
    if (!existsSync(at)) {
      throw new Error('Save ' + at + ' by hand first: see the note at its name.');
    }
  } else if (process.env.RESUME !== '1' || !existsSync(at)) {
    mkdirSync(at.slice(0, at.lastIndexOf('/')), { recursive: true });
    const accept = id === 'revenue' ? ['-H', 'Accept: application/vnd.sdmx.data+csv; charset=utf-8; version=2.0; labels=both'] : [];
    curl(['-s', '-f', '-L', '--compressed', '-m', '300', '-A', UA, ...accept, '-o', at, url]);
  }
  return at;
};
const text = {};
for (const id of ['mlit', 'acpr', 'banco_portugal', 'latvijas_banka']) {
  text[id] = pdfText(path(id));
}
for (const id of ['moj', 'banca_italia', 'banka_slovenije', 'banka_slovenije_2026', 'suomen_pankki', 'ine']) {
  text[id] = readFileSync(path(id), 'utf8').replace(/\\u003c.*?\\u003e|<[^>]*>/g, ' ').replaceAll('&ntilde;', 'ñ').replaceAll('&nbsp;', ' ');
}
const meta = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, { region: c.region, income: c.income_level }]));

const facts = [];
const checks = [];
const sig = (x) => Number(x.toPrecision(4));
const UNIT = { home_loan_years: 'years', home_sale_months: 'months', home_tax_gdp: 'share_of_gdp' };
const put = (iso3, indicator, value, year, source_id, locator, quality, method_id, note, check) => {
  facts.push({ iso3, indicator, category: '', value: sig(value), unit: UNIT[indicator] ?? 'share', year, source_id, locator, quality, method_id, note });
  checks.push({ iso3, indicator, category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: 'proofs', checked_on: READ, note: 'No second source was found.', second_year: '', ...check });
};

// United States, from the statistics of new loans to buy a home
const nmdb = new Map(execFileSync('unzip', ['-p', path('nmdb')], { maxBuffer: 1 << 28 }).toString().trim().split('\n').map(parseLine).filter((r) => r[2] === 'National' && r[5] === 'All Mortgages (Home Purchase)' && r[7] === '2025').map((r) => [r[11], Number(r[12])]));
const FHFA = 'New residential mortgage statistics, national, annual, All Mortgages (Home Purchase), 2025, ';
put('USA', 'home_loan_to_price', nmdb.get('AVE_LTV') / 100, 2025, 'fhfa_nmdb', FHFA + 'AVE_LTV', 'measured', '', 'First loan only.');
put('USA', 'home_loan_years', nmdb.get('AVE_TERM'), 2025, 'fhfa_nmdb', FHFA + 'AVE_TERM', 'measured', '', '');

// Japan: a survey of households by kind of home. We take the middle one of the five kinds.
quoteFrom(text.mlit, 'JPN', '分譲戸建住宅と分譲集合住宅取得世帯がそれぞれ 66.8%、55.9%。既存（中古）戸建住宅と既存（中古）集合住宅取得世帯がそれぞれ 48.6%、49.5%');
quoteFrom(text.mlit, 'JPN', '住宅ローンがある世帯の割合は、注文住宅取得世帯が 74.1%');
quoteFrom(text.mlit, 'JPN', '34.4 35.7 34.2 32.4 29.0 28.5 7.8');
put('JPN', 'home_loan_years', median([34.4, 34.2, 32.4, 29, 28.5]), 2025, 'mlit_housing_survey', 'Report for fiscal 2025, section 2.4.3 (4), length of loans', 'estimated', 'm_home_loan_middle', 'The middle one of five averages, from 28.5 years for used flats to 34.4 for homes built to order. Those built to order are of the whole country, the others of the three largest city regions. It is the length of home loans and says nothing about their size.');

// Home loans, read by hand from the central bank, supervisor or statistics office of each country: one or two figures each.
// An array is a set of groups with their weights. [country, indicator, value, year, page, the words, note]
const NATIONAL = [
  ['FRA', 'home_loan_to_price', 0.799, 2025, 'acpr', 'LTV moyenne 77,7% 79,9%', 'Of new loans, when they were granted.'],
  ['FRA', 'home_loan_years', 22.41, 2025, 'acpr', 'Durée moyenne 22,25 ans 22,41 ans', 'Of new loans, when they were granted.'],
  ['ITA', 'home_loan_to_price', 0.7, 2025, 'banca_italia', 'prossimo al 70 per cento', 'The bank says close to 70%.'],
  ['ITA', 'home_loan_years', 25, 2025, 'banca_italia', 'tornando su valori di poco inferiori ai 25 anni', 'The bank says a little less than 25 years.'],
  ['PRT', 'home_loan_to_price', 0.69, 2024, 'banco_portugal', 'The weighted average LTV ratio stabilised at 69%', 'All of 2024, homes to live in. Divided by the price or the appraisal, whichever is lower.'],
  ['PRT', 'home_loan_years', 31, 2024, 'banco_portugal', 'the weighted average maturity of new credit for house purchase stood at 31 years', 'December 2024, all new loans to buy a home. Larger loans weigh more.'],
  ['SVN', 'home_loan_to_price', 0.63, 2026, 'banka_slovenije_2026', 'The average LTV for loans for primary residences stood at approximately 63% in the second quarter of 2026', 'Homes to live in, April to June 2026 alone. It was about 67% at the end of 2024 and 65% in the spring of 2025. For second homes it is 54%.'],
  ['SVN', 'home_loan_years', 18, 2024, 'banka_slovenije', 'The average maturity of housing loans hovers around the 18-year mark', 'The bank says around 18 years, for all housing loans. Not only for homes to live in.'],
  ['LVA', 'home_loan_to_price', 0.799, 2025, 'latvijas_banka', 'In 2025, the average LTV value for new housing loans was 79.9%', ''],
  ['LVA', 'home_loan_years', 21.9, 2025, 'latvijas_banka', 'In 2025, the average maturity of new housing loans was 21.9 years', ''],
  ['FIN', 'home_loan_years', 23 + 4 / 12, 2026, 'suomen_pankki', 'for owner-occupied housing was 23 years and 4 months', 'February 2026, homes to live in.'],
  ['ESP', 'home_loan_years', 25, 2025, 'ine', 'y el plazo medio de 25 años', 'December 2025, in whole years. In October it was 26.'],
];
const NATIONAL_SOURCES = {
  acpr: ['acpr_home_loans_2025', 'Table of key figures'],
  banca_italia: ['banca_italia_credit_2026', 'Summary of the page'],
  banco_portugal: ['banco_portugal_loans_2025', 'Executive summary'],
  banka_slovenije: ['banka_slovenije_loans_2025', 'Text of the page'],
  banka_slovenije_2026: ['banka_slovenije_stability_2026', 'Chapter 5, text on table 5.2'],
  latvijas_banka: ['latvijas_banka_stability_2026', 'Chapter 4'],
  suomen_pankki: ['suomen_pankki_maturities_2026', 'Text of the release'],
  ine: ['ine_mortgages_2025_12', 'Text of the press release'],
};
for (const [iso3, indicator, value, year, page, words, note] of NATIONAL) {
  quoteFrom(text[page], iso3, words);
  put(iso3, indicator, value, year, NATIONAL_SOURCES[page][0], NATIONAL_SOURCES[page][1] + ': "' + words + '"', 'measured', '', note);
}
// Ireland gives first buyers and those who buy again. We weigh them by their loans.
const irish = (id, year, words, code) => {
  const rows = readFileSync(path(id), 'utf8').split(/\r?\n/).map(parseLine).filter((r) => r[0] === year && r[1] === words && (code === undefined || r[2] === code));
  if (rows.length !== 1) {
    throw new Error('Ireland: ' + rows.length + ' rows of ' + words);
  }
  return Number(rows[0].at(-1));
};
const irishLoans = readFileSync(path('irl_loans'), 'utf8').split(/\r?\n/).map(parseLine).filter((r) => r[0] === '2025' && r[2] === 'Number of Loans');
const loansOf = (kind) => Number(irishLoans.find((r) => r[1] === kind + ' Lending').at(-1));
const [first, again] = [loansOf('FTB'), loansOf('SSB')];
for (const [indicator, words, unit] of [['home_loan_to_price', 'Average Loan-to-Value', 100], ['home_loan_years', 'Average Loan Term', 1]]) {
  const [a, b] = [irish('irl_means', '2025', words, 'FTB'), irish('irl_means', '2025', words, 'SSB')];
  put('IRL', indicator, (first * a + again * b) / (first + again) / unit, 2025, 'central_bank_ireland_loans', 'New Mortgage Lending Statistics 2025, ' + words + ': first buyers ' + a + ' (' + first + ' loans), buying again ' + b + ' (' + again + ' loans)', 'measured', 'm_home_loan_groups', 'Loans for homes to let are not in it.');
}

// Homes sold in a year, over all homes at the census of 2021. Both from Eurostat.
const ISO2 = { BE: 'BEL', BG: 'BGR', DK: 'DNK', IE: 'IRL', ES: 'ESP', FR: 'FRA', HR: 'HRV', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', SI: 'SVN', FI: 'FIN', NO: 'NOR' };
/** Reads a table of Eurostat in which only the country and the year have more than one entry. */
const eurostat = (id) => {
  const table = JSON.parse(readFileSync(path(id), 'utf8'));
  if (table.id.some((d, i) => d !== 'geo' && d !== 'time' && table.size[i] !== 1) || table.id.indexOf('geo') > table.id.indexOf('time')) {
    throw new Error('Eurostat changed the shape of ' + id);
  }
  const { geo, time } = table.dimension;
  const years = Object.keys(time.category.index);
  return (country, year) => table.value[geo.category.index[country] * years.length + time.category.index[year]];
};
const soldIn = eurostat('sales');
const homesIn = eurostat('homes');
for (const [code, iso3] of Object.entries(ISO2)) {
  const year = ['2025', '2024', '2023', '2022'].find((y) => soldIn(code, y) > 0);
  const homes = homesIn(code, '2021');
  if (year && homes) {
    put(iso3, 'homes_sold_share', soldIn(code, year) / homes, Number(year), 'eurostat_house_sales', 'prc_hpi_hsna, all homes, number, ' + year + ' (' + soldIn(code, year) + '), over cens_21dwop_r3, conventional dwellings, 2021 (' + homes + ')', 'measured', 'm_homes_sold', 'Only homes that households bought.');
  }
}

// Homes bought without a loan
put('JPN', 'home_cash_share', 1 - median([0.741, 0.668, 0.559, 0.486, 0.495]), 2025, 'mlit_housing_survey', 'Report for fiscal 2025, section 2.4.3 (1), households with a home loan', 'estimated', 'm_home_loan_middle', 'The middle one of five kinds of home: built to order in the whole country, and new and used houses and flats in the three largest city regions. Buyers who gave no answer, 7% to 29% of them, count as without a loan, so it is too high. Of those who answered, 14% to 33% had none.');

// Months to the forced sale
quoteFrom(text.moj, 'GBR', 'to 49.1 weeks, up from 42.9 weeks in the same period in 2025');
put('GBR', 'home_sale_months', (49.1 * 7) / (365.25 / 12), 2026, 'moj_possession_2026', 'Median time from claim to mortgage repossession, April to June 2026, 49.1 weeks', 'measured', 'm_home_sale_months', 'England and Wales, the middle case of April to June 2026, from the claim up to the day the home is taken back. The missed payments before the claim and the sale after it are not in it. From July to September it was 52.0 weeks, 11.96 months.');

// The yearly tax on homes over GDP
const rev = readFileSync(path('revenue'), 'utf8').trim().split('\n').map(parseLine);
const head = rev[0].map((x) => x.split(':')[0]);
const cell = (r, n) => (r[head.indexOf(n)] ?? '').split(':')[0];
const tax = new Map(rev.slice(1).filter((r) => cell(r, 'UNIT_MEASURE') === 'PT_B1GQ' && Number(cell(r, 'OBS_VALUE')) > 0).map((r) => [[cell(r, 'REF_AREA'), cell(r, 'STANDARD_REVENUE'), cell(r, 'TIME_PERIOD')].join('|'), Number(cell(r, 'OBS_VALUE')) / 100]));
const YEARS = ['2025', '2024', '2023', '2022', '2021', '2020'];
const latest = (iso3, code) => YEARS.map((y) => ({ y, v: tax.get([iso3, code, y].join('|')) })).find((x) => x.v);
const places = [...new Set([...tax.keys()].map((k) => k.split('|')[0]))].filter((c) => meta.has(c) && c !== 'USA').sort();
const split = new Map();
for (const iso3 of places) {
  const h = latest(iso3, 'T_4110');
  const all = h && tax.get([iso3, 'T_4100', h.y].join('|'));
  if (all) {
    split.set(iso3, h.v / all);
  }
}
const half = median([...split.values()]);
for (const iso3 of places) {
  const h = latest(iso3, 'T_4110');
  const all = latest(iso3, 'T_4100');
  if (h) {
    put(iso3, 'home_tax_gdp', h.v, h.y, 'oecd_revenue_homes', 'Revenue Statistics, 4110 recurrent taxes on immovable property, households, share of GDP, ' + h.y, 'measured', '', '');
  } else if (all) {
    put(iso3, 'home_tax_gdp', all.v * half, all.y, 'oecd_revenue_homes', 'Revenue Statistics, 4100 recurrent taxes on immovable property, share of GDP, ' + all.y, 'estimated', 'm_home_tax_gdp', 'The country reports only the tax of all owners, firms too. We gave homes ' + Math.round(100 * half) + '% of it, the middle share of ' + split.size + ' countries that report both.');
  }
}
put('USA', 'home_tax_gdp', usa.home_tax_gdp, usa.year, 'bea_housing_sector', 'Table 7.4.5, line 15, taxes on production and imports of the housing sector, over GDP (table 1.1.5, line 1), 2025', 'measured', '', 'All taxes on housing, nearly all of them property tax.');

// Gaps, for the countries where we know what homes earn and cost
const FILL = { home_loan_to_price: 'loan', home_loan_years: 'length', home_cash_share: 'share', homes_sold_share: 'share', home_sale_months: 'time', home_tax_gdp: 'tax' };
// Laws and habits differ too much to guess from fewer countries than this.
const ENOUGH = 10;
// What a reader has to know of the numbers that the middle is from.
const WITH_IT = {
  home_loan_years: ' Ten countries have a number, the fewest that we fill from: nine published ones and an estimate of ours for Japan.',
  homes_sold_share: ' Homes sold in 2025, over homes counted in 2021.',
};
const wanted = [...new Set(readTable('data/facts/economy_home_costs.csv').map((r) => r.iso3))].sort();
for (const indicator of Object.keys(FILL)) {
  const known = new Map(facts.filter((f) => f.indicator === indicator).map((f) => [f.iso3, f.value]));
  for (const iso3 of known.size < ENOUGH ? [] : wanted.filter((c) => !known.has(c))) {
    const d = donors(iso3, known, meta);
    const from = facts.find((f) => f.indicator === indicator && f.iso3 === d.d[0].c);
    put(iso3, indicator, median(d.d.map((x) => x.v)), Math.max(...facts.filter((f) => f.indicator === indicator && d.d.some((x) => x.c === f.iso3)).map((f) => Number(f.year))), from.source_id, 'median of ' + d.d.map((x) => x.c).join(' '), 'estimated', 'm_home_lending_median', 'Nothing was found for this country. We took the middle value of ' + d.d.length + ' countries (' + d.label + ').' + (WITH_IT[indicator] ?? ''));
  }
}

const out = (kind, header, list) => writeFileSync('data/' + kind + '/economy_home_lending.csv', toCsv(header, list));
out('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
out('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'], checks);
const S = (source_id, title, publisher, url, licence) => ({ source_id, title, publisher, url, accessed: READ, licence });
out('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  S('fhfa_nmdb', 'National Mortgage Database, new residential mortgage statistics', 'U.S. Federal Housing Finance Agency', 'https://www.fhfa.gov/data/nmdb', 'Public domain (work of the US government)'),
  S('eurostat_house_sales', 'House sales, number and index, annual data (prc_hpi_hsna), and dwellings at the census of 2021 (cens_21dwop_r3)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/prc_hpi_hsna/default/table', 'Eurostat copyright notice, free re-use with the source named'),
  S('mlit_housing_survey', 'Housing market trend survey, fiscal 2025 (in Japanese)', 'Ministry of Land, Infrastructure, Transport and Tourism, Japan', FILES.mlit[1], 'quoted for figures; Public Data License 1.0 of Japan, changed by us'),
  S('acpr_home_loans_2025', 'Le financement de l’habitat en 2025, Analyses et synthèses 183 (in French)', 'Autorité de contrôle prudentiel et de résolution, France', FILES.acpr[1], 'quoted for two figures; the legal page of the site says nothing about reuse'),
  S('banca_italia_credit_2026', 'La domanda e l’offerta di credito a livello territoriale, July 2026 (in Italian)', "Banca d'Italia", FILES.banca_italia[1], 'quoted for figures; free to use with the source named and changes said'),
  S('banco_portugal_loans_2025', 'Macroprudential measures in Portugal, progress report, March 2025', 'Banco de Portugal', FILES.banco_portugal[1], 'quoted for two figures; the page with its terms does not open for programs, so we have not read them'),
  S('banka_slovenije_loans_2025', 'Banka Slovenije’s measures mean that credit standards remain adequate', 'Banka Slovenije', FILES.banka_slovenije[1], 'quoted for figures; free to use with the source named and changes said'),
  S('banka_slovenije_stability_2026', 'Financial Stability Review, October 2026', 'Banka Slovenije', FILES.banka_slovenije_2026[1], 'quoted for figures; free to use with the source named and changes said'),
  S('latvijas_banka_stability_2026', 'Financial Stability Report 2026', 'Latvijas Banka', FILES.latvijas_banka[1], 'quoted for figures; may be reproduced with the source named'),
  S('suomen_pankki_maturities_2026', 'Housing loan maturities have lengthened, 27 March 2026', 'Bank of Finland', FILES.suomen_pankki[1], 'quoted for a single figure; limited use allowed with the source named'),
  S('ine_mortgages_2025_12', 'Estadística de Hipotecas, December 2025 (in Spanish)', 'Instituto Nacional de Estadística, Spain', FILES.ine[1], 'quoted for a single figure; CC BY 4.0'),
  S('central_bank_ireland_loans', 'New Mortgage Lending Statistics', 'Central Bank of Ireland', 'https://opendata.centralbank.ie/dataset/lti-ltv-distribution-share-of-loans', 'quoted for figures; CC BY 4.0, changed by us'),
  S('moj_possession_2026', 'Mortgage and landlord possession statistics, April to June 2026', 'Ministry of Justice, United Kingdom', FILES.moj[1], 'quoted for figures; Open Government Licence v3.0'),
]);
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_home_loan_middle', title: 'The middle of a published range', explanation: 'The source gives a range, or one number for each group of buyers or kind of home, and no average of all. We took the middle.', formula: 'value = middle of the published numbers', inputs: 'home_loan_to_price|home_loan_years|home_cash_share' },
  { method_id: 'm_home_loan_groups', title: 'The average of two groups of buyers', explanation: 'The source gives one average for people who buy their first home and one for those who buy again. We weighed each by its number of loans.', formula: 'value = (loans of first buyers * their average + loans of others * their average) / all these loans', inputs: 'home_loan_to_price|home_loan_years' },
  { method_id: 'm_homes_sold', title: 'Homes sold in a year', explanation: 'Homes that were sold in the year over all homes of the country at the census of 2021, empty ones too. Most sellers buy another home, so far fewer homes come free for good.', formula: 'share = homes sold in the year / all homes', inputs: 'homes_sold_share' },
  { method_id: 'm_home_sale_months', title: 'From the claim in court until the home is taken back', explanation: 'Half of the cases in which the home was taken back took longer than this, and half less. It counts from the claim in court, for all orders of the court, also those that were put off at first.\n\nWhat it is not\nIt leaves out the time from the first missed payment to the claim, and from the day the home is taken back to its sale. Most people who miss a payment never get that far. So no run takes it for the time to a forced sale.', formula: 'months = weeks * 7 / (365.25 / 12)', inputs: 'home_sale_months' },
  { method_id: 'm_home_tax_gdp', title: 'Tax on homes where only the tax of all owners is known', explanation: 'The country reports the yearly tax on land and buildings for all owners together, firms too. We gave homes the middle share of the countries that report both.', formula: 'tax on homes = tax of all owners * median(tax of households / tax of all owners)', inputs: 'home_tax_gdp' },
  { method_id: 'm_home_lending_median', title: 'Home loans and sales where nothing was found', explanation: 'We took the middle value of similar countries: the same region and income level, or the same income level if fewer than four of those have a number. Laws and habits differ much between countries, so this is rough.', formula: 'value = median(values of similar countries)', inputs: Object.keys(FILL).join('|') },
]);
const TEX = [
  ['m_home_loan_middle', 'x = \\operatorname{median}_{k}(x_k)', 'x_k: the ends of the range, or the number of each group'],
  ['m_home_loan_groups', 'x = \\dfrac{\\sum_k n_k\\, x_k}{\\sum_k n_k}', 'n_k: loans of the group | x_k: average of the group'],
  ['m_homes_sold', 's = \\dfrac{V}{H}', 'V: homes sold in the year | H: all homes'],
  ['m_home_sale_months', 'm = \\dfrac{12\\, d}{365.25}', 'd: days from the claim until the home is taken back, seven for each week'],
  ['m_home_tax_gdp', 't = T \\times \\operatorname{median}_{c}(T^{h}_c / T_c)', 'T: tax on land and buildings of all owners over GDP | T^h: the same of households | c: countries that report both'],
  ['m_home_lending_median', 'x = \\operatorname{median}_{c}(x_c)', 'c: similar countries that have a number'],
];
const quote = (s) => (/[",]/.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s);
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean);
const have = new Set(formulas.map((l) => l.split(',')[0]));
writeFileSync('data/formulas/methods.csv', [...formulas, ...TEX.filter((t) => !have.has(t[0])).map((t) => [...t.map(quote), '', ''].join(','))].join('\n') + '\n');
for (const i of Object.keys(FILL)) {
  console.log(i, facts.filter((f) => f.indicator === i).map((f) => f.iso3 + ' ' + f.value + (f.quality === 'estimated' ? '*' : '')).join(' '));
}
console.log('open', checks.filter((c) => c.result === 'differs_open').map((c) => c.iso3 + ' ' + c.indicator + ' ' + c.second_value).join(', '), '| share of homes in the tax', half, split.size);
await save();

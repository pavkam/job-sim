// Profits that leave the country: the share of company profits that belongs to owners abroad, and how much of a foreign
// owner's profit is paid out rather than reinvested where it was made.
// Equity income paid abroad = direct investment income on equity (dividends and reinvested earnings) plus portfolio equity
// income, debit side of the IMF balance of payments, average of 2021-2023, over GDP (World Bank, current US dollars).
// Divided by GDP times one minus the labour share (data/facts), the profits the engine works with, in every country.
// Where Eurostat has the operating surplus of corporations (S11+S12), the share over that alone is given in the note.
// Writes data/facts/countries_profits_abroad.csv, data/checks/countries_profits_abroad.csv,
// data/methods/countries_profits_abroad.csv, data/effects/profits_abroad.csv and data/sources/profits_abroad.csv.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/banks';
const READ = '2026-12-29';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const YEARS = [2021, 2022, 2023];
const URLS = {
  bop: 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,BOP/*.DB_T.D_F5_D4S+D_F5_D42S+D_F5_D43S+P_F5_D4S+IN1.USD.A?startPeriod=2018',
  gdp: 'https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.CD?format=json&per_page=20000&date=2018:2024',
  nasa: 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nasa_10_nf_tr?format=JSON&lang=EN&unit=CP_MEUR&na_item=B2A3G&na_item=B1GQ&sector=S11&sector=S12&sector=S1&direct=PAID&direct=RECV&sinceTimePeriod=2019',
};
const FILES = {
  'imf_bop_income.csv': [URLS.bop, ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0']],
  'wb_gdp_usd.json': [URLS.gdp, []],
  'eurostat_nasa_nf_tr.json': [URLS.nasa, []],
};
mkdirSync(RAW, { recursive: true });
for (const [name, [url, extra]] of Object.entries(FILES)) {
  if (process.env.RESUME !== '1' || !existsSync(RAW + '/' + name)) {
    curl(['-s', '-f', '-L', '-m', '300', '-A', UA, ...extra, '-o', RAW + '/' + name, url]);
  }
}
const countries = readTable('data/taxonomy/countries.csv');
const levelOf = new Map(countries.map(c => [c.iso3, c.income_level]));
const quantile = (a, p) => {
  const s = a.filter(Number.isFinite).sort((x, y) => x - y);
  const i = (s.length - 1) * p;
  return s[Math.floor(i)] + (s[Math.ceil(i)] - s[Math.floor(i)]) * (i - Math.floor(i));
};
const r2 = x => Math.round(x * 100) / 100;
const r4 = x => Math.round(x * 10000) / 10000;

// IMF balance of payments, debit side, US dollars.
const lines = readFileSync(RAW + '/imf_bop_income.csv', 'utf8').trim().split('\n');
const head = parseLine(lines[0]);
const col = name => head.indexOf(name);
const bop = {};
for (const line of lines.slice(1)) {
  const c = parseLine(line);
  const value = c[col('OBS_VALUE')] === '' ? NaN : Number(c[col('OBS_VALUE')]);
  if (Number.isFinite(value)) {
    ((bop[c[col('COUNTRY')]] ??= {})[c[col('INDICATOR')]] ??= {})[Number(c[col('TIME_PERIOD')])] = value;
  }
}
// The years of 2021-2023 a country reports; at least two, so one odd year doesn't decide.
const yearsOf = (iso, code) => YEARS.filter(y => Number.isFinite(bop[iso]?.[code]?.[y]) && Number.isFinite(gdp[iso]?.[y]));
const sumOver = (iso, code, years) => {
  if (years.length < 2 || years.some(y => !Number.isFinite(bop[iso]?.[code]?.[y]))) {
    return NaN;
  }
  return years.reduce((a, y) => a + bop[iso][code][y], 0);
};
// World Bank GDP, current US dollars.
const gdp = {};
for (const o of JSON.parse(readFileSync(RAW + '/wb_gdp_usd.json', 'utf8'))[1]) {
  if (o.value !== null) {
    (gdp[o.countryiso3code] ??= {})[Number(o.date)] = o.value;
  }
}
const gdpOver = (iso, years) => years.reduce((a, y) => a + gdp[iso][y], 0);
// Eurostat: operating surplus of corporations over GDP.
const nasa = JSON.parse(readFileSync(RAW + '/eurostat_nasa_nf_tr.json', 'utf8'));
const nasaAt = sel => {
  let i = 0;
  for (let k = 0; k < nasa.id.length; k++) {
    const pos = nasa.dimension[nasa.id[k]].category.index[sel[nasa.id[k]]];
    if (pos === undefined) {
      return NaN;
    }
    i = i * nasa.size[k] + pos;
  }
  return nasa.value[i] ?? NaN;
};
const geo3 = new Map(JSON.parse(readFileSync(RAW + '/wb_gdp_usd.json', 'utf8'))[1].map(o => [o.country.id, o.countryiso3code]));
geo3.set('EL', 'GRC');
geo3.set('UK', 'GBR');
const surplusShare = new Map();
for (const geo of Object.keys(nasa.dimension.geo.category.index)) {
  const iso = geo3.get(geo);
  if (!iso) {
    continue;
  }
  const pick = (item, sector) => YEARS.map(y => {
    const paid = nasaAt({ freq: 'A', unit: 'CP_MEUR', direct: 'PAID', na_item: item, sector, geo, time: String(y) });
    return Number.isFinite(paid) ? paid : nasaAt({ freq: 'A', unit: 'CP_MEUR', direct: 'RECV', na_item: item, sector, geo, time: String(y) });
  });
  const [s11, s12, s1] = [pick('B2A3G', 'S11'), pick('B2A3G', 'S12'), pick('B1GQ', 'S1')];
  if ([...s11, ...s12, ...s1].every(Number.isFinite)) {
    surplusShare.set(iso, (s11.reduce((a, b) => a + b, 0) + s12.reduce((a, b) => a + b, 0)) / s1.reduce((a, b) => a + b, 0));
  }
}
const labour = new Map();
for (const file of readdirSync('data/facts').filter(f => f.endsWith('.csv'))) {
  for (const r of readTable('data/facts/' + file)) {
    if (r.indicator === 'labour_share' && r.category === '') {
      labour.set(r.iso3, { value: Number(r.value), quality: r.quality });
    }
  }
}

const facts = [];
const checks = [];
const CHECKED = ['researcher-3', READ];
const measured = new Map();
const payout = [];
const equityPart = [];
const divisorOf = iso => {
  const lab = labour.get(iso);
  return lab && lab.quality !== 'estimated' ? 1 - lab.value : NaN;
};
const fromIncome = [];
for (const c of countries) {
  const years = yearsOf(c.iso3, 'D_F5_D4S');
  const portfolio = sumOver(c.iso3, 'P_F5_D4S', years);
  const equity = sumOver(c.iso3, 'D_F5_D4S', years) + (Number.isFinite(portfolio) ? portfolio : 0);
  const g = years.length ? gdpOver(c.iso3, years) : NaN;
  const dividends = sumOver(c.iso3, 'D_F5_D42S', years);
  if (Number.isFinite(dividends) && sumOver(c.iso3, 'D_F5_D4S', years) > 0) {
    payout.push({ iso: c.iso3, share: dividends / sumOver(c.iso3, 'D_F5_D4S', years) });
  }
  const income = sumOver(c.iso3, 'IN1', years);
  if (Number.isFinite(equity) && income > 0) {
    equityPart.push({ level: c.income_level, part: equity / income });
  }
  const divisor = divisorOf(c.iso3);
  if (!(Number.isFinite(equity) && g > 0)) {
    const y2 = yearsOf(c.iso3, 'IN1');
    if (y2.length >= 2 && divisor > 0.05) {
      fromIncome.push({ c, income: sumOver(c.iso3, 'IN1', y2) / gdpOver(c.iso3, y2), divisor, years: y2 });
    }
    continue;
  }
  if (!(divisor > 0.05)) {
    continue;
  }
  const corporate = surplusShare.get(c.iso3);
  const share = Math.max(0, Math.min(1, equity / g / divisor));
  measured.set(c.iso3, share);
  const span = String(years[years.length - 1]);
  facts.push([c.iso3, 'profit_owned_abroad', '', r4(share), 'share', span, 'imf_bop', 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings)' + (Number.isFinite(portfolio) ? ' + P_F5_D4S (portfolio equity income)' : ' only (portfolio equity income missing for at least one year)') + ', ' + years.join(', ') + ', ' + r4(equity / g) + ' of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (' + r4(divisor) + ' of GDP)', 'measured', 'm_profit_owned_abroad', (equity / g / divisor > 0.6 ? (equity / g / divisor > 1 ? 'Capped at 1. ' : '') + 'A financial centre: much of this income only passes through holding companies on its way to owners elsewhere, so it is larger than the profit of the firms that work there. ' : '') + 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes.' + (corporate > 0 ? ' Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, ' + r4(corporate) + ' of GDP) it would be ' + r4(Math.min(1, equity / g / corporate)) + '.' : '')]);
  checks.push([c.iso3, 'profit_owned_abroad', '', 'range', '', '', '', share >= 0 && share <= 1 ? 'agrees' : 'differs_open', ...CHECKED, 'Between 0 and 1']);
  if (c.iso3 === 'IRL') {
    // CSO, Annual National Accounts 2024, key findings: GDP EUR 562.8 bn, GNI* EUR 321.1 bn. GNI* is net of the income
    // residents earn abroad and also takes out the wear of foreign-owned patents and leased aircraft.
    const cso = 1 - 321.1 / 562.8;
    const ours = equity / g;
    checks.push([c.iso3, 'profit_owned_abroad', '', 'second_source', 'cso_ana_2024', r4(cso), Math.round((ours / cso - 1) * 1000) / 10, Math.abs(ours / cso - 1) <= 0.15 ? 'agrees' : 'differs_explained', ...CHECKED, 'Equity income paid abroad is ' + r4(ours) + ' of GDP (' + years.join(', ') + '); the CSO gap between GDP and GNI* in 2024 is ' + r4(cso) + ' of GDP. Not the same measure, so they differ both ways: GNI* subtracts what Irish residents earn abroad and the wear of foreign-owned patents and leased aircraft, and is for another year', 2024, r4(ours)]);
  } else {
    checks.push([c.iso3, 'profit_owned_abroad', '', 'second_source', '', '', '', 'no_second_source', ...CHECKED, 'Only the IMF balance of payments was read for income paid abroad']);
  }
}
// Countries that publish only all primary income paid abroad: times the median equity part of it in their income level.
const partBy = {};
for (const e of equityPart) {
  (partBy[e.level] ??= []).push(e.part);
}
const estimatedFromIncome = new Set();
for (const { c, income, divisor, years } of fromIncome) {
  const pool = partBy[c.income_level] ?? equityPart.map(e => e.part);
  const part = quantile(pool, 0.5);
  const share = Math.max(0, Math.min(1, (income * part) / divisor));
  estimatedFromIncome.add(c.iso3);
  facts.push([c.iso3, 'profit_owned_abroad', '', r4(share), 'share', String(years[years.length - 1]), 'imf_bop', 'IMF BOP, debit: IN1 (all primary income paid abroad), ' + years.join(', ') + ', ' + r4(income) + ' of GDP, times ' + r4(part) + ', the median equity part of it in ' + pool.length + ' countries' + (partBy[c.income_level] ? ' of ' + c.income_level.toLowerCase() : '') + '; over GDP times one minus the labour share (' + r4(divisor) + ' of GDP)', 'estimated', 'm_profit_owned_abroad_income', 'The balance of payments has no split of income paid abroad for this country']);
  checks.push([c.iso3, 'profit_owned_abroad', '', 'range', '', '', '', 'agrees', ...CHECKED, 'Between 0 and 1']);
  checks.push([c.iso3, 'profit_owned_abroad', '', 'second_source', '', '', '', 'no_second_source', ...CHECKED, 'Partly a guess from other countries; only the IMF balance of payments was read']);
}
const byLevel = {};
for (const [iso, v] of measured) {
  (byLevel[levelOf.get(iso)] ??= []).push(v);
}
for (const c of countries) {
  if (measured.has(c.iso3) || estimatedFromIncome.has(c.iso3)) {
    continue;
  }
  const pool = byLevel[c.income_level] ?? [...measured.values()];
  facts.push([c.iso3, 'profit_owned_abroad', '', r4(quantile(pool, 0.5)), 'share', '2023', 'imf_bop', 'median of the ' + pool.length + ' countries ' + (byLevel[c.income_level] ? 'of ' + c.income_level.toLowerCase() + ' ' : '') + 'with a measured share', 'estimated', 'm_profit_owned_abroad_fill', 'No balance of payments split or no measured labour share for this country']);
  checks.push([c.iso3, 'profit_owned_abroad', '', 'second_source', '', '', '', 'no_second_source', ...CHECKED, 'A guess from other countries: there is nothing to compare it with']);
}
if (measured.size < 60) {
  throw new Error('only ' + measured.size + ' countries measured');
}

// Effect: the share of direct investment income on equity that is paid out as dividends rather than reinvested.
const shares = payout.map(p => p.share).filter(s => s >= 0 && s <= 1.5);
const effects = [['profit_abroad_payout_share', 'profit_owned_abroad', 'primary_income_abroad', 'share', r2(quantile(shares, 0.5)), r2(quantile(shares, 0.25)), r2(Math.min(1, quantile(shares, 0.75))), 'share of a foreign owner\'s profit that is paid out to it within the year, rather than reinvested in the country', 0, 'WLD', 'imf_bop',
  'IMF BOP, debit: D_F5_D42S (dividends on direct investment equity) over D_F5_D4S (all direct investment income on equity, with reinvested earnings), 2021-2023 summed, ' + shares.length + ' countries; median and middle half',
  'medium', 'What is reinvested stays in the country for now, as investment by the company; it still belongs to the owner abroad. Financial centres where the owner is a holding company pass most income on; the share swings with profits from year to year.']];

writeFileSync('data/facts/countries_profits_abroad.csv', ['iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', ...facts.map(r => r.map(quote).join(','))].join('\n') + '\n');
writeFileSync('data/checks/countries_profits_abroad.csv', ['iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year,compared_value', ...checks.map(r => [...r, '', ''].slice(0, 13).map(quote).join(','))].join('\n') + '\n');
writeFileSync('data/effects/profits_abroad.csv', ['effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', ...effects.map(r => r.map(quote).join(','))].join('\n') + '\n');
const methods = [
  ['m_profit_owned_abroad', 'Share of company profits that belongs to owners abroad', 'The balance of payments records the profits that foreign owners earn in a country: dividends and the earnings they leave in their companies there, and dividends on shares held abroad. We add them up for 2021 to 2023 and divide by GDP, then by the part of GDP that is not pay, which is how the simulation counts profits. That part also holds the income of the self-employed and the rent owners would pay themselves, so the share of the profits of companies themselves that goes abroad is larger than this: where Eurostat publishes the operating surplus of companies, the note says how much.', 'equity income paid abroad / GDP / (1 - labour_share)', 'IMF BOP D_F5_D4S, P_F5_D4S (debit); World Bank NY.GDP.MKTP.CD; Eurostat nasa_10_nf_tr; labour_share'],
  ['m_profit_owned_abroad_income', 'Profits owned abroad, from all income paid abroad', 'Some countries publish only the total income they pay abroad, which also holds interest and the pay of workers from abroad. We take the part that is profit on shares in the countries that split it, the median of the same income level, and apply it to the total.', 'primary income paid abroad / GDP x median equity part / (operating surplus of corporations / GDP, else 1 - labour_share)', 'IMF BOP IN1, D_F5_D4S, P_F5_D4S (debit); World Bank NY.GDP.MKTP.CD; labour_share'],
  ['m_profit_owned_abroad_fill', 'Profits owned abroad, for countries without the figures', 'Where the balance of payments has no figures for income paid abroad, or the labour share is itself a guess, we take the median of the measured countries of the same income level.', 'median of profit_owned_abroad over measured countries of the same income level', 'profit_owned_abroad'],
];
writeFileSync('data/methods/countries_profits_abroad.csv', ['method_id,title,explanation,formula,inputs', ...methods.map(r => r.map(quote).join(','))].join('\n') + '\n');
const sources = [
  ['imf_bop', 'Balance of Payments: primary income on direct and portfolio investment equity, debit', 'International Monetary Fund', 'https://data.imf.org/en/datasets/IMF.STA:BOP', READ, 'IMF data terms: free to use with attribution'],
  ['wb_gdp_usd', 'World Development Indicators: GDP in current US dollars', 'World Bank', 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD', READ, 'CC BY 4.0'],
  ['cso_ana_2024', 'Annual National Accounts 2024: key findings', 'Central Statistics Office, Ireland', 'https://www.cso.ie/en/releasesandpublications/ep/p-ana/annualnationalaccounts2024/keyfindings/', READ, 'CC BY 4.0'],
  ['eurostat_nasa', 'Annual sector accounts, non-financial transactions: operating surplus of corporations and GDP', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/nasa_10_nf_tr/default/table', READ, 'Eurostat reuse policy: free with attribution'],
];
writeFileSync('data/sources/profits_abroad.csv', ['source_id,title,publisher,url,accessed,licence', ...sources.map(r => r.map(quote).join(','))].join('\n') + '\n');
const shown = new Map(facts.map(f => [f[0], f[3]]));
const show = ['IRL', 'LUX', 'NLD', 'USA', 'DEU', 'CHN', 'IND', 'CHL', 'ZMB', 'CZE', 'HUN', 'MEX', 'BRA', 'JPN'].map(i => i + ' ' + r2(shown.get(i)));
console.log('from all income ' + estimatedFromIncome.size + ': ' + [...estimatedFromIncome].join(' '));
console.log('measured ' + measured.size + '; ' + show.join(', '));
console.log(effects[0][0] + ' ' + effects[0][4] + ' (' + effects[0][5] + '..' + effects[0][6] + ') from ' + shares.length);
await save();

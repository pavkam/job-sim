// What the state itself invests a year, as a share of GDP: roads, offices, machines, software and arms. The engine takes the state's
// machines out of what companies invest, since the state builds by its budget and not by what it sells.
// Sources: the state's own accounts (OECD Table 12); elsewhere all investment less private investment (World Bank); elsewhere the
// median of similar countries (m_fill_median), marked estimated. Run: node scripts/data/labour_state_investment.mjs (RESUME=1 reuses data/raw)
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { donors, median } from './lib/fill.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/state_investment';
const today = '2026-12-30';
const ID = 'state_investment_share_gdp';
const WB = 'https://api.worldbank.org/v2/country/all/indicator/';
const FILES = {
  'oecd.csv':
    'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASEC10@DF_TABLE12_EXP,/A..S13...P51G.......?startPeriod=2015&dimensionAtObservation=AllDimensions',
  'gdp.json': WB + 'NY.GDP.MKTP.CN?format=json&per_page=20000&date=2010:2025',
  'private.json': WB + 'NE.GDI.FPRV.ZS?format=json&per_page=20000&date=2010:2025',
  'all.json': WB + 'NE.GDI.FTOT.ZS?format=json&per_page=20000&date=2010:2025',
};
mkdirSync(RAW, { recursive: true });
for (const [name, url] of Object.entries(FILES)) {
  if (!process.env.RESUME || !existsSync(RAW + '/' + name)) {
    const accept = name.endsWith('.csv') ? ['-H', 'Accept: application/vnd.sdmx.data+csv; charset=utf-8'] : [];
    curl(['-sSL', '--fail', '--retry', '3', '-A', 'Mozilla/5.0', ...accept, '-o', RAW + '/' + name, url]);
  }
}
const write = (path, head, rows) =>
  writeFileSync(path, [head, ...rows.map((r) => r.map(quote).join(','))].join('\n') + '\n');
/** iso3 -> year -> value */
function bank(name) {
  const by = new Map();
  for (const { countryiso3code: iso3, date, value } of JSON.parse(readFileSync(RAW + '/' + name, 'utf8'))[1]) {
    if (value !== null) {
      by.set(iso3, (by.get(iso3) ?? new Map()).set(Number(date), value));
    }
  }
  return by;
}
// The world counts as a country here: it gets the median of all.
const countries = readTable('data/taxonomy/countries.csv').filter(
  ({ iso3, income_level: level }) => level !== '' || iso3 === 'WLD',
);
const meta = new Map(countries.map((c) => [c.iso3, { region: c.region, income: c.income_level }]));
const gdp = bank('gdp.json');
const own = bank('private.json');
const all = bank('all.json');
const latest = (years) => Math.max(...years);

const accounts = new Map();
for (const r of readTable(RAW + '/oecd.csv')) {
  const year = Number(r.TIME_PERIOD);
  const whole = gdp.get(r.REF_AREA)?.get(year);
  if (whole && year > (accounts.get(r.REF_AREA)?.year ?? 0)) {
    accounts.set(r.REF_AREA, { year, value: (Number(r.OBS_VALUE) * 10 ** Number(r.UNIT_MULT)) / whole });
  }
}
const rest = new Map();
for (const [iso3, years] of own) {
  const both = [...years.keys()].filter((y) => all.get(iso3)?.has(y));
  if (both.length > 0) {
    const year = latest(both);
    rest.set(iso3, { year, value: (all.get(iso3).get(year) - years.get(year)) / 100 });
  }
}
const round = (v) => Number(v.toFixed(5));
const facts = [];
const checks = [];
const check = (iso3, kind, source, second, value, result, note) =>
  checks.push([iso3, ID, '', kind, source, second === undefined ? '' : round(second), second === undefined ? '' : (100 * (second / value - 1)).toFixed(1), result, 'researcher-1', today, note]);
const known = new Map();
for (const { iso3 } of countries) {
  const a = accounts.get(iso3);
  const b = rest.get(iso3);
  // Older than 2015, or nothing left for the state: not used.
  const usable = b && b.year >= 2015 && b.value > 0;
  const got = a ?? (usable ? b : undefined);
  if (!got) {
    continue;
  }
  const value = round(got.value);
  known.set(iso3, value);
  facts.push(
    a
      ? [iso3, ID, '', value, 'share_of_gdp', a.year, 'oecd_government_accounts', 'OECD DSD_NASEC10@DF_TABLE12_EXP, ' + iso3 + ', S13, P51G, current prices, ' + a.year + ', over GDP in national currency (World Bank NY.GDP.MKTP.CN)', 'measured', 'm_state_investment', 'All that general government invests: buildings, roads, machines, software and arms']
      : [iso3, ID, '', value, 'share_of_gdp', b.year, 'wb_investment_by_owner', 'World Bank NE.GDI.FTOT.ZS less NE.GDI.FPRV.ZS, ' + iso3 + ', ' + b.year, 'measured', 'm_state_investment', 'All investment less private investment; companies that the state owns may be counted with the state here'],
  );
  check(iso3, 'range', '', undefined, value, value > 0 && value < 0.2 ? 'agrees' : 'differs_open', 'Between 0 and 20% of GDP');
  if (a && usable) {
    const far = Math.abs(b.value / a.value - 1) > 0.15;
    check(iso3, 'second_source', 'wb_investment_by_owner', b.value, value, far ? 'differs_explained' : 'agrees', far ? 'All investment less private investment, ' + b.year + ': some offices count companies that the state owns as public' : 'All investment less private investment, ' + b.year);
  } else {
    check(iso3, 'second_source', '', undefined, value, 'no_second_source', a ? 'The World Bank has no private investment for it' : 'Not in the OECD table of government accounts');
  }
}
for (const { iso3 } of countries) {
  if (known.has(iso3)) {
    continue;
  }
  const { d, label } = donors(iso3, known, meta);
  const value = round(median(d.map(({ v }) => v)));
  facts.push([iso3, ID, '', value, 'share_of_gdp', 2024, 'oecd_government_accounts', 'Median of ' + d.length + ' countries: ' + label, 'estimated', 'm_fill_median', 'No figure of its own']);
  check(iso3, 'range', '', undefined, value, value > 0 && value < 0.2 ? 'agrees' : 'differs_open', 'Between 0 and 20% of GDP');
  check(iso3, 'second_source', '', undefined, value, 'no_second_source', 'Estimated by m_fill_median');
}
write('data/facts/labour_state_investment.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts);
write('data/checks/labour_state_investment.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note', checks);
write('data/sources/labour_state_investment.csv', 'source_id,title,publisher,url,accessed,licence', [
  ['oecd_government_accounts', 'Annual government expenditure by transaction (Table 12)', 'OECD', 'https://data-explorer.oecd.org/', today, 'OECD terms and conditions, CC BY 4.0'],
  ['wb_investment_by_owner', 'World Development Indicators: gross fixed capital formation, all and private sector (% of GDP)', 'World Bank', 'https://data.worldbank.org/indicator/NE.GDI.FPRV.ZS', today, 'CC BY 4.0'],
]);
write('data/methods/labour_state_investment.csv', 'method_id,title,explanation,formula,inputs', [
  ['m_state_investment', 'What the state invests', 'What general government invests in a year, from its own accounts, divided by the GDP of the same year. Where a country has no such accounts, it is all investment less what private owners invest.\n\nWhat the model does with it\nThe state builds and buys by its budget, not by what it sells. So the model takes the machines, software and arms of the state out of the investment that follows the sales of companies. Its buildings were apart already.', 'state investment = investment of general government / GDP; else (all investment - private investment) / GDP', ID],
]);
console.log(accounts.size, 'accounts;', facts.length, 'facts;', facts.filter((f) => f[8] === 'estimated').length, 'filled; open:', checks.filter((c) => c[7] === 'differs_open').map((c) => c[0]).join(' ') || 'none', '|', ['USA', 'DEU', 'JPN', 'IND', 'BRA', 'ROU', 'NGA'].map((c) => c + ' ' + facts.find((f) => f[0] === c)?.[3]).join(' '));
await save();

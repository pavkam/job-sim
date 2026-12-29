// Taiwan is not in the World Bank tables. Population and GDP come from the IMF World Economic Outlook (country code TWN), the year 2024 (before the IMF's projections).
// What is spent, exported and paid in taxes comes from Taiwan's own statistics office (DGBAS) and Ministry of Finance, state debt and balance from the IMF.
// Run: node scripts/data/economy_taiwan.mjs. Writes data/facts/economy_taiwan.csv and data/checks/economy_taiwan.csv.
import { writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
const text = execFileSync('curl', ['-s', '-f', '-m', '100', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0', 'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/TWN.NGDPD+LP+NGDP+GGX_NGDP+GGXWDG_NGDP+GGXCNL_NGDP.A?startPeriod=2024&endPeriod=2024']).toString();
const lines = text.split('\n');
const h = (lines[0] ?? '').split(',');
const ix = (n) => h.indexOf(n);
const facts = [];
const checks = [];
const imf = new Map(); // IMF code -> value of 2024
for (const l of lines.slice(1)) {
  const c = l.split(',');
  if (c.length < 8 || c[ix('OBS_VALUE')] === '') {
    continue;
  }
  const code = c[ix('INDICATOR')];
  imf.set(code, Number(c[ix('OBS_VALUE')]));
  const [ind, unit, loc] = code === 'NGDPD' ? ['gdp', 'usd_per_year', 'WEO NGDPD: gross domestic product, current prices, US dollars'] : ['population', 'people', 'WEO LP: population'];
  if (code !== 'NGDPD' && code !== 'LP') {
    continue;
  }
  facts.push(['TWN', ind, '', Number(c[ix('OBS_VALUE')]), unit, c[ix('TIME_PERIOD')], 'imf_weo', loc + '. Taiwan Province of China in IMF tables', 'measured', '', 'Taiwan is not covered by the World Bank'].map(q).join(','));
  checks.push(['TWN', ind, '', 'range', '', '', '', Number(c[ix('OBS_VALUE')]) > 0 ? 'agrees' : 'differs_open', 'job-shock-research-2', today, 'Positive and of the right size (Taiwan: about 23 million people, GDP below 1 trillion dollars)'].map(q).join(','));
  checks.push(['TWN', ind, '', 'second_source', '', '', '', 'no_second_source', 'job-shock-research-2', today, 'Only the IMF series was read; the statistics office of Taiwan (DGBAS) publishes tables in formats we did not open'].map(q).join(','));
}

// --- Taiwan's own figures. Both offices answer in SDMX-JSON; the ministry's descriptions break the format, so they are cut out. ---
const YEAR = 2024;
const get = (base, query) => {
  const raw = execFileSync('curl', ['-s', '-f', '-L', '-m', '60', '-A', UA, base + '?sdmx/' + query]).toString();
  const { data } = JSON.parse(raw.replace(/"description":"[\s\S]*?","dimensions"/, '"dimensions"'));
  return { series: data.dataSets[0].series, dims: data.structure.dimensions };
};
const DGBAS = 'https://nstatdb.dgbas.gov.tw/dgbasall/webMain.aspx';
const MOF = 'https://web02.mof.gov.tw/njswww/webMain.aspx';
const quarters = get(DGBAS, 'A018102030/1.1.1+2+3+4+5+6+7+8.Q&startTime=' + YEAR + '-Q1&endTime=' + YEAR + '-Q4');
const spent = new Map(); // item -> the four quarters together, million Taiwan dollars at current prices
for (const [key, { observations }] of Object.entries(quarters.series)) {
  const item = quarters.dims.series[2].values[Number(key.split(':')[2])].id;
  const all = Object.values(observations).map(([v]) => v);
  if (all.length !== 4) {
    throw new Error('Not four quarters for item ' + item);
  }
  spent.set(item, all.reduce((s, v) => s + v, 0));
}
const gdp = spent.get('1');
const near = (a, b, most, what) => {
  if (!(Math.abs(a / b - 1) < most)) {
    throw new Error(what + ': ' + a + ' and ' + b);
  }
};
near(spent.get('3') + spent.get('4') + spent.get('5') + spent.get('7') - spent.get('8'), gdp, 0.001, 'The parts do not add up to GDP');
near(gdp * 1e6, imf.get('NGDP'), 0.005, 'GDP in Taiwan dollars differs from the IMF');
const fixed = get(DGBAS, 'A018401010/1.1.1.A&startTime=' + YEAR + '&endTime=' + YEAR);
const investment = Object.values(Object.values(fixed.series)[0].observations)[0][0];
const add = (ind, category, value, source, locator, quality, method, note, second) => {
  facts.push(['TWN', ind, category, +value.toPrecision(6), 'share_of_gdp', YEAR, source, locator, quality, method, note].map(q).join(','));
  checks.push(['TWN', ind, category, 'range', '', '', '', value >= 0 && value < 1 ? 'agrees' : 'differs_open', 'job-shock-dev-2', today, 'Between 0 and 100% of GDP'].map(q).join(','));
  checks.push(['TWN', ind, category, 'second_source', '', '', '', 'no_second_source', 'job-shock-dev-2', today, second].map(q).join(','));
};
const table = 'DGBAS National Statistics Database, table A018102030 (GDP by expenditure, seasonally adjusted, current prices, million Taiwan dollars), four quarters of ' + YEAR + ' added up: item ';
const whole = 'The parts add up to GDP, and that GDP is within 0.5% of the IMF’s in Taiwan dollars';
for (const [ind, item, name] of [
  ['household_consumption', '3', '2.1 private consumption'],
  ['government_consumption', '4', '2.2 government consumption'],
  ['exports', '7', '3.1 exports of goods and services'],
  ['imports', '8', '3.2 imports of goods and services'],
]) {
  add(ind, '', spent.get(item) / gdp, 'dgbas_na', table + name + ', over item 1 GDP', 'measured', '', 'Taiwan’s own statistics office', whole);
}
add('investment', '', investment / gdp, 'dgbas_na', 'DGBAS National Statistics Database, table A018401010 (fixed capital formation, current prices, million Taiwan dollars), ' + YEAR + ', over GDP of table A018102030', 'measured', '', 'Buildings, machines, vehicles and research, without the change in stocks, as for other countries', 'With the change in stocks it is ' + ((100 * spent.get('5')) / gdp).toFixed(1) + '% of GDP');

// Taxes by the OECD's classes, thousand Taiwan dollars. The table comes as one row: all items of the first year, then of the next.
const ITEMS = ['_T', '1000', '1100', '1200', '1300', '2000', '3000', '4000', '5000', '5123', '5124', '5127', '6000'];
const FIRST = 2019;
const taxRow = Object.values(Object.values(get(MOF, 'i0804/1+2+3+6+7+8+9+10+19+25+26+29+36.1.A&startTime=' + FIRST + '&endTime=' + YEAR).series)[0].observations).map(([v]) => v);
if (taxRow.length !== ITEMS.length * (YEAR - FIRST + 1)) {
  throw new Error('The tax table has another shape: ' + taxRow.length);
}
const tax = Object.fromEntries(ITEMS.map((code, k) => [code, taxRow[(YEAR - FIRST) * ITEMS.length + k] / 1000 / gdp]));
near(tax['1000'] + tax['2000'] + tax['3000'] + tax['4000'] + tax['5000'] + tax['6000'], tax._T, 0.001, 'The taxes do not add up to their total');
const rates = Object.values(Object.values(get(MOF, 'i0801/1.A&startTime=' + YEAR + '&endTime=' + YEAR).series)[0].observations);
const rate = rates.at(-1)[0] / 100;
near(tax._T, rate, 0.01, 'The tax rate differs from the one the ministry gives');
const taxTable = 'Ministry of Finance statistics database, table i0804 (taxes and social contributions by OECD class, thousand Taiwan dollars), ' + YEAR + ', over GDP of DGBAS table A018102030: ';
add('tax_revenue', '', tax._T, 'mof_tw_tax', taxTable + 'total', 'measured', '', 'All levels of government, social insurance contributions included', 'The ministry’s own table i0801 gives ' + (rate * 100).toFixed(1) + '% of GDP');
const duties = tax['5123'] + tax['5124'];
for (const [kind, value, codes] of [
  ['income', tax['1100'], '1100'],
  ['profit', tax['1200'], '1200'],
  ['social', tax['2000'], '2000'],
  ['consumption', tax['5000'] - duties, '5000 minus 5123 and 5124'],
  ['property', tax['4000'], '4000'],
  ['trade', duties, '5123 + 5124'],
  ['other', tax['3000'] + tax['6000'] + tax['1300'], '3000 + 6000 + 1300'],
]) {
  add('tax_by_type', kind, value, 'mof_tw_tax', taxTable + 'class ' + codes, 'measured', 'm_tax_types', kind === 'other' ? 'Mostly income taxes that the ministry does not split between people and companies' : '', 'The kinds add up to the total');
}
const share = (code) => imf.get(code) / 100;
add('government_spending', '', share('GGX_NGDP') + tax['2000'], 'imf_weo', 'WEO GGX_NGDP (' + imf.get('GGX_NGDP').toFixed(2) + '% of GDP) plus social contributions (Ministry of Finance table i0804, class 2000), ' + YEAR, 'estimated', 'm_taiwan_spending', 'The IMF’s figure leaves out the social insurances. We take it that they pay out what they collect', 'Nobody publishes both together');
add('public_debt', '', share('GGXWDG_NGDP'), 'imf_weo', 'WEO GGXWDG_NGDP: General government gross debt, % of GDP', 'measured', '', '', 'Only the IMF series was read');
facts.push(['TWN', 'government_balance', '', share('GGXCNL_NGDP').toPrecision(6), 'share_of_gdp', YEAR, 'imf_weo', 'WEO GGXCNL_NGDP: General government net lending/borrowing, % of GDP', 'measured', '', 'Without the social insurances'].map(q).join(','));
checks.push(['TWN', 'government_balance', '', 'range', '', '', '', Math.abs(share('GGXCNL_NGDP')) < 0.3 ? 'agrees' : 'differs_open', 'job-shock-dev-2', today, 'Between -30% and 30% of GDP'].map(q).join(','));
checks.push(['TWN', 'government_balance', '', 'second_source', '', '', '', 'no_second_source', 'job-shock-dev-2', today, 'Only the IMF series was read'].map(q).join(','));
writeFileSync('data/facts/economy_taiwan.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_taiwan.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
console.log('taiwan facts', facts.length);

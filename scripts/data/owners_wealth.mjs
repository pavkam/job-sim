// What the wealth of owners needs beside data/facts/markets.csv: how patient owners are (data/effects/owners_wealth.csv), and share
// price over profit where no exchange tells it: the median of similar countries, by m_fill_median, marked estimated.
// Run: node scripts/data/owners_wealth.mjs
import { quote as q } from './lib/csv.mjs';
import { donors, median } from './lib/fill.mjs';
import { readTable, save, writeFileSync } from './lib/tables.mjs';

const today = '2026-12-30';
const write = (path, head, rows) => writeFileSync(path, [head, ...rows.map((r) => r.map(q).join(','))].join('\n') + '\n');
const countries = readTable('data/taxonomy/countries.csv').filter(({ income_level: level }) => level !== '');
const meta = new Map(countries.map((c) => [c.iso3, { region: c.region, income: c.income_level }]));
const ID = 'equity_price_per_profit';
const measured = new Map(
  readTable('data/facts/markets.csv')
    .filter((r) => r.indicator === ID && r.quality === 'measured')
    .map((r) => [r.iso3, Number(r.value)]),
);

const facts = [];
const checks = [];
for (const c of countries) {
  if (measured.has(c.iso3)) {
    continue;
  }
  const { d, label } = donors(c.iso3, measured, meta);
  const value = +median(d.map(({ v }) => v)).toFixed(4);
  facts.push([c.iso3, ID, '', value, 'ratio', 2026, 'damodaran_country_averages', 'Median of ' + d.length + ' countries: ' + label, 'estimated', 'm_fill_median', 'No figure, or fewer than ten listed companies. Companies that are not listed may be worth less for each dollar of profit']);
  checks.push([c.iso3, ID, '', 'range', '', '', '', value >= 3 && value <= 60 ? 'agrees' : 'differs_open', 'researcher-1', today, 'Between 3 and 60 times profits']);
  checks.push([c.iso3, ID, '', 'second_source', '', '', '', 'no_second_source', 'researcher-1', today, 'Estimated by m_fill_median; no publisher gives one']);
}
write('data/facts/owners_wealth.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts);
write('data/checks/owners_wealth.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note', checks);
write('data/effects/owners_wealth.csv', 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', [
  ['owners_patience', 'time', 'owners_spending', 'share', 0.04, 0.0065, 0.33, 'share a year by which people value next year less than this one', 0, 'WLD', 'smets_wouters_2003|smets_wouters_2007|matousek_havranek_irsova', 'Smets and Wouters 2003, PDF p. 23: the discount factor is set to 0.99 a quarter, "which implies an annual steady state real interest rate of 4%". Low: Smets and Wouters 2007, PDF p. 20, estimated for the United States, "0.65% on an annual basis". High: Matousek, Havranek and Irsova, abstract: the mean of experiments, corrected for publication bias, is 0.33 a year', 'low', 'A behaviour number that theory leaves open, one for all countries. Without growth, as in a run without a shock, patience has to equal the lasting real return, or owners would save or spend without end; that is why the default is 4%. The low end comes from a model with growth, which explains a part of the return. The high end comes from small sums over short times. With log utility it is also the share of their wealth that owners spend a year. Studies of spending from share prices test it and do not set it: 3.2 cents a year in the United States (Chodorow-Reich, Nenov and Simsek), 2.8 cents for the richest twentieth in Sweden (Di Maggio, Kermani and Majlesi).'],
]);
write('data/sources/owners_wealth.csv', 'source_id,title,publisher,url,accessed,licence', [
  ['smets_wouters_2003', 'Smets and Wouters: An estimated stochastic dynamic general equilibrium model of the euro area (Working Paper 171, 2002)', 'European Central Bank', 'https://www.ecb.europa.eu/pub/pdf/scpwps/ecbwp171.pdf', today, 'Copyright of the European Central Bank, cited'],
  ['smets_wouters_2007', 'Smets and Wouters: Shocks and frictions in US business cycles, a Bayesian DSGE approach (Working Paper 722, 2007)', 'European Central Bank', 'https://www.ecb.europa.eu/pub/pdf/scpwps/ecbwp722.pdf', today, 'Copyright of the European Central Bank, cited'],
  ['matousek_havranek_irsova', 'Matousek, Havranek and Irsova: Individual Discount Rates, a Meta-Analysis of Experimental Evidence (CEPR Discussion Paper 15688, abstract)', 'Centre for Economic Policy Research', 'https://econpapers.repec.org/RePEc:cpr:ceprdp:15688', today, 'Abstract, cited'],
]);
console.log(measured.size, 'measured,', facts.length, 'filled;', ['LUX', 'ROU', 'NGA', 'ETH', 'IND', 'BRA'].map((c) => c + ' ' + (measured.get(c) ?? facts.find((f) => f[0] === c)?.[3] + ' est.')).join(', '));
await save();

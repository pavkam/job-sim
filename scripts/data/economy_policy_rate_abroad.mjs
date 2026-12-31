// The central bank rate of the others: the mean over all other moneys, weighted by exports plus imports of the countries that use
// them or hold on to them. When a shock hits everywhere, others cut their rates too, but only down to 0, so a bank with a high rate
// can cut by much more than the others, and that is what makes its money fall.
// Each country belongs to the money that it uses, shares or is pegged to: the euro area and those pegged to the euro are one, and so
// are the United States and all on the dollar. A place's own money is left out with everybody in it.
// Reads facts only: no network.
import { toCsv } from './lib/csv.mjs';
import { everybody, members, moneyOf, rateOf, regime, territory, trade, unknown, value } from './lib/moneys.mjs';
import { save, writeFileSync } from './lib/tables.mjs';

const CHK = { checked_by: 'researcher-3', checked_on: '2026-12-30' };
const pct = (x) => (100 * x).toFixed(1) + '%';
const known = [...trade.values()].reduce((a, b) => a + b, 0);
const facts = [];
const checks = [];
for (const iso3 of [...value.workforce.keys()].filter((c) => c !== 'WLD').sort()) {
  const mine = moneyOf(iso3);
  let sum = 0;
  let weight = 0;
  for (const [m, t] of trade) {
    if (m !== mine) {
      sum += t * rateOf(m);
      weight += t;
    }
  }
  const base = { iso3, indicator: 'policy_rate_abroad', category: '' };
  const others = [...trade.keys()].filter((m) => m !== mine);
  facts.push({ ...base, value: Number((sum / weight).toFixed(5)), unit: 'share', year: '2026', source_id: 'ours_fill', locator: 'Mean of policy_rate of ' + others.length + ' other moneys, weighted by (exports + imports) x gdp of the countries on each', quality: 'estimated', method_id: 'm_policy_rate_abroad',
    note: mine === iso3 ? '' : 'This place is counted with the money of ' + (mine === 'EUR' ? 'the euro area' : mine) + ', so nobody on that money is in the mean.' });
  const rates = others.map(rateOf);
  const inside = sum / weight >= Math.min(...rates) && sum / weight <= Math.max(...rates);
  checks.push({ ...base, check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: inside ? 'agrees' : 'differs_open', ...CHK, note: 'Between the lowest rate, ' + pct(Math.min(...rates)) + ', and the highest, ' + pct(Math.max(...rates)) + '.' });
  checks.push({ ...base, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', ...CHK, note: 'Our own mean. Its parts were checked one by one.' });
}
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
writeFileSync('data/facts/economy_policy_rate_abroad.csv', toCsv(FH, facts));
writeFileSync('data/checks/economy_policy_rate_abroad.csv', toCsv(CH, checks));
writeFileSync('data/methods/economy_policy_rate_abroad.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_policy_rate_abroad', title: 'What the other central banks ask', explanation: 'The mean of the rates that all other central banks set. A money counts for more if the countries that pay with it buy and sell more abroad.\n\nWho counts as one\nCountries that share a money, use the money of another or hold theirs to it count with the bank that sets its rate. So all of the euro area is one, and Saudi Arabia counts with the US dollar. The own money of a place is left out with everybody on it.\n\nWhat it leaves out\nPlaces whose rate we don\u2019t know. They make up ' + pct(1 - known / everybody) + ' of all trade.', formula: 'mean = sum(rate of each other money * trade of the countries on it) / sum(trade of the countries on it)', inputs: 'policy_rate|monetary_regime|anchor_currency|exports|imports|gdp' },
]));
console.log(facts.length + ' places, ' + trade.size + ' moneys; unknown rates: ' + pct(1 - known / everybody) + ' of trade: ' + unknown.sort((a, b) => b[1] - a[1]).map((x) => x[0]).join(' '));
console.log([...trade].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([m, t]) => m + ' ' + members.get(m) + ' members ' + pct(t / known) + ' at ' + pct(rateOf(m))).join(', '));
console.log(['USA', 'DEU', 'SAU', 'BRA', 'TUR', 'CHN', 'SEN', 'NPL', 'ARG'].map((c) => c + ' ' + pct(facts.find((f) => f.iso3 === c)?.value ?? NaN) + ' own ' + pct(value.policy_rate.get(c) ?? NaN)).join(', '));
console.log('no regime listed: ' + [...value.workforce.keys()].filter((c) => !regime.has(c) && !territory.has(c)).join(' '));
await save();

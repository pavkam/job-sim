// What capital costs a company in the countries that lack a fact of their own. See docs/research/capital_cost.md.
// Run after capital_cost.mjs: node scripts/data/capital_cost_fill.mjs. Reads only data/ and writes
// data/{facts,checks,methods}/economy_capital_cost_fill.csv.
import { readTable, save, writeTable } from './lib/tables.mjs';
import { donors, median } from './lib/fill.mjs';
import { records } from '../world/records.mjs';

const OUT = 'economy_capital_cost_fill.csv';
const today = new Date().toISOString().slice(0, 10);
const places = readTable('data/taxonomy/countries.csv');
/** The others are only on the map. What similar countries are like isn't known of them, and neither is what follows from it. */
const simulated = new Set((await records('facts')).filter((r) => r.indicator === 'employment').map((r) => r.iso3));
const meta = new Map(places.map((c) => [c.iso3, { region: c.region, income: c.income_level }]));
const known = (indicator) => new Map(readTable('data/facts/economy_capital_cost.csv').filter((r) => r.indicator === indicator).map((r) => [r.iso3, Number(r.value)]));
const [borrowed, law, tax] = ['company_capital_borrowed', 'profit_tax_rate', 'new_capital_tax'].map(known);
const without = (map, iso3) => new Map([...map].filter(([c]) => c !== iso3));
const typical = (iso3, map) => {
  const { d, label } = donors(iso3, map, meta);
  return { value: median(d.map((x) => x.v)), label: 'Median of ' + d.length + ' countries: ' + label };
};
/** What tax would put on top if nothing of a machine's cost could be taken off: tax over what is left after it. */
const full = (rate) => rate / (1 - rate);
const partOf = (map) => median([...map].filter(([c]) => law.get(c) > 0).map(([c, v]) => v / full(law.get(c))));
const PART = partOf(tax);

/** Each known country guessed as if it weren't known. Returns how far half of the guesses are off at most, and nine in ten. */
const missed = (map, guess) => {
  const off = [...map].map(([c, v]) => Math.abs(guess(c) - v)).sort((a, b) => a - b);
  return { half: median(off), most: off[Math.floor(off.length * 0.9)], n: off.length };
};
const misses = {
  company_capital_borrowed: missed(borrowed, (c) => typical(c, without(borrowed, c)).value),
  profit_tax_rate: missed(law, (c) => typical(c, without(law, c)).value),
  new_capital_tax: missed(new Map([...tax].filter(([c]) => law.has(c))), (c) => partOf(without(tax, c)) * full(law.get(c))),
};
const points = (v) => (v * 100).toFixed(0);

const facts = [];
const checks = [];
const add = (iso3, indicator, value, unit, source_id, locator, method_id, note) => {
  facts.push({ iso3, indicator, category: '', value: Number(value.toPrecision(3)), unit, year: '2025', source_id, locator, quality: 'estimated', method_id, note });
  const { half, most, n } = misses[indicator];
  checks.push({ iso3, indicator, category: '', check: 'range', result: 'no_second_source', checked_by: 'researcher-1', checked_on: today, note: 'We guessed ' + n + ' known countries in the same way, each as if it weren’t known. Half of the guesses were off by less than ' + points(half) + ' points, nine in ten by less than ' + points(most) });
};
for (const { iso3 } of places.filter((c) => simulated.has(c.iso3) || law.has(c.iso3))) {
  if (!borrowed.has(iso3) && simulated.has(iso3)) {
    const { value, label } = typical(iso3, borrowed);
    add(iso3, 'company_capital_borrowed', value, 'share', 'oecd_company_sheets', label, 'm_fill_median', 'No balance sheet of companies is published for this country');
  }
  const own = law.get(iso3);
  const like = own === undefined ? typical(iso3, law) : undefined;
  if (like) {
    add(iso3, 'profit_tax_rate', like.value, 'share', 'oecd_profit_tax_law', like.label, 'm_fill_median', 'The OECD has no rate for this country');
  }
  if (!tax.has(iso3)) {
    const rate = own ?? like.value;
    add(iso3, 'new_capital_tax', PART * full(rate), 'ratio', 'oecd_effective_tax', PART.toFixed(3) + ' x ' + rate.toFixed(4) + ' / (1 - ' + rate.toFixed(4) + '); the first is the median of ' + [...tax.keys()].filter((c) => law.get(c) > 0).length + ' countries', 'm_new_capital_tax_fill', own === undefined ? 'The rate in the law is a guess too' : 'From this country’s own rate in the law, ' + points(own) + '%');
  }
}
writeTable('data/facts/' + OUT, ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
writeTable('data/checks/' + OUT, ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks);
writeTable('data/methods/' + OUT, ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_new_capital_tax_fill', title: 'What tax does to a new investment, from the rate in the law', explanation: 'If a company could take nothing of a new machine off its profit, tax would put a fixed part on top of what the machine has to earn: the tax rate over what is left after tax. In truth the law lets companies take off much of it, sooner or later. So only a part of that remains.\n\nWe take this part from the countries that have both numbers, the middle one of them, and use it with the rate in the law of the country itself. Where that rate isn’t known either, it is the median of similar countries.\n\nRules for taking off machines differ a lot, so this is a guess. We tried it on the countries where the true number is known. The check at each number says how far off it was.', formula: 'tax on a new investment = p x rate / (1 - rate); p = median of the same over countries with both numbers', inputs: 'new_capital_tax|profit_tax_rate' },
]);
console.log('part', PART.toFixed(3), JSON.stringify(misses));
for (const indicator of Object.keys(misses)) {
  console.log(indicator, facts.filter((x) => x.indicator === indicator).length);
}
await save();

// What all households own in eleven places for which we found no published total: the middle of the five countries most alike in income and debt. Only the
// total. The six kinds of assets stay empty, since the same test failed for them. See docs/research/wealth_and_rates_test.md.
// Run: node scripts/data/wealth_nearest.mjs, after wealth.mjs, wealth_more.mjs and wealth_large.mjs.
import { writeFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import {
  filled,
  inside,
  meanError,
  nearest,
  nineTenths,
  rangeOf,
  test,
  TIMES,
} from './lib/wealth/nearest.ts';

const ME = 'job-shock-dev';
const READ = '2027-01-02';
const METHOD = 'm_household_wealth_nearest';
const PLACES = 'ALB ARE CHN CRI HKG KAZ MKD MUS MYS SAU THA'.split(' ');
const EURO =
  'AUT BEL BGR HRV CYP EST FIN FRA DEU GRC IRL ITA LVA LTU LUX MLT NLD PRT SVK SVN ESP'.split(' ');
const mine = row => row.method_id === METHOD;
const facts = await records('facts', { without: mine });
const licence = new Map((await records('sources')).map(one => [one.source_id, one.licence]));
const at = new Map(facts.map(one => [one.iso3 + '/' + one.indicator + '/' + one.category, one]));
const fact = (iso3, indicator) => at.get(iso3 + '/' + indicator + '/');
const DEBTS = ['mortgage_debt', 'consumer_debt'];
/** The split of the debt may be a guess, as long as both parts come from the one published total. */
const place = iso3 => {
  const debts = DEBTS.map(name => fact(iso3, name));
  const [ppp, people] = ['gdp_ppp', 'population'].map(name => fact(iso3, name));
  if (!ppp || !people || debts.some(one => one?.source_id !== 'imf_gdd')) {
    return undefined;
  }
  return {
    iso3,
    income: Number(ppp.value) / Number(people.value),
    debt: debts.reduce((sum, { value }) => sum + Number(value), 0),
  };
};
const measured = facts.filter(
  ({ indicator, quality }) => indicator === 'household_wealth' && quality === 'measured',
);
const donors = measured.flatMap(({ iso3, value }) => {
  const found = place(iso3);
  return found ? [{ ...found, owned: Number(value), euro: EURO.includes(iso3) }] : [];
});
const round = (value, digits = 3) => Number(value.toPrecision(digits));
const rows = PLACES.map(iso3 => {
  const here = place(iso3);
  if (!here || fact(iso3, 'household_wealth') || !inside(here, donors)) {
    throw new Error(
      iso3 +
        ' has a total of its own, lacks a published debt, or lies beyond the countries we know',
    );
  }
  const five = nearest(here, donors);
  const value = round(filled(here, donors));
  const { low, high } = rangeOf(value, five);
  return {
    ...here,
    value,
    low: round(low),
    high: round(high),
    five: five.map(one => one.iso3),
    year: Number(fact(iso3, 'consumer_debt').year),
  };
});
const both = [false, true].map(onlyEuro => {
  const tested = test(donors, onlyEuro);
  return {
    onlyEuro,
    countries: tested.length,
    middle: round(meanError(tested, 'middle')),
    five: round(meanError(tested, 'five')),
    better: tested.filter(one => Math.abs(one.five) < Math.abs(one.middle)).length,
    nineTenths: round(nineTenths(tested)),
  };
});
console.log(
  both,
  rows,
  'left out as donors:',
  measured
    .filter(({ iso3 }) => !place(iso3))
    .map(({ iso3 }) => iso3)
    .join(' '),
);
const names = new Map(
  facts
    .filter(({ indicator }) => indicator === 'household_wealth')
    .map(one => [one.iso3, one.source_id]),
);
console.log(
  [...new Set(donors.map(({ iso3 }) => names.get(iso3)))]
    .map(id => id + ': ' + licence.get(id))
    .join('\n'),
);
writeFileSync(
  'scripts/data/lib/wealth/nearest.json',
  JSON.stringify(
    {
      calculated: READ,
      tests: both,
      donors: donors.map(one => ({
        ...one,
        income: Math.round(one.income),
        debt: round(one.debt, 5),
      })),
      rows: rows.map(one => ({ ...one, income: Math.round(one.income), debt: round(one.debt, 5) })),
    },
    null,
    2,
  ) + '\n',
);
await keep({
  by: ME,
  mine,
  facts: rows.map(({ iso3, value, year, five, income, debt }) => ({
    iso3,
    indicator: 'household_wealth',
    category: '',
    value,
    unit: 'share_of_gdp',
    year,
    source_id: 'ours_fill',
    quality: 'estimated',
    method_id: METHOD,
    locator: 'Middle of household_wealth in ' + five.join(', '),
    note:
      'Our estimate, since we found no published total. The five are closest to an income of ' +
      Math.round(income) +
      ' dollars a person at local prices and a debt of ' +
      (100 * debt).toFixed(0) +
      '% of GDP. It says nothing of which kinds of things people own',
  })),
  errors: rows.map(({ iso3, low, high }) => ({
    iso3,
    indicator: 'household_wealth',
    category: '',
    low,
    high,
    covers: '',
    source_id: '',
    locator:
      'Divided and multiplied by ' +
      TIMES +
      ', which held nine in ten of the countries that we hid to try this way, and never narrower than the five countries themselves',
  })),
  checks: rows.map(({ iso3 }) => ({
    iso3,
    indicator: 'household_wealth',
    category: '',
    check: 'second_source',
    second_source_id: '',
    second_value: '',
    difference_pct: '',
    result: 'no_second_source',
    checked_by: ME,
    checked_on: READ,
    note: 'An estimate of ours. We found no published total to compare it with',
  })),
  methods: [
    {
      method_id: METHOD,
      title: 'What all households own, from the five countries most alike',
      explanation:
        "For this country we found no published total of what households own. We look for the five countries with a published total that are closest in two things: what the country makes for each person, at local prices, and what households owe against GDP. We take the middle one of the five.\n\nTried on 35 countries as if we didn't know them, it was off by 33% in the average case, against 51% when we took the middle of all countries. Nine in ten lay within 1.82 times as much or as little in the harder of two trials, and the range is at least that wide.\n\nThe same trial failed for the kinds of things that people own, such as homes or shares. So we leave those empty, and nothing here can tell how much people lose when prices of shares or homes fall.",
      formula:
        'wealth = median(wealth of the 5 nearest); distance = root of the sum of squares of log(income) and log(debt), each over its standard deviation',
      inputs: 'household_wealth;gdp_ppp;population;mortgage_debt;consumer_debt',
    },
  ],
  formulas: [
    {
      method_id: METHOD,
      formula_tex: String.raw`w = \operatorname{median}(w_1, \dots, w_5), \quad d_j = \sqrt{\left(\frac{\ln y_j - \ln y}{s_y}\right)^2 + \left(\frac{\ln b_j - \ln b}{s_b}\right)^2}`,
      where:
        'w: what households own, in years of GDP [household_wealth] | w_1, \\dots, w_5: the same in the five countries with the smallest distance | d_j: how far country j is from this one | y: GDP of a person at local prices | b: what households owe, against GDP | s_y, s_b: how widely the logarithms of the two are spread among the countries with a published total',
      numbers_tex: '',
      values: '',
    },
  ],
});

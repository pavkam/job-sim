// Which part of people's running loans follows the rate of the central bank, for countries of Europe whose banks don't publish it: from the
// new home loans of the last twenty years. Tested on every country that has the fact. See docs/research/loans_by_years.md.
// Run after running_loans.mjs and loans_follow_nordic.mjs: node scripts/data/loans_follow_by_years.mjs
import { existsSync, mkdirSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { median } from './lib/fill.mjs';
import { readTable } from './lib/tables.mjs';

/** The day the series were fetched. */
const FETCHED = '2026-12-31';
const ME = 'researcher-1';
const FACT = 'household_loans_moving_rate';
const METHOD = 'm_loans_follow_by_years';
const RAW = 'data/raw/loans_follow';
/** Months over which a loan is taken to be paid back evenly. Set before the test and not changed after it. */
const MONTHS = 240;
/** Where it is known, and where it is filled. */
const EUROPE = { AT: 'AUT', BE: 'BEL', BG: 'BGR', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', ES: 'ESP', FI: 'FIN', FR: 'FRA', GR: 'GRC', HR: 'HRV', HU: 'HUN', IE: 'IRL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', MT: 'MLT', NL: 'NLD', PL: 'POL', PT: 'PRT', RO: 'ROU', SE: 'SWE', SI: 'SVN', SK: 'SVK' };
const sum = numbers => numbers.reduce((all, one) => all + one, 0);
const mean = numbers => sum(numbers) / numbers.length;
const percent = share => `${Math.round(share * 100)}%`;
const points = gap => (gap * 100).toFixed(0);

mkdirSync(RAW, { recursive: true });
const path = `${RAW}/new_home_loans.csv`;
if (!existsSync(path)) {
  curl(['-sS', '-L', '--fail', '-m', '200', '-H', 'Accept: text/csv', '-o', path, 'https://data-api.ecb.europa.eu/service/data/RAI/M..SVLHPHH.EUR+U1.MIR.Z?startPeriod=2003-01&detail=dataonly']);
}
/** By country and month. U1 is the country's own money before the euro, or for good. */
const signed = {};
for (const { REF_AREA: area, TIME_PERIOD: month, OBS_VALUE: value } of readTable(path)) {
  if (EUROPE[area] && value !== '' && Number.isFinite(Number(value))) {
    (signed[EUROPE[area]] ??= new Map()).set(month, Number(value) / 100);
  }
}
const order = month => Number(month.slice(0, 4)) * 12 + Number(month.slice(5));
const newest = Object.values(signed).flatMap(months => [...months.keys()]).sort().at(-1);
function byYears(iso3) {
  const months = [...signed[iso3]].map(([month, share]) => ({ share, left: 1 - (order(newest) - order(month)) / MONTHS })).filter(({ left }) => left > 0);
  return sum(months.map(({ share, left }) => share * left)) / sum(months.map(({ left }) => left));
}

const facts = await records('facts');
const known = new Map(facts.filter(({ indicator, method_id }) => indicator === FACT && method_id !== METHOD).map(({ iso3, value }) => [iso3, Number(value)]));
const tested = Object.keys(signed).filter(iso3 => known.has(iso3)).sort();
const misses = tested.map(iso3 => byYears(iso3) - known.get(iso3));
const guesses = tested.map(iso3 => median(tested.filter(other => other !== iso3).map(other => known.get(other))) - known.get(iso3));
const size = gaps => mean(gaps.map(Math.abs));
const sorted = misses.map(Math.abs).sort((a, b) => a - b);
/** What nine in ten of the misses are smaller than. */
const usual = sorted[Math.ceil(sorted.length * 0.9) - 1];
const sides = tested.filter(iso3 => byYears(iso3) > 0.5 === known.get(iso3) > 0.5).length;
if (size(misses) > 0.75 * size(guesses) || sides / tested.length < 0.8) {
  throw new Error('The test that was written down before isn’t passed, so nothing is filled');
}

// The most it can be where the banks of the euro area report what ends or gets a new rate within 12 months, mean of four quarters.
const quarterOf = month => `${month.slice(0, 4)}-Q${Number(month.slice(5)) / 3}`;
function byQuarter(file, area, items) {
  const found = new Map();
  for (const { KEY, OBS_VALUE: value, TIME_PERIOD: at } of readTable(`data/raw/running_loans/${file}`)) {
    const key = KEY.split('.');
    if (key[2] !== area || key[9] !== '2250' || (items && !items.includes(key[6])) || value === '' || value === 'NaN') {
      continue;
    }
    if (at.includes('Q') || Number(at.slice(5)) % 3 === 0) {
      const quarter = at.includes('Q') ? at : quarterOf(at);
      found.set(quarter, (found.get(quarter) ?? 0) + Number(value));
    }
  }
  return found;
}
function most(area) {
  const [ending, anew] = ['KF', 'KKF'].map(item => byQuarter('resets.csv', area, [item]));
  const [owed, short] = ['people.csv', 'people-short.csv'].map(name => byQuarter(name, area));
  const quarters = [...owed.keys()].filter(quarter => [ending, anew, short].every(found => found.has(quarter))).sort().slice(-4);
  return quarters.length === 0 ? undefined : { quarters, share: mean(quarters.map(q => (ending.get(q) + anew.get(q) + short.get(q)) / owed.get(q))) };
}

/** What came out when somebody else worked it out, with each month counted by the money lent in it. */
const again = new Map((await records('checks')).filter(({ indicator, check, checked_by: by, second_value: second }) => indicator === FACT && by !== ME && check === 'second_source' && second !== '').map(({ iso3, second_value: second }) => [iso3, Number(second)]));
const filled = [];
const errors = [];
const checks = [];
for (const [area, iso3] of Object.entries(EUROPE).filter(([, one]) => signed[one] && !known.has(one)).sort()) {
  const value = byYears(iso3);
  const months = [...signed[iso3].keys()].sort();
  const limit = most(area);
  const other = again.get(iso3) ?? value;
  const [low, high] = [Math.max(0, Math.min(value - usual, other)), Math.max(other, Math.min(1, limit?.share ?? 1, value + usual))];
  const why = [
    `In nine of ten countries where the part is known our sum is at most ${points(usual)} points off`,
    ...(limit && limit.share < value + usual ? ['The upper end is what ends or gets a new rate within 12 months in another table: it can’t be more'] : []),
    ...(other < value - usual ? [`The lower end is what comes out when each month counts by the money lent in it, ${percent(other)}`] : []),
  ];
  errors.push({ iso3, indicator: FACT, category: '', low: low.toFixed(2), high: high.toFixed(2), covers: '', source_id: '', locator: why.join('. ') });
  filled.push({ iso3, indicator: FACT, category: '', value: value.toFixed(2), unit: 'share', year: newest.slice(0, 4), source_id: 'ecb_rai_moving', locator: `RAI.M.${area}.SVLHPHH.EUR and U1.MIR.Z, ${months.length} months from ${months[0]} to ${months.at(-1)}`, quality: 'estimated', method_id: METHOD, note: 'From the new home loans of twenty years' });
  checks.push({ iso3, indicator: FACT, category: '', checked_by: ME, checked_on: FETCHED, check: 'range', ...(limit === undefined
    ? { result: 'no_second_source', note: `The sum was tested on ${tested.length} countries, not on this one` }
    : { result: limit.share + 0.005 >= value ? 'agrees' : 'differs_open', note: `It can’t be more than what ends or gets a new rate within 12 months, ${percent(limit.share)} (BSI.Q.${area}.N.A.A20.KF and KKF, with loans made for up to a year, ${limit.quarters.length} quarters to ${limit.quarters.at(-1)})` }) });
}
await keep({
  by: ME,
  mine: ({ indicator, method_id }) => indicator === FACT && method_id === METHOD,
  facts: filled,
  errors,
  checks,
  sources: [],
  methods: [
    {
      method_id: METHOD,
      title: 'Which part of people’s loans follows the bank’s rate, from the home loans of twenty years',
      explanation: `Some countries don’t publish which part of the loans that people already have follows the central bank. They do publish it for new home loans, month by month. What people owe today was signed over many years, so we add those years up.\n\nThe sum\nWe take each month of the last twenty years. A loan is taken to be paid back evenly over that time, so an old month counts less than a new one. The average is the part that follows.\n\nHow far off it is\nWe wrote the test down before we calculated anything. In ${tested.length} countries the part is known from other tables. There our sum is ${points(size(misses))} points off on average, and in nine of ten countries at most ${points(usual)} points. The middle value of the other countries would be ${points(size(guesses))} points off. We give that range with each number, and less where another table sets a limit. It is more often too high than too low: in ${misses.filter(gap => gap > 0).length} countries of ${tested.length}, and by ${points(mean(misses))} points on average over all.\n\nWhat it leaves out\nLoans for consumption aren’t in it. A rate that is fixed for some years and moves later counts as fixed, so the true part can be higher.`,
      formula: 'part = sum(share of new home loans that move x what is left of them) / sum(what is left); what is left = 1 - age in months / 240',
      inputs: 'home_loans_moving_rate|household_loans_moving_rate',
    },
  ],
  formulas: [{ method_id: METHOD, formula_tex: String.raw`p = \dfrac{\sum_{a} m_a \, (1 - a / 240)}{\sum_{a} (1 - a / 240)}`, where: 'p: part that follows | a: age of a loan in months | m: part of the home loans signed that month whose rate moves', numbers_tex: '', values: '' }],
});
console.log(tested.map((iso3, k) => `${iso3} ${percent(byYears(iso3))} known ${percent(known.get(iso3))} (${points(misses[k])})`).join(', '));
console.log('limits of known ones', Object.entries(EUROPE).filter(([, c]) => known.has(c)).map(([a, c]) => { const l = most(a); return l && `${c} ${percent(known.get(c))} of ${percent(l.share)}`; }).filter(Boolean).join(', '));
console.log(`${tested.length} countries, off by ${points(size(misses))}, the guess by ${points(size(guesses))}, nine in ten within ${points(usual)}, right side of half: ${sides}`);
filled.forEach(({ iso3, value }, k) => console.log(iso3, value, errors[k].low, errors[k].high, errors[k].locator, '|', checks[k].note, checks[k].result));

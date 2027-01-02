// How the second reading of records on leaving work, short-time work, rents and leases works each number out.
// Pure functions, so that the tests can try them without the tables.

export const fixed = (value, places) => Number(value.toFixed(places));
export const digits = (value, places) => Number(value.toPrecision(places));
export const median = list => {
  const sorted = list.toSorted((a, b) => a - b);
  const half = sorted.length >> 1;
  return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2;
};
const sum = list => list.reduce((a, b) => a + b, 0);
export const mean = list => sum(list) / list.length;
/** Weeks and working days in a month, where a law counts in them. */
export const WEEKS = 365 / 7 / 12;
export const WORKING_DAYS = (365 / 7 / 12) * 5;

// ---- leaving work after a layoff
export const FIVE_YEARS = ['15-19', '20-24', '25-29', '30-34', '35-39', '40-44', '45-49', '50-54', '55-59', '60-64', 'GE65'];
export const GROUPS = { y15_44: [0, 6], y45_54: [6, 8], y55_59: [8, 9], y60_64: [9, 10], y65: [10, 11] };

/** People at work by five-year age become the parts of the five groups, and the usual age in each. */
export function agesOf(people) {
  if (people.length !== FIVE_YEARS.length || people.some(n => !(n >= 0))) {
    return undefined;
  }
  const all = sum(people);
  return Object.entries(GROUPS).map(([group, [from, to]]) => {
    const inside = people.slice(from, to);
    const count = sum(inside);
    const age = group === 'y65' ? Infinity : count ? sum(inside.map((n, i) => n * (17.5 + 5 * (from + i)))) / count : 0;
    return { group, part: count / all, age };
  });
}
/** The share who leave, when each group leaves as often as in the United States. */
export const leaving = (ages, rates) => sum(ages.map(({ part }, i) => part * rates[i]));
/** Mean years from leaving to the pension age. Whoever is over it counts with none. */
export function yearsToPension(ages, rates, pension) {
  const years = ages.map(({ age }) => Math.max(0, pension - age));
  return sum(ages.map(({ part }, i) => part * rates[i] * years[i])) / leaving(ages, rates);
}
/** The lowest and the highest result when each rate may lie half a last digit off, as rounded rates do. */
export function withRounded(rates, half, result) {
  const found = [];
  for (let mask = 0; mask < 1 << rates.length; mask += 1) {
    found.push(result(rates.map((rate, i) => Math.max(0, rate + (mask & (1 << i) ? half : -half)))));
  }
  return [Math.min(...found), Math.max(...found)];
}

// ---- years in the job
export const STEPS = ['M_LT12', 'Y_1T2', 'Y_3T4', 'Y_5T9', 'Y_GE10'];
/** Mean years, from the part of the people in each length of time and the years that they usually have. */
export const yearsFromSteps = (people, usual) =>
  sum(STEPS.map(step => people[step] * usual[step])) / sum(STEPS.map(step => people[step]));

// ---- rents
/** The shortest length that the OECD names first, in months. */
export function leaseMonths(words) {
  if (/^month to month/.test(words)) {
    return 1;
  }
  const found = /(\d+)(?:\s*[-+]\s*\d+)?\s*(years?|months?)/.exec(words);
  return found ? Number(found[1]) * (found[2].startsWith('year') ? 12 : 1) : undefined;
}
/** What decides the rent of a tenant who stays, from the words in the remark. Without a rule the lease itself does. */
export function rentRule(remark, lease) {
  const rules = [
    ['costs', /increases are based on changes in the average mortgage rate/],
    ['local_level', /not exceed rent of comparable units/],
    ['landlord', /landlords (can|may) increase|increased by a designated amount|cannot take place more often than/i],
    ['prices', /price index|CPI|inflation|index/i],
  ];
  return rules.find(([, words]) => words.test(remark))?.[0] ?? (lease ? 'contract_end' : undefined);
}
/** The part that moves in a year, if the same part moves in each of the five. */
export const movedInYear = inFive => 1 - (1 - inFive) ** (1 / 5);

// ---- open places
/** Months that a place stays empty: places open, over people who start in a month. */
export function emptyMonths(periods) {
  const months = periods.filter(p => p.open > 0 && p.started > 0).map(p => ({ year: p.year, months: p.open / (p.started / p.span) }));
  const byYear = [...Map.groupBy(months, m => m.year)].map(([year, all]) => [year, mean(all.map(m => m.months))]);
  return { months: mean(months.map(m => m.months)), count: months.length, years: byYear.toSorted((a, b) => a[1] - b[1]) };
}
/** Places empty for each filled one, from the part of all places that is empty. */
export const emptyOverFilled = rate => rate / (1 - rate);

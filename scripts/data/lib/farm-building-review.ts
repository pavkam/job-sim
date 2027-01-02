// How a second reader works out who works on farms and who pays for building. Written from the method texts, shares no code with
// farming.mjs and labour_building.mjs.

type Amounts = Readonly<Record<string, number | undefined>>;
const sum = (values: readonly number[]) => values.reduce((a, b) => a + b, 0);

/** The classes of the ILO by status in employment. Members of cooperatives stand with those on their own. */
const STATUS: Readonly<Record<string, readonly string[]>> = {
  employees: ['1'],
  employers: ['2'],
  alone: ['3', '4'],
  helping: ['5'],
};
/** The shares of those whose status is known, and how many of all workers have none. */
export function statusShares(people: Amounts): { shares: Map<string, number>; unclear: number } {
  const known = Object.entries(STATUS).flatMap(([status, classes]) => {
    const counts = classes.map(code => people[code]).filter(count => count !== undefined);
    return counts.length > 0 ? [[status, sum(counts)] as const] : [];
  });
  const all = sum(known.map(([, count]) => count));
  return {
    shares: new Map(known.map(([status, count]) => [status, count / all])),
    unclear: 1 - all / people.TOTAL!,
  };
}

/** Twelve months added up. A year with a month missing has no sum. */
export function yearOfMonths(months: ReadonlyMap<string, number>, year: number): number {
  const names = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const found = names.map(name => months.get(name + '-' + String(year).slice(2)));
  if (found.some(value => value === undefined || !Number.isFinite(value))) {
    throw new Error('A month of ' + year + ' is missing');
  }
  return sum(found as number[]);
}

export interface Buyers {
  homes_new: number;
  homes_renovation: number;
  business: number;
  state: number;
}
/** Each buyer's part of all building. The four must add up to what the publisher calls all work. */
export function buyersOf(amounts: Buyers, all: number): Buyers {
  const { homes_new, homes_renovation, business, state } = amounts;
  const total = homes_new + homes_renovation + business + state;
  if (!(Math.abs(total / all - 1) < 0.001)) {
    throw new Error('The buyers add up to ' + total + ', not to ' + all);
  }
  return {
    homes_new: homes_new / total,
    homes_renovation: homes_renovation / total,
    business: business / total,
    state: state / total,
  };
}
/** The part of repairs and improvements in building on homes: the mean of the countries that tell them apart. */
export const homesSplit = (countries: readonly Buyers[]) =>
  sum(countries.map(one => one.homes_renovation / (one.homes_new + one.homes_renovation))) /
  countries.length;

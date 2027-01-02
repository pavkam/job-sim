/** What people earn in a year who work for themselves or for somebody else, from the US survey SIPP. A test of results, no input. docs/research/self_employed_income.md */
export interface Month {
  readonly month: number;
  /** What came in from all work, below 0 where a business lost money. Absent in a month without work. */
  readonly earned?: number;
  /** Hours a week. Absent without work. */
  readonly hours?: number;
  /** Weeks with a job in the month. */
  readonly weeks?: number;
  readonly age: number;
  readonly weight: number;
  readonly sex: number;
}
export interface Job {
  readonly from: number;
  readonly to: number;
  /** 1 for an employer, 2 for themselves, 3 another arrangement. */
  readonly kind: number;
}
export interface Person {
  /** The same in every release: sample unit, person and panel. */
  readonly id: string;
  readonly months: readonly Month[];
  readonly jobs: readonly Job[];
}
export type Group = 'own' | 'employee';
export interface Year {
  readonly id: string;
  readonly group: Group;
  readonly earned: number;
  readonly weight: number;
  readonly age: number;
  readonly sex: number;
  /** In work all twelve months and for 35 hours a week or more on average. */
  readonly full: boolean;
}
const YEAR = 12;
const FULL = 35;
const OWN = 2;
const sum = (list: readonly number[]): number => list.reduce((all, one) => all + one, 0);

/** One person's year, or why they aren't counted. Nobody is left out for earning nothing or losing money. */
export function yearOf({
  id,
  months,
  jobs,
}: Person): Year | 'not a whole year' | 'no weight' | 'age' | 'no work' | 'two kinds' {
  const december = months.find(({ month }) => month === YEAR);
  if (new Set(months.map(({ month }) => month)).size !== YEAR || !december) {
    return 'not a whole year';
  }
  if (!(december.weight > 0)) {
    return 'no weight';
  }
  if (december.age < 20 || december.age > 62) {
    return 'age';
  }
  // Another arrangement counts with those who work for somebody else: only 2 is work of one's own.
  const kinds = new Set(jobs.map(({ kind }) => kind === OWN));
  const inWork = months.filter(({ month }) =>
    jobs.some(({ from, to }) => from <= month && month <= to),
  );
  if (inWork.length === 0) {
    return 'no work';
  }
  if (kinds.size !== 1) {
    return 'two kinds';
  }
  const hours = months.map(one => one.hours ?? 0);
  return {
    id,
    group: kinds.has(true) ? 'own' : 'employee',
    earned: sum(months.map(({ earned }) => earned ?? 0)),
    weight: december.weight,
    age: december.age,
    sex: december.sex,
    full: inWork.length === YEAR && sum(hours) / YEAR >= FULL,
  };
}

/** The first amount that this part of the weight doesn't go beyond. Losses and zeros count like any other amount. */
export function amountAt(people: readonly Year[], part: number): number {
  const sorted = [...people].sort((a, b) => a.earned - b.earned);
  const all = sum(sorted.map(({ weight }) => weight));
  let below = 0;
  return sorted.find(({ weight }) => (below += weight) >= part * all)!.earned;
}
const partOf = (people: readonly Year[], has: (one: Year) => boolean): number =>
  sum(people.filter(has).map(({ weight }) => weight)) / sum(people.map(({ weight }) => weight));
export function spreadOf(people: readonly Year[]) {
  return {
    people: people.length,
    mean:
      sum(people.map(({ earned, weight }) => earned * weight)) /
      sum(people.map(({ weight }) => weight)),
    at: [0.1, 0.25, 0.5, 0.75, 0.9].map(part => amountAt(people, part)),
    zero: partOf(people, ({ earned }) => earned === 0),
    loss: partOf(people, ({ earned }) => earned < 0),
  };
}

/** The same person in two years, in the same kind of work in both. */
export interface Pair {
  readonly before: Year;
  readonly after: Year;
  /** For both years together. The weight of one year is no replacement for it. */
  readonly weight: number;
}
export function pairsOf(
  before: readonly Year[],
  after: readonly Year[],
  weightOf: (id: string) => number | undefined,
): Pair[] {
  const then = new Map(before.map(one => [one.id, one]));
  return after.flatMap(one => {
    const was = then.get(one.id);
    const weight = weightOf(one.id);
    return was?.group === one.group && weight !== undefined && weight > 0
      ? [{ before: was, after: one, weight }]
      : [];
  });
}
/** Of those who earned something, who earns less than three quarters of it a year later. A loss is less. */
export function fellBy(
  pairs: readonly Pair[],
  weightOf: (pair: Pair) => number = ({ weight }) => weight,
): { readonly people: number; readonly part: number } {
  const from = pairs.filter(({ before }) => before.earned > 0);
  const fell = from.filter(({ before, after }) => after.earned < 0.75 * before.earned);
  return { people: from.length, part: sum(fell.map(weightOf)) / sum(from.map(weightOf)) };
}
/** Four times the mean square of how far the 240 replicates are from the whole: the survey's own rule (SIPP 2024, source and accuracy). */
export const errorFrom = (whole: number, replicates: readonly number[]): number =>
  Math.sqrt((4 * sum(replicates.map(one => (one - whole) ** 2))) / replicates.length);

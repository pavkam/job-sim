import { isAboutAsBefore } from '../app/aboutAsBefore';
import { formatMoney, formatPeople, formatPercent } from '../app/format';
import { dateOf, GROUP_IDS, nodeIndex, MOST_TIMES } from '../contract';
import type { MetricId, PlaceId, Run } from '../contract';
import { sayChanceInFull } from '../design/values';
import { wholeMonths } from './whole';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** The month that is under way after `entry` whole months, or the last one at the end. */
export function dateWords(
  run: Run,
  entry: number,
): { readonly month: string; readonly year: number } {
  const { year, month } = dateOf(run.scenario, Math.min(wholeMonths(run), entry + 1));
  return { month: MONTHS[month - 1]!, year };
}

const JOBLESS: readonly PlaceId[] = ['benefits', 'noIncome', 'leftWorkforce'];

/** Who moved in the month under way, for people who asked for less motion and so see nobody walk. */
export function movedWords(run: Run, entry: number): string {
  const at = Math.min(run.months, entry + 1);
  const jobless = JOBLESS.map(nodeIndex);
  let lost = 0;
  let found = 0;
  for (const { from, to, people } of run.flows) {
    if (from < GROUP_IDS.length && jobless.includes(to)) {
      lost += people[at]!;
    } else if (jobless.includes(from) && to < GROUP_IDS.length) {
      found += people[at]!;
    }
  }
  const { month, year } = dateWords(run, entry);
  return `In ${month} ${year}, ${formatPeople(lost)} people lost their job, ${formatPeople(found)} found one.`;
}

/** Whether the series still moves after this month: "no change yet" only then, else "no change", as on the stage. */
export function movesLater(values: ArrayLike<number>, baseline: number, entry: number): boolean {
  for (let month = entry + 1; month < values.length; month++) {
    if (Math.abs((values[month] ?? baseline) / baseline - 1) >= 0.0005) {
      return true;
    }
  }
  return false;
}

/**
 * "10% lower": direction in words, never in red or green. From twice as much on nobody can picture the percentage, so it says
 * what it was at the start.
 */
export function changeWords(
  value: number,
  baseline: number,
  words?: (value: number) => string,
  /** Whether it moves at some time after this month. */
  later = true,
): string {
  const change = value / baseline - 1;
  if (!Number.isFinite(change) || Math.abs(change) < 0.0005) {
    return later ? 'no change yet' : 'no change';
  }
  if (words && change >= 1) {
    return `was ${words(baseline)}`;
  }
  return `${formatPercent(Math.abs(change), 1, { steady: true })} ${change < 0 ? 'lower' : 'higher'}`;
}

/** The same for one of the numbers with a name, some of which are too close to the start to say a direction. */
export const metricChange = (
  id: MetricId,
  value: number,
  baseline: number,
  words?: (value: number) => string,
  later = true,
): string =>
  isAboutAsBefore({ of: 'metric', id }, value, baseline)
    ? 'about as before'
    : changeWords(value, baseline, words, later);

export function metricWords(id: MetricId, value: number): string {
  if (id === 'gini') {
    return `Gini ${(value * 100).toFixed(1)}`;
  }
  const money = formatMoney(value, 'word', { steady: true });
  return id === 'averagePay' ? `${money} a year` : money;
}

export { MOST_TIMES };

/** How many times one is of the other: "8.2 times". */
export const timesWords = (ratio: number) =>
  ratio < MOST_TIMES ? `${ratio.toFixed(1)} times` : `over ${MOST_TIMES} times`;

/** Since when unrest has lasted at this entry, or null while there is none. */
export function unrestSince(run: Run, entry: number): string | null {
  const now = run.unrest.find(({ from, to }) => from <= entry && entry <= to);
  if (!now) {
    return null;
  }
  const { year, month } = dateOf(run.scenario, now.from);
  return `${MONTHS[month - 1]!} ${year}`;
}

/** When serious unrest last broke out in this run: "one example: Nov 2042", or null before the first time. */
export function outbreakWords(run: Run, entry: number): string | null {
  const last = run.unrest.findLast(({ from }) => from <= entry);
  if (!last) {
    return null;
  }
  const { year, month } = dateOf(run.scenario, last.from);
  // The range stands on the same line, and a long month would run into it.
  return `one example: ${MONTHS[month - 1]!.slice(0, 3)} ${year}`;
}

/** The chance of serious unrest within a year: "12%, between 0.5% and 33%". */
export const unrestWords = ({ metrics, unrestRange }: Run, entry: number): string =>
  sayChanceInFull(
    metrics.unrestChance.values[entry]!,
    unrestRange.low[entry]!,
    unrestRange.high[entry]!,
  );

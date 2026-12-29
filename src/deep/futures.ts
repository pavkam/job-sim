/** What two futures differ in, worked out from their runs. No screen, no React. */
import { formatMoney, formatPeople, formatPercent } from '../app/format';
import { nodeIndex } from '../contract';
import type { MetricId, NodeId, Run, SimulatedFigure } from '../contract';
import { changeWords, MOST_TIMES, rangeWords, timesWords } from '../stage/words';

export interface FutureRow {
  readonly id: string;
  readonly name: string;
  /** What the (i) explains. */
  readonly figure: SimulatedFigure;
  readonly words: (run: Run, entry: number) => string;
  /** One value for a dot, two for a band. */
  readonly values: (run: Run) => readonly (Float64Array | readonly number[])[];
  /** Without the shock. */
  readonly start: (run: Run) => number;
  /** Whether more of it is better. */
  readonly more: boolean;
}

const metric = (
  id: MetricId,
  name: string,
  words: (value: number) => string,
  more = false,
): FutureRow => ({
  id,
  name,
  figure: { of: 'metric', id },
  words: (run, entry) => words(run.metrics[id].values[entry]!),
  values: run => [run.metrics[id].values],
  start: run => run.metrics[id].baseline,
  more,
});

const people = (id: NodeId, name: string, after = ''): FutureRow => ({
  id,
  name,
  figure: { of: 'people', id },
  words: (run, entry) =>
    `${formatPeople(run.people[nodeIndex(id)]![entry]!, 'word', { steady: true })}${after}`,
  values: run => [run.people[nodeIndex(id)]!],
  start: run => run.people[nodeIndex(id)]![0]!,
  more: false,
});

const timesIn = (run: Run) =>
  Array.from(run.fifths[4]!, (highest, k) => Math.min(MOST_TIMES, highest / run.fifths[0]![k]!));

const money = (value: number) => formatMoney(value, 'word', { steady: true });
const share = (value: number) => formatPercent(value, 1, { steady: true });

export const FUTURE_ROWS: readonly FutureRow[] = [
  metric(
    'employed',
    'People with work',
    value => formatPeople(value, 'word', { steady: true }),
    true,
  ),
  people('noIncome', 'Out of work, no income'),
  metric('averagePay', 'Average pay a year', money, true),
  metric('consumption', 'Household spending', money, true),
  metric('taxRevenue', 'Tax income', money, true),
  metric('publicDebt', 'State debt', value => `${formatPercent(value, 0)} of GDP`),
  metric('mortgageDefaults', 'Home loans not paid', share),
  {
    id: 'gini',
    name: 'Highest 20 to lowest 20',
    figure: { of: 'gap', id: 'fifths' },
    words: (run, entry) => timesWords(timesIn(run)[entry]!),
    values: run => [timesIn(run)],
    start: run => timesIn(run)[0]!,
    more: false,
  },
  {
    id: 'unrestChance',
    name: 'Unrest within a year',
    figure: { of: 'metric', id: 'unrestChance' },
    words: (run, entry) => rangeWords(run.unrestRange, entry),
    values: run => [run.unrestRange.low, run.unrestRange.high],
    start: () => 0,
    more: false,
  },
  people('diedEarly', 'Died early', ' more'),
];

/**
 * Where each value stands from 0, as without the shock or better, to 1, the worst month of either run. The scale is the
 * same for the whole run, so a dot that moves means that something changed.
 */
export function placesFor(
  row: FutureRow,
  runs: readonly Run[],
): (run: Run, entry: number) => number[] {
  const worse = (run: Run, value: number) =>
    Math.max(0, (value - row.start(run)) * (row.more ? -1 : 1));
  const series = new Map(runs.map(run => [run, row.values(run)]));
  let worst = 0;
  series.forEach((all, run) =>
    all.forEach(values => {
      for (const value of values) {
        worst = Math.max(worst, worse(run, value));
      }
    }),
  );
  return (run, entry) =>
    (series.get(run) ?? []).map(values => (worst > 0 ? worse(run, values[entry]!) / worst : 0));
}

/** The largest difference in one sentence, always told from the side of the future with more work. */
export function differenceWords(
  run: Run,
  other: { readonly run: Run; readonly name: string },
  entry: number,
): string {
  const here = run.metrics.employed.values[entry]!;
  const there = other.run.metrics.employed.values[entry]!;
  if (Math.abs(there - here) < here * 0.001) {
    return `About as many people have work as in “${other.name}”.`;
  }
  return `${formatPeople(Math.abs(there - here))} ${there > here ? 'fewer' : 'more'} people have work than in “${other.name}”.`;
}

/** Whether the other run is another country under the same curves (DESIGN.md, "Two countries"). */
export const isOtherCountry = (run: Run, other: Run) => other.scenario.where !== run.scenario.where;

const workersAtStart = (run: Run) => run.metrics.employed.values[0] ?? 0;

/** "8.1 of 100 workers", the unit of a country comparison: those who had work before the shock. */
const ofWorkers = (run: Run, value: number, per = 100) => {
  const start = workersAtStart(run);
  const share = start > 0 ? (value / start) * per : 0;
  return share >= 10 ? Math.round(share).toString() : share.toFixed(1);
};

/** As FUTURE_ROWS, but only in shares: two countries are never compared in amounts (DESIGN.md, "Two countries"). */
export const COUNTRY_ROWS: readonly FutureRow[] = FUTURE_ROWS.map(row => {
  switch (row.id) {
    case 'employed':
      return {
        ...row,
        words: (run, entry) => `${ofWorkers(run, run.metrics.employed.values[entry]!)} of 100`,
      };
    case 'noIncome':
      return {
        ...row,
        words: (run, entry) =>
          `${ofWorkers(run, run.people[nodeIndex('noIncome')]![entry]!)} of 100 workers`,
      };
    case 'diedEarly':
      return {
        ...row,
        words: (run, entry) =>
          `${ofWorkers(run, run.people[nodeIndex('diedEarly')]![entry]!, 100_000)} of 100,000 more`,
      };
    case 'averagePay':
    case 'consumption':
    case 'taxRevenue': {
      const id = row.id;
      return {
        ...row,
        words: (run, entry) =>
          changeWords(run.metrics[id].values[entry]!, run.metrics[id].baseline),
      };
    }
    default:
      return row;
  }
});

const capitalFirst = (words: string) => words.charAt(0).toUpperCase() + words.slice(1);

/** The largest difference of two countries in one sentence, in jobs per 100 workers. */
export function countryDifferenceWords(
  run: Run,
  other: { readonly run: Run; readonly name: string },
  ownName: string,
  entry: number,
): string {
  const gone = (one: Run) => {
    const start = workersAtStart(one);
    return start > 0 ? ((start - one.metrics.employed.values[entry]!) / start) * 100 : 0;
  };
  const here = gone(run);
  const there = gone(other.run);
  if (Math.round(here) === Math.round(there)) {
    return `About as many of 100 jobs are gone in ${ownName} as in ${other.name}.`;
  }
  // Above nothing but below a half, a 0 would read as if no job had gone.
  const count = (share: number) =>
    share > 0 && Math.round(share) === 0 ? 'fewer than 1' : String(Math.round(share));
  return `${capitalFirst(count(here))} of 100 jobs are gone in ${ownName}, ${count(there)} in ${other.name}.`;
}

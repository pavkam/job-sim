/** What two futures differ in, worked out from their runs. No screen, no React. */
import { WITHOUT_IT } from '../policies/words';
import { formatMoney, formatPeople, formatPercent } from '../app/format';
import { nodeIndex } from '../contract';
import type { MetricId, NodeId, Run, SimulatedFigure } from '../contract';
import { sayPercent, sayWhole } from '../design/values';
import { informalPart, jobsOf, shareGone } from '../world/jobsGone';
import { sayChance } from '../design/values';
import { NOT_LIKELY, reasonsAt } from '../stage/beyond';
import { changeWords, MOST_TIMES, timesWords, unrestWords } from '../stage/words';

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
    name: 'Highest to lowest 20%',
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
    words: (run, entry) =>
      reasonsAt(run, entry).length > 0
        ? `${sayChance(run.metrics.unrestChance.values[entry]!)}, ${NOT_LIKELY}`
        : unrestWords(run, entry),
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
  const place = other.name === WITHOUT_IT ? 'without this answer' : `in “${other.name}”`;
  if (Math.abs(there - here) < here * 0.001) {
    return `About as many people have work as ${place}.`;
  }
  return `${formatPeople(Math.abs(there - here))} ${there > here ? 'fewer' : 'more'} people have work than ${place}.`;
}

/** Whether the other run is another country under the same curves (DESIGN.md, "Two countries"). */
export const isOtherCountry = (run: Run, other: Run) => other.scenario.where !== run.scenario.where;

const workersAtStart = (run: Run) => run.metrics.employed.values[0] ?? 0;

/** The unit of a country comparison: a part of those who had work before the shock. */
const ofWorkers = (run: Run, value: number) => {
  const start = workersAtStart(run);
  return start > 0 ? value / start : 0;
};

/** As FUTURE_ROWS, but only in shares: two countries are never compared in amounts (DESIGN.md, "Two countries"). */
export const COUNTRY_ROWS: readonly FutureRow[] = FUTURE_ROWS.map(row => {
  switch (row.id) {
    case 'employed':
      return {
        ...row,
        words: (run, entry) =>
          `${sayPercent(ofWorkers(run, run.metrics.employed.values[entry]!))} of the start`,
      };
    case 'noIncome':
      return {
        ...row,
        words: (run, entry) =>
          `${sayPercent(ofWorkers(run, run.people[nodeIndex('noIncome')]![entry]!))} of workers`,
      };
    case 'diedEarly':
      return {
        ...row,
        words: (run, entry) =>
          `${Math.round(ofWorkers(run, run.people[nodeIndex('diedEarly')]![entry]!) * 100_000)} of 100,000 more`,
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

/** From this part on of those who lost their job, informal work is why so many still work. */
const WORTH_SAYING = 0.1;

/** The largest difference of two countries in one sentence, in the share of jobs that are gone. */
export function countryDifferenceWords(
  run: Run,
  other: { readonly run: Run; readonly name: string },
  ownName: string,
  entry: number,
): string {
  const gone = (one: Run) => Math.max(0, shareGone(jobsOf(one, entry)));
  const [here, there] = [sayWhole(gone(run)), sayWhole(gone(other.run))];
  const informal = [
    { name: ownName, part: informalPart(jobsOf(run, entry)) },
    { name: other.name, part: informalPart(jobsOf(other.run, entry)) },
  ].flatMap(({ name, part }) =>
    part !== undefined && part >= WORTH_SAYING ? [`${sayPercent(part)} in ${name}`] : [],
  );
  const since =
    informal.length > 0
      ? ` Of the people who lost them, ${informal.join(' and ')} now do informal work.`
      : '';
  if (here === there) {
    return `About the same share of jobs is gone in ${ownName} as in ${other.name}.${since}`;
  }
  return `${capitalFirst(here)} of jobs are gone in ${ownName}, ${there} in ${other.name}.${since}`;
}

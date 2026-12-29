/**
 * Two countries under the same curves (DESIGN.md, "Two countries"): only shares are compared, never amounts. The other
 * run is scaled to this country, so lines, ink marks and percentages work as they are.
 */
import {
  METRICS,
  type Cause,
  type ContrastAt,
  type MetricId,
  type Run,
  type Series,
} from '../contract';

const scaleArray = (values: Float64Array, factor: number) => values.map(value => value * factor);

const startOf = (values: Float64Array) => values[0] ?? 0;

/**
 * The other country's run in this country's size: each money series times own start / other start, people times own
 * workers / other workers at the start. Shares, indexes and the fifths stay as they are.
 */
export function scaledTo(own: Run, other: Run): Run {
  const ownWorkers = startOf(own.metrics.employed.values);
  const otherWorkers = startOf(other.metrics.employed.values);
  const people = otherWorkers > 0 ? ownWorkers / otherWorkers : 1;
  const metrics = Object.fromEntries(
    METRICS.map(({ id, unit }) => {
      const series: Series = other.metrics[id];
      const mine = own.metrics[id];
      const factor =
        unit === 'people'
          ? people
          : unit === 'usd_per_year' && series.baseline !== 0
            ? mine.baseline / series.baseline
            : 1;
      return [
        id,
        factor === 1
          ? series
          : {
              values: scaleArray(series.values, factor),
              baseline: series.baseline * factor,
              causes: series.causes.map((cause): Cause => ({
                ...cause,
                values: scaleArray(cause.values, factor),
              })),
            },
      ];
    }),
  ) as Record<MetricId, Series>;
  const groups = Object.fromEntries(
    Object.entries(other.groups).map(([id, { pay }]) => {
      const mine = own.groups[id as keyof Run['groups']].pay;
      const factor = startOf(pay) > 0 ? startOf(mine) / startOf(pay) : 1;
      return [id, { pay: scaleArray(pay, factor) }];
    }),
  ) as Run['groups'];
  return {
    ...other,
    total: other.total * people,
    people: other.people.map(values => scaleArray(values, people)),
    flows: other.flows.map(flow => ({ ...flow, people: scaleArray(flow.people, people) })),
    metrics,
    groups,
    longOut: scaleArray(other.longOut, people),
    informal: scaleArray(other.informal, people),
    occupations: other.occupations.map(one => ({ ...one, people: scaleArray(one.people, people) })),
    sectors: other.sectors.map(one => ({ ...one, people: scaleArray(one.people, people) })),
  };
}

/** How much smaller the economy is in a month, as a share: 0.074 is 7.4% smaller. */
export const smallerAt = (run: Run, month: number) =>
  1 - (run.metrics.gdp.values[month] ?? run.metrics.gdp.baseline) / run.metrics.gdp.baseline;

/** Jobs gone of 100 that there were at the start. */
export const jobsGoneAt = (run: Run, month: number) => {
  const start = startOf(run.metrics.employed.values);
  return start > 0 ? ((start - (run.metrics.employed.values[month] ?? start)) / start) * 100 : 0;
};

/** How many work, as a part of those who had work at the start: what is left beside jobsGoneAt. New jobs can bring it above 1. */
export const stillWorkingAt = (run: Run, month: number) => 1 - jobsGoneAt(run, month) / 100;

/** The month the economy of a run is lowest, and how much smaller it is then. */
function lowest(run: Run): { readonly month: number; readonly smaller: number } {
  let month = 0;
  let smaller = 0;
  for (let m = 1; m <= run.months; m += 1) {
    const now = smallerAt(run, m);
    if (now > smaller) {
      smaller = now;
      month = m;
    }
  }
  return { month, smaller };
}

/**
 * The one month the comparison speaks of: the one in which the economy of the country that is hit harder is lowest. It
 * stays while the run plays.
 */
export function harderMonth(
  own: Run,
  other: Run,
): { readonly month: number; readonly ownHarder: boolean } {
  const mine = lowest(own);
  const theirs = lowest(other);
  const ownHarder = mine.smaller >= theirs.smaller;
  return { month: ownHarder ? mine.month : theirs.month, ownHarder };
}

const cap = (words: string) => words.charAt(0).toUpperCase() + words.slice(1);

/** One decimal, as both countries are shown: "7.4". */
const tenth = (share: number) => (Math.round(share * 1000) / 10).toFixed(1);

export interface TwoWords {
  /** "the United States": the country hit harder, or undefined when both are hit about alike. */
  readonly harder: string | undefined;
  /** "The same curves hit the United States harder" or "The same curves hit both about alike." */
  readonly head: string;
  /** "But more people keep working in India." when the jobs say the opposite of the economy. */
  readonly but: string | undefined;
  /** The country where at least 3 of 100 fewer jobs are gone, whatever the economies do. */
  readonly fewerJobs?: string | undefined;
}

/**
 * The sentence under the two countries (DESIGN.md): "harder" means the economy; if the jobs say the opposite, a second
 * sentence says so. The reason itself comes from the model and is added by the caller, never written here.
 */
export function twoWords(
  own: Run,
  other: Run,
  month: number,
  ownName: string,
  otherName: string,
): TwoWords {
  const mine = smallerAt(own, month);
  const theirs = smallerAt(other, month);
  if (tenth(mine) === tenth(theirs)) {
    // Economies alike, jobs not: the jobs get their own sentence (UX, task 313: the United Kingdom beside DR Congo).
    const jobsOwn = jobsGoneAt(own, month);
    const jobsOther = jobsGoneAt(other, month);
    if (Math.abs(jobsOwn - jobsOther) >= 3) {
      const fewerJobs = jobsOwn < jobsOther ? ownName : otherName;
      return {
        harder: undefined,
        head: 'The economy shrinks about alike in both.',
        but: `But more people keep working in ${fewerJobs}.`,
        fewerJobs,
      };
    }
    return { harder: undefined, head: 'The same curves hit both about alike.', but: undefined };
  }
  const ownHarder = mine > theirs;
  const harder = ownHarder ? ownName : otherName;
  const jobsMine = jobsGoneAt(own, month);
  const jobsTheirs = jobsGoneAt(other, month);
  const fewerGone = ownHarder ? jobsMine < jobsTheirs : jobsTheirs < jobsMine;
  const differs = Math.round(jobsMine) !== Math.round(jobsTheirs);
  return {
    harder,
    head: `The same curves hit ${harder} harder`,
    but: fewerGone && differs ? `But more people keep working in ${harder}.` : undefined,
    fewerJobs:
      Math.abs(jobsMine - jobsTheirs) >= 3
        ? jobsMine < jobsTheirs
          ? ownName
          : otherName
        : undefined,
  };
}

export { cap as capitalFirst, tenth as oneDecimalShare };

/** "The same curves hit the United States harder. The largest reason: …" (UX: a reason counts from 15% of the gap). */
export function sentence(words: TwoWords, at: ContrastAt | undefined): string {
  if (!at) {
    return words.harder ? `${words.head}.` : words.head;
  }
  if (!at.harder) {
    // The model calls the economies alike; what the jobs do follows here (UX, task 313).
    return words.fewerJobs
      ? `The economy shrinks about alike in both. But more people keep working in ${words.fewerJobs}.`
      : 'The same curves hit both about alike.';
  }
  const [first] = at.reasons;
  return first
    ? `${words.head}. The largest reason: ${first.because}.`
    : `${words.head}. The two countries differ in many ways at once. No single one explains it.`;
}

/** What the notice at the top of Watch says: what the simulation is, or which figure is outside what the model was built on. */
import type { BeyondWhy, Run, WorldRun } from '../contract';
import { sayPercent } from '../design/values';
import { dateWords } from './words';

const points = (limit: number): string =>
  `${(limit * 100).toFixed(1).replace(/\.0$/, '')} percentage points`;

/** Each figure that can be outside: its name, and what it was in the real crisis that went furthest. */
const FIGURES: Readonly<
  Record<BeyondWhy, { readonly name: string; readonly real: (limit: number) => string }>
> = {
  jobs: {
    name: 'Missing jobs',
    real: limit => `they were ${sayPercent(limit)} of all who worked or looked for work`,
  },
  unemployment: { name: 'Unemployment', real: limit => `it rose by ${points(limit)}` },
  gdp: { name: 'GDP', real: limit => `it fell by ${sayPercent(limit)}` },
  consumption: { name: 'Household spending', real: limit => `it fell by ${sayPercent(limit)}` },
  pay: { name: 'What pay buys', real: limit => `it fell by ${sayPercent(limit)}` },
  prices: {
    name: 'Prices',
    real: limit => `how much they rise in a year changed by ${points(limit)}`,
  },
  badLoans: { name: 'Bad loans', real: limit => `they rose by ${points(limit)}` },
  publicDebt: { name: 'State debt', real: limit => `it grew by ${sayPercent(limit)} of GDP` },
};

/** Figures for which too few crises have records, so nothing warns of them. A test holds this against the engine's own list. */
export const NO_LIMIT_YET: readonly BeyondWhy[] = ['pay', 'badLoans'];

const list = new Intl.ListFormat('en', { type: 'conjunction' });
/** "What pay buys, prices, and bad loans" */
export const noLimitWords = (): string => {
  const [first = '', ...rest] = NO_LIMIT_YET.map(why => FIGURES[why].name);
  return list.format([first, ...rest.map(name => name.toLowerCase())]).replace(/, and /, ' and ');
};

/** Beside the chance of unrest, once in a view, while the run is "Too extreme for this model". */
export const NOT_LIKELY = 'not to be read as likely';

/** The first month in which any figure is outside. */
export const beyondFrom = ({ beyondAll }: Run): number | undefined => beyondAll?.[0]?.from;

/** The first month in which more jobs are missing than in any real crisis. */
export const beyondJobsFrom = ({ beyondAll }: Run): number | undefined =>
  beyondAll?.find(({ why }) => why === 'jobs')?.from;

export interface Reason {
  readonly name: string;
  /** "from May 2031" */
  readonly when: string;
  /** "In Greece from 2008 to 2013 it fell by 27%." */
  readonly real: string;
}

/** "Greece from 2008 to 2013", from "Greece, 2008 to 2013" and whatever is said behind it. */
const crisisOf = (measuredIn: string): string =>
  measuredIn.replace(/^(.+), (\d{4} to \d{4}).*$/, '$1 from $2');

/** Why the run can't be trusted in this month: every figure that is outside, earliest first. Empty while it can. */
export const reasonsAt = (run: Run, entry: number): readonly Reason[] =>
  (run.beyondAll ?? [])
    .filter(({ from }) => entry >= from)
    .map(({ why, from, limit, measuredIn, within }, k, all) => {
      const { month, year } = dateWords(run, from);
      const { name, real } = FIGURES[why];
      const crisis = crisisOf(measuredIn);
      const isSame = k > 0 && crisisOf(all[k - 1]!.measuredIn) === crisis;
      const where = isSame ? 'There' : `In ${crisis}`;
      // What builds up slowly is no crisis. Only a rise as fast as there counts.
      const time = within === undefined ? '' : ` within ${Math.round(within / 12)} years`;
      return { name, when: `from ${month} ${year}`, real: `${where} ${real(limit)}${time}.` };
    });

/**
 * How many effects are used further out than their studies saw, and from when. Less than a figure that is outside: the run isn't
 * beyond all experience, but these effects are less sure. Undefined while there are none.
 */
export function studiesAt(
  run: Run,
  entry: number,
): { readonly effects: number; readonly since: string } | undefined {
  const outside = (run.beyondStudies ?? []).filter(({ from }) => entry >= from);
  const [first] = outside;
  if (!first) {
    return undefined;
  }
  const { month, year } = dateWords(run, first.from);
  return { effects: new Set(outside.map(({ effect }) => effect)).size, since: `${month} ${year}` };
}

/** The tenth year begins. */
const LATE = 9 * 12;
/** Below half a percent a loss is no more than noise. */
const LEAST = 0.005;

/**
 * Whether jobs are still missing so late in the run that the loss is probably too large: the model doesn't know the workplaces that
 * companies build in time because people are free to work there.
 */
export const isLateLoss = ({ metrics: { employed } }: Run, entry: number): boolean =>
  entry >= LATE && (employed.values[entry] ?? employed.baseline) < employed.baseline * (1 - LEAST);

interface Outside {
  /** The countries of a world run that are outside in this month, in the order of the run. */
  readonly countries: readonly string[];
  readonly of: number;
}

export const outsideAt = ({ countries, beyond }: WorldRun, entry: number): Outside => ({
  countries: countries.filter((_, c) => entry >= (beyond[c]?.from ?? Infinity)),
  of: countries.length,
});

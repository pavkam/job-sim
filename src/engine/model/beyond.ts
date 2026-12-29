import type { Beyond, BeyondLimit, BeyondWhy, Run } from '../../contract';
import { LIMITS, type Limit } from './limits';

type Pieces = Pick<Run, 'metrics' | 'informal' | 'total'> & Partial<Pick<Run, 'money'>>;

/**
 * How far each figure of a run has moved by an entry, measured as its limit is. Undefined where the run has no such figure. `span`
 * is how many months the crisis of the limit took, for figures that build up over time.
 */
const MOVES: Readonly<
  Record<BeyondWhy, (run: Pieces, span: number) => ((m: number) => number) | undefined>
> = {
  // Who fell back on informal work counts as working, but their job is missing all the same.
  jobs: ({ metrics, informal, total }) => {
    const { values, baseline } = metrics.employed;
    return m => (baseline - values[m]! + informal[m]!) / total;
  },
  unemployment: ({ metrics }) => {
    const { values, baseline } = metrics.unemploymentRate;
    return m => values[m]! - baseline;
  },
  gdp: ({ metrics }) => fall(metrics.gdp),
  consumption: ({ metrics }) => fall(metrics.consumption),
  // What pay buys: where the run has prices of its own, pay is divided by them.
  pay: ({ metrics, money }) => {
    const { values, baseline } = metrics.averagePay;
    const prices = money?.priceLevel.values;
    return m => (baseline > 0 ? 1 - values[m]! / (prices?.[m] ?? 1) / baseline : 0);
  },
  // Without money of its own the run keeps prices as they were.
  prices: ({ money }) => {
    if (money === undefined) {
      return undefined;
    }
    const { values } = money.priceLevel;
    return m => Math.abs(values[m]! / values[Math.max(0, m - 12)]! - 1);
  },
  badLoans: ({ metrics }) => {
    const { values, baseline } = metrics.badLoans;
    return m => values[m]! - baseline;
  },
  // Debt adds up what each year borrowed, so a run of many years reaches any height in the end. What a crisis measured is how
  // fast it rose: the largest rise over a stretch no longer than the crisis took.
  publicDebt: ({ metrics }, span) => {
    const { values } = metrics.publicDebt;
    return m => {
      let lowest = values[m]!;
      for (let k = Math.max(0, m - span); k < m; k++) {
        lowest = Math.min(lowest, values[k]!);
      }
      return values[m]! - lowest;
    };
  },
};

function fall({ values, baseline }: { readonly values: Float64Array; readonly baseline: number }) {
  return (m: number) => (baseline > 0 ? 1 - values[m]! / baseline : 0);
}

/** Every figure of the run that moves further than in any crisis on record, from the first month it does, earliest first. */
export function beyondLimits(run: Pieces, limits: readonly Limit[] = LIMITS): BeyondLimit[] {
  const entries = run.metrics.employed.values.length;
  return limits
    .flatMap(({ why, measure, limit, crisis, year, measuredIn }) => {
      const span = 12 * (year - crisis.from);
      const moved = MOVES[why](run, span);
      if (moved === undefined) {
        return [];
      }
      for (let m = 0; m < entries; m++) {
        const value = moved(m);
        if (value > limit) {
          return [
            {
              from: m,
              why,
              measure,
              value,
              limit,
              measuredIn:
                why === 'publicDebt'
                  ? `${measuredIn}, a rise within ${span / 12} years`
                  : measuredIn,
              iso3: crisis.iso3,
              years: [crisis.from, year] as const,
              ...(why === 'publicDebt' && { within: span }),
            },
          ];
        }
      }
      return [];
    })
    .sort((a, b) => a.from - b.from);
}

/** From when on more jobs are missing than in any crisis on record. Kept until the screen reads `beyondAll`. */
export function beyondReal(run: Pieces, limits: readonly Limit[] = LIMITS): Beyond | undefined {
  const jobs = beyondLimits(run, limits).find(({ why }) => why === 'jobs');
  return jobs === undefined ? undefined : { from: jobs.from, why: 'jobs' };
}

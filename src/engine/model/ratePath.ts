/**
 * How long everybody expects the central bank's rate to stay away from its start: one path, read by lenders, buyers of homes, builders
 * of machines and owners alike. A gap closes as the country's slumps did, and the bank follows its own rule on that way. How long the
 * gap has been open plays no part. Read only under the new rules (NewRules in simulation.ts). See docs/model/expected-path.md.
 */

/** What everybody knows of a bank and its country. Rates are shares a year. */
export interface RateRule {
  readonly rate0: number;
  /** The lowest that the rate can go. */
  readonly floor: number;
  /** Months in which a gap shrinks to 1/e of itself, as the country's slumps did (`slump_months`). */
  readonly gapFades: number;
  /** Months over which the bank means to close a gap. */
  readonly closesWithin: number;
  /** The part of what it adds for prices that is left a month later. */
  readonly smoothing: number;
}

/** Where the bank stands this month, against its rate at the start. Wishes, so they may lie below the floor. */
export interface RateNow {
  /** What would close the gap. */
  readonly needed: number;
  /** How far the bank has gone for it. */
  readonly forGap: number;
  readonly forPrices: number;
}

export interface RatePath {
  /** How far it lies from the start so many months from now, 0 for today. */
  readonly away: (months: number) => number;
  /** How far its mean over the coming years lies from the start. */
  readonly moved: (years: number) => number;
  /** The rate so many months from now, 0 for today. */
  readonly rateIn: (months: number) => number;
  /** Its mean over the coming years. */
  readonly mean: (years: number) => number;
}

/** What people make of where the bank stands. */
export type ExpectRate = (rule: RateRule) => (now: RateNow) => RatePath;

const MONTHS = 12;

/** A path from the distance to the start in each month to come, worked out only as far as somebody asks. */
function pathOf(rate0: number, next: () => number): RatePath {
  const away: number[] = [];
  const sums = [0];
  const upTo = (months: number): void => {
    while (away.length < months) {
      const distance = next();
      away.push(distance);
      sums.push(sums[sums.length - 1]! + distance);
    }
  };
  const moved = (years: number): number => {
    const months = Math.max(1, Math.round(years * MONTHS));
    upTo(months);
    return sums[months]! / months;
  };
  const awayIn = (months: number): number => {
    upTo(months + 1);
    return away[months]!;
  };
  return {
    moved,
    away: awayIn,
    rateIn: months => rate0 + awayIn(months),
    mean: years => rate0 + moved(years),
  };
}

/** The gap closes, and the bank takes its rate back as its own rule says. */
export const comesBack: ExpectRate =
  ({ rate0, floor, gapFades, closesWithin, smoothing }) =>
  now => {
    const left = Math.exp(-1 / gapFades);
    const lowest = floor - rate0;
    let { needed, forGap, forPrices } = now;
    return pathOf(rate0, () => {
      const distance = Math.max(lowest, forGap + forPrices);
      needed *= left;
      forGap += (needed - forGap) / closesWithin;
      forPrices *= smoothing;
      return distance;
    });
  };

/** The other end: whatever the rate is today, it stays. */
export const staysForGood: ExpectRate =
  ({ rate0, floor }) =>
  ({ forGap, forPrices }) => {
    const distance = Math.max(floor - rate0, forGap + forPrices);
    return pathOf(rate0, () => distance);
  };

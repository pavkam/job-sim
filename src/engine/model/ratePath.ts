/**
 * How long everybody expects the central bank's rate to stay away from its start: one path, read by lenders, buyers of homes, builders
 * of machines and owners alike. A gap closes as the country's slumps did, and the bank follows its own rule on that way. How long the
 * gap has been open plays a part only where people learn that a rate stays (`learnsToStay`). Read only under the new rules (NewRules in simulation.ts). See docs/model/expected-path.md.
 */

import { beginLastingIncome } from './lastingIncome';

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
  /** The part of the change in the rate due to a lasting rise in the inflation goal. */
  readonly normal?: number;
  /** Of `needed`, what people take for lasting (`learnsToStay`). Read only where it is learned. */
  readonly lasting?: number;
}

export interface RatePath {
  /** How far it lies from the start so many months from now, 0 for today. */
  readonly away: (months: number) => number;
  /** The same if there were no floor: how far the bank would go so many months from now. */
  readonly wanted: (months: number) => number;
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

/** A path from what the bank wants in each month to come, worked out only as far as somebody asks. `lowest`: how far it can go at all. */
function pathOf(rate0: number, lowest: number, next: () => number): RatePath {
  const wants: number[] = [];
  const away: number[] = [];
  const sums = [0];
  const upTo = (months: number): void => {
    while (away.length < months) {
      const want = next();
      const distance = Math.max(lowest, want);
      wants.push(want);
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
    wanted: months => {
      upTo(months + 1);
      return wants[months]!;
    },
    away: awayIn,
    rateIn: months => rate0 + awayIn(months),
    mean: years => rate0 + moved(years),
  };
}

/** A part of the gap stays, the rest closes, and the bank follows its own rule on that way. */
const wayBack =
  ({ rate0, floor, gapFades, closesWithin, smoothing }: RateRule, lasting: number) =>
  (now: RateNow): RatePath => {
    const left = Math.exp(-1 / gapFades);
    let { forGap, forPrices } = now;
    let passing = now.needed - lasting;
    return pathOf(rate0, floor - rate0, () => {
      const want = forGap + forPrices;
      passing *= left;
      forGap += (lasting + passing - forGap) / closesWithin;
      forPrices =
        now.normal === undefined
          ? forPrices * smoothing
          : now.normal + (forPrices - now.normal) * smoothing;
      return want;
    });
  };

/** All of the gap closes, however long it is there, and the bank takes its rate back. */
export const comesBack: ExpectRate = rule => now => wayBack(rule, 0)(now);

/** What people have learned to take for lasting stays, and only the rest closes. */
export const isLearned: ExpectRate = rule => now => wayBack(rule, now.lasting ?? 0)(now);

/**
 * What of the gap people take for lasting. They learn it as whether their own income lasts, over the months that slumps lasted here: more
 * of it the longer it is there, never more than there is, and nothing of a gap that has closed. By what would close the gap and not by the
 * rate, which stands still at its floor.
 */
export function learnsToStay(gapFades: number) {
  const learned = beginLastingIncome(gapFades, { lasting: 1, passing: 0 });
  return {
    /** Takes in what would close the gap this month. People expect this month's path by what they knew before. */
    step: (needed: number): void => void learned.step(needed),
    /** What of this month's gap people take for lasting: what they knew before, and never more than there is now. */
    lasting: (needed: number): number =>
      Math.max(Math.min(0, needed), Math.min(Math.max(0, needed), learned.lasting())),
  };
}

/** The other end: whatever the rate is today, it stays. */
export const staysForGood: ExpectRate =
  ({ rate0, floor }) =>
  ({ forGap, forPrices }) => {
    const want = forGap + forPrices;
    return pathOf(rate0, floor - rate0, () => want);
  };

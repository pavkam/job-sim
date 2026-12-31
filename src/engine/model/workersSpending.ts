/**
 * What people at work spend of a change in what they earn, after tax. They learn over time whether it lasts, at the pace of owners
 * (lastingIncome.ts). Who has no work goes by other rules, in labour.ts. Design: docs/model/workplaces.md, rule 2.
 */
import { beginLastingIncome } from './lastingIncome';
import { sumOf } from './numbers';

export interface WorkersSetup {
  /** Months in which most of a change is taken for lasting: how long slumps lasted here. */
  readonly learnMonths: number;
  /** Of a lasting dollar, what they spend. */
  readonly ofLasting: number;
  /** Of a dollar that may pass, by group. */
  readonly ofPassing: readonly number[];
}
/** All against the start, dollars a year. */
export interface EarnedNow {
  /** What people at work have less than at their group's usual pay, by group. */
  readonly shortBy: ArrayLike<number>;
  /** What people have more because more of them work, or work where pay is higher. */
  readonly byWhere: number;
  /** Of that, what comes with orders that end (comesOnce.ts). Nobody takes it for lasting. */
  readonly once?: number;
  /** What the same pay buys more. */
  readonly byPrices: number;
}
export interface WorkersSpend {
  /** By group. Read only. */
  readonly byGroup: Float64Array;
  readonly byWhere: number;
  readonly byPrices: number;
}

export function beginWorkersSpending({ learnMonths, ofLasting, ofPassing }: WorkersSetup) {
  // Nobody spends more of a dollar that may pass than of one that lasts.
  const learn = (passing: number) =>
    beginLastingIncome(learnMonths, { lasting: Math.max(ofLasting, passing), passing });
  const groups = ofPassing.map(learn);
  const average = sumOf(ofPassing) / ofPassing.length;
  const [where, prices] = [learn(average), learn(average)];
  const byGroup = new Float64Array(groups.length);
  return ({ shortBy, byWhere, byPrices, once = 0 }: EarnedNow): WorkersSpend => {
    // Counted from 0, so that a group without a change has no signed nothing.
    groups.forEach((one, g) => (byGroup[g] = 0 - one.step(shortBy[g]!)));
    return {
      byGroup,
      byWhere: where.step(byWhere - once) + average * once,
      byPrices: prices.step(byPrices),
    };
  };
}
export type WorkersSpending = ReturnType<typeof beginWorkersSpending>;

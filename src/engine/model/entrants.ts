/** Ordinary retirements and new starters replace one another one for one in the flat population.
 * Only positions present before the shock are followed. Workers hired back after layoffs have their own pay rule. */
import { GROUP_IDS, type RunEntrants } from '../../contract';

export interface EntryPlan {
  /** Fraction of incumbents reaching normal retirement over a year. */
  readonly annualShare: number;
  /** Initial proportional wage loss divided by the increase in unemployment, both in shares. */
  readonly lossPerPoint: number;
  /** Months from entry until pay has caught up. */
  readonly recoverMonths: number;
}

export function beginEntrants(plan: EntryPlan, months: number, staff: readonly number[]) {
  if (!(
    plan.annualShare >= 0 &&
    plan.annualShare <= 1 &&
    Number.isFinite(plan.lossPerPoint) &&
    plan.lossPerPoint >= 0 &&
    Number.isSafeInteger(plan.recoverMonths) &&
    plan.recoverMonths >= 1
  )) {
    throw new Error('Invalid entry rate, first wage loss or time to recover');
  }
  const replace = 1 - (1 - plan.annualShare) ** (1 / 12);
  const series = () => new Float64Array(months + 1);
  const entered = GROUP_IDS.map(series);
  const earningLess = GROUP_IDS.map(series);
  const missed = GROUP_IDS.map(series);
  const loss = series();
  const positions = staff.slice();
  const held = GROUP_IDS.map(() => [] as { since: number; count: number }[]);
  return {
    /** A lost position also removes its occupant from the cohorts still earning less. */
    retain(group: number, stays: number): void {
      positions[group]! *= stays;
      for (const cohort of held[group]!) {
        cohort.count *= stays;
      }
    },
    step(
      month: number,
      group: number,
      excess: number,
      ordinaryPay: number,
      available: number,
    ): number {
      const now = held[group]!;
      const incoming = positions[group]! * replace;
      entered[group]![month] = incoming;
      loss[month] = Math.min(1, Math.max(0, excess * plan.lossPerPoint));
      // Today's starters do not inherit their predecessor's wage loss.
      while (now.length && month - now[0]!.since >= plan.recoverMonths) {
        now.shift();
      }
      for (const cohort of now) {
        cohort.count *= 1 - replace;
      }
      if (loss[month]! > 0 && incoming > 0) {
        now.push({ since: month, count: incoming });
      }
      let lower = 0;
      for (const { since, count } of now) {
        const remaining = 1 - (month - since) / plan.recoverMonths;
        earningLess[group]![month]! += count;
        lower += count * ordinaryPay * loss[since]! * remaining;
      }
      const unpaid = Math.min(Math.max(0, lower), Math.max(0, available));
      missed[group]![month] = unpaid;
      return unpaid;
    },
    told(until: number): RunEntrants {
      const cut = (values: Float64Array) => values.slice(0, until + 1);
      return {
        entered: entered.map(cut),
        earningLess: earningLess.map(cut),
        missed: missed.map(cut),
        loss: cut(loss),
      };
    },
  };
}

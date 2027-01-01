/** Extra emigration by citizens after a layoff. The ordinary flow in both directions already belongs to the starting economy.
 * A person who moves is no longer available for a job or for benefits here. The money sent home is a transfer from abroad. */
import { GROUP_IDS, type RunMigration } from '../../contract';
import type { ReadFacts } from './readFacts';
import type { Start } from './start';

export interface MigrationPlan {
  /** Once, at this many complete months unemployed, this share of citizens still looking takes work abroad. */
  readonly afterMonths: number;
  readonly share: number;
  /** Start sending after this many complete months away, as a share of the old take-home pay. */
  readonly delay: number;
  readonly sentHome: number;
  /** Use when no domestic share of the workforce is known. */
  readonly citizens?: number;
}

export function beginMigration(
  plan: MigrationPlan,
  months: number,
  inputs: ReadFacts,
  start: Start,
) {
  const part = (number: number): boolean => number >= 0 && number <= 1;
  if (
    !Number.isInteger(plan.afterMonths) ||
    plan.afterMonths < 0 ||
    !Number.isSafeInteger(plan.delay) ||
    plan.delay < 0 ||
    !part(plan.share) ||
    !part(plan.sentHome) ||
    (plan.citizens !== undefined && !part(plan.citizens))
  ) {
    throw new Error('Emigration needs whole nonnegative months and shares from zero to one');
  }
  const known = inputs.optionalFact('foreign_worker_share');
  const citizens = GROUP_IDS.map(id => {
    if (plan.citizens !== undefined) {
      return plan.citizens;
    }
    if (known !== undefined) {
      return 1 - known;
    }
    const born =
      inputs.optionalFact('foreign_born_share_by_group', id) ??
      inputs.optionalFact('foreign_born_worker_share');
    if (born === undefined) {
      throw new Error(
        'Give the citizen share for emigration where the workforce from abroad is unknown',
      );
    }
    inputs.missing('foreign_worker_share', 'place of birth as a proxy for citizenship');
    return 1 - born;
  });
  const series = () => new Float64Array(months + 1);
  const leaving = GROUP_IDS.map(series);
  const abroad = GROUP_IDS.map(series);
  const paid = GROUP_IDS.map(series);
  const received = series();
  const receipts = new Float64Array(GROUP_IDS.length);
  const away = new Float64Array(GROUP_IDS.length);
  return {
    received,
    receipts,
    away,
    afterMonths: plan.afterMonths,
    part(g: number, duration: number): number {
      return duration === plan.afterMonths ? citizens[g]! * plan.share : 0;
    },
    go(month: number, group: number, count: number): void {
      leaving[group]![month]! += count;
      away[group]! += count;
    },
    settle(month: number): void {
      for (let g = 0; g < away.length; g++) {
        abroad[g]![month] = away[g]!;
        const sending = month > plan.delay ? abroad[g]![month - plan.delay]! : 0;
        receipts[g] = sending * start.afterTax[g]! * plan.sentHome;
        paid[g]![month] = receipts[g]!;
        received[month]! += receipts[g]!;
      }
    },
    told(until: number): RunMigration {
      const cut = (line: Float64Array) => line.slice(0, until + 1);
      return {
        leaving: leaving.map(cut),
        abroad: abroad.map(cut),
        paid: paid.map(cut),
        received: cut(received),
        citizens,
      };
    },
  };
}

export type Migration = ReturnType<typeof beginMigration>;

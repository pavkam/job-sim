/**
 * The rate of a central bank that plans how much money there is: the one at which people want to hold just that much. Its own rate isn't a
 * free choice then. Design with its sources: docs/model/managed-money.md.
 */
import type { BankRule } from './centralBank';

/** Against the path without the shock, 1 where nothing happened. */
export interface PlanSees {
  readonly prices: number;
  readonly output: number;
  /** What pay buys: fetching money costs time, and an hour costs what it earns. */
  readonly realPay: number;
}

/**
 * How the money that people hold moves with the rate: with one over its root of this degree, and with this power of output. Whose payments
 * come by plan holds what spares trips to the bank, whose payments come by chance holds a reserve.
 */
export interface Holding {
  readonly root: 2 | 3;
  readonly ofOutput: number;
}
export const BY_PLAN: Holding = { root: 2, ofOutput: 1 };
/** More output as more payments of the same size, and as larger ones. Growth is a bit of both. */
export const BY_CHANCE = [
  { root: 3, ofOutput: 1 },
  { root: 3, ofOutput: 2 },
] as const satisfies readonly Holding[];

/** The money that people want to hold when the rate stands at `rate` times its start, against the path without the shock. */
export const wantedMoney = (
  { root, ofOutput }: Holding,
  { prices, output, realPay }: PlanSees,
  rate: number,
): number => prices * ((output ** ofOutput * realPay) / rate) ** (1 / root);

/** 'never': the amount stays as it was planned before the shock. 'what is made': each January it takes the output and pay of then for normal. */
export type Plan = 'never' | 'what is made';

/** Gives the rate month by month, times that of the start. Months in order, the first is a January. */
export function moneyPlan(holding: Holding, plan: Plan): (sees: PlanSees) => number {
  const { root, ofOutput } = holding;
  let month = 0;
  /** What output and pay call for at an unchanged rate, when the last plan was made. */
  let planned = 1;
  return ({ prices, output, realPay }) => {
    month += 1;
    const callsFor = output ** ofOutput * realPay;
    if (plan === 'what is made' && month > 1 && month % 12 === 1) {
      planned = callsFor;
    }
    return (prices ** root * callsFor) / planned;
  };
}
/**
 * A bank that plans how much money there is. All of its answer counts as one for prices: output and pay are in it because people need money to
 * pay for them, and not because the bank wants to close a gap.
 */
export const plansMoney =
  (rate0: number, holding: Holding, plan: Plan): BankRule =>
  () => {
    const timesStart = moneyPlan(holding, plan);
    return {
      moves: true,
      wish({ levels }) {
        if (levels === undefined) {
          throw new Error(
            'A bank that plans the amount of money has to see prices, output and pay',
          );
        }
        return { forPrices: rate0 * (timesStart(levels()) - 1), forGap: 0, needed: 0 };
      },
    };
  };

/** The money there is under a plan, against the path without the shock. */
export const moneyThere = ({ root }: Holding, planned: number): number => planned ** (1 / root);

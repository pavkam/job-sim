/**
 * What households buy when each kind of purchase has a price of its own, what sellers ask, and the price where too little is made.
 * All against the start. The design: docs/model/price-by-kind.md. Equations: docs/model/equations.md,
 * "Prices by kind".
 */
import { DidNotMeet, meet } from './meet.ts';

export interface Purchase {
  /** The part of all spending but rent that goes to this kind at the start. */
  readonly part: number;
  /**
   * By how many per cent more is bought of it with 1% more money. Below 0 counts as 0: who weighs each kind by itself never buys less of it
   * with more money. What was measured can scatter below that.
   */
  readonly follows: number;
}

export interface Bought {
  /** What is bought of each kind. */
  readonly buys: readonly number[];
  /** What one more dollar is worth to the household. */
  readonly worth: number;
}

const NEAR = 1e-14;
const TURNS = 200;

/**
 * A household that values each kind for itself buys of every kind until the last dollar brings the same everywhere. `ready` is how readily
 * it moves spending from what gets dearer to what gets cheaper. It spends its money, no more and no less.
 */
export function beginBuys(purchases: readonly Purchase[], ready: number) {
  const all = purchases.reduce((sum, { part }) => sum + part, 0);
  if (!(all > 0)) {
    throw new Error('Some of the money has to go somewhere');
  }
  if (!(ready > 0)) {
    throw new Error('Who never moves any spending has no way to spend less');
  }
  const kinds = purchases.map(({ part, follows }) => ({
    part: part / all,
    gives: ready * Math.max(0, follows),
  }));
  return (money: number, prices: readonly number[]): Bought => {
    const costs = kinds.map(({ part, gives }, k) => part * prices[k]! ** (1 - gives));
    // The logarithm of all spending falls with the logarithm of `worth` and is curved one way, so Newton's steps always get there.
    let log = 0;
    for (let turn = 0; turn < TURNS; turn++) {
      const spent = costs.map((cost, k) => cost * Math.exp(-kinds[k]!.gives * log));
      const sum = spent.reduce((total, one) => total + one, 0);
      const falls = spent.reduce((total, one, k) => total + one * kinds[k]!.gives, 0) / sum;
      const step = Math.log(sum / money) / falls;
      if (!Number.isFinite(step)) {
        throw new Error('This money does not pay for what the household never gives up');
      }
      log += step;
      if (Math.abs(step) <= NEAR * (1 + Math.abs(log))) {
        break;
      }
    }
    return {
      buys: kinds.map(({ gives }, k) => Math.exp(-gives * (log + Math.log(prices[k]!)))),
      worth: Math.exp(log),
    };
  };
}

/**
 * What sellers ask while there is room. What follows each customer goes in at once. Rent and the smallest staff only decide how many places
 * can live, and fewer places raise the margin as far as people go to the nearest: `nearest` is 0 where all rivals are alike, 1 where the
 * next place is as much farther as there are fewer. Two ends.
 */
export function sellersAsk({
  follows,
  costs,
  average,
  places,
  nearest,
}: {
  /** The part of a dollar of sales at the start that follows customers. */
  readonly follows: number;
  /** What that costs now, the average of all prices, and the open places, all against the start. */
  readonly costs: number;
  readonly average: number;
  readonly places: number;
  readonly nearest: 0 | 1;
}): number {
  return follows * costs + (1 - follows) * average * (nearest === 1 ? 1 / places : 1);
}

/**
 * The most by which buyers of a whole kind can answer its price, % for each %: `ready` times `follows` can't be more. Each seller's own
 * customers answer at least as much as all buyers together. With a stronger answer even a seller without rivals would earn more by asking
 * less, so the price of the start would not be what it is.
 */
export const answersAtMost = (followsCustomers: number): number => 1 / (1 - followsCustomers);

/**
 * The price of each kind at which buyers want no more than there is, and never below `least`. Nobody is sent away. Where `least` is what
 * sellers ask, prices only rise when goods are short. Where it is what a sale costs while the doors are open, they also fall when places are
 * empty.
 */
export function pricesThatClear(
  least: readonly number[],
  made: readonly number[],
  wants: (prices: readonly number[]) => readonly number[],
  /** How much a dollar extra on this input adds to the price its buyers see. */
  weight?: readonly number[],
): readonly number[] {
  // Search in the change to the final bill. A tiny supplier may need a large change in its
  // own price to move that bill even a little. Only the units of the search change.
  const priceAt = (above: readonly number[]): number[] =>
    above.map((one, k) =>
      weight
        ? least[k]! * Math.exp(Math.asinh(one / (least[k]! * weight[k]!)))
        : least[k]! * Math.exp(one),
    );
  const next = (now: readonly number[]) =>
    wants(priceAt(now)).map((want, k) => Math.max(0, now[k]! + Math.log(want / made[k]!)));
  try {
    return priceAt(
      meet(
        next,
        least.map(() => 0),
      ),
    );
  } catch (error) {
    if (!(error instanceof DidNotMeet)) {
      throw error;
    }
    // A very small supplier can reach every buyer through the same finished goods as a large one.
    // The gradients then point almost the same way. Bracket each binding price in turn with the
    // others held still, then solve together again with the same accuracy as the first time.
    const above = error.trial.map(one => (Number.isFinite(one) ? Math.max(0, one) : 0));
    for (let round = 0; round < 3; round++) {
      for (let k = 0; k < above.length; k++) {
        if (Math.abs(next(above)[k]! - above[k]!) <= NEAR) {
          continue;
        }
        const tooLow = (by: number) => {
          above[k] = by;
          return wants(priceAt(above))[k]! > made[k]!;
        };
        let low = 0;
        let high = Math.max(1, above[k]!);
        if (!tooLow(0)) {
          continue;
        }
        while (tooLow(high)) {
          low = high;
          high *= 2;
          if (!Number.isFinite(Math.exp(high))) {
            throw error;
          }
        }
        while (high - low > NEAR * (1 + high)) {
          const middle = (low + high) / 2;
          if (tooLow(middle)) {
            low = middle;
          } else {
            high = middle;
          }
        }
        above[k] = high;
      }
    }
    return priceAt(meet(next, above));
  }
}

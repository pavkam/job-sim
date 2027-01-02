/** What the rule for starting on one's own says of who earns how much, to hold beside the survey. docs/model/own-business.md, "Against what people earn" */
import {
  beginTrying,
  type TryingNow,
  type TryingSetup,
} from '../../../../src/engine/model/trying.ts';
import { belowAt } from '../../../../src/engine/model/bell.ts';

const STEPS = 20_000;
const WIDE = 8;
/**
 * Of those who are there once all has settled, what somebody at each place of the line earns, against the one in the middle, and how many
 * earn nothing or lose. Who hasn't found out yet sells what they sell, without knowing that it will stay like this.
 */
export function spreadByRule(
  setup: TryingSetup,
  now: TryingNow,
): { readonly against: (part: number) => number; readonly nothing: number } {
  const { average, unsure, there } = beginTrying(setup).settle(now);
  const from = now.without / average;
  const stays = 1 - belowAt((from - 1) / setup.differ);
  const among = unsure / there;
  /** The part of all there who sell less than `z` times the average. */
  const below = (z: number): number => {
    const all = belowAt((z - 1) / setup.differ);
    const sure = z <= from ? 0 : (all - (1 - stays)) / stays;
    return among * all + (1 - among) * sure;
  };
  const at = (part: number): number => {
    const [low, high] = [1 - WIDE * setup.differ, 1 + WIDE * setup.differ];
    for (let k = 0; k <= STEPS; k++) {
      const z = low + ((high - low) * k) / STEPS;
      if (below(z) >= part) {
        return z;
      }
    }
    return high;
  };
  const middle = at(0.5);
  return { against: part => at(part) / middle, nothing: below(0) };
}
/** In the rule somebody sells the same each month as long as the average doesn't move. So in a quiet year nobody who stays earns a quarter less. */
export const FALLS_BY_RULE = 0;

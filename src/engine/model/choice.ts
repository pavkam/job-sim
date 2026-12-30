/**
 * People take what leaves them more. Someone has something, is offered something else, and taking it costs them: time for the family
 * and the home, distance, a move. What it costs differs from person to person and from month to month: it is spread evenly from
 * nothing to twice its mean. So the share who take it grows with what they gain, from nobody to everybody.
 */
import { clamp } from './numbers';

/** Share of people who take an offer. All in money in the hand, dollars a year. Where taking it costs nothing, all or nobody. */
export function takes(offer: number, has: number, cost: number): number {
  if (cost <= 0) {
    return offer > has ? 1 : 0;
  }
  return clamp((offer - has) / (2 * cost), 0, 1);
}

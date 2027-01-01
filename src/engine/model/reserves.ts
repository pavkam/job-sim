/**
 * What a bank buys that holds its money close to another. What trade leaves over at the worth that it holds, it has to buy in the other
 * money, and it pays with paper of its own. It earns the rate of the other bank on what it bought and pays its own on the paper. The
 * state gets what is left, or bears the loss. Everything is counted against the start: the reserves of the start stay.
 * See docs/model/managed-money.md, "What holding the money does".
 */

export interface LeftOver {
  /** How much more trade brings in than at the start at the same prices, dollars a year. */
  readonly surplus: number;
  /** How much more it brings for each part by which what is made here gets cheaper for others, dollars a year. */
  readonly room: number;
  /** How much dearer what is made here is for others than at the start, as a log. */
  readonly dearer: number;
}

export interface Reserves {
  /** Takes in a month of trade. */
  step(now: LeftOver): void;
  /** What it bought since the start, dollars, below 0 where it sold. */
  bought(): number;
}

/** `grows`: how fast GDP grows in money without the shock, a share a year. Against that, what was bought once weighs less each year. */
export function beginReserves(grows: number): Reserves {
  let bought = 0;
  return {
    step({ surplus, room, dearer }) {
      bought += (surplus - room * dearer - grows * bought) / 12;
    },
    bought: () => bought,
  };
}

export interface RatesNow {
  /** What the bank pays on its own paper, and what it gets on the other money, a share a year. */
  readonly here: number;
  readonly there: number;
}
export interface HoldingNow {
  /** What the bank brings the state, dollars a year. Below 0 it costs. */
  readonly brings: number;
  /** What those here get who hold its paper, dollars a year. */
  readonly paidHere: number;
}
export const NOTHING_HELD: HoldingNow = { brings: 0, paidHere: 0 };
export const holdingNow = (bought: number, { here, there }: RatesNow): HoldingNow => ({
  brings: bought * (there - here),
  paidHere: bought * here,
});

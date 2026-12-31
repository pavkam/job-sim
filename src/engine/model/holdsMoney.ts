/**
 * How far a bank whose rate can fall no further keeps its own money from rising, by selling it. It makes that money, so it can sell any
 * amount. But it holds foreign money for it, and loses once its own rises after all. That loss grows with the square of how much cheaper it
 * keeps its money, and what the country sells more abroad only in a straight line. See docs/model/exchange-rates.md.
 */

/** What one money's bank could and would do. Shares are logs of what the money is worth. */
export interface Holder {
  /** What the cut that its floor holds back would have made the money worth less. 0 away from the floor. */
  readonly cut: number;
  /** The most that pays (`mostThatPays`), 0 for a bank that lets its money rise. */
  readonly pays: number;
  /** How much dearer than the others lenders make it, by interest and by what the country owes: all but what trade and prices do. */
  readonly rise: number;
  /** Its part among all moneys. */
  readonly weight: number;
}

/**
 * How much cheaper a bank keeps its money at most, where the last bit costs as much as it wins. `room`: how much more a country sells abroad for
 * each part by which its money is cheaper, a share of its GDP. `premium`: what lenders ask a year for debts of a whole GDP. `years`: how
 * long they ask for it.
 */
export const mostThatPays = (room: number, premium: number, years: number): number =>
  room > 0 ? (room * premium * years ** 2) / 2 : 0;

/** The foreign money that it has to hold for that, a share of its country's GDP. */
export const heldAbroad = (cheaper: number, premium: number, years: number): number =>
  cheaper / (premium * years);

/** What a bank would do about its money, told each month. */
export interface Sells {
  /** As in `Holder`. */
  readonly cut: number;
  /** What lenders ask a year for debts of a whole GDP: 0 where the bank lets its money rise, Infinity where it doesn't count what it loses. */
  readonly premium: number;
  /** How long they ask for it. */
  readonly years: number;
}

/** What NewRules.ownMoney means: what a bank counts as its loss. */
export const LOSS_COUNTED = {
  'left to rise': 0,
  'sold while it pays': 1,
  'sold as it takes': Infinity,
} as const;

/** Halvings of the range in which the answer lies. By then nothing is left of it. */
const HALVINGS = 60;

/**
 * What the sales of all banks do to each money, added up to nothing: below 0 for who sells more than the others. Each bank sees what the
 * others bought of its money, so all are found at once.
 */
export function holdTogether(all: readonly Holder[]): number[] {
  const weights = all.reduce((sum, one) => sum + one.weight, 0);
  const sells = ({ cut, pays, rise }: Holder, lifted: number): number =>
    Math.max(0, Math.min(cut, pays, rise + lifted));
  const sold = (lifted: number): number =>
    weights > 0 ? all.reduce((sum, one) => sum + one.weight * sells(one, lifted), 0) / weights : 0;
  // What all sell lifts all alike. The smallest lift that is what they sell at it.
  let [low, high] = [0, sold(Infinity)];
  if (!Number.isFinite(high)) {
    // Without any limit, nobody has to go beyond the one that lenders make cheapest.
    high = Math.max(0, ...all.map(({ rise }) => -rise));
  }
  for (let turn = 0; turn < HALVINGS && high > low; turn++) {
    const middle = (low + high) / 2;
    if (sold(middle) > middle) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return all.map(one => high - sells(one, high));
}

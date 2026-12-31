/**
 * Which customers of a kind of business go to its places, and which to people who work alone. The rule for closing (openDoors.ts) and the
 * one for hiring (hiringNow.ts) both ask this, so they count the same customers.
 */

export interface AskedOfKind {
  /** What is asked of the kind, against the start. */
  readonly sales: number;
  /** What the shock left of the kind, against the start. */
  readonly left: number;
  /** Of what the kind sold at the start, the part that places with staff sold. */
  readonly sellHere: number;
}

/** What the shock left of the places, and what is asked of them, both against the places of the start. */
export function customersOfPlaces({ sales, left, sellHere }: AskedOfKind) {
  // Who works alone has no place that could be taken, so all that went came from the others. Nor do they work longer than at the start, so
  // all customers beyond that go to the places.
  const here = sellHere > 0 ? Math.max(0, 1 - (1 - left) / sellHere) : 1;
  const alone = left > 0 ? Math.min(1, sales / left) : 1;
  const customers = sellHere > 0 ? Math.max(0, sales - (1 - sellHere) * alone) / sellHere : 1;
  return { here, customers };
}

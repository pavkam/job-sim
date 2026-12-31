/**
 * Which customers of a kind of business go to its places, and which to people who work alone. The rules for closing (openDoors.ts), for
 * hiring (hiringNow.ts) and for what people earn who work alone (ownIncome.ts) all ask this, so they count the same customers.
 */

/** Who came to own work or left it since the start. */
export interface OwnMoved {
  /** Of what those sold who worked alone at the start, the part whose sellers have given up since. */
  readonly gaveUp: number;
  /** What people who started for themselves since sell to customers of the places, against what the kind sold at the start. */
  readonly started: number;
}

export interface AskedOfKind extends Partial<OwnMoved> {
  /** What is asked of the kind, against the start, with what newcomers sell in it. */
  readonly sales: number;
  /** What the shock left of the kind, against the start. */
  readonly left: number;
  /** Of what the kind sold at the start, the part that places with staff sold. */
  readonly sellHere: number;
}

/** For proofs, what a run made of it: `sales` without what newcomers sell. Undefined for a rule that isn't on or doesn't count the kind. */
export interface WhoSells extends OwnMoved {
  readonly sales: number;
  readonly left: number;
  readonly sellHere: number;
  /** The part of the places that the shock left, and what each of them sells, by the rule for closing. */
  readonly doors: { readonly here: number; readonly each: number } | undefined;
  /** What each place is taken to sell where jobs follow what the whole kind sells. */
  readonly alike: number;
  /** What the rule for hiring takes to be asked of the places. */
  readonly hiring: number | undefined;
}

/** What the shock left of the places, what is asked of them, both against the start, and what each still sells who works alone. */
export function customersOfPlaces({ sales, left, sellHere, gaveUp = 0, started = 0 }: AskedOfKind) {
  // Who works alone has no place that could be taken, so all that went came from the others. Nor do they work longer than at the start, so
  // all customers beyond that go to the places. The customers of those who gave up go to everybody who is still there.
  const here = sellHere > 0 ? Math.max(0, 1 - (1 - left) / sellHere) : 1;
  const gone = (1 - sellHere) * gaveUp;
  const there = left - gone;
  const alone = there > 0 ? Math.min(1, sales / there) : 1;
  const customers =
    sellHere > 0 ? Math.max(0, sales - (1 - sellHere - gone) * alone - started) / sellHere : 1;
  return { here, customers, alone };
}

/**
 * What a place sells against the start where nobody counts places, and jobs follow what the whole kind sells. Who gives up or begins moves
 * customers to the places or away from them, by the rule above.
 */
export function eachPlaceSells(asked: AskedOfKind): number {
  const { sales, left, gaveUp = 0, started = 0 } = asked;
  const alike = left > 0 ? sales / left : 1;
  const { here, customers } = customersOfPlaces(asked);
  if ((gaveUp === 0 && started === 0) || !(asked.sellHere > 0) || here === 0) {
    return alike;
  }
  const before = customersOfPlaces({ ...asked, gaveUp: 0, started: 0 }).customers;
  return Math.max(0, alike + (customers - before) / here);
}

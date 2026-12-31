/**
 * What people earn who work alone: what they sell, at the price that they get, less the goods they buy for it and what they have to pay
 * whatever they sell. Nobody lays them off (ownWork.ts), so fewer customers and lower prices reach them here and nowhere else. A pure
 * rule, not tied into a run yet. Equations: docs/model/equations.md, "What people earn who work alone".
 */

/** People who work alone in one kind of business. Dollars a year for each dollar that they sell in a year at the start. */
export interface OwnKind {
  /** Part of all that the kind sells which they sell. The rest is sold by places with a staff. */
  readonly part: number;
  /** Of a dollar sold, what is left after goods bought. */
  readonly added: number;
  /** Of a dollar sold, what they pay whatever they sell: wear of their tools and what is asked for the money in them. */
  readonly standing: number;
}

/**
 * Theory leaves open how readily buyers go from a place to somebody who works alone, so there are two ends. 'one price': they take the
 * cheaper one at once, so who works alone has to sell at the price of the places. 'own customers': nobody changes, so what machines save
 * the places doesn't touch what who works alone can ask. Nobody can be worse off than at the first end: matching the price is always open.
 */
export const BUYERS = ['one price', 'own customers'] as const;
export type Buyers = (typeof BUYERS)[number];

export interface OwnNews {
  /** What customers ask of the whole kind, at prices of the start and against it. */
  readonly customers: number;
  /** Of the work of who works alone, the part that something took with all that was made by it, as a flood does. */
  readonly gone?: number;
  /** What such a thing left of the whole kind, places among it, against the start. Without it nothing took any place. */
  readonly left?: number;
  /** What the places ask for a dollar of the start, and the part of that change which comes from machines. */
  readonly price: number;
  readonly byMachines: number;
  /** What goods for their work and what is paid in any case cost against the start. */
  readonly goods: number;
  readonly standing: number;
}

export interface OwnNow {
  /**
   * What who works alone sells, and what is left for the places, each against its own start, at prices of the start. Where everybody works
   * alone there are no places, and customers beyond what they can do go without.
   */
  readonly sells: number;
  readonly places: number;
  readonly price: number;
  /** For each dollar that they sold at the start. Earned is what is left, below 0 where their costs are higher. */
  readonly books: {
    readonly sales: number;
    readonly goods: number;
    readonly standing: number;
    readonly earned: number;
  };
  /** Earned against the start. */
  readonly earns: number;
}

export function beginOwnEarnings(
  { part, added, standing }: OwnKind,
  buyers: Buyers,
): (news: OwnNews) => OwnNow {
  const earned0 = added - standing;
  if (!(earned0 > 0)) {
    throw new Error(
      `Who works alone can't live from a kind of business that adds ${added} and takes ${standing} of each dollar in any case`,
    );
  }
  return news => {
    // Customers whose place is gone look elsewhere, so what counts is how many come for each part that is left, alike for both sorts. Nobody
    // works longer than at the start, so who comes on top goes to the places.
    const gone = news.gone ?? 0;
    const left = news.left ?? 1 - part * gone;
    const sells = left > 0 ? (1 - gone) * Math.min(1, news.customers / left) : 0;
    const price = buyers === 'one price' ? news.price : news.price - news.byMachines;
    const books = {
      sales: price * sells,
      goods: (1 - added) * news.goods * sells,
      standing: standing * news.standing,
    };
    const earned = books.sales - books.goods - books.standing;
    return {
      sells,
      places: part < 1 ? (news.customers - part * sells) / (1 - part) : 0,
      price,
      books: { ...books, earned },
      earns: earned / earned0,
    };
  };
}

/**
 * By how much machines move what places ask for a dollar of the start, 0 or less where machines are cheaper than people. All buyers of the
 * kind pay that price at the end 'one price'. The places can pass on only what they save on their own staff, so on what is sold by who
 * works alone the buyers' gain is paid by who works alone. Whoever ties this in must not count it as saved by companies.
 */
export const priceByMachines = (saving: {
  /** Of a dollar that places sell, what goes to their staff. */
  readonly staff: number;
  /** Part of the work that machines took over and go on doing, and what they cost against the pay for it. */
  readonly taken: number;
  readonly machineCost: number;
  /** Of what is saved, the part that has reached the price. */
  readonly passed: number;
}): number => -saving.staff * saving.taken * (1 - saving.machineCost) * saving.passed;

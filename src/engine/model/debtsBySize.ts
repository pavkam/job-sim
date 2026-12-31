/**
 * Whose debts fail: small companies close often and owe little, large ones hardly ever close and owe most. Both sell to the same customers
 * and go through the same rule (openPlaces.ts), each with its own debts and its own closings. Only what becomes of their debts is read from
 * it. A company that closes and a place that closes are two facts: a large company shuts a shop and lives on, so nothing here says which
 * doors shut. A pure part, not tied into a run yet. See docs/model/closing.md, "Small and large companies".
 */
import type { OwedByKind } from './leftUnpaid';
import type { PlaceKind } from './openPlaces';

export interface Sizes {
  /** Of what all companies of the kind sell, the part that small ones do, and of what they owe, the part that small ones owe. */
  readonly smallSells: number;
  readonly smallOwes: number;
  /** Part of the large ones that closes in a normal year, and the part of those closings that is about money. */
  readonly largeClose: number;
  readonly largeForMoney: number;
}

export interface OfSize {
  readonly kind: PlaceKind;
  readonly owed: OwedByKind;
}

/** One kind of business as two: what companies of one size cost, and what they owe. A size that sells nothing isn't there. */
export function bySize(kind: PlaceKind, owed: OwedByKind, sizes: Sizes): readonly OfSize[] {
  const { smallSells, smallOwes, largeClose, largeForMoney } = sizes;
  const parts = [smallSells, smallOwes, largeClose, largeForMoney];
  if (!parts.every(part => part >= 0 && part <= 1) || !(largeClose > 0)) {
    throw new Error(`Parts of a kind of business lie from 0 to 1: ${parts.join(', ')}`);
  }
  if ((smallSells === 0 && smallOwes > 0) || (smallSells === 1 && smallOwes < 1)) {
    throw new Error('Companies that sell nothing owe nothing either');
  }
  const ofSize = (sells: number, owes: number, closes: Partial<PlaceKind>): OfSize[] => {
    if (sells === 0) {
      return [];
    }
    const debts = (kind.costs.debts * owes) / sells;
    const { followsSales, endsWithDoor, rent } = kind.costs;
    const others = followsSales + endsWithDoor + rent;
    return [
      {
        kind: {
          ...kind,
          ...closes,
          costs: { ...kind.costs, debts },
          // Their cash is told in months of all costs, and interest is one of them.
          reserves: (kind.reserves * (others + debts)) / (others + kind.costs.debts),
        },
        owed: {
          ...owed,
          sales: owed.sales * sells,
          debts: owed.debts * owes,
          staffPay: owed.staffPay * sells,
        },
      },
    ];
  };
  return [
    ...ofSize(smallSells, smallOwes, {}),
    ...ofSize(1 - smallSells, 1 - smallOwes, {
      closing: largeClose,
      otherReasons: largeClose * (1 - largeForMoney),
    }),
  ];
}

/**
 * The part of all staff that works in small companies, from how much of the staff of each size works in one that closes. Undefined where the
 * three can't belong together.
 */
export function staffInSmall(closing: {
  readonly all: number;
  readonly small: number;
  readonly large: number;
}): number | undefined {
  const { all, small, large } = closing;
  return small > large && all >= large && all <= small
    ? (all - large) / (small - large)
    : undefined;
}

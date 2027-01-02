/**
 * How much of each kind of business in a country is small companies, how much of the debts they owe, and how often large ones close: what
 * debtsBySize.ts needs, from the country's own facts. Only reads facts. A kind of business that lacks one stays of one size, and is named.
 * A run tells it (openDoors.ts), and nothing reads it yet. See docs/model/closing.md, "Small and large companies".
 *
 * "Large" is not the same everywhere: 250 people or more in Europe, 500 in the United States, and for loans each country says it for itself.
 */
import { factOf, type Country, type IndicatorId, type Taxonomy } from '../../contract';
import type { Sizes } from './debtsBySize';
import type { OwedByKind } from './leftUnpaid';
import type { PlaceKind } from './openPlaces';

/**
 * Whoever lets buildings borrows on them and has hardly any staff. So a company with few people can owe very much there, and size by staff
 * says nothing about debts. Such a kind stays of one size.
 */
export const OWES_ON_BUILDINGS: readonly string[] = ['real_estate'];

/** What no fact tells. Each has two ends, and none is picked. */
export const SIZE_ENDS = {
  /** Who owes what isn't owed to banks, bonds above all: large companies alone, or both as they share the loans of banks. */
  bonds: ['of large ones', 'as the loans'],
  /** Whose the debts of landlords are, who aren't split: small companies owe the same part of them as of all others, or nothing. */
  landlords: ['as all others', 'of large ones'],
  /** How often large companies close: the part of their staff that works in one that closes, or the part of the companies. */
  closing: ['staff_in_closing_by_size', 'employers_closing_by_size'],
  /** How often it is about money when a large one closes. */
  forMoney: ['as the kind', 'always'],
} as const;
export type SizeEnds = {
  readonly [End in keyof typeof SIZE_ENDS]: (typeof SIZE_ENDS)[End][number];
};

export interface SizesHere {
  /** By kind of business. Undefined where it stays of one size. */
  readonly kinds: readonly (Sizes | undefined)[];
  /** What small companies owe for each dollar that they sell, against large ones. The same in every kind. */
  readonly ratio?: number;
  /** What is missing for the whole country, and by kind of business. Of a fact that can't be true beside another, that fact. */
  readonly lacks: readonly IndicatorId[];
  readonly kindsLack: Readonly<Record<string, readonly IndicatorId[]>>;
  /**
   * This end can't be: at it companies of one size would owe more interest in a normal year than they have left to pay it from. So the
   * nearest one that can be is taken.
   */
  readonly cut: boolean;
  /**
   * Kinds whose interest or debts at one size rule out the entire range of the country. Then the
   * whole country stays of one size: leaving out these kinds would only move their debts onto the others.
   */
  readonly cannotPay: readonly string[];
}

/** Of what companies of a kind owe, the part of small ones, where they owe `ratio` times as much for a dollar sold as large ones. */
const owesAt = (ratio: number, smallSells: number): number =>
  smallSells === 0 || smallSells === 1
    ? smallSells
    : smallSells / (smallSells + (1 - smallSells) / ratio);

/**
 * How much more small companies owe for a dollar sold than large ones, so that all kinds together give the part `smallOwe` of all debts.
 * 0 or without end where one of the two would have to owe less than nothing.
 */
export function debtRatio(
  kinds: readonly { readonly debts: number; readonly smallSells: number }[],
  smallOwe: number,
): number {
  const all = kinds.reduce((sum, { debts }) => sum + debts, 0);
  const beyond = (log: number): number =>
    kinds.reduce(
      (sum, { debts, smallSells }) => sum + debts * owesAt(Math.exp(log), smallSells),
      0,
    ) -
    smallOwe * all;
  // The part rises with the ratio, so halving finds it. At these ends one of the two owes nothing at all.
  let [low, high] = [-40, 40];
  if (beyond(low) >= 0) {
    return 0;
  }
  if (beyond(high) <= 0) {
    return Infinity;
  }
  for (let turn = 0; turn < 100; turn++) {
    const middle = (low + high) / 2;
    [low, high] = beyond(middle) < 0 ? [middle, high] : [low, middle];
  }
  return Math.exp((low + high) / 2);
}

/** Of a dollar that a kind sells, what is left for interest and owners after everything else is paid. */
const leftIn = ({ costs }: Pick<PlaceKind, 'costs'>): number =>
  1 - costs.followsSales - costs.endsWithDoor - costs.rent;

/**
 * From which ratio to which both sizes of a kind can pay their interest in a normal year. Who owes more than is left after all costs can't
 * go on, and no lender gives that much. 1 is always among them: then each is like the whole kind, and what that can't pay isn't due to size.
 */
export function ratiosPaid(
  smallSells: number,
  { costs }: Pick<PlaceKind, 'costs'>,
): readonly [low: number, high: number] {
  if (!(smallSells > 0 && smallSells < 1 && costs.debts > 0)) {
    return [0, Infinity];
  }
  /** So many times what the kind owes for a dollar sold can be owed. */
  const most = Math.max(1, leftIn({ costs }) / costs.debts);
  return [
    Math.max(0, (1 / most - 1 + smallSells) / smallSells),
    most * smallSells < 1 ? (most * (1 - smallSells)) / (1 - most * smallSells) : Infinity,
  ];
}

/** Of all sales of a kind, the part of large companies. Staff stands in for it where only that was counted, as in the United States. */
const largeSell = (country: Country, id: string): number | undefined =>
  (
    factOf(country, 'sales_of_large_companies', id) ??
    factOf(country, 'staff_in_large_companies', id)
  )?.value;

/** `owed` and `places`: what companies of each kind owe and how their places live, undefined where they aren't followed. */
export function sizesHere(
  country: Country,
  { sectors }: Taxonomy,
  places: readonly (PlaceKind | undefined)[],
  owed: readonly (OwedByKind | undefined)[],
  ends: SizeEnds,
): SizesHere {
  const loans = factOf(country, 'small_company_loans')?.value;
  const byBanks = factOf(country, 'bank_loans_companies')?.value;
  const debt = factOf(country, 'company_debt')?.value;
  const largeClose = factOf(country, ends.closing, '500_plus')?.value;
  const alone = ends.bonds === 'of large ones';
  const lacks: IndicatorId[] = [
    ...(loans === undefined ? ['small_company_loans' as const] : []),
    ...(debt === undefined ? ['company_debt' as const] : []),
    // Banks can't have lent more than all that is owed. Where the two facts say so, one is wrong and nobody knows which.
    ...(alone && (byBanks === undefined || (debt !== undefined && byBanks > debt))
      ? ['bank_loans_companies' as const]
      : []),
    ...(largeClose === undefined || !(largeClose > 0) ? [ends.closing] : []),
  ];
  const sells = sectors.map(({ id }) => largeSell(country, id));
  const lacksOf = (id: string, s: number): IndicatorId[] =>
    places[s] === undefined || owed[s] === undefined || OWES_ON_BUILDINGS.includes(id)
      ? []
      : [
          ...(sells[s] === undefined ? ['sales_of_large_companies' as const] : []),
          // A kind that can't pay its interest as a whole: its accounts don't hold together, whoever owes it.
          ...(leftIn(places[s]) > places[s].costs.debts ? [] : ['company_cost_interest' as const]),
        ];
  const kindsLack = Object.fromEntries(
    sectors.flatMap(({ id }, s) => {
      const missing = lacksOf(id, s);
      return missing.length > 0 ? [[id, missing] as const] : [];
    }),
  );
  const none = { kinds: sectors.map(() => undefined), lacks, kindsLack, cut: false, cannotPay: [] };
  if (lacks.length > 0) {
    return none;
  }
  const known = sectors.flatMap(({ id }, s) =>
    places[s] &&
    owed[s] &&
    sells[s] !== undefined &&
    !kindsLack[id] &&
    !OWES_ON_BUILDINGS.includes(id)
      ? [{ s, debts: owed[s].debts, smallSells: 1 - sells[s] }]
      : [],
  );
  if (known.length === 0) {
    return none;
  }
  // Of the debts that are split. Those of landlords aren't, so where large ones owe them all, more of the others are left for small ones.
  const sumOf = (debts: readonly number[]): number => debts.reduce((sum, one) => sum + one, 0);
  const split = sumOf(known.map(({ debts }) => debts));
  if (!(split > 0)) {
    // Debts are shared out by the interest of each kind (leftUnpaidHere.ts), and here that isn't known for all of them.
    return { ...none, lacks: ['company_cost_interest'] };
  }
  const ofLandlords = sumOf(
    sectors.map(({ id }, s) => (OWES_ON_BUILDINGS.includes(id) ? (owed[s]?.debts ?? 0) : 0)),
  );
  const more = ends.landlords === 'of large ones' ? (split + ofLandlords) / split : 1;
  const ofBanks = byBanks !== undefined && byBanks <= debt! ? byBanks / debt! : 1;
  // From large companies owing all bonds to both owing them alike. What is left of that is the range of the country.
  const upper = loans! * more;
  const lower = upper * ofBanks;
  // A kind where only one size sells puts all its debts on that size, even at a ratio of zero or infinity.
  // If that alone rules out the entire national range, no common ratio can honour the loan totals.
  for (const [only, allowed] of [
    [1, upper],
    [0, 1 - lower],
  ] as const) {
    const fixed = known.filter(({ smallSells, debts }) => smallSells === only && debts > 0);
    if (sumOf(fixed.map(({ debts }) => debts)) > (allowed + 1e-12) * split) {
      return {
        ...none,
        cannotPay: fixed.length ? fixed.map(({ s }) => sectors[s]!.id) : OWES_ON_BUILDINGS,
      };
    }
  }
  const from = debtRatio(known, lower);
  const to = debtRatio(known, upper);
  const paid = known.map(({ s, smallSells }) => ratiosPaid(smallSells, places[s]!));
  const low = Math.max(from, ...paid.map(([least]) => least));
  const high = Math.min(to, ...paid.map(([, most]) => most));
  if (low > high) {
    return {
      ...none,
      cannotPay: known.flatMap(({ s }, k) =>
        paid[k]![0] > high || paid[k]![1] < low ? [sectors[s]!.id] : [],
      ),
    };
  }
  const ratio = alone ? low : high;
  const kinds: (Sizes | undefined)[] = [...none.kinds];
  for (const { s, smallSells } of known) {
    const { closing, otherReasons } = places[s]!;
    kinds[s] = {
      smallSells,
      smallOwes: owesAt(ratio, smallSells),
      largeClose: largeClose!,
      largeForMoney: ends.forMoney === 'always' ? 1 : 1 - otherReasons / closing,
    };
  }
  return {
    ...none,
    kinds,
    ratio,
    cut:
      ratio !== (alone ? from : to) ||
      Math.abs(
        sumOf(known.map(({ debts, smallSells }) => debts * owesAt(ratio, smallSells))) / split -
          (alone ? lower : upper),
      ) > 1e-12,
  };
}

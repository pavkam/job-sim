/** Fills the total of what households own, and nothing else, from the five countries most alike in income and debt. docs/research/wealth_and_rates_test.md */
export interface Place {
  readonly iso3: string;
  /** GDP at purchasing power parity by person, in dollars. */
  readonly income: number;
  /** What households owe, in years of GDP. */
  readonly debt: number;
}
export interface Donor extends Place {
  /** What households own before debts, in years of GDP. */
  readonly owned: number;
  readonly euro: boolean;
}
export const NEAREST = 5;
/** What was seen in nine of ten countries outside the euro that were hidden and filled from members only. It is the wider of the two tests. */
export const TIMES = 1.82;

export function median(values: readonly number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = sorted.length / 2;
  return Number.isInteger(middle)
    ? (sorted[middle - 1]! + sorted[middle]!) / 2
    : sorted[Math.floor(middle)]!;
}
const spread = (values: readonly number[]): number => {
  const mean = values.reduce((sum, one) => sum + one, 0) / values.length;
  return Math.sqrt(values.reduce((sum, one) => sum + (one - mean) ** 2, 0) / values.length);
};
/** Both on a scale where a step means as many times as much. */
const at = ({ income, debt }: Place): [number, number] => [Math.log(income), Math.log(debt)];

export function nearest(place: Place, donors: readonly Donor[]): Donor[] {
  if (!(place.income > 0 && place.debt > 0)) {
    throw new Error(`${place.iso3} has no income or no debt to compare`);
  }
  const others = donors.filter(({ iso3 }) => iso3 !== place.iso3);
  if (others.length < NEAREST) {
    throw new Error(`${place.iso3} has only ${others.length} countries to compare it with`);
  }
  const unit = [0, 1].map(k => spread(others.map(one => at(one)[k]!)));
  const here = at(place);
  const far = (one: Donor): number =>
    Math.hypot(...at(one).map((there, k) => (there - here[k]!) / unit[k]!));
  return others
    .map(one => ({ one, by: far(one) }))
    .sort((a, b) => a.by - b.by || (a.one.iso3 < b.one.iso3 ? -1 : 1))
    .slice(0, NEAREST)
    .map(({ one }) => one);
}
export const filled = (place: Place, donors: readonly Donor[]): number =>
  median(nearest(place, donors).map(({ owned }) => owned));

/** True where both numbers lie between those of the donors, so that nothing is drawn out beyond what was seen. */
export const inside = (place: Place, donors: readonly Donor[]): boolean =>
  (['income', 'debt'] as const).every(key => {
    const seen = donors.map(one => one[key]);
    return place[key] >= Math.min(...seen) && place[key] <= Math.max(...seen);
  });

export interface Tested {
  readonly iso3: string;
  /** How many times as much as what is known, as a logarithm. */
  readonly middle: number;
  readonly five: number;
}
/** Hides each country and fills it from the others, or each one outside the euro and fills it from members only. */
export function test(donors: readonly Donor[], onlyEuro = false): Tested[] {
  const from = onlyEuro ? donors.filter(({ euro }) => euro) : donors;
  return (onlyEuro ? donors.filter(({ euro }) => !euro) : donors).map(place => {
    const off = (guess: number): number => Math.log(guess / place.owned);
    return {
      iso3: place.iso3,
      middle: off(median(from.filter(({ iso3 }) => iso3 !== place.iso3).map(({ owned }) => owned))),
      five: off(filled(place, from)),
    };
  });
}
export const meanError = (tested: readonly Tested[], by: 'middle' | 'five'): number =>
  tested.reduce((sum, one) => sum + Math.abs(one[by]), 0) / tested.length;
/** So many times as much or as little holds at least nine tenths of the countries that were hidden. */
export const nineTenths = (tested: readonly Tested[]): number => {
  const sorted = tested.map(({ five }) => Math.abs(five)).sort((a, b) => a - b);
  return Math.exp(sorted[Math.ceil(0.9 * sorted.length) - 1]!);
};

/** From where to where it may lie: as far as most of the hidden countries were off, and never narrower than the five themselves. */
export function rangeOf(
  value: number,
  five: readonly Donor[],
): { readonly low: number; readonly high: number } {
  const owned = five.map(one => one.owned);
  return { low: Math.min(value / TIMES, ...owned), high: Math.max(value * TIMES, ...owned) };
}

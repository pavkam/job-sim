export declare const COUNTRIES: readonly string[];
export declare const KINDS: readonly string[];
/** A table of Eurostat as JSON-stat. */
export interface JsonStat {
  readonly id: readonly string[];
  readonly size: readonly number[];
  readonly dimension: Readonly<
    Record<string, { readonly category: { readonly index: Readonly<Record<string, number>> } }>
  >;
  readonly value: Readonly<Record<string, number>>;
}
export declare function reader(
  table: JsonStat,
): (codes: Readonly<Record<string, string>>) => number | undefined;
export declare function countrySteps(
  sharesTable: JsonStat,
  totalsTable: JsonStat,
): { geo: string; time: string; steps: Record<string, number[]> }[];
export declare function drawCountries(count: number, draws: number, seed?: number): number[][];
export interface Uncertainty {
  countries: number;
  steps: number;
  median: number;
  stepsLow: number;
  stepsHigh: number;
  error: number;
  low: number;
  high: number;
  unsupported: number;
}
export declare function uncertainty(
  byCountry: readonly (readonly number[])[],
  samples: readonly (readonly number[])[],
): Uncertainty;
export declare function withinEatingOut(
  cheap: readonly number[],
  full: readonly number[],
): Record<'cheap_lower' | 'cheap_upper' | 'full_lower' | 'full_upper', number>;
export declare function factorBetween(
  found: Pick<Uncertainty, 'median' | 'stepsLow' | 'stepsHigh'>,
  stored: { id: string; default: number; low: number; high: number },
): { low: number; high: number };

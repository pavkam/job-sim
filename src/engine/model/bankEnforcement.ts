/**
 * What banks in the EU got back of company loans on which they went to court, by the European Banking Authority. It tests our number and
 * sets none: no mortgage of a household, no sale of a business and no quiet agreement is in it. See docs/model/bank-enforcement.md.
 */
export interface SampleCell {
  /** Loans in the sample. 0 where there was none, `null` where fewer than five are hidden. */
  readonly loans: number | null;
  /** Every loan alike, each weighed by its amount, and the middle one. Percent or years. */
  readonly each?: number;
  readonly byAmount?: number;
  readonly median?: number;
}
export interface EnforcementTable {
  readonly net: Readonly<Record<string, SampleCell>>;
  readonly years: Readonly<Record<string, SampleCell>>;
}
export type Weighing = 'each' | 'byAmount';
export interface Enforced {
  /** Of a loan, what didn't come back. It is already counted in the worth of the day of default, so waiting must not be taken off again. */
  readonly lost: number;
  readonly loans: number;
  /** From another sample of loans, where there is one. */
  readonly years?: { readonly value: number; readonly loans: number };
  /** A single case moves an average of so few. */
  readonly few: boolean;
  readonly includes: 'open and closed proceedings';
}
const FEW = 30;

export function enforcedIn(
  { net, years }: EnforcementTable,
  iso3: string,
  by: Weighing,
): Enforced | { readonly why: 'not in the EU sample' | 'no loans' | 'fewer than five loans' } {
  const [cell, time] = [net[iso3], years[iso3]];
  if (!cell) {
    return { why: 'not in the EU sample' };
  }
  const value = cell[by];
  if (value === undefined || !cell.loans) {
    return { why: cell.loans === null ? 'fewer than five loans' : 'no loans' };
  }
  const lasted = time?.[by];
  return {
    lost: 1 - value / 100,
    loans: cell.loans,
    ...(lasted !== undefined && time?.loans && { years: { value: lasted, loans: time.loans } }),
    few: cell.loans < FEW,
    includes: 'open and closed proceedings',
  };
}

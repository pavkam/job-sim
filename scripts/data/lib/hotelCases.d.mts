export interface BankRow {
  readonly country: { readonly id: string; readonly value: string };
  readonly countryiso3code: string;
  readonly date: string;
  readonly value: number | null;
}
export type HotelPlace =
  | { practice: false }
  | { practice: true; recovery: number; years: number; cost: number; goesOn: boolean };
export declare function hotelCases(
  series: Readonly<Record<'recovery' | 'years' | 'cost' | 'outcome', readonly BankRow[]>>,
  year: string,
): Record<string, HotelPlace>;

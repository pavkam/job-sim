type Sheet = Record<string, string>;
type Place = { region: string; income: string };
export function digits(value: number, places: number): number;
export function places(value: number, count: number): number;
export function median(list: number[]): number;
export function amount(
  rows: Sheet[],
  wanted: { country: string; period: string; item: string; side: string; denomination?: string },
): number | undefined;
export function borrowed(parts: { loans?: number; bonds?: number; shares?: number }): number | undefined;
export function alike(iso3: string, known: Iterable<string>, countries: Map<string, Place>): string[];

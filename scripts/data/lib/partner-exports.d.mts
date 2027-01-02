export function partnerShares(
  flows: ReadonlyMap<string, number>,
  gdp: number,
  ceiling: number,
): {
  rows: { partner: string; raw: number; weight: number; value: number }[];
  scale: number;
  rawTotal: number;
};
export function measuresByYear(
  dates: readonly string[],
  commodity: (year: string) => number,
  merchandise: (year: string) => number,
  total: (year: string) => number,
): number;

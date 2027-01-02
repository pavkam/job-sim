export function indianDebt(
  html: string,
  external: number,
  debtPercent: number,
  gdp: number,
): {
  parts: Record<string, number>;
  totals: number[];
  debt: number;
  portfolio: number;
  rounded: number;
};

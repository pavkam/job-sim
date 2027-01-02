type Input = {
  tax: number;
  purchases: number;
  gdp: number;
  dwellings: number;
  household: number;
  land: number;
};
export function housingShares(input: Input): {
  value: number;
  home_tax_share: number;
  home_upkeep_share: number;
  home_tax_gdp: number;
};
export function nationalAccounts(text: string): (id: string, year: number) => number;
export function comparisons(
  at: (id: string, year: number) => number,
): { year: number; indicator: string; value: number }[];

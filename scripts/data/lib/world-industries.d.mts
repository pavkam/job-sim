export interface CountryWeight {
  iso3: string;
  gdp: number;
  shares: Record<string, number>;
}
export const sectors: string[];
export const BRANCH: Record<string, { isic: string; un: string; sectors: string[] }>;
export function branchAmounts(v: Record<string, number>): Record<string, number>;
export function withinBranches(
  totals: Record<string, number>,
  countries: CountryWeight[],
): {
  used: CountryWeight[];
  incomplete: string[];
  noIncome: string[];
  gdp: number;
  results: {
    category: string;
    alone: boolean;
    un: string;
    isic: string;
    target: number;
    domestic: number;
    relative: number;
    value: number;
  }[];
};
export function combine(
  ratios: { weight: number; value: number }[],
  digits: number,
): { value: number; count: number; total: number };

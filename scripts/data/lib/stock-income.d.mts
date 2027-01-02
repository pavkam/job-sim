export function positionYears(years: Map<string, { gdp: number; values: Map<string, number> }>): {
  stock?: string;
  flow?: string;
};

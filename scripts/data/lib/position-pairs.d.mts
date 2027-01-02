interface Pair {
  iso3: string;
  category: string;
  year: string;
  value: number;
  indicator: string;
}
export function fromReports(
  iso3: string,
  outward: Map<string, number>,
  inward: Map<string, number>,
  gdp: number,
): (Pair & { mirror?: number })[];
export function collapseSecurities(
  pairs: (Pair & { source: string })[],
  gdp: Map<string, number>,
): Pair[];

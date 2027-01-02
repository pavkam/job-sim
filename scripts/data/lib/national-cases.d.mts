export function lagosAdvance(covered: boolean, tenant: string): number | undefined;
export function duration(iso: string, contributions: number): number;
export function lawFacts(
  iso: string,
): Array<{ indicator: string; category: string; value: number; year: number }>;
export function fundValue(iso: string, gdp?: number): number;
export function traceRent(iso: string, indicator: string, note?: string): string;

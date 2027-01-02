type Buyer = { rank: number; uncut: number; share: number };
export function fixed(value: number, places: number): number;
export function digits(value: number, places: number): number;
export function median(list: number[]): number;
export function buyers(
  sales: Iterable<[string, number]>,
  gdp: number,
  allExports: number,
): { cut: number; together: number; next: number; last: number; shares: Map<string, Buyer> };
export function fromTheGround(code: string): boolean;
export function soldAbroad(dollars: number, gdp: number, adds: number, buys: number): number;
export function ratesByPartner(page: string): Map<string, { month?: number; year?: number }>;

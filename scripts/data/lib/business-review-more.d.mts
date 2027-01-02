type Row = Record<string, string>;
type Class = { from: number; to: number; n: number };
type Reasons = { stopped: number; share: (answer: string) => number | undefined };
export const QUIET: number[];
export function indexOf(rows: Row[], ...columns: string[]): (...keys: (string | number)[]) => Row | undefined;
export function turnover(
  row: (year: number, code: string) => Row | undefined,
  codes: string[],
  asked: { there: string; gone: string; top?: string },
): number | undefined;
export function aliveAfter(row: (year: number, code: string, age: string) => Row | undefined, codes: string[], born: number, age: number): number | undefined;
export function closingBySize(rowsOfYear: (year: number) => { row: Row; sign?: number }[]): { companies: number; staff: number };
export function startOfYear(rows: (Row | undefined)[]): { places: number; went: number; staff: number; hit: number } | undefined;
export function middleOfClasses(classes: Class[]): number | undefined;
export function cashWeek(sheet: string[][]): Map<string, { unsure?: number; middle?: number; long?: number }>;
export function cashShares(
  weeks: ReturnType<typeof cashWeek>[],
  codes: string[],
  companies: (code: string) => number | undefined,
): { short: number; long: number } | undefined;
export function monthsOfCash(shares: { short: number; long: number }): number;
export function reasonsOf(count: (sector: string, answer: string) => number | undefined, sector: string): Reasons;
export function forMoney(later: Reasons, earlier: Reasons): number;
export function claimsOf(lines: string[][]): {
  at: (instrument: string, lender: string, borrower: string) => number | undefined;
  secret: string[];
  share: (lender: string) => number;
  loans: (lender: string) => number;
};

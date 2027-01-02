type Bands = { small: number; middle: number; large: number };
type Sizes = Record<string, Record<string, number | undefined>>;
type Survey = { place: string; source: string; year: number; DETAILS: Sizes; AGGREGATE: Sizes };
type Exposure = { ai: number; robots: number };
type Lives = { reported?: boolean; branches: string[]; years?: number[]; event?: string; age?: number; year?: number; born?: number };
type Column = { at: number; section: string; name: string };
export function digits(value: number, places: number): number;
export function surveysOf(rows: Record<string, string>[]): Map<string, Survey>;
export function detailedShares(survey: Survey): Bands | undefined;
export function partOfFive(survey: Survey): number | undefined;
export function broadShares(survey: Survey, part: number): Bands | undefined;
export function bandShares(count: (size: string) => number | undefined, bands: Record<keyof Bands, string[]>): (Bands & { known: number }) | undefined;
export function takingsOf(count: (size: string) => number): { median: number; small: number; classes: number } | undefined;
export function returnsOf(sheet: string[][]): { columns: Column[] };
export function leftAfterCosts(sheet: string[][], columns: Column[]): { low: number; high: number; middle: number };
export function livesOf(locator: string): Lives;
export function lifeShare(
  cell: (branch: string, name: string, type: string, year: number) => number | undefined,
  asked: Lives,
  type: string,
): { value: number; gap?: number } | undefined;
export function automatableShare(pay: number, workers: Record<string, number>, exposure: Record<string, Exposure>): Exposure & { either: number; value: number };
export function exposureOf(occupations: ({ group: string; people: number } & Exposure)[]): Record<string, Exposure>;

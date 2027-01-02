export interface Counted {
  readonly year: number;
  readonly open: number;
  readonly started: number;
}
export interface Week {
  readonly iso3: string;
  readonly income: string;
  readonly week: number;
}
export const CARE_BEFORE: readonly Counted[];
export function sameYears(
  all: readonly Counted[],
  kind: readonly Counted[],
  from: number,
  to: number,
): { all: number; kind: number; gap: number };
export function lentWeek(weeks: readonly Week[], income: string, least?: number): { countries: number; week: number; all: boolean };

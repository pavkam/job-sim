export const LEVELS: string[];
export function median(values: number[]): number | undefined;
export function nearLevels(income: string): string[];
export interface Place {
  region: string;
  income: string;
}
export function donors(
  iso: string,
  values: Map<string, number>,
  meta: Map<string, Place>,
  least?: number,
): { d: { c: string; v: number }[]; level: string; label: string };
export const FILL_EXPLANATION: string;
export const FILL_FORMULA: string;

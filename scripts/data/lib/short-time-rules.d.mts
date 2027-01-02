type Rates = { benefit: number; company: number; worker: number };
type Line = [what: string, value: (rates: Rates) => number, where: { text: string; words: string }, note: string, result?: string];
export const FILES: Record<string, string[]>;
export const RULES: Record<string, Line[]>;
export const UNTESTED: Record<string, string>;
export function japanPays(days: number, trained: boolean): number;

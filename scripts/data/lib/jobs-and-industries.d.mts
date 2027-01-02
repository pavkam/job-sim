export function digits(value: number, places: number): number;
export function places(value: number, count: number): number;
export function sumOf(list: number[]): number;
export function median(list: number[]): number;
export function handOut(total: number, weights: number[]): number[];
export function fitted(perBusiness: number[], perGroup: number[], mix: number[][], rounds: number): number[][];
export function addedBy(
  jobs: number[][],
  pay: number[],
  added: number[],
  farming: number,
  farms: number,
): { limited: boolean; before: number; shares: number[] };
export function meanBy(rows: { value: number; weight: number }[]): { mean: number; count: number };

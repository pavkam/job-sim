export function places(value: number, count: number): number;
export function sumOf(list: readonly number[]): number;
export function median(list: readonly number[]): number;
export function weighted(pairs: readonly (readonly [number, number])[]): number;
export function logOdds(share: number): number;
export function fromOdds(log: number): number;
export function movedTogether(odds: readonly number[], people: readonly number[], whole: number): number[];
export function minesAndPower(
  line: number,
  rents: number,
  miners: number,
  power: number,
): { mining: number; utilities: number; fit: number };
export function monthsEmpty(years: readonly { open: number; started: number }[]): number;

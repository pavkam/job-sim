export function fourPlaces(value: number): number;
export function monthsAt(count: number, rate: number): number[];
export function describeSchedule(rates: readonly number[]): {
  second: number;
  threshold: number;
  paid: number;
  steps: [number, number][];
};
export function calendarMonths(...periods: [number, number][]): number[];
export function omanRates(wages: readonly number[]): number[];
export function thaiRates(priorWages: readonly number[], claimMonth: number, pay: number): number[];
export function russianRates(pay: number, district?: number): number[];

import type { Run } from '../contract';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** "January" and 2041 for an entry, by the stage's rule. */
export function monthOf(
  run: Run,
  entry: number,
): { readonly month: string; readonly year: number } {
  const month = Math.min(Math.max(0, Math.floor(entry)), run.months - 1);
  return { month: MONTHS[month % 12]!, year: run.scenario.from + Math.floor(month / 12) };
}

/** Beside another country people are counted out of those who had work before the shock. */
import type { Run } from '../contract';

const DIGITS = { 100: 1, 100_000: 0 } as const;

/** 4.7 million as "3.2" of 100 workers. The run of another country is scaled to this one, so both have the same start. */
export function ofWorkers(
  run: Run,
  people: number,
  of: keyof typeof DIGITS,
  digits: number = DIGITS[of],
): string {
  const start = run.metrics.employed.values[0]!;
  const share = (people / Math.max(1, start)) * of;
  const least = 10 ** -digits;
  // A few people are not nobody.
  if (share <= 0 || share < least / 2) {
    return share <= 0 ? '0' : `<${least}`;
  }
  return share.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

/** Letters of the small text that fit beside the stroke of the other run. */
export const lettersIn = (width: number) => Math.floor((width - 18) / 6.8);

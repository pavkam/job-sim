/** Beside another country, crime and early deaths are counted per 100,000 of those who had work before the shock. */
import type { Run } from '../contract';

const OF = 100_000;

/** 116,000 as "58" of 100,000 workers. The run of another country is scaled to this one, so both have the same start. */
export function ofWorkers(run: Run, people: number): string {
  const share = (people / Math.max(1, run.metrics.employed.values[0]!)) * OF;
  // A few people are not nobody.
  if (share > 0 && share < 0.5) {
    return 'under 1';
  }
  return Math.max(0, share).toLocaleString('en-US', { maximumFractionDigits: 0 });
}

/** Letters of the small text that fit beside the stroke of the other run. */
export const lettersIn = (width: number) => Math.floor((width - 18) / 6.3);

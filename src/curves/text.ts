import { formatPercent } from '../app/format';

/** 0.538 as 54, and a small but real share as "under 1". */
export function ofHundred(share: number): string {
  return share > 0 && share < 0.005 ? 'under 1' : String(Math.round(share * 100));
}

/** 0.046 as "4.6 of 100", for the small shares of single years. */
export const ofHundredExactly = (share: number) => `${formatPercent(share).slice(0, -1)} of 100`;

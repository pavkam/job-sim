/**
 * How a number is said, everywhere: as text for sentences, titles and screen readers. The components beside this file draw the
 * same words with a small picture. Nothing in the app says "of 100", "in 10" or "1 in 8": it is always a percentage. Only what is
 * counted per 100,000 people stays so.
 */
import { formatPercent } from '../../app/format';

const LEAST = 0.001;
const MOST = 0.99;

/** A part of a whole, or a chance: "68%", "4.6%". It is never 100% unless it is all, nor 0% unless there is nothing. */
export function sayPercent(share: number, options: { readonly steady?: boolean } = {}): string {
  if (share <= 0) {
    return '0%';
  }
  if (share < LEAST) {
    return 'under 0.1%';
  }
  return share > MOST && share < 1 ? 'over 99%' : formatPercent(share, undefined, options);
}

/** A share in whole percents, for lines that people draw or choose themselves: "38%", "under 1%". */
export const sayWhole = (share: number): string =>
  share > 0 && share < 0.005 ? 'under 1%' : `${Math.round(share * 100)}%`;

/** A chance: whole percents, since nobody knows it better. Below 1% one decimal. */
export function sayChance(chance: number): string {
  return chance >= 0.0095 && chance <= MOST ? formatPercent(chance, 0) : sayPercent(chance);
}

/** From here on a low end is as good as none. */
const NONE = 0.0005;

/** The likely range of a chance: "between 1% and 90%", "up to 5%", or nothing if both ends say the same. */
export function sayRange(low: number, high: number): string {
  const [from, to] = [sayChance(low), sayChance(high)];
  if (from === to) {
    return '';
  }
  return low < NONE ? `up to ${to}` : `between ${from} and ${to}`;
}

/** "35%, between 1% and 90%": first the middle, then the range. */
export function sayChanceInFull(chance: number, low: number, high: number): string {
  return [sayChance(chance), sayRange(low, high)].filter(Boolean).join(', ');
}

/** The end of a scale of our own is only the end of the scale, not the most that can be. */
export const TOP = 'the top of our scale';

/** Where something stands on a scale of our own: "84%", at the end "100%, the top of our scale". */
export function sayLevel(level: number): string {
  if (level >= 1) {
    return `100%, ${TOP}`;
  }
  return level > MOST ? 'over 99%' : formatPercent(Math.max(0, level), 0);
}

/** What is left of the start: "$62,000 left of $74,600". More than at the start: "$81,000, was $74,600". */
export function sayLeft(now: number, start: number, words: (value: number) => string): string {
  return now <= start
    ? `${words(now)} left of ${words(start)}`
    : `${words(now)}, was ${words(start)}`;
}

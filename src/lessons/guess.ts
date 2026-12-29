/** The line that someone draws, and how a hand or a key changes it. */
import { MONTHS } from './questions';

export interface Guess {
  /** The change against no job losses, one value a month. The first is always 0. */
  readonly values: readonly number[];
  /** The month that the drawn line has reached, or a moment between two. After it the line runs on level. */
  readonly upTo: number;
}

export interface Point {
  readonly month: number;
  readonly value: number;
}

export const YEARS_DRAWN = MONTHS / 12;

const LEVEL: Guess = { values: Array<number>(MONTHS + 1).fill(0), upTo: 0 };

/**
 * The line after the hand went from one point to the next, which may both lie between two months. Where there is no guess
 * yet it starts at the beginning. A new stroke over a finished guess has no `from`, and changes only what it passes.
 */
export function drawTo(guess: Guess | undefined, from: Point | undefined, to: Point): Guess {
  const { values, upTo } = guess ?? LEVEL;
  const start = from ?? (guess ? to : { month: 0, value: 0 });
  const [first, last] = start.month <= to.month ? [start, to] : [to, start];
  const isFurther = to.month >= upTo;
  return {
    values: values.map((old, month) => {
      if (month > 0 && month >= first.month && month <= last.month && last.month > first.month) {
        const part = (month - first.month) / (last.month - first.month);
        return first.value + (last.value - first.value) * part;
      }
      // Beyond the hand the line runs on level.
      return isFurther && month > to.month && upTo < MONTHS ? to.value : old;
    }),
    upTo: Math.max(upTo, to.month),
  };
}

/** The hand let go. What wasn't drawn stays level. */
export const finished = (guess: Guess): Guess => ({ ...guess, upTo: MONTHS });

/** The value at the end of a year, counted from 0. */
export const valueInYear = (guess: Guess | undefined, year: number) =>
  guess?.values[12 * (year + 1)] ?? 0;

/** By keyboard: one year gets a new value, the line runs there over the year, and all later years follow. */
export function withYear(guess: Guess | undefined, year: number, value: number): Guess {
  const { values } = guess ?? LEVEL;
  const start = 12 * year;
  const before = values[start]!;
  return {
    values: values.map((old, month) => {
      if (month <= start) {
        return old;
      }
      return month >= start + 12 ? value : before + ((value - before) * (month - start)) / 12;
    }),
    upTo: MONTHS,
  };
}

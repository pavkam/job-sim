/**
 * How prices calm down where they rise faster today than people expect for later. A bank that cut for a slump while they still do would
 * lose its word, so it waits. Once they rise as people expect, it can help again. By then its usual rate has come down with them, so
 * it has less room above the floor. See docs/model/money.md.
 */
import { factOf, type Country } from '../../contract';
import type { ReadFacts } from './readFacts';
import { CLOSE_WITHIN } from './centralBank';

/** Years before and after the start of a run in which a published path is looked for. */
const AROUND = 10;
/** Months over which "what people expect for the years ahead" is taken: this year's and the five after it, as inflation_expected. */
const AHEAD = 72;

export interface Calming {
  /** How fast prices rise in this month without the shock, a share a year. */
  inflation(month: number): number;
  /** How much faster prices rise in this month than in the mean of the years ahead, without the shock, a share a year. */
  above(month: number): number;
  /** How far the usual rate of the bank has come down with them, 0 or less. */
  usualRate(month: number): number;
}

/**
 * From the yearly path that the IMF expects, straight from the middle of one year to that of the next, and as in its last year after
 * that. Month 0 is the start of `from`. A run of a past crisis begins before that path: there prices are taken to go on rising as fast
 * as they did, against what is expected for the years ahead. Nothing where neither is known.
 */
export function calmingOf(country: Country, from: number, inputs?: ReadFacts): Calming | undefined {
  const path: { middle: number; value: number }[] = [];
  for (let year = from - AROUND; year <= from + AROUND; year++) {
    const value = factOf(country, 'inflation_expected_by_year', String(year))?.value;
    if (value !== undefined) {
      path.push({ middle: (year - from) * 12 + 6, value });
    }
  }
  const [first, last] = [path[0], path.at(-1)];
  if (first === undefined || last === undefined || first.middle > 6) {
    inputs?.missing(
      'inflation_expected_by_year',
      'current inflation and the long-run expectation where available',
    );
    const now = factOf(country, 'inflation')?.value;
    const expected = factOf(country, 'inflation_expected')?.value;
    return now === undefined || expected === undefined
      ? undefined
      : { inflation: () => now, above: () => now - expected, usualRate: () => 0 };
  }
  if (first.middle === 6 || path.some((p, i) => i && p.middle - path[i - 1]!.middle > 12)) {
    inputs?.missing(
      'inflation_expected_by_year',
      'interpolation between known years and the nearest rate outside them',
    );
  }
  const inflation = (month: number): number => {
    const next = path.findIndex(({ middle }) => middle >= month);
    if (next <= 0) {
      return next === 0 ? first.value : last.value;
    }
    const [a, b] = [path[next - 1]!, path[next]!];
    return a.value + ((b.value - a.value) * (month - a.middle)) / (b.middle - a.middle);
  };
  const ahead = (month: number): number => {
    let sum = 0;
    for (let k = 0; k < AHEAD; k++) {
      sum += inflation(month + k);
    }
    return sum / AHEAD;
  };
  // A bank looks as far ahead as its rate takes to be felt.
  const sees = (month: number): number => inflation(month + CLOSE_WITHIN);
  return {
    inflation,
    above: month => inflation(month) - ahead(month),
    // Today's rate was set with today's prices in it. How much of a height still to come is in it already nobody knows, so prices come
    // down only from a height that was there. That is the careful end: a bank that looks far ahead may have a part of a bump in its rate.
    usualRate: month => Math.min(0, sees(month) - Math.min(sees(0), inflation(0))),
  };
}

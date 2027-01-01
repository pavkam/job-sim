/**
 * Bank rescues: the more loans go bad, the more of what they cost the banks the state takes over. One path of several, no forecast:
 * the cost is that of past crises, but no state follows such a rule. Lending stays as tight as it was.
 */
import type { Book } from './book';
import type { Effects } from './effects';
import { clamp } from './numbers';

export interface Rescue {
  step(month: number, book: Book): void;
}

export function beginRescue(effects: Effects, badLoans0: number): Rescue {
  /** The typical peak of past crises. */
  const line = effects.of('bank_rescue_threshold');
  /** Share of a year of GDP for each 1 of bad loans as a share of loans. */
  const cost = effects.of('bank_rescue_cost_per_bad_loans');
  /** Our rule: from nothing at half the line to all of it at one and a half times the line, so that no single loan decides. */
  const costOf = (badLoans: number) => cost * badLoans * clamp((badLoans - line / 2) / line, 0, 1);
  // With the bad loans that banks had before the shock they have lived without a rescue.
  const before = costOf(badLoans0);
  let highest = badLoans0;

  return {
    step(month, book) {
      highest = Math.max(highest, book.series.badLoans.values[month]!);
      // What was paid isn't paid back when loans recover.
      book.add('bankRescue', month, { loans: costOf(highest) - before, capital: 0 });
    },
  };
}

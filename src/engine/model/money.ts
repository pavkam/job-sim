/**
 * Money: prices and the central bank's rate. A country picks its kind of money in its definition; 'none' is the model as it was,
 * where prices stand still and the rate stays where it started.
 */
import type { Book } from './book';
import type { Implementation } from './define';
import type { MoneyNow, Work } from './month';

export interface MoneySetup {
  /** The central bank's rate at the start, a share a year. Read only when asked for, so that a run names only facts it uses. */
  readonly policyRate0: () => number;
}

export interface Money {
  step(month: number, work: Work, book: Book): MoneyNow;
}

/** Prices stand still and the rate stays at its start. The same answer every month, so it costs nothing. */
function none(setup: MoneySetup): Money {
  const now: MoneyNow = Object.freeze({
    inflation: 0,
    priceLevel: 1,
    get policyRate() {
      return setup.policyRate0();
    },
    realRate: 0,
    ratePush: 0,
    spendingPush: 0,
    investmentPush: 0,
  });
  return { step: () => now };
}

export function beginMoney(use: Implementation<'money'>, setup: MoneySetup): Money {
  if (use !== 'none') {
    throw new Error(`Money "${use}" does not run yet`);
  }
  return none(setup);
}

import { describe, expect, it } from 'vitest';
import { exampleCountry } from '../example';
import { readFacts } from './readFacts';
import { beginStateDebt, HOLDERS, openingSchedule, type StateDebtSetup } from './stateDebt';

const setup: StateDebtSetup = {
  owed0: 1000,
  rate0: 0.04,
  inflation: 0,
  years: 5,
  heldBy: { abroad: 0.3, central_bank: 0.2, banks: 0.25, funds: 0.15, others: 0.1 },
};
const quiet = { borrows: 0, weighsMore: 1, expectedMoved: 0 };
const paid = (byHolder: Readonly<Record<string, number>>): number =>
  Object.values(byHolder).reduce((a, b) => a + b, 0);

describe('what the state owes, and to whom', () => {
  it('stays as it is while nothing moves, also where prices rise every year', () => {
    const debt = beginStateDebt({ ...setup, inflation: 0.05 });
    for (let m = 0; m < 240; m++) {
      expect(debt.wornAway()).toBe(0);
      debt.borrow(quiet);
    }
    const { byHolder, byBank, onReserves, toSpend } = debt.interest(0);
    for (const value of [...Object.values(byHolder), byBank, onReserves, toSpend]) {
      expect(value).toBeCloseTo(0, 9);
    }
  });

  it('costs the rate of the start on what is borrowed, and the central bank lends none of it', () => {
    const debt = beginStateDebt(setup);
    debt.borrow({ ...quiet, borrows: 100 });
    const { byHolder, byBank } = debt.interest(0);
    expect(paid(byHolder)).toBeCloseTo(4, 9);
    expect(byHolder.central_bank).toBeCloseTo(0, 9);
    // The others in the shares they held at the start.
    expect(byHolder.abroad / byHolder.banks).toBeCloseTo(0.3 / 0.25, 9);
    expect(byBank).toBe(0);
  });

  it('lets funds and other holders spend what is left after inflation, and taxes all their interest', () => {
    const debt = beginStateDebt({ ...setup, inflation: 0.03 });
    debt.borrow({ ...quiet, borrows: 100 });
    // They hold a quarter of 80% of the debt, so 31.25 of 100 are theirs.
    const { toSpend, taxed } = debt.interest(0);
    expect(taxed).toBeCloseTo(31.25 * 0.04, 9);
    expect(toSpend).toBeCloseTo(31.25 * (0.04 - 0.03 / 1.03), 9);
  });

  it('brings a cut of the central bank to the state slowly: two thirds of it once the loans have run their mean time', () => {
    const debt = beginStateDebt(setup);
    for (let m = 0; m < 60; m++) {
      debt.borrow({ ...quiet, expectedMoved: -0.02 });
    }
    expect(debt.interest(-0.02).byBank / (1000 * -0.02)).toBeCloseTo(1 - (1 - 1 / 60) ** 60, 9);
  });

  it('never makes a lender pay to lend', () => {
    const debt = beginStateDebt(setup);
    for (let m = 0; m < 2400; m++) {
      debt.borrow({ ...quiet, expectedMoved: -0.5 });
    }
    expect(debt.interest(-0.5).byBank).toBeCloseTo(-40, 6);
  });

  it('pays every holder what it costs, whatever the months bring', () => {
    const debt = beginStateDebt({ ...setup, inflation: 0.03 });
    let owed = 1000;
    for (let m = 0; m < 200; m++) {
      const month = {
        borrows: 20 * Math.sin(m / 9),
        weighsMore: 1 + 0.002 * Math.cos(m / 5),
        expectedMoved: 0.01 * Math.sin(m / 20),
      };
      owed = owed * month.weighsMore - debt.wornAway() + month.borrows;
      debt.borrow(month);
      const { byHolder, byBank } = debt.interest(0);
      expect(paid(byHolder)).toBeCloseTo((owed - 1000) * 0.04 + byBank, 6);
    }
    expect(Object.keys(debt.interest(0).byHolder)).toEqual([...HOLDERS]);
  });
});

describe('the first year of opening debt', () => {
  it.each([
    ['PRT', 7.7, 0.273622],
    ['AUT', 12.4, 0.149366],
    ['POL', 5.3, 0.102962],
    ['CZE', 3.2, 0.120447],
  ] as const)(
    'renews only the original schedule in %s, then reverts to the regular term',
    (_, years, dueWithinYear) => {
      const book = beginStateDebt({ ...setup, years, dueWithinYear });
      for (let month = 1; month <= 13; month++) {
        book.borrow({ ...quiet, expectedMoved: 0.02 });
        const renewed =
          month <= 12
            ? (dueWithinYear * month) / 12
            : dueWithinYear + (1 - dueWithinYear) / (12 * years);
        const interest = book.interest(0);
        for (const holder of HOLDERS) {
          const principal = setup.owed0 * setup.heldBy[holder];
          expect(book.principal()[holder]).toBeCloseTo(principal, 9);
          expect(interest.byHolder[holder]).toBeCloseTo(principal * renewed * 0.02, 9);
        }
        expect(interest.byBank).toBeCloseTo(paid(interest.byHolder), 9);
      }
    },
  );
  it('keeps new borrowing on the ordinary clock, even when no opening loan is due', () => {
    const debt = beginStateDebt({ ...setup, dueWithinYear: 0, years: 1 });
    debt.borrow({ ...quiet, borrows: 120, expectedMoved: 0.02 });
    debt.borrow({ ...quiet, expectedMoved: 0.05 });
    expect(debt.interest(0).byBank).toBeCloseTo(110 * 0.02 + 10 * 0.05, 9);
    expect(paid(debt.principal())).toBeCloseTo(1120, 9);
    expect(debt.principal().central_bank).toBe(200);
  });
  it('keeps replacement coupons at issue, even if the whole opening stock is due', () => {
    const debt = beginStateDebt({ ...setup, dueWithinYear: 1, years: 1 });
    for (let i = 1; i <= 12; i++) {
      debt.borrow({ ...quiet, expectedMoved: i === 1 ? 0.03 : 0 });
    }
    expect(debt.interest(0).byBank).toBeCloseTo((1000 / 12) * 0.03, 9);
    debt.borrow(quiet);
    expect(debt.interest(0).byBank).toBeCloseTo(((1000 / 12) * 0.03 * 11) / 12, 9);
  });
  it('applies early repayments to the surviving principal and keeps the coupon ledger balanced', () => {
    const debt = beginStateDebt({ ...setup, dueWithinYear: 0.24 });
    debt.borrow({ ...quiet, expectedMoved: 0.02, borrows: -200 });
    // Only the central bank renews anything. Private holders are paid 25% of their balances.
    expect(debt.interest(0).byBank).toBeCloseTo(4 * 0.02, 9);
    for (let m = 2; m <= 12; m++) {
      debt.borrow({ ...quiet, expectedMoved: 0.02 });
    }
    expect(debt.interest(0).byBank).toBeCloseTo((200 * 0.24 + (600 * 0.22) / 0.98) * 0.02, 9);
    expect(paid(debt.principal())).toBeCloseTo(800, 9);
    for (let m = 13; m <= 29; m++) {
      const before = paid(debt.principal());
      debt.borrow({ ...quiet, borrows: -2, weighsMore: 0.99, expectedMoved: 0.005 });
      const now = debt.principal();
      expect(paid(now)).toBeCloseTo(before * 0.99 - 2, 9);
      const interest = debt.interest(0);
      expect(paid(interest.byHolder)).toBeCloseTo((paid(now) - 1000) * 0.04 + interest.byBank, 9);
    }
  });
  it('separates Polish floating coupons from replacement and reserve interest', () => {
    const debt = beginStateDebt({ ...setup, dueWithinYear: 0.102962, floating: 0.236 });
    for (let i = 0; i < 12; i++) {
      debt.borrow({ ...quiet, expectedMoved: 0.02 });
    }
    const now = debt.interest(0.01);
    expect(now.byBank).toBeCloseTo(800 * 0.236 * 0.01 + (1000 - 800 * 0.236) * 0.102962 * 0.02, 9);
    expect(now.onReserves).toBeCloseTo(2, 9);
    expect(now.byHolder.central_bank).toBeCloseTo(200 * 0.102962 * 0.02, 9);
    expect(debt.interest(0).byBank).toBeCloseTo(now.byBank - 800 * 0.236 * 0.01, 9);
  });
  it('uses the fallback when the balance and calendar differ in date or the share is missing', () => {
    const absent = exampleCountry('USA', { public_debt: 1 });
    const inputs = readFacts(absent);
    expect(openingSchedule(absent, inputs)).toEqual({});
    expect(inputs.gaps().some(g => g.indicator === 'state_debt_due_year')).toBe(true);
    const same = exampleCountry('USA', {
      public_debt: 1,
      state_debt_due_year: 0,
      state_debt_floating: 0.1,
    });
    expect(openingSchedule(same)).toEqual({ dueWithinYear: 0, floating: 0.1 });
    const other = {
      ...same,
      facts: { ...same.facts, public_debt: { ...same.facts.public_debt!, year: 1999 } },
    };
    expect(openingSchedule(other)).toEqual({});
    expect(() => beginStateDebt({ ...setup, dueWithinYear: 1.02 })).toThrow(/shares/);
  });
  it('keeps every holder unchanged through month 13 with no rate or volume change', () => {
    const debt = beginStateDebt({ ...setup, dueWithinYear: 0.31, floating: 0.4 });
    for (let i = 0; i < 13; i++) {
      debt.borrow(quiet);
      expect(paid(debt.interest(0).byHolder)).toBe(0);
      expect(paid(debt.principal())).toBeCloseTo(1000);
    }
  });
});

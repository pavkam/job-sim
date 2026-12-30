import { describe, expect, it } from 'vitest';
import { beginStateDebt, HOLDERS, type StateDebtSetup } from './stateDebt';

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

import { describe, expect, it } from 'vitest';
import { beginCapital, type CapitalSetup } from './capital';

/** Shops with little capital and energy with much, and what the United States invest. */
const setup: CapitalSetup = {
  valueAdded: [0.8, 0.2],
  perValueAdded: [1, 6],
  toGdp: 2,
  state: -1,
  invested: 0.19,
  expectMonths: 5,
  gapMonths: 37,
};

/** What is invested by month when sales stand at `sales` from the first month on. */
function after(sales: readonly number[], months: number, own = setup) {
  const capital = beginCapital(own);
  const invested = Array.from({ length: months }, () => {
    const wanted = capital.want(sales);
    capital.build(wanted);
    return wanted;
  });
  return { capital, invested };
}

describe('the capital of businesses', () => {
  it('stays to the last bit where sales do', () => {
    const { capital, invested } = after([1, 1], 240);
    expect(invested.every(one => one === 1)).toBe(true);
    expect([...capital.stock]).toEqual([1, 1]);
  });

  it('is replaced at the rate that the country invests', () => {
    expect(beginCapital(setup).replaced).toBeCloseTo(0.095);
  });

  it('ends as much lower as sales, and so does investment: capital per dollar sold is the same', () => {
    const { capital, invested } = after([0.95, 0.95], 600);
    expect(capital.stock[0]).toBeCloseTo(0.95, 4);
    expect(invested.at(-1)).toBeCloseTo(0.95, 4);
  });

  it('falls more at first, because less has to be replaced and what is too much wears off', () => {
    const { invested } = after([0.95, 0.95], 600);
    expect(Math.min(...invested)).toBeLessThan(0.95 - 0.03);
    expect(Math.min(...invested)).toBeGreaterThan(0.5);
  });

  it('leaves out the state itself: what it sells moves nothing, and companies replace their own capital only', () => {
    // Half of all capital is the state's: 0.4 x 2 of 0.4 x 1 + 0.2 x 2 + 0.4 x 2.
    const withState = {
      ...setup,
      valueAdded: [0.4, 0.2, 0.4],
      perValueAdded: [1, 2, 2],
      state: 2,
    };
    const { invested } = after([1, 1, 0.5], 120, withState);
    expect(invested.every(one => one === 1)).toBe(true);
    expect(beginCapital(withState).replaced).toBeCloseTo(0.19);
  });

  it('asks for nothing else where companies invest nothing, as where the state does it all', () => {
    const { capital, invested } = after([0.8, 0.8], 24, { ...setup, invested: 0 });
    expect(invested.every(Number.isFinite)).toBe(true);
    expect([...capital.stock]).toEqual([1, 1]);
  });

  it('adds up in dollars: what is there at the end is what was there, what was invested less what wore out', () => {
    const capital = beginCapital(setup);
    const share = Array.from(setup.valueAdded, (own, s) => own * setup.perValueAdded[s]!);
    const all = share.reduce((sum, own) => sum + own, 0);
    const dollars = (): number =>
      capital.stock.reduce((sum, own, s) => sum + (own * share[s]! * setup.toGdp) / all, 0);
    let there = dollars();
    for (let m = 0; m < 60; m++) {
      // A part of what was wanted can't be delivered.
      const invested = 0.9 * capital.want([0.9, 1.05]);
      there += (invested * setup.invested - there * capital.replaced) / 12;
      capital.build(invested);
    }
    expect(dollars()).toBeCloseTo(there, 10);
  });

  it('never wears out faster than nothing being invested', () => {
    const { capital, invested } = after([0.2, 0.2], 12);
    expect(Math.min(...invested)).toBe(0);
    expect(capital.stock[0]).toBeGreaterThan((1 - 0.095 / 12) ** 12 - 1e-12);
  });

  it('counts most where the capital is: energy moves investment more than shops of the same size', () => {
    const same = { ...setup, valueAdded: [0.5, 0.5] };
    const shops = after([0.95, 1], 12, same).invested.at(-1)!;
    const energy = after([1, 0.95], 12, same).invested.at(-1)!;
    expect(1 - energy).toBeCloseTo(6 * (1 - shops), 6);
  });

  it('comes to the same whether months are short of money or not: what was not invested is wanted later', () => {
    const capital = beginCapital(setup);
    for (let m = 0; m < 24; m++) {
      capital.build(0.8 * capital.want([1, 1]));
    }
    expect(capital.stock[0]).toBeLessThan(1);
    expect(capital.want([1, 1])).toBeGreaterThan(1);
  });

  // Theory: a gap in machines is closed once, and only wear comes again each year. HI6 in docs/model/equations.md.
  it('HI6 is never built beyond the customers who stay, where companies know that orders for machines end', () => {
    // 5% more customers for good, and on top of them those who build: 0.3 and 0.1 for each time as much is invested as at the start.
    const soldToBuilders = [0.3, 0.1];
    const highest = (own: CapitalSetup): number => {
      const capital = beginCapital(own);
      const share = [0.8 / 2, 1.2 / 2];
      let most = 1;
      let passes = 0;
      for (let month = 0; month < 600; month++) {
        const invested = capital.want(soldToBuilders.map(part => 1.05 + part * passes));
        passes = invested - share.reduce((sum, part, s) => sum + part * capital.stock[s]!, 0);
        capital.build(invested);
        most = Math.max(most, ...capital.stock);
      }
      expect(capital.stock[0]).toBeCloseTo(1.05, 3);
      return most;
    };
    expect(highest({ ...setup, soldToBuilders })).toBeLessThan(1.05 + 1e-9);
    expect(highest(setup)).toBeGreaterThan(1.055);
  });
});

/** What borrowers save and lenders lose when the bank moves its rate. Equations: docs/model/equations.md. */
import { describe, expect, it } from 'vitest';
import {
  beginRunningLoans,
  newLoanRate,
  type InterestMoved,
  type LoanKind,
  type LoansMonth,
  type Saver,
  type Savings,
} from '../model/runningLoans';
import { random } from '../random';

const MONTHS = 120;
const SAVERS: readonly Saver[] = ['households', 'companies', 'abroad'];

/** Countries, banks and stories from one seed each. A failing proof names the seed. */
const CASES = Array.from({ length: 200 }, (_, n) => {
  const seed = 7001 + n;
  const next = random(seed);
  const between = (low: number, high: number): number => low + (high - low) * next();
  const kinds = Array.from({ length: 4 }, (_unused, k): LoanKind => {
    const byFunds = between(0, 0.5);
    const follows = next();
    return {
      owedBy: k < 2 ? 'households' : 'companies',
      owed0: between(0, 1000),
      follows,
      byLaw: between(0, 1 - follows),
      setAnew: between(0, 0.2),
      years: between(1, 30),
      failing: between(0, 0.1),
      lost: next(),
      byFunds,
      fromAbroad: between(0, 1 - byFunds),
    };
  });
  const savings = SAVERS.map((of): Savings => ({
    of,
    held0: between(0, 1000),
    rate0: between(0, 0.1),
    passedOn: next(),
  }));
  let bankMoved = 0;
  let owed = kinds.map(({ owed0 }) => owed0);
  let held = savings.map(({ held0 }) => held0);
  const story = Array.from({ length: MONTHS }, (): LoansMonth => {
    bankMoved += between(-0.01, 0.01);
    // What is owed rises and falls, so that loans are also paid back early.
    owed = owed.map(one => one * between(0.9, 1.1));
    held = held.map(one => one * between(0.9, 1.1));
    const now = bankMoved;
    return {
      bankMoved: now,
      expectedMoved: years => now / (1 + years / 5),
      weighsMore: between(0.99, 1.01),
      owed,
      held,
    };
  });
  return { name: `seed ${seed}`, kinds, savings, story, between };
});

const allPaid = ({ paid }: InterestMoved): number => paid.households + paid.companies;
const allGot = ({ got }: InterestMoved): number =>
  got.savers.households +
  got.savers.companies +
  got.savers.abroad +
  got.funds +
  got.lendersAbroad +
  got.banks;
/** A cut of three points that everybody takes to last, while nothing else moves. */
const cutFor = (kinds: readonly LoanKind[], savings: readonly Savings[]): LoansMonth => ({
  bankMoved: -0.03,
  expectedMoved: () => -0.03,
  weighsMore: 1,
  owed: kinds.map(({ owed0 }) => owed0),
  held: savings.map(({ held0 }) => held0),
});

describe('loans that are running', () => {
  it('RL1 all interest that moves adds up to 0 over payers and receivers, in every month', () => {
    for (const { name, kinds, savings, story } of CASES) {
      const loans = beginRunningLoans(kinds, savings);
      for (const month of story) {
        const moved = loans.step(month);
        expect(allPaid(moved) - allGot(moved), name).toBeCloseTo(0, 9);
      }
    }
  });

  it('RL2 while the bank stands still nothing moves, whatever is borrowed, paid back or saved', () => {
    for (const { name, kinds, savings, story } of CASES) {
      const loans = beginRunningLoans(kinds, savings);
      for (const month of story) {
        const moved = loans.step({ ...month, bankMoved: 0, expectedMoved: () => 0 });
        const { paid, got } = moved;
        const all = [...Object.values(paid), ...Object.values(got.savers)];
        for (const one of [...all, got.funds, got.lendersAbroad, got.banks]) {
          expect(Math.abs(one), name).toBe(0);
        }
      }
    }
  });

  it('RL3 where all loans keep their rate for good, a cut reaches no borrower', () => {
    for (const { name, kinds, savings } of CASES) {
      const fixed = kinds.map(kind => ({ ...kind, follows: 0, setAnew: 0 }));
      const loans = beginRunningLoans(fixed, savings);
      for (let m = 0; m < MONTHS; m++) {
        const { paid } = loans.step(cutFor(fixed, savings));
        expect(Math.abs(paid.households) + Math.abs(paid.companies), name).toBe(0);
      }
    }
  });

  it('RL3 where all loans follow the bank, a cut reaches all of them in the same month', () => {
    for (const { name, kinds, savings } of CASES) {
      const following = kinds.map(kind => ({ ...kind, follows: 1, byLaw: 0 }));
      const { paid } = beginRunningLoans(following, savings).step(cutFor(following, savings));
      const owed = (by: LoanKind['owedBy']): number =>
        kinds.reduce((sum, kind) => sum + (kind.owedBy === by ? kind.owed0 : 0), 0);
      expect(paid.households, name).toBeCloseTo(-0.03 * owed('households'), 9);
      expect(paid.companies, name).toBeCloseTo(-0.03 * owed('companies'), 9);
    }
  });

  // Law: such a rate is set by a rule or a program, and no bank can move it, also not where the loan is made anew.
  it('RL14 a loan whose rate the law sets costs the same whatever the bank does, and the others cost what they would without it', () => {
    for (const { name, kinds, story } of CASES) {
      const byLaw = beginRunningLoans(
        kinds.map(kind => ({ ...kind, follows: 0, byLaw: 1 })),
        [],
      );
      const all = beginRunningLoans(kinds, []);
      const others = beginRunningLoans(
        kinds.map(kind => {
          const rest = 1 - kind.byLaw;
          return { ...kind, owed0: kind.owed0 * rest, follows: kind.follows / rest, byLaw: 0 };
        }),
        [],
      );
      for (const month of story) {
        expect(Math.abs(allPaid(byLaw.step(month))), name).toBe(0);
        const owed = kinds.map((kind, k) => month.owed[k]! * (1 - kind.byLaw));
        expect(allPaid(all.step(month)), name).toBeCloseTo(
          allPaid(others.step({ ...month, owed })),
          8,
        );
      }
    }
  });

  // Counted the long way: every loan by the month in which its rate was set, each with the rate of that month.
  it('RL4 borrowers pay what their loans say, counted one month of signing after another', () => {
    for (const { name, kinds, story } of CASES) {
      const loans = beginRunningLoans(kinds, []);
      const signed = kinds.map(kind => [
        { owed: kind.owed0 * (1 - kind.follows - kind.byLaw), moved: 0 },
      ]);
      for (const month of story) {
        let sum = 0;
        kinds.forEach((kind, k) => {
          const owed = month.owed[k]!;
          const isSet = owed * (1 - kind.follows - kind.byLaw);
          const kept = signed[k]!.map(one => ({
            ...one,
            owed: one.owed * month.weighsMore * (1 - kind.setAnew),
          }));
          const left = kept.reduce((all, one) => all + one.owed, 0);
          const today = month.expectedMoved(kind.years) / (1 - kind.failing * kind.lost);
          signed[k] =
            isSet > left
              ? [...kept, { owed: isSet - left, moved: today }]
              : kept.map(one => ({ ...one, owed: (one.owed * isSet) / left }));
          sum += owed * kind.follows * month.bankMoved;
          sum += signed[k].reduce((all, one) => all + one.owed * one.moved, 0);
        });
        expect(allPaid(loans.step(month)), name).toBeCloseTo(sum, 8);
      }
    }
  });

  // Of 1 lent, the part d fails and loses the part lambda of loan and interest. What comes back has to pay for the money and the costs.
  it('RL5 a new loan brings back what the bank paid for it, and with free money it still costs something', () => {
    for (const { name, kinds, between } of CASES) {
      for (const { failing, lost } of kinds) {
        const costs = between(0.001, 0.15);
        const funding = between(0, 0.15);
        const back = 1 + newLoanRate({ funding, costs, failing, lost });
        expect((1 - failing) * back + failing * (1 - lost) * back, name).toBeCloseTo(
          1 + funding + costs,
          12,
        );
        expect(newLoanRate({ funding: 0, costs, failing, lost }), name).toBeGreaterThanOrEqual(
          costs,
        );
      }
    }
  });

  it('RL6 no saver loses more than the bank paid them, however deep the cut', () => {
    for (const { name, kinds, savings } of CASES) {
      const deep = { ...cutFor(kinds, savings), bankMoved: -0.5 };
      const { got } = beginRunningLoans(kinds, savings).step(deep);
      for (const { of, held0, rate0 } of savings) {
        expect(got.savers[of], name).toBeGreaterThanOrEqual(-held0 * rate0 - 1e-9);
      }
    }
  });

  // Where savers can't get less, borrowers still pay less. The banks carry it in the same month, so that nothing is lost on the way.
  it('RL7 what savers no longer lose at that floor, the owners of the banks lose', () => {
    for (const { name, kinds, savings } of CASES) {
      const atFloor = savings.map(one => ({ ...one, rate0: 0 }));
      const cut = cutFor(kinds, savings);
      const free = beginRunningLoans(
        kinds,
        savings.map(one => ({ ...one, rate0: 1 })),
      ).step(cut);
      const held = beginRunningLoans(kinds, atFloor).step(cut);
      const spared = savings.reduce((sum, one) => sum + one.held0 * one.passedOn * 0.03, 0);
      expect(held.paid, name).toEqual(free.paid);
      expect(free.got.banks - held.got.banks, name).toBeCloseTo(spared, 9);
      expect(allPaid(held) - allGot(held), name).toBeCloseTo(0, 9);
    }
  });
});

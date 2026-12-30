/**
 * What lasts in an income (../model/lastingIncome.ts), as a pure function: numbers in, numbers out. Equations: docs/model/equations.md,
 * section "What lasts in an income".
 */
import { describe, expect, it } from 'vitest';
import { beginLastingIncome, type SpendsOf } from '../model/lastingIncome';
import { random } from '../random';

const SEED = 1132;
const CASES = 200;
const MONTHS = 240;

interface Drawn {
  readonly seen: string;
  readonly learn: number;
  readonly workers: SpendsOf;
  readonly owners: SpendsOf;
  /** Dollars a year that went from pay to profits by month. It never falls. */
  readonly moved: readonly number[];
}
const cases: readonly Drawn[] = (() => {
  const draw = random(SEED);
  const between = (low: number, high: number): number => low + draw() * (high - low);
  return Array.from({ length: CASES }, (_, k) => {
    const learn = between(1, 60);
    const lasting = between(0.3, 1);
    const passing = between(0, lasting);
    const workers = { lasting, passing };
    // Owners spend no more of either than workers do.
    const own = between(0, lasting);
    const owners = { lasting: own, passing: between(0, Math.min(own, passing)) };
    let sum = 0;
    const moved = Array.from({ length: MONTHS }, () => (sum += draw() < 0.3 ? between(0, 5) : 0));
    return { seen: `seed ${SEED}, case ${k}`, learn, workers, owners, moved };
  });
})();

describe('what lasts in an income', () => {
  // Identity.
  it('LI1 an income that never moved changes no spending', () => {
    for (const { learn, workers, seen } of cases) {
      const one = beginLastingIncome(learn, workers);
      for (let m = 0; m < MONTHS; m++) {
        expect(one.step(0), seen).toBe(0);
      }
    }
  });

  // Theory: a change is taken for passing at first and for lasting in the end. After `learn` months most of it is, 1 - 1/e or more.
  it('LI2 a change that stays is spent as one that lasts in the end, and never faster than the months say', () => {
    for (const { learn, workers, seen } of cases) {
      const one = beginLastingIncome(learn, workers);
      let before = 0;
      for (let m = 1; m <= 40 * learn; m++) {
        const spent = one.step(100);
        expect(spent, seen).toBeGreaterThanOrEqual(before * (1 - 1e-12));
        expect(spent, seen).toBeLessThanOrEqual(100 * workers.lasting * (1 + 1e-12));
        if (m === Math.ceil(learn)) {
          expect(one.lasting(), seen).toBeGreaterThanOrEqual(100 * (1 - Math.exp(-1)));
        }
        before = spent;
      }
      expect(before / 100, seen).toBeCloseTo(workers.lasting, 9);
    }
  });

  // Theory: with one pace, and owners who spend no more of a dollar than workers, what moves from pay to profits lowers what both spend
  // together, as long as it goes that way. When it comes back, owners go on for a while as if it had lasted, so it isn't claimed then.
  it('LI3 what goes from pay to profits never raises what both spend', () => {
    for (const { learn, workers, owners, moved, seen } of cases) {
      const [pay, profits] = [
        beginLastingIncome(learn, workers),
        beginLastingIncome(learn, owners),
      ];
      moved.forEach((x, m) => {
        const both = pay.step(-x) + profits.step(x);
        expect(both, `${seen}, month ${m}`).toBeLessThanOrEqual(1e-9 * Math.max(1, x));
      });
    }
  });

  // The counterexample that the one pace is there for: owners who learn in a year and workers in five, both spending all that lasts.
  it('LI4 with two paces it would raise spending for years', () => {
    const all = { lasting: 1, passing: 0.5 };
    const [pay, profits] = [
      beginLastingIncome(60, all),
      beginLastingIncome(12, { lasting: 1, passing: 0 }),
    ];
    const both = Array.from({ length: MONTHS }, () => pay.step(-100) + profits.step(100));
    expect(both.filter(sum => sum > 1).length).toBeGreaterThan(36);
  });
});

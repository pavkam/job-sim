/** What the fund of a state carries of a loss (../model/stateFund.ts). Rule: docs/model/state-answers.md, "The fund". */
import { describe, expect, it } from 'vitest';
import { beginStateFund, type FundNews, type FundNow, type FundSetup } from '../model/stateFund';
import { random } from '../random';

const RULES = ['part of fund', 'same sum', 'what is missing', 'loans', 'nothing'] as const;
/** Funds of every kind from one seed each, sizes in % of GDP. A failing proof names the seed. */
const CASES = Array.from({ length: 200 }, (_, n) => {
  const seed = 1254 + n;
  const next = random(seed);
  const between = (low: number, high: number): number => low + (high - low) * next();
  const rule = RULES[n % RULES.length]!;
  const in0 = between(0, 12);
  const givesOut: FundSetup['givesOut'] = {
    'part of fund': { rule: 'part of fund' as const, aYear: between(0.02, 0.05) },
    'same sum': { rule: 'same sum' as const, sum0: in0 * between(0.6, 1.4) },
    'what is missing': {
      rule: 'what is missing' as const,
      part: between(0.5, 1),
      mostAYear: between(0.1, 1),
    },
    loans: { rule: 'loans' as const, aYear: between(0.02, 0.05), inAll: between(0.05, 0.2) },
    nothing: { rule: 'nothing' as const },
  }[rule];
  const setup: FundSetup = {
    size0: between(0, 400),
    earns: between(0, 0.05),
    takesIn: { rule: n % 2 ? 'all' : 'left over', in0 },
    givesOut,
  };
  return { name: `seed ${seed}, ${rule}`, setup, between };
});
const follow = (
  setup: FundSetup,
  months: number,
  news: (m: number) => Partial<FundNews>,
): FundNow[] => {
  const fund = beginStateFund(setup);
  return Array.from({ length: months }, (_, k) =>
    fund({ groundLost: 0, budgetLacks: 0, ...news(k + 1) }),
  );
};

describe('the fund of a state', () => {
  it('SF1 without a loss nothing moves, also where the fund grows or shrinks by itself', () => {
    for (const { name, setup } of CASES) {
      for (const now of follow(setup, 240, () => ({}))) {
        const { size, ...moved } = now;
        expect(
          Object.values(moved).every(value => Math.abs(value) === 0),
          name,
        ).toBe(true);
        expect(size, name).toBeGreaterThanOrEqual(0);
      }
    }
  });

  // Accounting: a lost dollar is missing in the budget, goes into the fund less, or comes out of it more. And the fund holds less by all
  // that went in less, came out more and was earned less until then.
  it('SF2 every lost dollar is found in the budget or in the fund, in every month', () => {
    for (const { name, setup, between } of CASES) {
      const news = Array.from({ length: 240 }, () => ({
        groundLost: between(-4, 12),
        budgetLacks: between(-4, 8),
      }));
      let less = 0;
      follow(setup, 240, m => news[m - 1]!).forEach((now, k) => {
        const lost = news[k]!.groundLost + news[k]!.budgetLacks;
        expect(now.budgetFeels + now.goesInLess + now.comesOutMore, name).toBeCloseTo(lost, 9);
        less += (now.goesInLess + now.comesOutMore + now.earnsLess) / 12;
        expect(now.holdsLess, name).toBeCloseTo(less, 7);
      });
    }
  });

  it('SF3 no fund ever holds less than nothing, however long and large the loss', () => {
    for (const { name, setup, between } of CASES) {
      const [groundLost, budgetLacks] = [between(5, 30), between(5, 30)];
      const run = follow(setup, 1200, () => ({ groundLost, budgetLacks }));
      expect(Math.min(...run.map(({ size }) => size)), name).toBeGreaterThanOrEqual(-1e-9);
    }
  });

  /**
   * Theory: where all income from the ground goes in and a part p of the fund comes out, a loss X of that income reaches the budget
   * only through a smaller fund. With what it earns, e, the fund holds X (1 - q^m) / (p - e) less after m months, q = 1 - (p - e)/12,
   * and the budget gets p times that less.
   */
  it('SF4 a fund that takes in all and gives a part of itself passes a loss on slowly, by its own arithmetic', () => {
    for (const { name, setup, between } of CASES) {
      const [aYear, earns] = [between(0.03, 0.05), between(0, 0.02)];
      const lost = between(1, 8);
      const slow: FundSetup = {
        size0: 400,
        earns,
        takesIn: { rule: 'all', in0: setup.takesIn.in0 + 8 },
        givesOut: { rule: 'part of fund', aYear },
      };
      const run = follow(slow, 216, () => ({ groundLost: lost }));
      expect(run[0]!.budgetFeels, name).toBeCloseTo(0, 9);
      const gone = (m: number) => (lost * (1 - (1 - (aYear - earns) / 12) ** m)) / (aYear - earns);
      run.forEach((now, k) => {
        expect(now.budgetFeels, name).toBeCloseTo(aYear * gone(k), 6);
        expect(now.budgetFeels, name).toBeLessThan(lost);
      });
    }
  });

  it('SF5 where only what is left over goes in, and nothing is, the budget feels the whole loss at once', () => {
    for (const { name, setup, between } of CASES) {
      const lost = between(1, 8);
      const none: FundSetup = {
        ...setup,
        takesIn: { rule: 'left over', in0: 0 },
        givesOut: { rule: 'nothing' },
      };
      expect(
        follow(none, 12, () => ({ groundLost: lost })).every(now => now.budgetFeels === lost),
        name,
      ).toBe(true);
    }
  });

  // Theory: a fund that pays the same sum puts off the day and doesn't change where it ends. When it is empty, no more can come out than
  // goes in.
  it('SF6 a fund that goes on paying the same sum carries all of the loss until it is empty, then none of it', () => {
    for (const { name, between } of CASES) {
      const [in0, lost] = [between(5, 12), between(2, 5)];
      const size0 = between(5, 40);
      const fund: FundSetup = {
        size0,
        earns: 0,
        takesIn: { rule: 'all', in0 },
        givesOut: { rule: 'same sum', sum0: in0 },
      };
      const run = follow(fund, 480, () => ({ groundLost: lost }));
      const lasts = Math.floor((12 * size0) / lost);
      run.forEach((now, k) => {
        if (k < lasts) {
          expect(now.budgetFeels, name).toBeCloseTo(0, 9);
        } else if (k > lasts) {
          expect(now.budgetFeels, name).toBeCloseTo(lost, 9);
        }
      });
    }
  });

  it('SF7 loans never pass their limit, and are paid back once the budget has more', () => {
    for (const { name, setup, between } of CASES) {
      const [aYear, inAll] = [between(0.02, 0.05), between(0.05, 0.2)];
      const lender: FundSetup = {
        ...setup,
        size0: setup.size0 + 10,
        takesIn: { rule: 'left over', in0: 0 },
        givesOut: { rule: 'loans', aYear, inAll },
      };
      let lent = 0;
      follow(lender, 1200, m => ({ budgetLacks: m <= 240 ? 20 : -20 })).forEach(
        ({ comesOutMore }, k) => {
          lent += comesOutMore / 12;
          expect(lent, name).toBeLessThanOrEqual(inAll * lender.size0 + 1e-9);
          if (k === 1199) {
            expect(lent, name).toBeCloseTo(0, 9);
          }
        },
      );
    }
  });

  it('SF8 a budget that lacks more never feels less', () => {
    for (const { name, setup, between } of CASES) {
      const [small, more] = [between(0, 8), between(0, 8)];
      const [one, two] = [small, small + more].map(lacks =>
        follow(setup, 240, () => ({ budgetLacks: lacks })),
      );
      one!.forEach((now, k) =>
        expect(two![k]!.budgetFeels, name).toBeGreaterThanOrEqual(now.budgetFeels - 1e-9),
      );
    }
  });
});

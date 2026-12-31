/** What a state does with money that it lacks or saves for good (../model/stateAnswers.ts). Rule: docs/model/state-answers.md. */
import { describe, expect, it } from 'vitest';
import {
  beginStateAnswers,
  type StateAnswer,
  type StateLaw,
  type StateNews,
  type StateSetup,
} from '../model/stateAnswers';
import { random } from '../random';

type Tax = 'pay' | 'profits' | 'goods';
type Kind = 'benefits' | 'staff' | 'purchases';
type Setup = StateSetup<Tax, Kind>;
const NOTHING: StateNews = {
  taxesLost: 0,
  paysMore: 0,
  interest: 0,
  interestLasting: 0,
  onNewDebt: 0,
  owesMore: 0,
};
const LAWS: Record<string, StateLaw> = {
  'interest counts': {},
  'interest counts with the next plan': { interestCountsAfterYears: 4 },
  'interest never counts': { interestCountsAfterYears: Infinity },
  'limits on deficit and debt': { limits: { deficitRoom: 1, debtRoom: 10, correctsAYear: 2 } },
};
/** States from one seed each. A failing proof names the seed. */
const CASES = Array.from({ length: 100 }, (_, n) => {
  const seed = 1105 + n;
  const next = random(seed);
  const between = (low: number, high: number): number => low + (high - low) * next();
  const setup: Setup = {
    law: {},
    closingYears: between(1, 7),
    learnMonths: between(12, 80),
    takes: { pay: between(5, 20), profits: between(1, 6), goods: between(3, 12) },
    spends: { benefits: between(3, 20), staff: between(4, 12), purchases: between(3, 12) },
  };
  return { name: `seed ${seed}`, setup, between };
});
const sum = (parts: Record<string, number>): number =>
  Object.values(parts).reduce((a, b) => a + b, 0);
const follow = (setup: Setup, months: number, news: (m: number) => Partial<StateNews>) => {
  const answer = beginStateAnswers(setup);
  return Array.from({ length: months }, (_, k) => answer({ ...NOTHING, ...news(k + 1) }));
};
const saved = (answer: StateAnswer<Tax, Kind>): number =>
  sum(answer.taxesMore) + sum(answer.spendsLess);

describe('what a state does with money that it lacks or saves', () => {
  it('ST1 without a shock no state answers, under any law', () => {
    for (const { name, setup } of CASES) {
      for (const [says, law] of Object.entries(LAWS)) {
        const run = follow({ ...setup, law }, 60, () => ({}));
        expect(
          run.every(now => saved(now) === 0 && now.borrowsMore === 0),
          `${name}, ${says}`,
        ).toBe(true);
      }
    }
  });

  // Accounting: what a state lacks it borrows, takes from those who pay taxes, or doesn't pay to those it paid.
  it('ST2 what it lacks is borrowed, taxed or not spent, to the dollar and in every month (who receives it is for the run to show)', () => {
    for (const { name, setup, between } of CASES) {
      for (const law of Object.values(LAWS)) {
        const news = Array.from({ length: 120 }, () => ({
          taxesLost: between(-10, 10),
          paysMore: between(-5, 5),
          interest: between(-5, 5),
          interestLasting: between(-3, 3),
          onNewDebt: between(-2, 2),
          owesMore: between(-50, 50),
        }));
        follow({ ...setup, law }, 120, m => news[m - 1]!).forEach((now, k) => {
          const { taxesLost, paysMore, interest } = news[k]!;
          expect(now.borrowsMore + saved(now), name).toBeCloseTo(
            taxesLost + paysMore + interest,
            9,
          );
          expect(now.saves, name).toBeCloseTo(saved(now), 9);
        });
      }
    }
  });

  // Theory: nobody is singled out, and nothing is cut below nothing.
  it('ST2 every tax and every kind of spending moves in proportion to its size, and no spending falls below nothing', () => {
    for (const { name, setup, between } of CASES) {
      const last = follow(setup, 600, () => ({ taxesLost: between(0, 200) })).at(-1)!;
      for (const kind of ['benefits', 'staff', 'purchases'] as const) {
        expect(last.spendsLess[kind], name).toBeLessThanOrEqual(setup.spends[kind] + 1e-9);
        expect(last.spendsLess[kind] / setup.spends[kind], name).toBeCloseTo(
          last.taxesMore.pay / setup.takes.pay,
          9,
        );
      }
    }
  });

  // The law: where a limit counts spending without interest, a state that pays less interest may not spend it.
  it('ST3 where interest is outside the limit, less interest alone moves neither taxes nor spending', () => {
    for (const { name, setup, between } of CASES) {
      const less = {
        interest: -between(1, 8),
        interestLasting: -between(0.5, 1),
        onNewDebt: -between(0, 1),
      };
      const never = follow(
        { ...setup, law: { interestCountsAfterYears: Infinity } },
        240,
        () => less,
      );
      expect(
        never.every(now => saved(now) === 0),
        name,
      ).toBe(true);
      const plan = follow({ ...setup, law: { interestCountsAfterYears: 4 } }, 240, () => less);
      expect(
        plan.slice(0, 47).every(now => saved(now) === 0),
        name,
      ).toBe(true);
      expect(saved(plan.at(-1)!), name).toBeLessThan(0);
      const counted = follow(setup, 240, () => less);
      expect(saved(counted[0]!), name).toBeLessThan(0);
    }
  });

  it('ST3 interest that costs more has to be paid out of something under every law', () => {
    for (const { name, setup, between } of CASES) {
      const more = between(0.5, 3);
      for (const law of Object.values(LAWS)) {
        const run = follow({ ...setup, law }, 1200, () => ({
          interest: more,
          interestLasting: more,
        }));
        expect(saved(run.at(-1)!), name).toBeCloseTo(more, 3);
      }
    }
  });

  it('ST4 a gain and a loss of the same size give answers of the same size', () => {
    for (const { name, setup, between } of CASES) {
      const news = Array.from({ length: 120 }, () => between(-4, 4));
      const [loss, gain] = [1, -1].map(side =>
        follow(setup, 120, m => ({
          taxesLost: side * news[m - 1]!,
          interestLasting: (side * news[m - 1]!) / 4,
        })),
      );
      loss!.forEach((now, k) => expect(now.saves, name).toBeCloseTo(-gain![k]!.saves, 9));
    }
  });

  // Theory: a loss that passes is carried by debt. A state that answered every slump would turn its taxes up and down with each.
  it('ST5 a loss that is over sooner than the state learns is answered by less than half of it', () => {
    for (const { name, setup, between } of CASES) {
      const lost = between(1, 5);
      const slow = { ...setup, learnMonths: between(37, 80), closingYears: between(3, 7) };
      const run = follow(slow, 240, m => ({ taxesLost: m <= 24 ? lost : 0 }));
      const most = Math.max(...run.map(({ saves }) => saves));
      expect(most, name).toBeGreaterThan(0);
      expect(most, name).toBeLessThan(lost / 2);
    }
  });

  /**
   * With a loss L that stays, learned over l months and closed over h, and interest above growth of r a year, the months add up: what it
   * borrows in all is what it hadn't learned yet, (l - 1) L, and what it hadn't closed yet, (h - 1)(L + r D). So it ends up owing
   * D = L (l + h - 2) / (12 - (h - 1) r) more.
   */
  it('ST6 its books close for good, and by then it owes what learning and closing took, for 1 to 7 years', () => {
    for (const { name, setup, between } of CASES) {
      const [lost, above] = [between(1, 4), between(0, 0.05)];
      const answer = beginStateAnswers(setup);
      let owesMore = 0;
      let last: StateAnswer<Tax, Kind> | undefined;
      for (let m = 0; m < 12 * 200; m++) {
        const onNewDebt = above * owesMore;
        last = answer({ ...NOTHING, taxesLost: lost, interest: onNewDebt, onNewDebt });
        owesMore += last.borrowsMore / 12;
      }
      const [learn, close] = [setup.learnMonths, 12 * setup.closingYears];
      expect(last!.borrowsMore, name).toBeCloseTo(0, 6);
      expect(owesMore, name).toBeCloseTo(
        (lost * (learn + close - 2)) / (12 - (close - 1) * above),
        6,
      );
    }
  });

  // Brazil's law in numbers: after prices spending grows by 70% of the growth of income, at least 0.6 and at most 2.5% a year.
  it('ST7 where a law ties spending to income, a loss slows it by no more than the law lets it, and a gain forces nothing', () => {
    const spendingGrowth = { ofIncome: 0.7, lowest: 0.006, highest: 0.025, trend: 0.025, bound: 1 };
    for (const { name, setup } of CASES) {
      const law: StateLaw = { interestCountsAfterYears: Infinity, spendingGrowth };
      const [takes, spends] = [sum(setup.takes), sum(setup.spends)];
      // Income that falls behind by 3% of the start each year. The state learns so slowly here that the law alone acts.
      const slow = { ...setup, law, learnMonths: 1e12 };
      const run = follow(slow, 216, m => ({ taxesLost: (takes * 0.03 * m) / 12 }));
      const slower = 0.7 * 0.025 - 0.006;
      run.forEach((now, k) => {
        expect(sum(now.spendsLess) / spends, name).toBeLessThanOrEqual(
          (slower * (k + 1)) / 12 + 1e-9,
        );
      });
      expect(sum(run.at(-1)!.spendsLess) / spends, name).toBeGreaterThan(0.9 * slower * 18);
      const gain = follow(slow, 216, m => ({ taxesLost: (-takes * 0.03 * m) / 12 }));
      expect(
        gain.every(now => Math.abs(saved(now)) < 1e-6),
        name,
      ).toBe(true);
    }
  });

  it('ST7 what such a law cuts is not taxed as well, and what it forbids to spend is owed less', () => {
    const spendingGrowth = { ofIncome: 0.7, lowest: 0.006, highest: 0.025, trend: 0.025, bound: 1 };
    for (const { name, setup } of CASES) {
      const free = { ...setup, law: {} };
      const tied = { ...setup, law: { spendingGrowth } };
      const takes = sum(setup.takes);
      for (const side of [1, -1]) {
        const news = (m: number) => ({ taxesLost: (side * takes * Math.min(m, 60)) / 600 });
        const [alone, byLaw] = [follow(free, 240, news), follow(tied, 240, news)];
        byLaw.forEach((now, k) => {
          const other = alone[k]!;
          expect(sum(now.spendsLess), name).toBeGreaterThanOrEqual(sum(other.spendsLess) - 1e-9);
          expect(sum(now.taxesMore), name).toBeLessThanOrEqual(sum(other.taxesMore) + 1e-9);
          expect(now.borrowsMore, name).toBeLessThanOrEqual(other.borrowsMore + 1e-9);
        });
      }
    }
  });

  // The law ties spending to what the state takes. That more people need benefits is no reason in it to spend less.
  it("ST7 more benefits alone don't move what such a law allows", () => {
    const spendingGrowth = { ofIncome: 0.7, lowest: 0.006, highest: 0.025, trend: 0.025, bound: 1 };
    for (const { name, setup, between } of CASES) {
      const more = between(1, 5);
      const news = (): Partial<StateNews> => ({ paysMore: more });
      const [free, tied] = [{}, { spendingGrowth }].map(law =>
        follow({ ...setup, law }, 120, news),
      );
      free!.forEach((now, k) => expect(tied![k]!.saves, name).toBeCloseTo(now.saves, 9));
    }
  });

  it('ST3 room that a plan gave ends when interest costs as much as at the start again', () => {
    for (const { name, setup, between } of CASES) {
      const less = -between(1, 4);
      const law = { interestCountsAfterYears: 4 };
      const run = follow({ ...setup, law }, 100, m =>
        m <= 50 ? { interest: less, interestLasting: less } : {},
      );
      expect(run[48]!.needs, name).toBeCloseTo(less, 9);
      expect(
        run.slice(50).every(now => now.needs === 0),
        name,
      ).toBe(true);
    }
  });

  /** Losses that stay, with what is owed added up month by month. */
  const owing = (setup: Setup, lost: number, years: number) => {
    const answer = beginStateAnswers(setup);
    let owesMore = 0;
    return Array.from({ length: 12 * years }, () => {
      const now = answer({ ...NOTHING, taxesLost: lost, owesMore });
      owesMore += now.borrowsMore / 12;
      return { ...now, owesMore };
    });
  };

  // Theory: what a state has to save in the end follows from its books. Its law can only say how soon.
  it("ST10 a limit brings the day nearer and doesn't change where the books end", () => {
    let met = 0;
    for (const { name, setup, between } of CASES) {
      const lost = between(2, 6);
      const limits = {
        deficitRoom: between(0, 1),
        debtRoom: between(5, 30),
        correctsAYear: Infinity,
      };
      const [free, tied] = [{}, { limits }].map(law => owing({ ...setup, law }, lost, 200));
      free!.forEach((now, k) => {
        expect(tied![k]!.needs, name).toBeCloseTo(now.needs, 9);
        expect(tied![k]!.saves, name).toBeLessThanOrEqual(now.needs + 1e-9);
        expect(tied![k]!.saves, name).toBeGreaterThanOrEqual(now.saves - 1e-9);
        expect(tied![k]!.owesMore, name).toBeLessThanOrEqual(now.owesMore + 1e-9);
      });
      expect(tied!.at(-1)!.saves, name).toBeCloseTo(free!.at(-1)!.saves, 3);
      // Who never borrows more than the room there is never meets the limit.
      const meets = free!.some(({ needs, saves }) => needs - saves > limits.deficitRoom + 0.01);
      if (meets) {
        expect(tied!.at(-1)!.owesMore, name).toBeLessThan(free!.at(-1)!.owesMore);
        met++;
      }
    }
    expect(met).toBeGreaterThan(50);
  });

  it('ST10 of what lasts it borrows no more than the room it has, and nothing once its debt is at the limit', () => {
    for (const { name, setup, between } of CASES) {
      const lost = between(2, 6);
      const limits = {
        deficitRoom: between(0, 1),
        debtRoom: between(1, 10),
        correctsAYear: Infinity,
      };
      let owed = 0;
      for (const now of owing({ ...setup, law: { limits } }, lost, 60)) {
        const room = owed >= limits.debtRoom ? 0 : limits.deficitRoom;
        expect(now.needs - now.saves, name).toBeLessThanOrEqual(room + 1e-9);
        owed = now.owesMore;
      }
    }
  });

  it('ST10 with room enough a limit changes nothing, and it never gives away a gain', () => {
    for (const { name, setup, between } of CASES) {
      const [wide, none] = [1e6, 0].map(room => ({
        limits: { deficitRoom: room, debtRoom: room, correctsAYear: Infinity },
      }));
      const same = (law: StateLaw, lost: number): void => {
        const [free, tied] = [{}, law].map(one => owing({ ...setup, law: one }, lost, 20));
        expect(tied, name).toEqual(free);
      };
      same(wide!, between(1, 6));
      same(none!, -between(1, 6));
    }
  });

  it('ST10 where the law corrects by steps, a limit never makes it save more than a step more than the month before', () => {
    for (const { name, setup, between } of CASES) {
      const correctsAYear = between(0.3, 1);
      const law = { limits: { deficitRoom: 0, debtRoom: 0, correctsAYear } };
      const slow = { ...setup, closingYears: 1e6 };
      owing({ ...slow, law }, between(2, 6), 60).reduce((last, { saves }) => {
        expect(saves - last, name).toBeLessThanOrEqual(correctsAYear / 12 + 1e-5);
        return saves;
      }, 0);
    }
  });

  it('ST8 where everything is twice as large, so is the answer', () => {
    for (const { name, setup, between } of CASES) {
      const twice = (parts: Record<string, number>) =>
        Object.fromEntries(Object.entries(parts).map(([id, part]) => [id, 2 * part]));
      const large = { ...setup, takes: twice(setup.takes), spends: twice(setup.spends) } as Setup;
      const lost = between(-3, 3);
      const [one, two] = [
        follow(setup, 60, () => ({ taxesLost: lost })),
        follow(large, 60, () => ({ taxesLost: 2 * lost })),
      ];
      one.forEach((now, k) => expect(two[k]!.saves, name).toBeCloseTo(2 * now.saves, 9));
    }
  });

  it('ST9 in the second run it never saves more, or faster, than states ever did, under any law', () => {
    const spendingGrowth = {
      ofIncome: 0.7,
      lowest: -0.2,
      highest: 0.025,
      trend: 0.025,
      bound: 0.6,
    };
    for (const { name, setup, between } of CASES) {
      const asStatesDid = { aYear: between(0.5, 3), inAll: between(3, 10) };
      for (const law of [{}, { spendingGrowth }]) {
        const run = follow({ ...setup, law, asStatesDid }, 360, m => ({
          taxesLost: Math.min(m / 6, 9),
          paysMore: 6,
        }));
        run.forEach((now, k) => {
          expect(now.saves, name).toBeCloseTo(saved(now), 9);
          expect(now.saves, name).toBeLessThanOrEqual(asStatesDid.inAll + 1e-9);
          expect(now.saves - (run[k - 12]?.saves ?? 0), name).toBeLessThanOrEqual(
            asStatesDid.aYear + 1e-9,
          );
        });
      }
    }
  });
});

import { describe, expect, it } from 'vitest';
import type { Book } from './book';
import type { Calming } from './calming';
import type { Effects } from './effects';
import { CLOSE_WITHIN, FELT_WITHIN, holds } from './centralBank';
import {
  followingCurrency,
  ownCurrency,
  sharedCurrency,
  stillMoney,
  type Currency,
} from './currency';
import {
  beginMoney,
  expectedNextMonth,
  PUSH_PER_EFFECT,
  type Money,
  type MoneySetup,
} from './money';
import type { Work } from './month';
import { WAYS } from './pricePath';

describe('revising expected inflation with a fixed goal, in percentage points', () => {
  it.each([0.5, 0.8, 0.95, 1, 0])('closes the gap each month at a goal weight of %s', weight => {
    const goal = 2;
    let expected = goal;
    for (let month = 1; month <= 12; month++) {
      expected = expectedNextMonth(expected, goal + 1, goal, weight);
      expect(expected - goal).toBeCloseTo((1 - weight) * (1 - (11 / 12) ** month), 12);
    }
    if (weight === 0.8) {
      expect(expected - goal).toBeCloseTo(0.1296, 4);
    }
  });
});

/** All the bank reads of the labour market itself. */
const NOBODY_INFORMAL = { paySaved: 0 } as Work;

/** The money effects at the defaults of model/effects/money.ts. */
const RULES: Record<string, number> = {
  phillips_slope: -0.2,
  inflation_anchoring: 0.8,
  rate_rule_inflation: 1.5,
  rate_smoothing: 0.85,
  rate_floor: 0,
  qe_points: 1.2,
  rate_on_gdp_slump: 0.6,
  rate_unemployment_fade: 0.01,
  bank_gap_unsure: 0.01,
  rate_on_gdp: -0.006,
  cost_price_pass_through: 0.85,
  household_loan_years: 18,
  pay_never_cut: 0.28,
  pay_adjust_months: 12,
};
const effects = { of: (id: string) => RULES[id]! } as unknown as Effects;
/**
 * A book whose unemployment stands this far above its start, which is what the bank looks at, with GDP below what companies can make
 * by twice as much (Okun), which is what prices go by.
 */
const bookWith = (gap: number) =>
  ({
    change: (id: string) => (id === 'gdp' ? -2 * gap * 1000 : id === 'capacity' ? 0 : gap),
    part: () => 0,
  }) as unknown as Book;
/** One of each kind, all with a rate of 4% at the start, the union's member with a quarter of its GDP. */
const CURRENCIES = {
  target: ownCurrency(0.04),
  union: sharedCurrency(0.04, 0.25, {
    decidedBy: 'the European Central Bank',
    members: 'the euro',
  }),
  peg: followingCurrency('peg', 0.04, {}),
  basket: followingCurrency('basket', 0.04, {}),
  dollarised: followingCurrency('dollarised', 0.04, {}),
} satisfies Record<string, Currency>;
const setup = {
  effects,
  gdp0: 1000,
  consumption0: 600,
  investment0: 200,
  // Room enough for pay to fall behind prices without a cut in money.
  usualRise: 1,
};
/** Money that sees how far GDP in the book of the month stands from what companies can make. */
function begin(currency: Currency, own: MoneySetup): Money {
  let book: Book | undefined;
  const money = beginMoney(currency, {
    ...own,
    gap: () => (book ? (book.change('gdp', 0) - book.change('capacity', 0)) / setup.gdp0 : 0),
  });
  return {
    ...money,
    step(month, work, now) {
      book = now;
      return money.step(month, work, now);
    },
  };
}
/** Prices that rise this much faster than people expect, and don't calm down by themselves. */
const standing = (above: number): Calming => ({
  inflation: () => above,
  above: () => above,
  usualRate: () => 0,
});
const run = (use: keyof typeof CURRENCIES | Currency, gap: number, months: number, more = {}) => {
  const money = begin(typeof use === 'string' ? CURRENCIES[use] : use, { ...setup, ...more });
  let now = money.step(1, NOBODY_INFORMAL, bookWith(gap));
  for (let m = 2; m <= months; m++) {
    now = money.step(m, NOBODY_INFORMAL, bookWith(gap));
  }
  return now;
};

describe('a higher goal at the floor', () => {
  const by = 0.01;
  const start = (believed: 'nobody' | 'everybody', which: Currency = ownCurrency(0)) =>
    begin(which, {
      ...setup,
      months: 240,
      priceGoal: { by, believed },
      expects: { ...WAYS['comes back'], gapFades: 24 },
      tradeMonths: 36,
    });

  it('only a blocked cut by a bank of its own triggers the announcement', () => {
    for (const [which, idle] of [
      [ownCurrency(0), 0],
      [CURRENCIES.target, 0],
      [CURRENCIES.peg, 0.2],
      [CURRENCIES.union, 0.2],
    ] as const) {
      const money = start('everybody', which);
      for (let month = 1; month <= 36; month++) {
        money.step(month, NOBODY_INFORMAL, bookWith(idle));
      }
      expect(money.finish!().priceGoal).toBeUndefined();
    }
    expect(() =>
      begin(ownCurrency(0), { ...setup, priceGoal: { by: -1, believed: 'everybody' } }),
    ).toThrow('price goal');
  });
  it('belief reduces the real cost of borrowing while the same floor holds the nominal rate', () => {
    const yes = start('everybody');
    const no = start('nobody');
    const tick = (money: Money, month: number) => money.step(month, NOBODY_INFORMAL, bookWith(0.1));
    // The first observation of lost sales is at the start of the second month.
    expect(tick(yes, 1).realRate).toBe(tick(no, 1).realRate);
    expect(tick(yes, 2).realRate).toBe(tick(no, 2).realRate);
    expect(yes.told().wished).toBeLessThan(0);
    expect(yes.finish!().priceGoal).toBeUndefined();
    const [trusted, ignored] = [tick(yes, 3), tick(no, 3)];
    expect(yes.finish!().priceGoal).toEqual({ by, believed: 'everybody', month: 3 });
    expect(no.finish!().priceGoal).toEqual({ by, believed: 'nobody', month: 3 });
    expect(trusted.policyRate).toBe(0);
    expect(ignored.policyRate).toBe(0);
    expect(trusted.inflation - ignored.inflation).toBeCloseTo(by, 12);
    expect(trusted.realRate).toBeLessThan(ignored.realRate);
    expect(trusted.expectedReal!.inflationMoved(1)).toBeGreaterThan(
      ignored.expectedReal!.inflationMoved(1),
    );
    expect(yes.told().interest).toBeLessThan(no.told().interest);
  });
  it('a change of goal enters once and both nominal rates and expected inflation keep it on recovery', () => {
    const money = start('everybody');
    for (let m = 1; m <= 240; m++) {
      // At zero idle the bank still sees the help it gave in the jobs it saved. A recovery that
      // temporarily takes employment above normal ends that help too.
      const idle = m <= 2 ? 0.1 : m <= 12 ? -0.02 : 0;
      const now = money.step(m, NOBODY_INFORMAL, bookWith(idle));
      if (m === 240) {
        expect(now.inflation).toBeCloseTo(by, 6);
        expect(now.policyRate).toBeCloseTo(by, 5);
        const { rateMoved, inflationMoved } = now.expectedReal!;
        // Price the same loan at the two ends of the run, including the usual rise without a shock.
        expect(rateMoved(10) - inflationMoved(10)).toBeCloseTo(
          (1 + by) / (1 + setup.usualRise + by) - 1 / (1 + setup.usualRise),
          6,
        );
      }
    }
    const result = money.finish!();
    for (const series of [result.policyRate!, result.priceLevel]) {
      series.values.forEach((value, i) => {
        expect(series.causes.reduce((sum, c) => sum + c.values[i]!, series.baseline)).toBeCloseTo(
          value,
          10,
        );
      });
    }
  });
});

describe('money', () => {
  it('passes a part of the pay companies save on to prices over some years, and counts it as inflation', () => {
    // 10 a year saved on what is still made, with nobody out of work: prices fall by the part passed on, and nothing else moves them.
    const money = begin(CURRENCIES.peg, { ...setup, savedPay: () => 10, months: 120 });
    let now = money.step(1, NOBODY_INFORMAL, bookWith(0));
    for (let m = 2; m <= 120; m++) {
      now = money.step(m, NOBODY_INFORMAL, bookWith(0));
    }
    // Within some years nearly all of it: a twenty-fourth of what is left each month.
    expect(now.costLevel).toBeLessThan(1 - (0.99 * 0.85 * 10) / 1000);
    expect(now.costLevel).toBeGreaterThan(1 - (0.85 * 10) / 1000);
    // Prices also follow what people come to expect, so they end a little below what the saving alone gives.
    expect(now.priceLevel).toBeLessThan(1 - (0.85 * 10) / 1000 + 1e-4);
    expect(now.priceLevel).toBeGreaterThan(1 - (2 * 0.85 * 10) / 1000);
    const run = money.finish!();
    const costs = run.priceLevel.causes.find(({ id }) => id === 'costs')!;
    expect(costs.values[120]!).toBeLessThan(0);
    const parts = run.priceLevel.causes.reduce((sum, { values }) => sum + values[120]!, 0);
    expect(parts).toBeCloseTo(run.priceLevel.values[120]! - 1, 10);
  });

  // Theory: goods that get cheaper once push prices down for a while, and not any more once the rate works. What is left by then is the
  // part that people take for lasting, 1 - anchoring of it. So a bank that looks ahead moves by no more than that part (R11).
  it('R11 a bank that looks ahead answers prices that fall once only as far as people expect it to go on', () => {
    const lowest = (looksAhead: boolean): number => {
      const money = begin(CURRENCIES.target, {
        ...setup,
        savedPay: () => 10,
        looksAhead,
        months: 120,
      });
      for (let m = 1; m <= 120; m++) {
        money.step(m, NOBODY_INFORMAL, bookWith(0));
      }
      return Math.min(...money.finish!().policyRate!.values) - 0.04;
    };
    const [today, ahead] = [lowest(false), lowest(true)];
    expect(today).toBeLessThan(-0.001);
    expect(ahead).toBeLessThan(0);
    expect(ahead / today).toBeLessThanOrEqual((1 - RULES.inflation_anchoring!) * 1.0001);
  });

  it('keeps everything where it started for a money without a bank, and needs the effects for any other', () => {
    const money = beginMoney({ kind: 'none', decides: {} }, {});
    const first = money.step(1, NOBODY_INFORMAL, {} as Book);
    const { expectedRate, expectedMoved, ...rest } = first;
    expect(expectedRate(5)).toBeUndefined();
    expect(expectedMoved(5)).toBe(0);
    expect(rest).toEqual({
      inflation: 0,
      priceLevel: 1,
      policyRate: 0,
      realRate: 0,
      ratePush: 0,
      spendingPush: 0,
      investmentPush: 0,
      costLevel: 1,
      homeCost: 1,
      homePrice: 1,
      importsDearer: 0,
      pricesAgainstLoans: 0,
      rateMoved: 0,
      value: 1,
    });
    expect(money.step(2, NOBODY_INFORMAL, {} as Book)).toBe(first);
    expect(() => beginMoney(CURRENCIES.basket, {})).toThrow(/needs the effects/);
    expect(() => beginMoney(stillMoney, {})).toThrow(/needs the effects/);
  });

  it('moves nothing without a slump', () => {
    for (const use of ['target', 'union', 'peg'] as const) {
      const now = run(use, 0, 60);
      const moved = [
        now.inflation,
        now.priceLevel - 1,
        now.policyRate - 0.04,
        now.realRate,
        now.spendingPush,
      ];
      expect(moved.every(x => x === 0)).toBe(true);
    }
  });

  it('lowers prices for goods that companies can’t sell, and not for people whose work machines do', () => {
    const inBook = (unemployed: number, gdp: number, capacity: number) =>
      ({
        change: (id: string) => ({ unemploymentRate: unemployed, gdp, capacity })[id] ?? 0,
        part: () => 0,
      }) as unknown as Book;
    const inflation = (book: Book): number => {
      const money = begin(CURRENCIES.peg, setup);
      let now = money.step(1, NOBODY_INFORMAL, book);
      for (let m = 2; m <= 120; m++) {
        now = money.step(m, NOBODY_INFORMAL, book);
      }
      return now.inflation;
    };
    // Ten points out of work, and companies sell all they can make: nothing is unsold.
    expect(inflation(inBook(0.1, 0, 0))).toBeCloseTo(0, 12);
    expect(inflation(inBook(0.1, -20, -20))).toBeCloseTo(0, 12);
    expect(inflation(inBook(0, -20, 0))).toBeLessThan(-0.003);
  });

  it('lowers prices through pay by the part of pay in what is made, once', () => {
    // Pay falls by 30 a year of 600: prices by the part passed on. The push of unsold goods leaves the part of pay to pay.
    const paid = { paySaved: 30 } as Work;
    const money = begin(CURRENCIES.peg, { ...setup, payShare: 0.6, months: 240 });
    for (let m = 1; m <= 240; m++) {
      money.step(m, paid, bookWith(0));
    }
    const { causes } = money.finish!().priceLevel;
    const byPay = causes.find(({ id }) => id === 'pay')!.values[240]!;
    expect(byPay).toBeCloseTo((-0.85 * 30) / 1000, 3);
    const push = (payShare: number): number => run('peg', 0.01, 2, { payShare }).inflation;
    expect(push(0.6) / push(0)).toBeCloseTo(1 - 0.85 * 0.6, 2);
  });

  it('lowers prices a little and the rate by the rule, at most to the floor', () => {
    // GDP 2% below what companies can make: the curve lowers inflation by 0.4 points, a quarter more once expectations follow.
    const now = run('target', 0.01, 240);
    expect(now.inflation).toBeCloseTo(-0.004 / 0.8, 5);
    // A gap that lasts: the bank cuts on until the floor, since its cut never closes a gap that stays.
    expect(now.policyRate).toBe(0);
    expect(run('target', 0.1, 120).policyRate).toBe(0);
    // It moves to the rate that closes the gap over the 18 months until its rate is felt in full: with 1% of the
    // people out of work and 0.6% of GDP per point of rate, 1/0.6 points over 18 months. In full once it hears of unsold goods, a
    // month after the shock, then by less, since a part of its help is on its way.
    const money = begin(CURRENCIES.target, { ...setup, months: 12 });
    for (let m = 1; m <= 12; m++) {
      money.step(m, NOBODY_INFORMAL, bookWith(0.01));
    }
    const closing = money.finish!().policyRate!.causes.find(({ id }) => id === 'sales')!.values;
    expect(closing[1]).toBe(0);
    expect(closing[2]).toBeCloseTo(-0.01 / 0.6 / CLOSE_WITHIN, 10);
    expect(closing[12]! - closing[11]!).toBeLessThan(0);
    expect(closing[12]! - closing[11]!).toBeGreaterThan(closing[2]!);
    // Cheaper money pushes spending and investment up, by their shares.
    expect(now.spendingPush).toBeGreaterThan(0);
    expect(now.spendingPush / now.investmentPush).toBeCloseTo(3, 6);
  });

  it('hands the run its rate and prices, with causes that add up, and says who decides', () => {
    const money = begin(CURRENCIES.union, { ...setup, months: 120 });
    for (let m = 1; m <= 120; m++) {
      money.step(m, NOBODY_INFORMAL, bookWith(m < 60 ? 0.08 : 0.02));
    }
    const made = money.finish!();
    expect(made).toMatchObject({
      regime: 'union',
      decidedBy: 'the European Central Bank',
      members: 'the euro',
    });
    for (const series of [made.policyRate!, made.priceLevel]) {
      for (const m of [1, 30, 61, 120]) {
        const sum = series.causes.reduce((all, { values }) => all + values[m]!, 0);
        expect(sum).toBeCloseTo(series.values[m]! - series.baseline, 12);
      }
    }
    expect(made.priceLevel.values[120]).toBeLessThan(1);
    const franc = followingCurrency('peg', 0.04, { decidedBy: 'the European Central Bank' });
    const peg = begin(franc, { ...setup, months: 12 });
    expect(peg.finish!()).toMatchObject({
      regime: 'peg',
      decidedBy: 'the European Central Bank',
      policyRate: { causes: [] },
    });
  });

  it('cuts less for the jobless where inflation already stands far above what people expect', () => {
    const anchored = run('target', 0.01, 12);
    const high = run('target', 0.01, 12, { calming: standing(0.05) });
    const halfway = run('target', 0.01, 12, { calming: standing(0.015) });
    expect(high.policyRate).toBeGreaterThan(halfway.policyRate);
    expect(halfway.policyRate).toBeGreaterThan(anchored.policyRate);
    // Two points above or more: only falling prices move the bank.
    expect(high.policyRate).toBeCloseTo(
      run('target', 0.01, 12, { calming: standing(0.2) }).policyRate,
      10,
    );
  });

  it('has less room above the floor where its usual rate comes down as prices calm down', () => {
    const calming: Calming = { inflation: () => 0, above: () => 0, usualRate: () => -0.015 };
    // A rate of 4% that would be 2.5% by then without the shock: only those 2.5 points can go.
    expect(run('target', 0.1, 120, { calming }).policyRate).toBeCloseTo(0.015, 12);
    // Never above where it began, and a union's bank doesn't go by one member.
    const far: Calming = { inflation: () => 0, above: () => 0, usualRate: () => -0.2 };
    expect(run('target', 0.1, 120, { calming: far }).policyRate).toBeLessThanOrEqual(0.04);
    expect(run('union', 0.1, 480, { calming, alone: false }).policyRate).toBe(0);
  });

  it("gives a basket and another country's currency the rate from abroad, as a peg", () => {
    const plain = ({ expectedRate, expectedMoved, ...rest }: ReturnType<typeof run>) => ({
      ...rest,
      in5: expectedRate(5),
      moved5: expectedMoved(5),
    });
    const peg = run('peg', 0.03, 120);
    expect(plain(run('basket', 0.03, 120))).toEqual(plain(peg));
    expect(plain(run('dollarised', 0.03, 120))).toEqual(plain(peg));
    expect(peg.policyRate).toBe(0.04);
  });

  /** GDP that lacks 2% for good and leaves 2% of the people without work, but for what the bank's help makes of it: the gap a month later. */
  const lastingGap = (use: 'target' | 'union', months: number, more = {}) => {
    // With prices that stand still, to see alone what the bank does about the gap.
    const still = { of: (id: string) => (id === 'phillips_slope' ? 0 : RULES[id]!) };
    const money = begin(CURRENCIES[use], {
      ...setup,
      effects: still as unknown as Effects,
      ...more,
    });
    const gaps = [-0.02];
    for (let m = 1; m <= months; m++) {
      const gdp = gaps.at(-1)! * 1000;
      const book = {
        change: (id: string) => (id === 'gdp' ? gdp : id === 'unemploymentRate' ? -gdp / 1000 : 0),
        part: () => 0,
      };
      const now = money.step(m, NOBODY_INFORMAL, book as unknown as Book);
      gaps.push(-0.02 + (now.spendingPush + now.investmentPush) / PUSH_PER_EFFECT / 1000);
    }
    return gaps;
  };

  it('cuts less for people the nearer goods are to sold out, without a jump on the way to a shortage', () => {
    /** What the bank leans on with 5% of the people out of work beyond the usual and goods this far from what can be made. */
    const leansOn = (unsold: number) => {
      const money = beginMoney(CURRENCIES.target, { ...setup, gap: () => unsold });
      money.step(1, NOBODY_INFORMAL, bookWith(0.05));
      money.step(2, NOBODY_INFORMAL, bookWith(0.05));
      return money.told().outputGap;
    };
    expect(leansOn(-0.03)).toBeCloseTo(-0.05, 12);
    expect(leansOn(-0.01)).toBeCloseTo(-0.05, 12);
    expect(leansOn(-0.005)).toBeCloseTo(-0.025, 12);
    expect(leansOn(-1e-6)).toBeCloseTo(0, 5);
    expect(leansOn(1e-6)).toBeCloseTo(0, 5);
    expect(leansOn(0.02)).toBeCloseTo(0.02, 12);
    // A small slump counts in full where as much is unsold as people are idle, however unsure the bank is.
    const money = beginMoney(CURRENCIES.target, { ...setup, gap: () => -0.004 });
    money.step(1, NOBODY_INFORMAL, bookWith(0.004));
    money.step(2, NOBODY_INFORMAL, bookWith(0.004));
    expect(money.told().outputGap).toBeCloseTo(-0.004, 12);
  });

  it('closes a gap that would last, and hardly passes it on the way', () => {
    const gaps = lastingGap('target', 240);
    expect(gaps.at(-1)).toBeCloseTo(0, 6);
    expect(Math.max(...gaps)).toBeLessThan(0.02 / 10);
    // Where inflation is high it waits, and gets there all the same.
    const slow = lastingGap('target', 1200, { calming: standing(0.015) });
    expect(slow[36]).toBeLessThan(gaps[36]!);
    expect(slow.at(-1)).toBeCloseTo(0, 6);
  });

  it('takes back its help once people have work, and goes above its usual rate only where goods are short', () => {
    const money = (unsold: number) => {
      const own = beginMoney(CURRENCIES.target, { ...setup, months: 240, gap: () => unsold });
      let rate = 0;
      for (let m = 1; m <= 240; m++) {
        // Two years of a slump, then fewer people out of work than usual.
        const people = m <= 24 ? 0.02 : -0.01;
        const book = { change: () => people, part: () => 0 } as unknown as Book;
        rate = own.step(m, NOBODY_INFORMAL, book).policyRate;
      }
      return rate;
    };
    expect(money(0)).toBeCloseTo(0.04, 4);
    expect(money(0.01)).toBeGreaterThan(0.045);
  });

  it("closes the union's gap, not that of one member: with a quarter of the union, three quarters of it stay", () => {
    expect(lastingGap('union', 480).at(-1)).toBeCloseTo(-0.02 * 0.75, 6);
  });

  it('lets a union member move its bank by its weight, and a peg not at all', () => {
    // The first move, before any help is felt.
    const own = run('target', 0.01, 1).policyRate - 0.04;
    expect(run('union', 0.01, 1).policyRate - 0.04).toBeCloseTo(0.25 * own, 10);
    const pegged = run('peg', 0.01, 240);
    expect(pegged.policyRate).toBe(0.04);
    // Prices fall all the same, so money gets dearer after inflation and spending falls.
    expect(pegged.realRate).toBeGreaterThan(0);
    expect(pegged.spendingPush).toBeLessThan(0);
  });

  it('lets prices fall less once pay would have to be cut in money', () => {
    // 20% of GDP stays unsold: prices would fall by 4% a year and more.
    const fall = (usualRise: number) => run('peg', 0.1, 24, { usualRise }).inflation;
    expect(run('peg', 0.1, 1, { usualRise: 0.02 }).inflation).toBeCloseTo(0, 12);
    const [free, held] = [fall(1), fall(0.02)];
    expect(free).toBeLessThan(-0.04);
    expect(held).toBeGreaterThan(free);
    expect(held).toBeLessThan(-0.02);
    // The less pay usually rises, the sooner it takes cuts. A small slump needs none.
    expect(fall(0)).toBeGreaterThan(held);
    expect(run('peg', 0.005, 24, { usualRise: 0.02 }).inflation).toBe(
      run('peg', 0.005, 24, { usualRise: 1 }).inflation,
    );
  });

  it('lets a union cut in full where the same happens to all its members', () => {
    const own = run('target', 0.01, 60).policyRate;
    expect(run('union', 0.01, 60, { alone: false }).policyRate).toBe(own);
    expect(run('union', 0.01, 60, { alone: true }).policyRate).toBeGreaterThan(own);
    expect(run('peg', 0.01, 60, { alone: false }).policyRate).toBe(0.04);
  });

  it('feels a held rate in full within about half a year, and buys bonds for part of a cut below the floor', () => {
    const held = run({ ...CURRENCIES.peg, bank: holds(0.01) }, 0, FELT_WITHIN * 6);
    expect(held.ratePush).toBeCloseTo(1, 2);
    const deep = run('target', 0.1, 240);
    // The rule wants far below zero; bonds stand in for qe_points of it. Expected inflation, a point lower for
    // the 20% of GDP that stay unsold, takes back a little.
    expect(deep.policyRate).toBe(0);
    expect(deep.realRate).toBeCloseTo(0 - 0.012 - 0.04 + (0.2 * 0.2 * 0.2) / 0.8, 4);
  });

  it('shows no rate where nobody publishes it, and takes that of the bank it follows', () => {
    const line = (value: number) => new Float64Array(13).fill(value);
    const anchor = { rate: 0.04, change: line(-0.01), bonds: line(0), lasts: line(6) };
    const unknown = begin(followingCurrency('peg', undefined, {}, { follows: 'USD' }), {
      ...setup,
      months: 12,
      abroad: () => ({ anchor }),
    });
    const now = unknown.step(1, NOBODY_INFORMAL, bookWith(0));
    expect(now.policyRate).toBeCloseTo(0.03, 12);
    expect(now.realRate).toBeCloseTo(-0.01, 12);
    // A point lower for 6 months, then back within 18: over the year that is (6 + 6 - (0 + 1 + ... + 5) / 18) / 12 of the point.
    expect(now.expectedRate(1)).toBeCloseTo(0.04 - (0.01 * (12 - 15 / 18)) / 12, 12);
    expect(unknown.finish!().policyRate).toBeUndefined();
    const alone = begin(followingCurrency('peg', undefined, {}, { follows: 'USD' }), setup);
    expect(alone.step(1, NOBODY_INFORMAL, bookWith(0)).expectedRate(1)).toBeUndefined();
  });

  /** Nothing happens here, but prices where the money is decided moved by `there` for good. How far prices here are from them, by month. */
  const tiedTo = (there: number, months: number, more: Partial<MoneySetup> = {}): number[] => {
    const money: Money = begin(CURRENCIES.peg, {
      ...setup,
      madeAtHome: 0.7,
      buysAbroad: () => Math.exp(money.told().homePrices - there),
      pricesApart: () => money.told().homePrices - there,
      ...more,
    });
    return Array.from({ length: months }, (_, m) => {
      money.step(m + 1, NOBODY_INFORMAL, bookWith(0));
      return money.told().homePrices - there;
    });
  };

  it('X12 brings prices of who is tied level with those of its anchor, and stops there', () => {
    for (const there of [-0.15, -0.03, 0.03, 0.15]) {
      // Also where pay is hardly ever cut: it takes longer, and ends at the same place.
      for (const usualRise of [1, 0]) {
        const apart = tiedTo(there, 1200, { usualRise });
        expect(Math.abs(apart[119]!)).toBeLessThan(Math.abs(there) / 2);
        expect(Math.abs(apart[1199]!)).toBeLessThan(1e-4);
        // It never swings to the other side by more than a tenth of the way.
        expect(Math.max(...apart.map(one => (one * there) / there ** 2))).toBeLessThan(0.1);
      }
    }
    // Nothing moved there: nothing moves here.
    expect(tiedTo(0, 60).every(one => one === 0)).toBe(true);
  });
});

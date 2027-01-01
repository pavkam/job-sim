/**
 * The rate that goes with a planned amount of money (../model/moneyPlan.ts), as a pure rule. The limits were written down before the code:
 * docs/model/managed-money.md, "Proofs".
 */
import { describe, expect, it } from 'vitest';
import type { Book } from '../model/book';
import type { Effects } from '../model/effects';
import { beginMoney } from '../model/money';
import {
  BY_CHANCE,
  BY_PLAN,
  moneyPlan,
  moneyThere,
  plansMoney,
  wantedMoney,
  type Holding,
  type Plan,
  type PlanSees,
} from '../model/moneyPlan';
import type { Work } from '../model/month';
import { random } from '../random';

const SEED = 1776;
const HOLDINGS = [BY_PLAN, ...BY_CHANCE];
const cases = (() => {
  const draw = random(SEED);
  const near = (): number => 0.6 + 0.8 * draw();
  return Array.from({ length: 200 }, (_, k) => ({
    name: `seed ${SEED}, case ${k}`,
    sees: { prices: near(), output: near(), realPay: near() } satisfies PlanSees,
  }));
})();
const CALM: PlanSees = { prices: 1, output: 1, realPay: 1 };

describe('a planned amount of money', () => {
  // Accounting: the money that people want is the money there is, or somebody would be left with money that nobody holds.
  it('PM1 at the rate of the rule people want to hold just the money there is', () => {
    for (const { name, sees } of cases) {
      for (const holding of HOLDINGS) {
        const never = moneyPlan(holding, 'never')(sees);
        expect(wantedMoney(holding, sees, never), name).toBeCloseTo(1, 10);
        const follows = moneyPlan(holding, 'what is made');
        for (let month = 1; month <= 12; month++) {
          follows(CALM);
        }
        const there = moneyThere(holding, sees.output ** holding.ofOutput * sees.realPay);
        expect(wantedMoney(holding, sees, follows(sees)), name).toBeCloseTo(there, 10);
      }
    }
  });

  it('PM2 where nothing happens the rate stays to the last bit', () => {
    for (const holding of HOLDINGS) {
      for (const plan of ['never', 'what is made'] as const) {
        const rate = moneyPlan(holding, plan);
        for (let month = 1; month <= 240; month++) {
          expect(rate(CALM)).toBe(1);
        }
      }
    }
  });

  // Theory: with payments by plan the rate goes by GDP in money times pay in money. If goods get cheaper while people earn and spend as much
  // money as before, nobody wants more of it or less.
  it('PM3 a plan that never follows does nothing where people earn and spend as much money as before', () => {
    for (const { name, sees } of cases) {
      const cheaper = { prices: sees.prices, output: 1 / sees.prices, realPay: 1 / sees.prices };
      expect(moneyPlan(BY_PLAN, 'never')(cheaper), name).toBeCloseTo(1, 12);
    }
  });

  // Theory: a plan that takes what is made for normal has only prices left to answer.
  it('PM4 a plan that follows what is made forgets a lasting slump at the next January and goes on answering prices', () => {
    for (const { name, sees } of cases) {
      for (const holding of HOLDINGS) {
        const rate = moneyPlan(holding, 'what is made');
        const years = Array.from({ length: 24 }, () => rate(sees));
        const first = sees.prices ** holding.root * sees.output ** holding.ofOutput * sees.realPay;
        expect(years[11], name).toBeCloseTo(first, 10);
        expect(years[12], name).toBeCloseTo(sees.prices ** holding.root, 10);
        expect(years[23], name).toBeCloseTo(sees.prices ** holding.root, 10);
      }
    }
  });

  // Theory: money that costs nothing to hold would be wanted without end. So a planned amount never takes the rate to zero, and no floor holds.
  it('PM5 the rate stays above zero and falls with prices, output and pay', () => {
    for (const { name, sees } of cases) {
      for (const holding of HOLDINGS) {
        const now = moneyPlan(holding, 'never')(sees);
        expect(now, name).toBeGreaterThan(0);
        for (const less of ['prices', 'output', 'realPay'] as const) {
          const then = moneyPlan(holding, 'never')({ ...sees, [less]: 0.9 * sees[less] });
          expect(then, `${name}, less ${less}`).toBeLessThan(now);
        }
      }
    }
  });
});

/** The money effects at their defaults (model/effects/money.ts). */
const RULES: Readonly<Record<string, number>> = {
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
/** What moved against the start, as shares. `mix` is the part of average pay that comes only from which jobs are left. */
interface Moved {
  readonly gdp: number;
  readonly pay: number;
  readonly mix: number;
}
const MONTHS = 60;
const START = { rate: 0.03, gdp: 1000, pay: 40 };
/** The rate of a bank that plans, month by month, in an economy that moves like this and tells it so. */
function ratesOf(holding: Holding, plan: Plan, moved: (month: number) => Moved) {
  const book = {
    change: (id: string, month: number) =>
      id === 'gdp'
        ? moved(month).gdp * START.gdp
        : id === 'averagePay'
          ? (moved(month).pay + moved(month).mix) * START.pay
          : 0,
    part: (id: string, cause: string, month: number) =>
      id === 'averagePay' && cause === 'mix' ? moved(month).mix * START.pay : 0,
    series: { averagePay: { baseline: START.pay }, employed: { baseline: 1 } },
  } as unknown as Book;
  const money = beginMoney(
    {
      kind: 'none',
      rate: START.rate,
      bank: plansMoney(START.rate, holding, plan),
      decides: {},
    },
    {
      effects,
      gdp0: START.gdp,
      consumption0: 600,
      investment0: 200,
      usualRise: 1,
      months: MONTHS,
      // What is unsold, so that prices fall too.
      gap: () => moved(MONTHS).gdp,
    },
  );
  for (let month = 1; month <= MONTHS; month++) {
    money.step(month, { paySaved: 0, payIndex: 1 + moved(month).pay } as Work, book);
  }
  const { policyRate, priceLevel } = money.finish!();
  return { rate: policyRate!, prices: priceLevel.values };
}

describe('a bank that plans the amount of money', () => {
  const slump = (depth: number) => (): Moved => ({ gdp: -depth, pay: -depth / 2, mix: 0 });
  const each = HOLDINGS.flatMap(holding =>
    (['never', 'what is made'] as const).map(plan => ({ holding, plan })),
  );

  it('PM6 its rate is the one of the rule for the prices, output and pay of the month before', () => {
    for (const { holding, plan } of each) {
      const { rate, prices } = ratesOf(holding, plan, slump(0.1));
      const rule = moneyPlan(holding, plan);
      expect(prices[MONTHS]!).toBeLessThan(0.99);
      for (let month = 1; month <= MONTHS; month++) {
        const real = month > 1 ? { output: 0.9, realPay: 0.95 } : { output: 1, realPay: 1 };
        const wanted = START.rate * rule({ prices: prices[month - 1]!, ...real });
        expect(rate.values[month]!, `${plan}, month ${month}`).toBeCloseTo(wanted, 12);
      }
    }
  });

  // Theory: the rate moves in proportion to where it stands, so it never gets to zero and there is nothing for bonds to do.
  it('PM7 no floor ever holds it back, however deep the slump', () => {
    for (const { holding, plan } of each) {
      const { rate } = ratesOf(holding, plan, slump(0.6));
      expect(Math.min(...rate.values)).toBeGreaterThan(0);
      const floor = rate.causes.find(({ id }) => id === 'floor')!;
      expect(Math.max(...floor.values.map(Math.abs))).toBeLessThan(1e-15);
    }
  });

  // Theory: a trip to the bank costs an hour of somebody. If only low-paid jobs go, average pay rises and nobody's hour costs more.
  it('PM8 which jobs are left does not move the rate', () => {
    for (const { holding, plan } of each) {
      const same = ratesOf(holding, plan, () => ({ gdp: 0, pay: 0, mix: 0.2 }));
      expect(same.rate.values.every(one => one === START.rate)).toBe(true);
    }
  });
});

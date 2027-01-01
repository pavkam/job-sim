import { describe, expect, it } from 'vitest';
import {
  buyersPay,
  forcedSales,
  loanPerPayment,
  priceOfHomes,
  type BuyerFacts,
  type BuyersNow,
  type SaleFacts,
} from '../model/homeMoney';
import { random } from '../random';

const SEEDS = Array.from({ length: 200 }, (_, k) => k + 1);
interface Drawn {
  readonly facts: BuyerFacts;
  readonly sale: SaleFacts;
  readonly now: BuyersNow;
  readonly next: () => number;
}
/** Countries and months as they could be. */
function drawn(seed: number): Drawn {
  const next = random(seed);
  const facts = {
    cash: 0.6 * next(),
    deposit: 0.05 + 0.45 * next(),
    rate: 0.005 + 0.1 * next(),
    years: 10 + 25 * next(),
  };
  const sale = {
    withLoan: 0.6 * next(),
    monthsToSale: 6 + 60 * next(),
    soldAYear: 0.01 + 0.04 * next(),
  };
  const now = {
    atWork: 0.5 + 0.6 * next(),
    pay: 0.5 + next(),
    savings: 0.7 + 0.6 * next(),
    rate: 0.12 * next(),
    forced: next(),
  };
  return { facts, sale, now, next };
}
const still = (facts: BuyerFacts): BuyersNow => ({
  atWork: 1,
  pay: 1,
  savings: 1,
  rate: facts.rate,
  forced: 0,
});

describe('what buyers can pay for homes', () => {
  it('HM1 without a shock the price stays', () => {
    for (const seed of SEEDS) {
      const { facts } = drawn(seed);
      expect(buyersPay(facts, still(facts)), `seed ${seed}`).toBeCloseTo(1, 12);
    }
  });

  it('HM2 the homes sold cost what the buyers bring, to the dollar', () => {
    for (const seed of SEEDS) {
      const { facts, now } = drawn(seed);
      const price = buyersPay(facts, now);
      const byPayment =
        (now.pay * loanPerPayment(now.rate, facts.years)) / loanPerPayment(facts.rate, facts.years);
      const own = facts.cash + (1 - facts.cash) * now.atWork * facts.deposit * now.savings;
      const lent = price * (1 + now.forced) - own;
      const most = (1 - facts.cash) * now.atWork * (1 - facts.deposit);
      // What banks lend is within both limits, and reaches one of them.
      expect(lent, `seed ${seed}`).toBeLessThanOrEqual(most * byPayment + 1e-12);
      expect(lent, `seed ${seed}`).toBeLessThanOrEqual(most * now.savings + 1e-12);
      expect(lent, `seed ${seed}`).toBeCloseTo(most * Math.min(byPayment, now.savings), 12);
    }
  });

  it('HM3 a loan is worth its payments, and at no interest it is their sum', () => {
    for (const seed of SEEDS) {
      const { facts } = drawn(seed);
      const years = Math.round(facts.years);
      let owed = loanPerPayment(facts.rate, years);
      for (let year = 0; year < years; year++) {
        owed = owed * (1 + facts.rate) - 1;
      }
      expect(Math.abs(owed), `seed ${seed}`).toBeLessThan(1e-9);
      expect(loanPerPayment(0, years)).toBe(years);
      expect(loanPerPayment(1e-7, years)).toBeCloseTo(years, 3);
    }
  });

  it('HM4 all pay, savings and prices in money times any number: the price after inflation stays', () => {
    for (const seed of SEEDS) {
      const { facts, now, next } = drawn(seed);
      const times = 0.5 + 2 * next();
      const inMoney = { pay: now.pay * times, savings: now.savings * times, prices: times };
      const real = {
        ...now,
        pay: inMoney.pay / inMoney.prices,
        savings: inMoney.savings / inMoney.prices,
      };
      expect(buyersPay(facts, real), `seed ${seed}`).toBeCloseTo(buyersPay(facts, now), 12);
    }
  });

  it('HM5 less work, less pay, less saved, dearer loans or more forced sales never raise the price', () => {
    for (const seed of SEEDS) {
      const { facts, now, next } = drawn(seed);
      const price = buyersPay(facts, now);
      const part = next();
      for (const worse of [
        { atWork: now.atWork * part },
        { pay: now.pay * part },
        { savings: now.savings * part },
        { rate: now.rate + 0.05 * part },
        { forced: now.forced + part },
      ]) {
        expect(buyersPay(facts, { ...now, ...worse }), `seed ${seed}`).toBeLessThanOrEqual(
          price + 1e-12,
        );
      }
    }
  });

  it('HM6 cheaper loans alone raise no price, because the savings that a bank asks for stay as they are', () => {
    for (const seed of SEEDS) {
      const { facts, next } = drawn(seed);
      const price = buyersPay(facts, { ...still(facts), rate: facts.rate * next() });
      expect(price, `seed ${seed}`).toBeCloseTo(1, 12);
    }
  });

  it('HM7 the price is the lower of what a home is worth and what buyers can pay', () => {
    expect(priceOfHomes(0.9, 0.7)).toBe(0.7);
    expect(priceOfHomes(0.9, 1.2)).toBe(0.9);
  });

  it('HM8 unpaid loans, forced sales and prices settle, and never swing', () => {
    for (const seed of SEEDS) {
      const { facts, sale, now, next } = drawn(seed);
      // As housing.ts has it for those who can walk away: a fall of prices by `deep` does as much as losing the job.
      const [arrears, deep, lost] = [0.3 * next(), 0.25 + 0.3 * next(), 0.3 * next()];
      const after = (price: number): number => {
        const fell = Math.min(1, Math.max(0, 1 - price) / deep);
        const unpaid = arrears * (lost + fell);
        return buyersPay(facts, { ...now, forced: forcedSales(sale, unpaid) });
      };
      const path = [after(Infinity)];
      for (let k = 0; k < 2000; k++) {
        path.push(after(path.at(-1)!));
      }
      const falls = path.slice(1).every((price, k) => price <= path[k]! + 1e-12);
      expect(falls, `seed ${seed}`).toBe(true);
      expect(Math.abs(path.at(-1)! - path.at(-2)!), `seed ${seed}`).toBeLessThan(1e-9);
      expect(path.at(-1)!, `seed ${seed}`).toBeGreaterThan(0);
    }
  });
});

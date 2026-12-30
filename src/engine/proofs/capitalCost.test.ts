/** What capital costs by the path of the rate, and the cheapest mix of people and capital. Equations: docs/model/equations.md. */
import { describe, expect, it } from 'vitest';
import {
  askedAtStart,
  beginCapitalCost,
  cheapestMix,
  type CapitalCostSetup,
  type ExpectedNow,
  type MixSetup,
} from '../model/capitalCost';
import { comesBack, type RateRule } from '../model/ratePath';
import { random } from '../random';

/** Countries from one seed each. A failing proof names the seed. */
const CASES = Array.from({ length: 200 }, (_, n) => {
  const seed = 9001 + n;
  const next = random(seed);
  const between = (low: number, high: number): number => low + (high - low) * next();
  const setup: CapitalCostSetup = {
    wear: between(0.02, 0.1),
    safeReturn: between(0, 0.03),
    ownersForRisk: between(0.04, 0.2),
    lendersForRisk: between(0.005, 0.12),
    borrowed: between(0, 0.8),
    tax: between(0, 0.4),
    taxOnReturn: between(-0.2, 0.6),
    failing: between(0, 0.05),
    lost: next(),
  };
  const mix: MixSetup = { payShare: between(0.3, 0.8), replaces: between(0.2, 1.4) };
  return { name: `seed ${seed}`, setup, mix, between };
});
const lasting = (rate: number, inflation = 0): ExpectedNow => ({
  rateMoved: () => rate,
  inflationMoved: () => inflation,
});
/** A cut that everybody expects to be gone next month. */
const forOneMonth = (rate: number): ExpectedNow => ({
  rateMoved: years => rate / Math.max(1, Math.round(years * 12)),
  inflationMoved: () => 0,
});
/** What a place sells with this much of people and of capital, against the start: the way of making things that the mix stands on. */
const made = ({ payShare, replaces }: MixSetup, people: number, capital: number): number => {
  const power = (replaces - 1) / replaces;
  return (payShare * people ** power + (1 - payShare) * capital ** power) ** (1 / power);
};

describe('what capital costs', () => {
  it('UC1 while nobody expects anything to move, capital costs what it did, and the mix stays', () => {
    for (const { name, setup, mix } of CASES) {
      expect(beginCapitalCost(setup)(lasting(0)), name).toEqual({ cost: 1, atFloor: false });
      expect(cheapestMix(mix)(1, 1), name).toEqual({ people: 1, capital: 1, cost: 1 });
    }
  });

  // Investment closes a part of the gap to the capital that is wanted, so it moves in proportion to that gap (C18).
  it('UC2 a cut that is gone next month moves the capital wanted by next to nothing', () => {
    for (const { name, setup, mix, between } of CASES) {
      const cut = -between(0.001, 0.02);
      const cost = beginCapitalCost(setup);
      const wanted = (now: ExpectedNow): number => cheapestMix(mix)(1, cost(now).cost).capital - 1;
      const [short, long] = [wanted(forOneMonth(cut)), wanted(lasting(cut))];
      expect(short, name).toBeGreaterThan(0);
      // One month of a life of 10 to 50 years. A deeper cut works more than in proportion, so the short one gets at most its share.
      expect(short / long, name).toBeLessThanOrEqual((1.01 * setup.wear) / 12);
    }
  });

  it('UC3 where the rate is expected back sooner, a cut makes capital cheaper by less', () => {
    for (const { name, setup, between } of CASES) {
      const bank: RateRule = {
        rate0: 0.05,
        floor: -1,
        gapFades: between(6, 30),
        closesWithin: between(6, 36),
        smoothing: 0.9,
      };
      const costWith = (rule: RateRule): number => {
        const path = comesBack(rule)({ needed: -0.02, forGap: -0.02, forPrices: 0 });
        return beginCapitalCost(setup)({ rateMoved: path.moved, inflationMoved: () => 0 }).cost;
      };
      const [soon, late] = [costWith(bank), costWith({ ...bank, gapFades: 2 * bank.gapFades })];
      expect(late, name).toBeLessThan(soon);
      expect(soon, name).toBeLessThan(1);
    }
  });

  it('UC4 dearer money lowers the capital wanted, and as much every month for as long as it lasts', () => {
    for (const { name, setup, mix, between } of CASES) {
      const cost = beginCapitalCost(setup);
      const rise = lasting(between(0.001, 0.05));
      const first = cheapestMix(mix)(1, cost(rise).cost);
      expect(first.capital, name).toBeLessThan(1);
      expect(first.people, name).toBeGreaterThan(1);
      for (let month = 0; month < 240; month++) {
        cost(rise);
      }
      expect(cheapestMix(mix)(1, cost(rise).cost), name).toEqual(first);
    }
  });

  it('UC5 a rate that rises with expected prices costs owners nothing', () => {
    for (const { name, setup, between } of CASES) {
      const rise = between(0, 0.1);
      const cost = beginCapitalCost({ ...setup, borrowed: 0 });
      expect(cost(lasting(rise, rise)).cost, name).toBeCloseTo(1, 12);
    }
  });

  // The books of a year for a dollar of capital: what it earns, less wear, the state's part and what lenders get after what prices take.
  it('UC6 what a machine has to earn more pays the tax and the lenders, and owners get what they ask', () => {
    for (const { name, setup, between } of CASES) {
      const { wear, borrowed, tax, taxOnReturn, failing, lost } = setup;
      const [rate, inflation] = [between(0, 0.05), between(0, 0.02)];
      const now = beginCapitalCost(setup)(lasting(rate, inflation));
      const earnedMore = (now.cost - 1) * (wear + (1 + taxOnReturn) * askedAtStart(setup));
      const interestMore = (borrowed * rate) / (1 - failing * lost);
      const loanWearsAway = borrowed * inflation;
      // The state takes its part of what is left to all who paid for the machine, and gives up its tax on what goes to lenders.
      const taxMore = (taxOnReturn * earnedMore) / (1 + taxOnReturn) - tax * interestMore;
      const ownersMore = earnedMore - taxMore - interestMore + loanWearsAway;
      expect(now.atFloor, name).toBe(false);
      expect(ownersMore, name).toBeCloseTo((1 - borrowed) * (rate - inflation), 12);
    }
  });

  // Bought for 1, a machine that wears out bit by bit earns its price back, at the return that is asked and after tax.
  it('UC7 over its life a machine earns back what it cost', () => {
    for (const { name, setup } of CASES) {
      const { wear, taxOnReturn } = setup;
      const asked = askedAtStart(setup);
      // How much dearer a year gets when wear is all that is asked for says what a year costs at the start.
      const year0 = wear / beginCapitalCost(setup)(lasting(-1)).cost;
      let [left, back] = [1, 0];
      for (let year = 1; year <= 1500; year++) {
        const earned = year0 * left;
        const worn = wear * left;
        back += (worn + (earned - worn) / (1 + taxOnReturn)) / (1 + asked) ** year;
        left *= 1 - wear;
      }
      expect(back, name).toBeCloseTo(1, 9);
    }
  });

  // The books in another form: a tax on what is earned less what wears out is one case of the rule.
  it('UC12 where the law takes off just what wears out, the state gets its tax on the profit and owners the rest', () => {
    for (const { name, setup } of CASES) {
      const { tax, wear } = setup;
      const plain = { ...setup, taxOnReturn: tax / (1 - tax) };
      const year0 = wear / beginCapitalCost(plain)(lasting(-1)).cost;
      expect((year0 - wear) * (1 - tax), name).toBeCloseTo(askedAtStart(setup), 12);
    }
  });

  // What counts is the rate in what money buys. The state takes back a part of higher interest, but not of prices that fall.
  it('UC13 prices expected to fall cost as much as a rate higher by the same, and on loans more by the tax that interest saves', () => {
    for (const { name, setup, between } of CASES) {
      const safe = { ...setup, failing: 0 };
      const by = between(0.001, 0.03);
      const own = beginCapitalCost({ ...safe, borrowed: 0 });
      expect(own(lasting(0, -by)).cost, name).toBeCloseTo(own(lasting(by)).cost, 12);
      const cost = beginCapitalCost(safe);
      const start = setup.wear + (1 + setup.taxOnReturn) * askedAtStart(setup);
      const more = ((1 + setup.taxOnReturn) * setup.borrowed * setup.tax * by) / start;
      expect(cost(lasting(0, -by)).cost - cost(lasting(by)).cost, name).toBeCloseTo(more, 12);
    }
  });

  // Theory: who builds a machine could lend the money safely instead. The rate moves that choice, not the risk of the machine.
  it('UC14 a cut takes the safe part and leaves what is asked for the risk', () => {
    for (const { name, setup } of CASES) {
      const own = { ...setup, borrowed: 0 };
      const now = beginCapitalCost(own)(lasting(-setup.safeReturn));
      const year0 = setup.wear + (1 + setup.taxOnReturn) * askedAtStart(own);
      const left = setup.wear + (1 + setup.taxOnReturn) * setup.ownersForRisk;
      expect(now.atFloor, name).toBe(false);
      expect(now.cost * year0, name).toBeCloseTo(left, 12);
    }
  });

  // Theory: who lends is paid before the owners, so lenders ask for less. More loans make capital cheaper as long as they do.
  it('UC15 what is asked lies between what lenders and what owners ask, by the part that each has paid for', () => {
    for (const { name, setup } of CASES) {
      const [owners, lenders] = [0, 1].map(borrowed => askedAtStart({ ...setup, borrowed }));
      expect(owners, name).toBeCloseTo(setup.safeReturn + setup.ownersForRisk, 12);
      expect(lenders, name).toBeCloseTo(setup.safeReturn + setup.lendersForRisk, 12);
      expect(askedAtStart(setup), name).toBeCloseTo(
        (1 - setup.borrowed) * owners! + setup.borrowed * lenders!,
        12,
      );
    }
  });

  it('UC8 however deep the cut, capital costs at least its wear, and the function says when that floor holds', () => {
    for (const { name, setup } of CASES) {
      const cost = beginCapitalCost(setup);
      const start = setup.wear + (1 + setup.taxOnReturn) * askedAtStart(setup);
      const deep = cost(lasting(-1));
      expect(deep.atFloor, name).toBe(true);
      expect(deep.cost, name).toBeCloseTo(setup.wear / start, 12);
      expect(cost(lasting(0.01)).atFloor, name).toBe(false);
    }
  });
});

describe('the cheapest mix of people and capital', () => {
  it('UC9 it makes what is to be sold, and no other mix that does is cheaper', () => {
    for (const { name, mix, between } of CASES) {
      const [pay, capitalCost] = [between(0.5, 2), between(0.5, 2)];
      const best = cheapestMix(mix)(pay, capitalCost);
      const bill = (people: number, capital: number): number =>
        mix.payShare * pay * people + (1 - mix.payShare) * capitalCost * capital;
      expect(made(mix, best.people, best.capital), name).toBeCloseTo(1, 9);
      expect(bill(best.people, best.capital), name).toBeCloseTo(best.cost, 9);
      for (let k = 0; k < 20; k++) {
        const [people, capital] = [between(0.2, 3), between(0.2, 3)];
        const size = made(mix, people, capital);
        expect(bill(people / size, capital / size), name).toBeGreaterThanOrEqual(best.cost - 1e-9);
      }
    }
  });

  it('UC10 where pay and capital get dearer alike, the mix stays and only the cost rises', () => {
    for (const { name, mix, between } of CASES) {
      const [pay, capitalCost, times] = [between(0.5, 2), between(0.5, 2), between(0.5, 2)];
      const [before, after] = [
        cheapestMix(mix)(pay, capitalCost),
        cheapestMix(mix)(times * pay, times * capitalCost),
      ];
      expect(after.people, name).toBeCloseTo(before.people, 9);
      expect(after.capital, name).toBeCloseTo(before.capital, 9);
      expect(after.cost, name).toBeCloseTo(times * before.cost, 9);
    }
  });

  it('UC11 at a ratio that moves one for one with prices, and next to it, the mix goes by two plain powers', () => {
    for (const { name, mix, between } of CASES) {
      const [pay, capitalCost] = [between(0.5, 2), between(0.5, 2)];
      const { payShare } = mix;
      for (const replaces of [1, 1 + 1e-6]) {
        const { people, capital } = cheapestMix({ payShare, replaces })(pay, capitalCost);
        expect(people, name).toBeCloseTo((pay / capitalCost) ** (payShare - 1), 5);
        expect(capital, name).toBeCloseTo((pay / capitalCost) ** payShare, 5);
      }
    }
  });
});

/**
 * Moneys that a bank holds close to another without a promise (../moneys.ts). What has to hold was written down before the code:
 * docs/model/managed-money.md, "What the money is worth, and who pays for that".
 */
import { describe, expect, it } from 'vitest';
import type { Currency } from '../model/currency';
import { beginReserves, holdingNow } from '../model/reserves';
import { sumOfWorth, worthOf, type WorthTold } from '../model/worth';
import { linkMoneys } from '../moneys';
import { random } from '../random';

const SEED = 20261231;
const next = random(SEED);
const between = (low: number, high: number): number => low + (high - low) * next();
const DOLLAR: Currency = { kind: 'target', code: 'USD', decides: {} };
const OTHER: Currency = { kind: 'target', code: 'OWN', decides: {} };
const FLOATS: Currency = { kind: 'none', decides: {} };
const HELD: Currency = { ...FLOATS, heldTo: 'USD' };

const told = (): WorthTold => {
  const gdp = between(0.5, 30) * 1e12;
  return {
    gdp,
    interest: between(-0.3, 0.3),
    prices: between(-0.2, 0.2),
    asked: between(-0.02, 0.02),
    askedLess: 0,
    holds: 0,
    surplus: between(-0.03, 0.03) * gdp,
    room: between(0.1, 0.5) * gdp,
    gap: between(-0.02, 0.02) * gdp,
    reach: between(0.5, 2),
  };
};
/** The country of the dollar, one that is held close to it, and one with a money of its own. */
const WORLDS = Array.from({ length: 200 }, (_, k) => ({
  name: `seed ${SEED}, world ${k}`,
  all: [told(), told(), told()] as const,
  trade: [between(1, 5), between(1, 5), between(1, 5)],
}));

describe('moneys held close to another (1776)', () => {
  it('HC1 it is worth what the other one is, whatever happens in its own country', () => {
    for (const { name, all, trade } of WORLDS) {
      const [dollar, held] = linkMoneys([DOLLAR, HELD, OTHER], trade)(all);
      expect(sumOfWorth(held!), name).toBe(sumOfWorth(dollar!));
      expect(held!.pricesApart, name).toBeCloseTo(all[1].prices - all[0].prices, 12);
    }
  });

  // Accounting: the bank that keeps its money from rising buys the other one. What the held country sells abroad beyond what it buys there
  // pulls at both moneys together, just as in a union. Lenders can't move a money that a bank holds, so its rate says nothing.
  it('HC2 trade moves the two as if they were one, and interest only by the bank of the other', () => {
    for (const { name, all, trade } of WORLDS) {
      const [dollar, , other] = linkMoneys([DOLLAR, HELD, OTHER], trade)(all);
      const both = worthOf([all[0], all[1]]).trade;
      expect(dollar!.trade - other!.trade, name).toBeCloseTo(both - worthOf([all[2]]).trade, 12);
      expect(dollar!.interest! - other!.interest!, name).toBeCloseTo(
        all[0].interest - all[2].interest,
        12,
      );
    }
  });

  // More left over from trade in the held country, and nothing else: the dollar gets dearer against the third money, never cheaper.
  it('HC3 what its bank buys lifts the other money', () => {
    for (const { name, all, trade } of WORLDS) {
      const of = (surplus: number): number => {
        const more = { ...all[1], surplus: all[1].surplus + surplus };
        const [dollar, , other] = linkMoneys([DOLLAR, HELD, OTHER], trade)([all[0], more, all[2]]);
        return sumOfWorth(dollar!) - sumOfWorth(other!);
      };
      expect(of(0.01 * all[1].gdp), name).toBeGreaterThan(of(0));
    }
  });

  it('HC4 all moneys still add up to nothing', () => {
    for (const { name, all, trade } of WORLDS) {
      const worth = linkMoneys([DOLLAR, HELD, OTHER], trade)(all);
      const sum = worth.reduce((so, one, k) => so + trade[k]! * sumOfWorth(one), 0);
      expect(sum / trade.reduce((a, b) => a + b, 0), name).toBeCloseTo(0, 12);
    }
  });

  // Accounting: a stock is what came in less what went out. What trade leaves over at the worth that the bank holds has to be bought by it.
  it('HC5 what the bank bought is what trade left over, month by month', () => {
    for (const { name, all } of WORLDS) {
      const reserves = beginReserves(0);
      let leftOver = 0;
      for (let month = 1; month <= 120; month++) {
        const [surplus, dearer] = [all[1].surplus * next(), between(-0.2, 0.2)];
        reserves.step({ surplus, room: all[1].room, dearer });
        leftOver += (surplus - all[1].room * dearer) / 12;
      }
      expect(reserves.bought() / all[1].gdp, name).toBeCloseTo(leftOver / all[1].gdp, 12);
      // Where the money is worth what trade alone would make it, nothing is left over and nothing is bought.
      const none = beginReserves(0);
      none.step({ ...all[1], dearer: all[1].surplus / all[1].room });
      expect(none.bought() / all[1].gdp, name).toBeCloseTo(0, 15);
    }
  });

  it('HC6 against a country that grows, what is bought at the same pace settles at a year of it over the growth', () => {
    const reserves = beginReserves(0.05);
    for (let month = 1; month <= 12 * 400; month++) {
      reserves.step({ surplus: 3, room: 1, dearer: 0 });
    }
    expect(reserves.bought()).toBeCloseTo(3 / 0.05, 6);
  });

  it('HC7 at the same rate on both sides holding costs nothing, to the last bit, and else what the rates are apart', () => {
    for (const { name } of WORLDS) {
      const [bought, here, there] = [between(-5, 5) * 1e12, between(0, 0.2), between(0, 0.1)];
      expect(Math.abs(holdingNow(bought, { here, there: here }).brings), name).toBe(0);
      const { brings, paidHere } = holdingNow(bought, { here, there });
      // What the other country pays is what those here get who hold the paper, and what the bank keeps.
      expect(brings + paidHere, name).toBeCloseTo(bought * there, 0);
    }
  });
});

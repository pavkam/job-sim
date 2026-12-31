import { describe, expect, it } from 'vitest';
import { linkMoneys } from '../moneys';
import { beginPull } from '../model/pull';
import type { Rules } from '../model/rules';
import { byMoneys, heavier, weighs, type ByMoney } from '../model/claims';
import { followingCurrency, ownCurrency, sharedCurrency, type Currency } from '../model/currency';
import {
  beginAccount,
  gainByMoney,
  settled,
  sumOfWorth,
  worthOf,
  type WorthNow,
  type WorthTold,
} from '../model/worth';

/** Numbers from 0 to 1, the same every time. */
function drawn(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647;
  };
}

const MONEYS: readonly Currency[] = [
  ownCurrency(0.04, 'USD'),
  sharedCurrency(0.02, 0.6, {}, 'EUR'),
  sharedCurrency(0.02, 0.4, {}, 'EUR'),
  followingCurrency('peg', 0.02, {}, { follows: 'EUR' }),
  followingCurrency('dollarised', 0.04, {}, { follows: 'USD', paysIn: 'USD' }),
  ownCurrency(0.1),
  followingCurrency('basket', 0.03, {}),
];
const TRADE = [30, 12, 8, 3, 1, 10, 4];

const toldBy = (draw: () => number): WorthTold => {
  const some = (size: number): number => size * (2 * draw() - 1);
  return {
    gdp: 1 + 9 * draw(),
    interest: some(0.1),
    prices: some(0.2),
    asked: some(0.05),
    askedLess: 0.05 * draw(),
    holds: 0,
    surplus: some(0.2),
    room: 1 + draw(),
    gap: some(0.1),
    reach: 1,
  };
};
const NOTHING: WorthTold = {
  ...toldBy(drawn(1)),
  interest: 0,
  prices: 0,
  asked: 0,
  surplus: 0,
};
const CASES = Array.from({ length: 40 }, (_, k) => {
  const draw = drawn(901 + k);
  return { seed: 901 + k, told: MONEYS.map(() => toldBy(draw)) };
});
const logs = (worth: readonly WorthNow[]): number[] => worth.map(sumOfWorth);
/** Who has a value of its own or through another: all but the basket. */
const FREE = [0, 1, 2, 3, 4, 5];
const mean = (values: readonly number[]): number =>
  FREE.reduce((sum, k) => sum + TRADE[k]! * values[k]!, 0) /
  FREE.reduce((sum, k) => sum + TRADE[k]!, 0);

describe('what moneys are worth', () => {
  // Theory: a price of money is a price in other money. What all moneys have in common moves none of them, so n moneys have n - 1
  // values (X1). Kept by counting each part against the mean of all, weighted by trade.
  it('X1 what comes to all alike moves no money, and all moneys together never rise', () => {
    for (const { seed, told } of CASES) {
      const still = logs(linkMoneys(MONEYS, TRADE)(told));
      const more = told.map(one => ({
        ...one,
        interest: one.interest + 0.03,
        prices: one.prices - 0.2,
        asked: one.asked + 0.01,
      }));
      logs(linkMoneys(MONEYS, TRADE)(more)).forEach((value, k) =>
        expect(value, `seed ${seed}, money ${k}`).toBeCloseTo(still[k]!, 12),
      );
      const flat = told.map(one => ({ ...one, askedLess: 0 }));
      expect(mean(logs(linkMoneys(MONEYS, TRADE)(flat))), `seed ${seed}`).toBeCloseTo(0, 12);
    }
  });

  it('X2 without news, and with the same news everywhere, every money is worth what it was', () => {
    expect(logs(linkMoneys(MONEYS, TRADE)(MONEYS.map(() => NOTHING)))).toEqual(MONEYS.map(() => 0));
    const same = toldBy(drawn(7));
    logs(linkMoneys(MONEYS, TRADE)(MONEYS.map(() => same))).forEach(value =>
      expect(value).toBeCloseTo(0, 12),
    );
  });

  // The mean of the others goes by what each trades. So where a border lies changes nothing (X13).
  it('X13 two halves of a country with the same news move as the whole does, and nobody else notices', () => {
    for (const { seed, told } of CASES) {
      const whole = logs(linkMoneys(MONEYS, TRADE)(told));
      const { gdp, surplus, room, gap, holds, ...news } = told[5]!;
      const half = {
        ...news,
        gdp: gdp / 2,
        surplus: surplus / 2,
        room: room / 2,
        gap: gap / 2,
        holds: holds / 2,
      };
      const parted = logs(
        linkMoneys(
          [...MONEYS, MONEYS[5]!],
          [...TRADE.with(5, TRADE[5]! / 2), TRADE[5]! / 2],
        )([...told.with(5, half), half]),
      );
      [...whole, whole[5]!].forEach((value, k) =>
        expect(parted[k], `seed ${seed}, money ${k}`).toBeCloseTo(value, 12),
      );
    }
  });

  // Accounting: one money has one price, whoever pays with it (X3).
  it('X3 all who share a money, use it or hold on to it have its worth, and a basket stays with the average', () => {
    for (const { seed, told } of CASES) {
      const [usd, eur, eur2, onEuro, dollarised, , basket] = logs(linkMoneys(MONEYS, TRADE)(told));
      expect([eur2, onEuro], `seed ${seed}`).toEqual([eur, eur]);
      expect(dollarised, `seed ${seed}`).toBe(usd);
      expect(basket).toBe(0);
    }
  });

  // Accounting: a debt of the start in money c weighs w^c in goods made here. What the worth of moneys adds to it and what falling
  // prices add to any debt are together all that it weighs more (X4).
  it('X4 what a debt weighs more is what prices do to it and what the worth of moneys does', () => {
    const draw = drawn(33);
    for (let k = 0; k < 40; k++) {
      const owed: ByMoney = { own: draw(), dollar: draw(), euro: draw(), other: draw() };
      const now = weighs({
        own: 0.5 + draw(),
        dollar: 0.5 + draw(),
        euro: 0.5 + draw(),
        homePrice: 0.7 + draw(),
      });
      const all = owed.own + owed.dollar + owed.euro + owed.other;
      expect(heavier(owed, now)).toBeCloseTo(all * (now.own - 1) + byMoneys(owed, now), 12);
    }
  });

  // Theory: a money that falls makes what is owned in foreign money worth more, so lenders ask less, which holds the money. Both hold
  // in the same month: ln v = z - a (ln v - ln v'), with z what is asked at the worth of last month, v' (X5).
  it('X5 the worth of a money and what its country owns abroad fit each other in the same month', () => {
    const draw = drawn(5);
    for (let k = 0; k < 40; k++) {
      const wanted = { interest: draw() - 0.5, debts: draw() - 0.5, trade: draw(), prices: 0 };
      const [last, less] = [draw() - 0.5, 3 * draw()];
      const now = settled(last, wanted, less);
      expect(sumOfWorth(now)).toBeCloseTo(sumOfWorth(wanted) - less * (sumOfWorth(now) - last), 12);
      // However strong the pull, it never throws the money past where it was: no swing from month to month.
      const [far, near] = [sumOfWorth(wanted) - last, sumOfWorth(now) - last];
      expect(Math.sign(near)).toBe(Math.sign(far));
      expect(Math.abs(near)).toBeLessThanOrEqual(Math.abs(far));
    }
  });

  // Accounting: who sells its own money buys another. A bank only keeps its money from rising, by at most what it has left (X6).
  it('X6 a bank keeps its money from rising, at most by what it can buy, and lifts the moneys that it buys', () => {
    for (const { seed, told } of CASES) {
      const holding = told.map((one, k) => ({ ...one, askedLess: 0, holds: k === 5 ? 0.05 : 0 }));
      const without = linkMoneys(MONEYS, TRADE)(holding.map(one => ({ ...one, holds: 0 })));
      const worth = linkMoneys(MONEYS, TRADE)(holding);
      const before = sumOfWorth(without[5]!);
      const after = sumOfWorth(worth[5]!);
      if (before <= 0) {
        expect(after, `seed ${seed}`).toBeCloseTo(before, 12);
        continue;
      }
      expect(after, `seed ${seed}`).toBeLessThan(before);
      expect(after, `seed ${seed}`).toBeGreaterThanOrEqual(-1e-6);
      expect(sumOfWorth(worth[0]!), `seed ${seed}`).toBeGreaterThan(sumOfWorth(without[0]!));
      expect(mean(logs(worth)), `seed ${seed}`).toBeCloseTo(0, 9);
    }
  });

  // The same from theory (holdsMoney.ts): a bank sells against what lenders do, and not against what trade and prices do (X14).
  it('X14 what banks at their floor sell adds up to nothing, and one that lets its money rise sells nothing', () => {
    for (const { seed, told } of CASES) {
      const worth = (premium: number, floor: (k: number) => boolean) =>
        linkMoneys(
          MONEYS,
          TRADE,
        )(
          told.map((one, k) => ({
            ...one,
            askedLess: 0,
            holds: 0.3,
            sells: { cut: floor(k) ? 0.2 : 0, premium, years: 8.5 },
          })),
        );
      const some = (k: number): boolean => k !== 0;
      const without = linkMoneys(
        MONEYS,
        TRADE,
      )(told.map(one => ({ ...one, askedLess: 0, holds: 0 })));
      const left = worth(0, some);
      logs(left).forEach((value, k) =>
        expect(value, `seed ${seed}`).toBeCloseTo(logs(without)[k]!, 12),
      );
      const sold = worth(Infinity, some);
      expect(mean(logs(sold)), `seed ${seed}`).toBeCloseTo(0, 12);
      // Who shares a money or holds on to it goes with it.
      expect(sold[2]!.held, `seed ${seed}`).toBe(sold[1]!.held);
      expect(sold[3]!.held, `seed ${seed}`).toBe(sold[1]!.held);
      // The dollar's bank isn't at its floor. It only gets dearer by what the others sell, and none gets dearer by more.
      expect(sold[0]!.held, `seed ${seed}`).toBeGreaterThanOrEqual(0);
      FREE.forEach(k =>
        expect(sold[k]!.held, `seed ${seed}`).toBeLessThanOrEqual(sold[0]!.held! + 1e-12),
      );
    }
  });

  // Accounting: whoever buys abroad with a money that is worth more pays less, and whoever billed in other money gets less for it (X8).
  it('X8 a country gains on what it buys when its money rises, and on its bills in other money when it falls', () => {
    const still = { bought: 30, sold: 20, kept: 1, buysAbroad: 1, onBills: 0 };
    expect(gainByMoney(still)).toBe(0);
    // Worth a quarter more: the same goods from abroad cost a fifth less.
    expect(gainByMoney({ ...still, buysAbroad: 1.25 })).toBeCloseTo(6, 12);
    // Fallen to a half: what is bought costs twice as much, and bills in dollars bring twice as much.
    expect(gainByMoney({ ...still, buysAbroad: 0.5, onBills: 1 })).toBeCloseTo(-30 + 20, 12);
    // What is bought only to be sold on is paid in other money on both sides, so whoever trades in nothing else gains nothing.
    expect(gainByMoney({ ...still, bought: 20, kept: 0, buysAbroad: 1.25 })).toBeCloseTo(0, 12);
  });

  // Accounting: oil costs the same whoever sells it. A dearer money takes no buyer from it and makes it bring less at home, so what a
  // cheaper money brings in, in the end, is that and what its other goods win (X10).
  it('X10 what has one price in the world keeps its buyers and brings less when the money rises', () => {
    const draw = drawn(10);
    for (let k = 0; k < 40; k++) {
      const [kept, exports, imports] = [0.3 + 0.7 * draw(), 10 + 40 * draw(), 10 + 40 * draw()];
      const onePrice = { exports: draw(), imports: draw() };
      const rules = { tradeSoon: 0.9, tradeInTheEnd: 2, tradeMonths: 34 } as Rules;
      const pull = beginPull(rules, { kept, billedAtHome: 1, onePrice });
      const cheaper = 1e-6;
      for (let m = 1; m <= 1200; m++) {
        pull.step({ homePrice: 1, value: Math.exp(-cheaper) });
      }
      // All that a slightly cheaper money moves in the end: buyers, dearer imports, and what oil brings.
      const gain = gainByMoney({
        bought: imports,
        sold: exports,
        kept,
        buysAbroad: Math.exp(-cheaper),
        onBills: pull.onBills(),
        onePrice: onePrice.exports,
      });
      const buyers = kept * (pull.exports(1200) * exports + pull.replaced(1200) * imports);
      const { room } = beginAccount({
        ...{ gdp: 100, exports, imports, kept, onePrice, moves: 2 },
        ...{ earnsLessGrowth: 0, paysLessGrowth: 0 },
        owns: { own: 0, dollar: 0, euro: 0, other: 0 },
        owes: { own: 0, dollar: 0, euro: 0, other: 0 },
      });
      expect((buyers + gain) / cheaper).toBeCloseTo(room, 3);
    }
    const oil = { bought: 0, sold: 20, kept: 1, onBills: 0, onePrice: 1 };
    expect(gainByMoney({ ...oil, buysAbroad: 1.25 })).toBeCloseTo(-20 * 0.2, 12);
    expect(gainByMoney({ ...oil, onePrice: 0, buysAbroad: 1.25 })).toBe(0);
  });

  // Accounting: who holds on to a money buys abroad with it, whatever its own prices do. With a money for itself the fall of its prices
  // is in its worth already and cancels (X11).
  it('X11 what a country buys abroad costs by its money and its own prices, whoever decides on the money', () => {
    for (const { seed, told } of CASES) {
      const worth = linkMoneys(MONEYS, TRADE)(told);
      worth.forEach((one, k) => {
        const buys = sumOfWorth({ ...one, prices: 0 }) + one.pricesApart!;
        const byHand = sumOfWorth(one) + told[k]!.prices;
        // All of them see the same prices abroad, so what is left is one number for all.
        expect(buys - byHand, `seed ${seed}, ${k}`).toBeCloseTo(
          sumOfWorth({ ...worth[0]!, prices: 0 }) - sumOfWorth(worth[0]!) - told[0]!.prices,
          12,
        );
      });
      expect(worth[0]!.pricesApart).toBeCloseTo(0, 12);
      expect(worth[5]!.pricesApart).toBeCloseTo(0, 12);
    }
  });

  // Accounting: the price of what a country sells is what its own work costs and what the parts cost that it buys abroad. Its money
  // moves only the first (X9).
  it('X9 a dearer money makes only the part made at home dearer, and trade in parts alone loses no customer', () => {
    const rules = { tradeSoon: 0.9, tradeInTheEnd: 2, tradeMonths: 34 } as Rules;
    const lost = [1, 0.5, 0].map(kept => {
      const pull = beginPull(rules, { kept, billedAtHome: 1 });
      for (let m = 1; m <= 360; m++) {
        pull.step({ homePrice: 1, value: 1.1 });
      }
      return -pull.exports(360);
    });
    expect(lost[0]!).toBeCloseTo(2 * Math.log(1.1), 3);
    expect(lost[1]!).toBeCloseTo(lost[0]! / 2, 9);
    expect(lost[2]!).toBeCloseTo(0, 12);
  });

  // Theory (Marshall and Lerner): a cheaper money helps trade only if buyers move enough to pay for the dearer imports. Where they
  // don't, trade says nothing about what the money is worth. Where a price could close only a part of the gap of the start, the rest
  // is paid by what is sent or lent, and trade counts by that part (X7).
  it('X7 trade moves a money by the part of the gap of the start that a price could close, and never jumps', () => {
    const one = { ...toldBy(drawn(3)), surplus: -0.3, gap: 0.1 };
    expect(worthOf([{ ...one, room: 1 }]).trade).toBeCloseTo(-0.3, 12);
    expect(worthOf([{ ...one, room: -0.2 }]).trade).toBe(0);
    // Half of the gap: trade counts by a half, and against twice the room.
    expect(worthOf([{ ...one, room: 1, gap: 2 }]).trade).toBeCloseTo(-0.3 / 4, 12);
    for (const { surplus, gap, reach } of CASES.flatMap(({ told }) => told)) {
      const needs = Math.abs(gap) / reach;
      const at = (room: number): number => worthOf([{ ...one, surplus, gap, reach, room }]).trade;
      const steps = Array.from({ length: 401 }, (_, k) => at(needs * (k / 100 - 1)));
      steps.forEach((trade, k) => {
        // Never the other way, and never more than what the whole gap calls for.
        expect(trade * surplus).toBeGreaterThanOrEqual(0);
        expect(Math.abs(trade)).toBeLessThanOrEqual((Math.abs(surplus) / needs) * (1 + 1e-12));
        // A hundredth of the room needed more or less moves it by about as much, wherever the country stands.
        const before = steps[k - 1] ?? trade;
        expect(Math.abs(trade - before)).toBeLessThanOrEqual((0.0101 * Math.abs(surplus)) / needs);
      });
    }
  });
});

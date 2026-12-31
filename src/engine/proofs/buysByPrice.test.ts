/** Prices by kind (../model/buysByPrice.ts), as pure functions. The rule and these proofs: docs/model/price-by-kind.md. */
import { describe, expect, it } from 'vitest';
import {
  answersAtMost,
  beginBuys,
  pricesThatClear,
  sellersAsk,
  type Purchase,
} from '../model/buysByPrice';
import { beginOpenPlaces } from '../model/openPlaces';
import { random } from '../random';

const SEED = 1267;
const sum = (parts: readonly number[]): number => parts.reduce((all, one) => all + one, 0);
const off = (a: number, b: number): number => Math.abs(a - b);

interface Drawn {
  readonly seen: string;
  readonly kinds: readonly Purchase[];
  readonly ready: number;
  readonly prices: readonly number[];
  readonly draw: () => number;
}
/** Households that spend all they have: what they buy more of with more money adds up to that money. */
function drawn(count: number): Drawn[] {
  const draw = random(SEED);
  return Array.from({ length: count }, (_, k) => {
    const raw = Array.from({ length: 2 + Math.floor(draw() * 9) }, () => ({
      part: 0.02 + draw(),
      follows: 0.1 + 2.6 * draw(),
    }));
    const all = sum(raw.map(({ part }) => part));
    const mean = sum(raw.map(({ part, follows }) => part * follows)) / all;
    const kinds = raw.map(({ part, follows }) => ({ part: part / all, follows: follows / mean }));
    const ready = 0.06 + 0.74 * draw();
    const prices = kinds.map(() => 0.5 + 1.5 * draw());
    return { seen: `seed ${SEED}, case ${k}, ready ${ready}`, kinds, ready, prices, draw };
  });
}
const costs = (
  kinds: readonly Purchase[],
  prices: readonly number[],
  buys: readonly number[],
): number => sum(kinds.map(({ part }, k) => part * prices[k]! * buys[k]!));

describe('prices by kind', () => {
  // Identity.
  it('PB1 where all prices and all money are twice as much, nothing changes', () => {
    for (const { seen, kinds, ready, prices, draw } of drawn(200)) {
      const buy = beginBuys(kinds, ready);
      const money = 0.4 + draw();
      const once = buy(money, prices).buys;
      const twice = buy(
        2 * money,
        prices.map(price => 2 * price),
      ).buys;
      once.forEach((one, k) => expect(off(twice[k]! / one, 1), seen).toBeLessThan(1e-9));
    }
  });

  // Identity.
  it('PB2 the money is spent, no more and no less', () => {
    for (const { seen, kinds, ready, prices, draw } of drawn(200)) {
      const money = 0.2 + 2 * draw();
      const { buys } = beginBuys(kinds, ready)(money, prices);
      expect(off(costs(kinds, prices, buys) / money, 1), seen).toBeLessThan(1e-9);
    }
  });

  // Identity.
  it('PB3 where all prices move alike, how readily people move their spending plays no part', () => {
    for (const { seen, kinds, draw } of drawn(200)) {
      const [money, price] = [0.4 + draw(), 0.5 + draw()];
      const [slow, quick] = [0.06, 0.8].map(
        ready =>
          beginBuys(kinds, ready)(
            money,
            kinds.map(() => price),
          ).buys,
      );
      slow!.forEach((one, k) => expect(off(quick![k]! / one, 1), seen).toBeLessThan(1e-9));
    }
  });

  // Theory: with the loss paid back, the old basket can still be bought.
  it('PB4 what gets dearer is not bought more by who is paid back for the loss', () => {
    for (const { seen, kinds, ready, prices, draw } of drawn(200)) {
      const buy = beginBuys(kinds, ready);
      const before = buy(1, prices).buys;
      const k = Math.floor(draw() * kinds.length);
      const dearer = prices.map((price, h) => (h === k ? price * (1 + draw()) : price));
      expect(buy(costs(kinds, dearer, before), dearer).buys[k]!, seen).toBeLessThanOrEqual(
        before[k]! + 1e-9,
      );
    }
  });

  // Theory: Slutsky's symmetry, true for everybody who takes the best they can afford.
  it('PB5 paid back for the loss, one kind moves another as much as that one moves it, dollar for dollar', () => {
    const step = 1e-5;
    for (const { seen, kinds, ready, prices } of drawn(100)) {
      const buy = beginBuys(kinds, ready);
      const before = buy(1, prices).buys;
      const moves = (by: number, of: number): number => {
        const at = (sign: number): number => {
          const moved = prices.map((price, h) => (h === by ? price + sign * step : price));
          return buy(costs(kinds, moved, before), moved).buys[of]!;
        };
        return (kinds[of]!.part * (at(1) - at(-1))) / (2 * step);
      };
      // Both count in dollars of the start. By hand each is the product over both kinds of what is bought and how readily it moves, over
      // the same for all kinds together.
      const pull = kinds.map(({ part, follows }, k) => part * before[k]! * ready * follows);
      const byHand = (pull[0]! * pull[1]!) / sum(pull.map((one, k) => one * prices[k]!));
      expect(off(moves(0, 1), moves(1, 0)), seen).toBeLessThan(1e-6);
      expect(off(moves(0, 1), byHand), seen).toBeLessThan(1e-6);
    }
  });

  // Theory: what each kind is worth to the household by itself, written down apart from the function.
  it('PB6 no other basket for the same money is better', () => {
    for (const { seen, kinds, ready, prices, draw } of drawn(200)) {
      const { buys } = beginBuys(kinds, ready)(0.4 + draw(), prices);
      const worth = (basket: readonly number[]): number =>
        sum(
          kinds.map(({ part, follows }, k) => {
            const power = 1 - 1 / (ready * follows);
            return (
              part *
              (Math.abs(power) < 1e-9 ? Math.log(basket[k]!) : (basket[k]! ** power - 1) / power)
            );
          }),
        );
      const best = worth(buys);
      for (const [from, to] of [
        [0, 1],
        [1, 0],
      ] as const) {
        const cost = 0.02 * kinds[from]!.part * prices[from]! * buys[from]!;
        const other = buys.map((one, k) => {
          const moved = k === from ? -cost : k === to ? cost : 0;
          return one + moved / (kinds[k]!.part * prices[k]!);
        });
        expect(worth(other), seen).toBeLessThanOrEqual(best + 1e-9 * Math.abs(best));
      }
    }
  });

  // Theory: nobody is sent away. The readiness goes down to its lowest end, where prices jump.
  it('PB7 where too little is made, buyers want just that, and pay more only where all of it is sold', () => {
    for (const { seen, kinds, draw } of drawn(100)) {
      const ready = 0.06 + 0.74 * draw();
      const households = [0.5, 1, 2].map(money => ({ money, buy: beginBuys(kinds, ready) }));
      const wants = (prices: readonly number[]): readonly number[] => {
        const baskets = households.map(({ money, buy }) => buy(money, prices).buys);
        return kinds.map((_, k) => sum(baskets.map(buys => buys[k]!)));
      };
      const ask = kinds.map(() => 0.8 + 0.4 * draw());
      const free = wants(ask);
      const made = free.map(want => want * (draw() < 0.4 ? 0.9 + 0.1 * draw() : 1.05 + draw()));
      const prices = pricesThatClear(ask, made, wants);
      const sold = wants(prices);
      prices.forEach((price, k) => {
        expect(sold[k]!, seen).toBeLessThanOrEqual(made[k]! * (1 + 1e-9));
        expect(price, seen).toBeGreaterThanOrEqual(ask[k]! * (1 - 1e-12));
        // Dearer than asked only where all is sold.
        expect(Math.min(price / ask[k]! - 1, 1 - sold[k]! / made[k]!), seen).toBeLessThan(1e-9);
      });
      const above = sum(kinds.map(({ part }, k) => part * (prices[k]! - ask[k]!) * sold[k]!));
      expect(off(costs(kinds, ask, sold) + above, 3.5), seen).toBeLessThan(1e-8);
    }
  });

  it('PB8 with room to spare fewer customers move no price, and nobody sells below running costs', () => {
    for (const { seen, kinds, ready, draw } of drawn(100)) {
      const buy = beginBuys(kinds, ready);
      const money = 0.7 + 0.25 * draw();
      const made = kinds.map(() => 1);
      const wants = (prices: readonly number[]): readonly number[] => buy(money, prices).buys;
      pricesThatClear(
        kinds.map(() => 1),
        made,
        wants,
      ).forEach(price => expect(off(price, 1), seen).toBeLessThan(1e-12));
      const running = kinds.map(() => 0.6 + 0.3 * draw());
      pricesThatClear(running, made, wants).forEach((price, k) => {
        expect(price, seen).toBeGreaterThanOrEqual(running[k]! * (1 - 1e-12));
        expect(price, seen).toBeLessThanOrEqual(1 + 1e-9);
      });
    }
  });

  // Identity.
  it('PB9 one kind cut in two alike halves gives the same', () => {
    for (const { seen, kinds, ready, prices } of drawn(200)) {
      const [first, ...rest] = kinds;
      const half = { ...first!, part: first!.part / 2 };
      const whole = beginBuys(kinds, ready)(0.8, prices).buys;
      const cut = beginBuys([half, half, ...rest], ready)(0.8, [prices[0]!, ...prices]).buys;
      whole.forEach((one, k) => expect(off(cut[k + 1]! / one, 1), seen).toBeLessThan(1e-9));
      expect(off(cut[0]!, cut[1]!), seen).toBeLessThan(1e-12);
    }
  });

  it('PB10 without a shock no price moves and nothing is bought more or less', () => {
    for (const { seen, kinds, ready } of drawn(200)) {
      const same = kinds.map(() => 1);
      const { buys, worth } = beginBuys(kinds, ready)(1, same);
      buys.forEach(one => expect(off(one, 1), seen).toBeLessThan(1e-12));
      expect(off(worth, 1), seen).toBeLessThan(1e-9);
      expect(sellersAsk({ follows: 0.3, costs: 1, average: 1, places: 1, nearest: 1 }), seen).toBe(
        1,
      );
    }
  });

  // Consequence, together with closing: a new place has to earn its fixed costs, and what is left of a sale goes by the distance.
  it('PB12 in the end places go by the square root of customers over fixed costs, or by the whole of it', () => {
    const fixed = { endsWithDoor: 0.55, rent: 0.15, debts: 0.04 };
    const place = {
      costs: { followsSales: 0.2, ...fixed },
      leaseYears: 5,
      reserves: 0.11,
      closing: 0.08,
      otherReasons: 0.044,
      newLuck: 0.2,
      lasts: 0.625,
      buildMonths: 11,
      asked: 0.1,
    };
    for (const [customers, dearer] of [
      [0.9, 1],
      [0.7, 1],
      [1.1, 1],
      [1, 1.1],
      [1, 0.9],
      [0.9, 1.1],
    ] as const) {
      for (const nearest of [0, 1] as const) {
        const places = beginOpenPlaces(place);
        const news = { followsSales: 1, endsWithDoor: dearer, rent: dearer, debts: dearer };
        let open = 1;
        let price = 1;
        for (let month = 0; month < 1200; month++) {
          price = sellersAsk({ follows: 0.2, costs: 1, average: 1, places: open, nearest });
          open +=
            (places.step({ customers, expected: customers, price, dearer: news, setUp: dearer })
              .open -
              open) /
            3;
        }
        const seen = `customers ${customers}, fixed costs ${dearer}, nearest ${nearest}`;
        const whole = customers / dearer;
        expect(off(open, nearest === 1 ? Math.sqrt(whole) : whole), seen).toBeLessThan(1e-3);
        expect(off(price, nearest === 1 ? 0.2 + 0.8 / Math.sqrt(whole) : 1), seen).toBeLessThan(
          1e-3,
        );
      }
    }
  });

  // Theory: what is left of a sale says how strongly buyers can answer at most.
  it('PB13 above the limit a seller without rivals would earn more by asking less, and below it by asking more', () => {
    const draw = random(SEED);
    for (let k = 0; k < 200; k++) {
      const v = 0.1 + 0.8 * draw();
      const part = 1e-6;
      for (const times of [0.9, 1.1]) {
        const follows = 0.5 + 2 * draw();
        const ready = (times * answersAtMost(v)) / follows;
        const buy = beginBuys(
          [
            { part, follows },
            { part: 1 - part, follows: 1 },
          ],
          ready,
        );
        const left = (price: number): number => (price - v) * buy(1, [price, 1]).buys[0]!;
        expect(left(1.001) > left(1), `case ${k}, ${times} of the limit`).toBe(times < 1);
      }
    }
  });

  // Consequence: fewer customers, fewer places, a higher price, fewer customers. Within the limit that ends.
  it('PB13 within the limit the answer of buyers to dearer places at most doubles a small loss of places', () => {
    const draw = random(SEED);
    for (let k = 0; k < 6; k++) {
      const v = 0.2 + 0.5 * draw();
      const answer = answersAtMost(v) * (k === 0 ? 1 : draw());
      const runs = 0.94 - v;
      const place = {
        costs: { followsSales: v, endsWithDoor: 0.7 * runs, rent: 0.3 * runs, debts: 0.04 },
        leaseYears: 5,
        reserves: 0.11,
        closing: 0.08,
        otherReasons: 0.044,
        newLuck: 0.2,
        lasts: 0.625,
        buildMonths: 11,
        asked: 0.1,
      };
      const inTheEnd = (answers: number): number => {
        const places = beginOpenPlaces(place);
        const dearer = { followsSales: 1, endsWithDoor: 1, rent: 1, debts: 1 };
        let open = 1;
        for (let month = 0; month < 1800; month++) {
          const price = sellersAsk({ follows: v, costs: 1, average: 1, places: open, nearest: 1 });
          const customers = 0.99 * price ** -answers;
          open +=
            (places.step({ customers, expected: customers, price, dearer, setUp: 1 }).open - open) /
            3;
        }
        return 1 - open;
      };
      const [given, answered] = [inTheEnd(0), inTheEnd(answer)];
      const seen = `case ${k}, follows ${v}, answer ${answer}`;
      expect(answered / given, seen).toBeGreaterThanOrEqual(1 - 1e-6);
      // Twice, and a part as small as the 1% itself, since the price is curved.
      expect(answered / given, seen).toBeLessThan(2 * 1.01);
      expect(off(answered / given, 1 / (1 - (answer * (1 - v)) / 2)), seen).toBeLessThan(0.05);
    }
  });

  it('counts a kind of which less is bought with more money as one that is always bought alike', () => {
    const rest = { part: 0.9, follows: 1.1 };
    const [below, none] = [-0.2, 0].map(
      follows => beginBuys([{ part: 0.1, follows }, rest], 0.35)(0.8, [1.3, 1]).buys,
    );
    expect(below).toEqual(none);
    expect(none![0]!).toBe(1);
  });

  it('refuses who never moves any spending, and who can not pay for what it never gives up', () => {
    expect(() => beginBuys([{ part: 1, follows: 1 }], 0)).toThrow('never moves');
    expect(() => beginBuys([{ part: 1, follows: 0 }], 0.3)(0.9, [1])).toThrow('does not pay');
  });
});

import { describe, expect, it } from 'vitest';
import { clearLocal, totalOrders, type Product } from '../model/marketClearing';
import { basketInflation, priceTerms } from '../model/markets';
import { sumOf } from '../model/numbers';

const weights = { households: 0.4, investors: 0.2, state: 0.3, abroad: 0.1 };
const first: Product = {
  final: weights,
  through: [1, 0],
  market: 1,
  priced: true,
  least: 1,
  follows: 1,
};
const second: Product = { ...first, through: [0, 1] };
const money = { households: 80, investors: 40, state: 60, abroad: 20 };
const buyers = { ready: 0.35, exports: 2 };

describe('orders through all suppliers at the price a buyer pays', () => {
  it('PB10 leaves the buyers and costs alone in a quiet month, including an unused industry', () => {
    for (const n of [0, 100]) {
      expect(clearLocal([first, second], [n, 100], [100, 100], money, buyers)).toBeUndefined();
    }
  });
  it('PB7 a shortage at a supplier raises the price of both products, paid once by the four buyers', () => {
    const result = clearLocal(
      [{ ...first, through: [0.5, 0.5] }, second],
      [100, 100],
      [70, 130],
      money,
      buyers,
    )!;
    expect(result.price[0]).toBeGreaterThan(1);
    expect(result.price[1]).toBeCloseTo(1, 10);
    expect(result.wanted[0]).toBeCloseTo(70, 9);
    expect(result.finalPrice[0]).toBeGreaterThan(result.finalPrice[1]!);
    expect(result.finalPrice[1]).toBeGreaterThan(1);
    expect(result.premium[0]).toBeCloseTo(totalOrders(result.paid), 9);
    expect(result.premium[1]).toBeCloseTo(0, 9);
    for (const b of ['households', 'investors', 'state'] as const) {
      expect(result.paid[b]).toBeGreaterThan(0);
      expect(result.volume[b]).toBeCloseTo(-result.paid[b], 9);
    }
    expect(-result.volume.abroad).toBeGreaterThan(result.paid.abroad);
    expect(sumOf(result.wanted) - 200).toBeCloseTo(totalOrders(result.volume), 9);
  });
  it('PB11 a change of fixed cost with the same places and the same running cost cannot change the price', () => {
    const price = (rent: number, staff: number) => {
      const costs = { rent, endsWithDoor: staff, followsSales: 0.4, debts: 0.01 };
      const { least, follows } = priceTerms(
        costs,
        { investment: 'budget', spare: 'running costs' },
        buyers.ready,
        1,
      );
      return clearLocal(
        [{ ...first, least, follows }, second],
        [60, 80],
        [110, 100],
        money,
        buyers,
      )!.price;
    };
    expect(price(0.1, 0.2)[0]).toBeLessThan(1);
    expect(price(0.1, 0.2)).toEqual(price(0.2, 0.3));
  });
  it('a small supplier can fill both orders at a common price without making the whole basket as dear', () => {
    const small = { ...first, through: [0, 1] };
    const order = 0.005;
    const sale = clearLocal([small, second], [order, 100], [order * 0.9, 100], money, buyers)!;
    expect(sale.wanted[0]! / order).toBeCloseTo(0.9, 10);
    expect(sale.finalPrice[1]!).toBeGreaterThan(1);
    expect(sale.finalPrice[1]!).toBeLessThan(1.2);
    expect(sale.price[0]!).toBeGreaterThan(sale.finalPrice[1]!);
    expect(sumOf(sale.premium)).toBeCloseTo(totalOrders(sale.paid), 9);
  });
  it('a persistent premium reaches the bank once and its end reverses it once', () => {
    const basket = [0, 0.2, 0.2, 0.2, 0, 0];
    const rises = basket.map((_, m) => basketInflation(basket, m + 1));
    expect(rises[1]).toBeCloseTo(2.4, 12);
    expect(rises[4]).toBeCloseTo(-2, 12);
    expect([rises[0], rises[2], rises[3], rises[5]]).toEqual([0, 0, 0, 0]);
    expect(rises.reduce((p, r) => p * (1 + r / 12), 1)).toBeCloseTo(1, 12);
  });
  it('PB8 discounts stop at running costs and goods still go unsold there', () => {
    const cut = { ...first, least: 0.7 };
    const only = { ...money, households: 100, investors: 0, state: 0, abroad: 0 };
    const room = clearLocal([cut, second], [50, 0], [100, 0], only, buyers)!;
    expect(room.price[0]).toBeCloseTo(0.7, 10);
    expect(room.wanted[0]).toBeCloseTo(50 / 0.7, 9);
    expect(room.paid.households).toBeCloseTo(room.premium[0]!, 9);
    const fills = clearLocal([cut, second], [85, 0], [100, 0], only, buyers)!;
    expect(fills.price[0]).toBeCloseTo(0.85, 10);
    expect(fills.wanted[0]).toBeCloseTo(100, 9);
  });
  it('a public queue or a complete stoppage cannot be bought out with a premium', () => {
    const mixed = { ...first, market: 0.25 };
    const only = { ...money, households: 100, investors: 0, state: 0, abroad: 0 };
    const sale = clearLocal([mixed, second], [100, 0], [50, 0], only, buyers)!;
    expect(sale.paid.households).toBeCloseTo(12.5, 10);
    expect(sale.wanted[0]! - 50).toBeCloseTo(37.5, 10);
    expect(clearLocal([mixed, second], [100, 0], [0, 0], only, buyers)).toBeUndefined();
    expect(
      clearLocal([{ ...mixed, market: 0 }, second], [100, 0], [50, 0], only, buyers),
    ).toBeUndefined();
  });
  it('unbalanced source accounts cannot make any domestic buyer pay more than the money available', () => {
    const out = clearLocal(
      [first, second],
      [200, 100],
      [20, 10],
      { households: 1, investors: 5, state: 0, abroad: 0 },
      buyers,
    )!;
    expect(out.paid.households).toBeLessThan(1);
    expect(out.paid.investors).toBeLessThan(5);
    expect(out.paid.state).toBe(0);
    expect(out.paid.abroad).toBe(0);
    expect(sumOf(out.premium)).toBeCloseTo(totalOrders(out.paid), 8);
  });
});

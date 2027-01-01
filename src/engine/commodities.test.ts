import { describe, expect, test } from 'vitest';
import type { Country } from '../contract';
import { beginPrice, linkMaterials, MATERIALS, netSales, readMaterialRules } from './commodities';

const gives = { supply: 0.1, demand: 0.14, supplyInTheEnd: 0.29, demandInTheEnd: 0.29 };
const rules = { gives: { fuel: gives, metals: gives, food: gives }, halfWayYears: 5 };
const placeWith = (iso3: string, gdp: number, fuel: number): Country =>
  ({
    iso3,
    facts: {
      gdp: { value: gdp },
      exports: { value: fuel > 0 ? fuel : 0 },
      imports: { value: fuel < 0 ? -fuel : 0 },
      'world_price_share_exports:fuel': { value: 1 },
      'world_price_share_imports:fuel': { value: 1 },
    },
  }) as unknown as Country;
const used = { fuel: 100, metals: 100, food: 100 };
const wants = (fuel: number) => ({ fuel, metals: 0, food: 0 });

describe('one price for the world', () => {
  test('the price is where as much is wanted as is offered, at first and in the end', () => {
    const price = beginPrice(gives, 5);
    const wanted = Math.log(0.9);
    const first = price.step(wanted);
    expect(first.price).toBeCloseTo(wanted / 0.24, 1);
    expect(first.sold).toBeCloseTo(wanted - 0.14 * first.price, 2);
    let last = first;
    for (let month = 2; month <= 12 * 60; month++) {
      last = price.step(wanted);
      expect(last.price).toBeLessThan(0);
      expect(last.price).toBeGreaterThanOrEqual(first.price);
    }
    expect(last.price).toBeCloseTo(wanted / 0.58, 2);
    expect(last.sold).toBeCloseTo(0.29 * last.price, 2);
  });

  test('the price comes back when as much is wanted as before', () => {
    const price = beginPrice(gives, 5);
    for (let month = 1; month <= 60; month++) {
      price.step(Math.log(0.9));
    }
    let last = 0;
    for (let month = 1; month <= 12 * 80; month++) {
      last = price.step(0).price;
    }
    expect(last).toBeCloseTo(0, 3);
  });

  test('nothing moves when nobody wants less', () => {
    const { prices, fall } = linkMaterials([used, used], rules).step([wants(0), wants(0)]);
    MATERIALS.forEach(id => {
      expect(prices[id]).toBe(1);
      expect(fall[id]).toBe(0);
    });
  });

  test('what some sell the others buy, also where the records of trade do not add up', () => {
    const net = netSales([
      placeWith('AAA', 100, 0.3),
      placeWith('BBB', 400, -0.02),
      placeWith('CCC', 50, -0.1),
    ]);
    expect(net[0]!.fuel).toBeCloseTo(30, 9);
    expect(net[1]!.fuel).toBeLessThan(0);
    expect(net.reduce((sum, one) => sum + one.fuel, 0)).toBeCloseTo(0, 9);
  });

  test('a country that uses much moves the price more than one that uses little', () => {
    const uses = [
      { ...used, fuel: 1000 },
      { ...used, fuel: 10 },
    ];
    const large = linkMaterials(uses, rules).step([wants(0.1), wants(0)]).prices.fuel;
    const small = linkMaterials(uses, rules).step([wants(0), wants(0.1)]).prices.fuel;
    expect(large).toBeLessThan(small);
    expect(small).toBeLessThan(1);
  });

  test('in the end nobody moves less than at first, also where a range is tried out', () => {
    const { gives: read } = readMaterialRules(id => (id.endsWith('_years') ? 0.1 : 0.3));
    expect(read.fuel.supplyInTheEnd).toBe(0.3);
    expect(read.food.demandInTheEnd).toBe(0.3);
  });
});

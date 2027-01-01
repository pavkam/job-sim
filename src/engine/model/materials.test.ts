import { describe, expect, test } from 'vitest';
import { MATERIALS, netOf } from '../commodities';
import { EXAMPLE_EFFECTS, exampleCountry } from '../example';
import { TAXONOMY } from '../taxonomy';
import { readEffects } from './effects';
import { KIND_LINES } from './kindPrices';
import { beginMaterials, materialsOf } from './materials';
import { prepare } from './start';

const startOf = (facts: Parameters<typeof exampleCountry>[1]) => {
  const country = exampleCountry('AAA', { exports: 0.4, imports: 0.3, ...facts });
  return { country, start: prepare(country, readEffects(EXAMPLE_EFFECTS, country), TAXONOMY) };
};
const seller = startOf({
  'world_price_share_exports:fuel': 0.5,
  'world_price_share_imports:food': 0.2,
  mining_fuel_share: 0.9,
  mining_state_share: 0.6,
});
const buyer = startOf({ 'world_price_share_imports:fuel': 0.3, mining_state_share: 0.2 });

describe('world prices inside a country', () => {
  test.each([
    ['a seller', seller],
    ['a buyer', buyer],
  ])('%s gains or loses in all exactly what its trade does', (_, { country, start }) => {
    const net = netOf(country);
    const here = materialsOf(country, start, TAXONOMY, net, undefined);
    const setup = { consumption: start.consumption, passOn: 0.85, within: 24 };
    const materials = beginMaterials(here, setup);
    const fall = { fuel: 0.3, metals: 0.2, food: 0.1 };
    for (let month = 1; month <= 60; month++) {
      const now = materials.step(fall);
      const gained = now.usersSave - now.makersLose - now.stateLoses;
      expect(now.cheaper * start.consumption).toBeLessThan(now.usersSave);
      const trade = -MATERIALS.reduce((sum, id) => sum + net[id] * fall[id], 0);
      expect(gained / start.gdp).toBeCloseTo(trade / start.gdp, 12);
      expect(now.gain / start.gdp).toBeCloseTo(trade / start.gdp, 12);
      const lines = KIND_LINES.reduce((sum, id) => sum + now.cheaperBy[id], 0);
      expect(lines).toBeCloseTo(now.cheaper, 12);
    }
  });

  test('a seller of oil loses first by its state, a buyer gains', () => {
    const of = ({ country, start }: typeof seller) => {
      const here = materialsOf(country, start, TAXONOMY, netOf(country), undefined);
      const setup = { consumption: start.consumption, passOn: 0.85, within: 24 };
      return beginMaterials(here, setup).step({ fuel: 0.3, metals: 0, food: 0 });
    };
    const [sells, buys] = [of(seller), of(buyer)];
    expect(sells.stateLoses / (sells.stateLoses + sells.makersLose)).toBeCloseTo(0.6, 9);
    expect(sells.stateLoses).toBeGreaterThan(sells.usersSave);
    expect(buys.usersSave).toBeGreaterThan(buys.stateLoses + buys.makersLose);
  });

  test('nothing is used below nothing, whatever the country sells abroad', () => {
    const { country, start } = startOf({ 'world_price_share_exports:metals': 1 });
    const here = materialsOf(country, start, TAXONOMY, netOf(country), undefined);
    MATERIALS.forEach(id => {
      expect(here.made[id]).toBeGreaterThanOrEqual(0);
      expect(here.used[id]).toBeGreaterThanOrEqual(-1e-9);
    });
  });
});

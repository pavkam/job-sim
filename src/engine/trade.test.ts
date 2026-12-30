import { expect, it } from 'vitest';
import { emptyScenario, GROUP_IDS, presetYears, WORLD, type Scenario } from '../contract';
import { EXAMPLE_EFFECTS, exampleCountry } from './example';
import { beginRun, simulate } from './model/run';
import type { Away } from './model/pull';
import { TAXONOMY } from './taxonomy';
import { linkPrices, linkTrade } from './trade';
import { runWorld, scenarioIn } from './world';

const money = { gdp: 1e12, exports: 0.3 };
/** Portugal sells most to Germany, and Ethiopia only a little. */
const countries = [
  exampleCountry('USA', { ...money, 'exports_to:DEU': 0.05, 'exports_to:PRT': 0.01 }),
  exampleCountry('DEU', { ...money, 'exports_to:USA': 0.1, 'exports_to:PRT': 0.02 }),
  exampleCountry('PRT', { ...money, 'exports_to:DEU': 0.28 }),
  exampleCountry('ETH', { ...money, 'exports_to:DEU': 0.01, 'exports_to:USA': 0.28 }),
];
const quiet = emptyScenario(WORLD, 2027, 2036);
const lost = presetYears('steady', quiet, 2027, 2031, 0.05);
const shock = { lost, created: lost.map(() => 0), pay: lost.map(() => 1) };
const losing = (where: string): Scenario => ({
  ...quiet,
  where,
  groups: { ...quiet.groups, ...Object.fromEntries(GROUP_IDS.map(id => [id, shock])) },
});
const together = (scenario: Scenario, order = countries, effects = EXAMPLE_EFFECTS) =>
  runWorld(scenario, order, (country, own, abroad) =>
    beginRun(country, own, effects, TAXONOMY, abroad),
  );
/** Buyers who never move because of prices, to see alone what a country no longer buys. */
const LOYAL = EXAMPLE_EFFECTS.map(effect =>
  effect.id.startsWith('trade_price_') ? { ...effect, default: 0, low: 0 } : effect,
);
const MONTHS = 120;
/** GDP of a country at the end, as a share of its start. */
const gdpOf = ({ world }: ReturnType<typeof together>, iso3: string): number => {
  const at = world.countries.indexOf(iso3) * (MONTHS + 1);
  return world.series.gdp[at + MONTHS]! / world.series.gdp[at]!;
};

it('loses exactly as many dollars of sales as of purchases', () => {
  const traders = countries.map((country, k) => ({
    country,
    exports: (0.2 + 0.05 * k) * 1e12,
    imports: (0.35 - 0.05 * k) * 1e12,
  }));
  const bought = [0.1, 0, 0.3, -0.05];
  const sold = linkTrade(traders)(bought);
  const sum = (shares: readonly number[], of: 'exports' | 'imports'): number =>
    shares.reduce((all, share, k) => all + share * traders[k]![of], 0);
  expect(sum(bought, 'imports')).toBeGreaterThan(0);
  expect(sum(sold, 'exports') / sum(bought, 'imports')).toBeCloseTo(1, 9);
});

it('moves by prices as many dollars to one seller as away from the others, and none where all prices move alike', () => {
  const traders = countries.map((country, k) => ({
    country,
    exports: (0.2 + 0.05 * k) * 1e12,
    imports: (0.35 - 0.05 * k) * 1e12,
  }));
  const moves = linkPrices(traders);
  const only = (price: number): Away => ({ price, money: 0, unbilled: 0 });
  const { exports, replaced } = moves([0.02, -0.06, 0.01, 0].map(only));
  const abroad = exports.reduce((all, share, k) => all + share * traders[k]!.exports, 0);
  const atHome = replaced.reduce((all, share, k) => all + share * traders[k]!.imports, 0);
  // Germany got cheaper: others buy more there, and Germans buy less abroad.
  expect(exports[1]).toBeGreaterThan(0);
  expect(replaced[1]).toBeGreaterThan(0);
  expect(Math.abs(atHome)).toBeGreaterThan(1e8);
  expect((abroad + atHome) / Math.abs(atHome)).toBeCloseTo(0, 9);
  const alike = moves(countries.map(() => only(-0.05)));
  for (const share of [...alike.exports, ...alike.replaced]) {
    expect(share).toBeCloseTo(0, 12);
  }
});

it('takes no buyer from a dear country that sells what has one price in the world, and its other goods lose as before', () => {
  const selling = (share: number) =>
    countries.map((country, k) => ({
      country:
        k === 3
          ? exampleCountry('ETH', {
              ...money,
              'exports_to:DEU': 0.01,
              'exports_to:USA': 0.28,
              'world_price_share_exports:fuel': share,
            })
          : country,
      exports: 0.3e12,
      imports: 0.3e12,
    }));
  const dear: Away[] = countries.map((_, k) => ({
    price: k === 3 ? 0.1 : 0,
    money: 0,
    unbilled: 0,
  }));
  const lost = [0, 0.5, 1].map(share => linkPrices(selling(share))(dear));
  expect(lost[0]!.exports[3]).toBeLessThan(-0.02);
  expect(lost[1]!.exports[3]).toBeGreaterThan(0.6 * lost[0]!.exports[3]!);
  expect(lost[1]!.exports[3]).toBeLessThan(0.4 * lost[0]!.exports[3]!);
  expect(lost[2]!.exports[3]).toBeCloseTo(0, 12);
  for (const { exports, replaced } of lost) {
    const sum = [...exports, ...replaced].reduce((all, share) => all + share * 0.3e12, 0);
    expect(Math.abs(sum)).toBeLessThan(1);
  }
});

it('passes the price of parts on: who only puts parts together gets dearer with those who make them', () => {
  // Portugal buys abroad nearly all that it sells, most of it in Germany and the USA.
  const traders = countries.map((country, k) => ({
    country,
    exports: 0.3e12,
    imports: k === 2 ? 20e12 : 0.3e12,
  }));
  const moves = linkPrices(traders);
  const only = (where: number): Away[] =>
    countries.map((_, k) => ({ price: k === where ? 0.1 : 0, money: 0, unbilled: 0 }));
  // Its own costs hardly move its price, and the same rise in Germany drives German customers away.
  expect(Math.abs(moves(only(2)).exports[2]!)).toBeLessThan(0.02);
  expect(moves(only(1)).exports[1]!).toBeLessThan(-0.02);
});

it('follows the money of the bill at first and that of the seller later, and no dollar appears by it', () => {
  // Portugal bills in euros, Ethiopia in dollars. Portugal's own money stands for the euro here, as Germany's does.
  const billed = [
    exampleCountry('USA', { ...money, 'exports_billed_in:USD': 1 }),
    exampleCountry('DEU', { ...money, 'exports_billed_in:EUR': 1 }),
    exampleCountry('PRT', { ...money, 'exports_billed_in:EUR': 1 }),
    exampleCountry('ETH', { ...money, 'exports_billed_in:USD': 1 }),
  ];
  const traders = billed.map(country => ({ country, exports: 0.3e12, imports: 0.3e12 }));
  const moves = linkPrices(traders);
  const still: Away = { price: 0, money: 0, unbilled: 0 };
  const cheaper = (where: number, change: Partial<Away>): Away[] =>
    billed.map((_, k) => (k === where ? { ...still, ...change } : still));
  // The birr falls. Ethiopia's bills are in dollars, so abroad nothing gets cheaper at first, but at home its own goods do.
  const soon = moves(cheaper(3, { money: -0.1, unbilled: -0.1 }));
  const later = moves(cheaper(3, { money: -0.1 }));
  expect(soon.exports[3]).toBeCloseTo(0, 12);
  expect(soon.replaced[3]).toBeGreaterThan(0);
  expect(later.exports[3]).toBeGreaterThan(0.05);
  // The dollar falls: Ethiopia's goods get cheaper for the world with it.
  expect(moves(cheaper(0, { money: -0.1, unbilled: -0.1 })).exports[3]).toBeGreaterThan(0);
  for (const { exports, replaced } of [soon, later]) {
    const sum = traders.reduce(
      (all, trader, k) => all + exports[k]! * trader.exports + replaced[k]! * trader.imports,
      0,
    );
    expect(Math.abs(sum)).toBeLessThan(1);
  }
});

it('stays still when no country loses jobs', () => {
  const { world, abroad } = together(quiet);
  for (const { exportsLost } of abroad.values()) {
    expect(Array.from(exportsLost).every(share => Math.abs(share) < 1e-9)).toBe(true);
  }
  expect(gdpOf({ world, abroad }, 'PRT')).toBeCloseTo(1, 6);
});

it('carries the losses of one country to those that sell to it, the most to who sells it the most', () => {
  const result = together(losing('DEU'), countries, LOYAL);
  const share = (iso3: string): number => result.abroad.get(iso3)!.exportsLost[MONTHS]!;
  for (const iso3 of ['USA', 'PRT', 'ETH']) {
    expect(share(iso3)).toBeGreaterThan(0);
    expect(share(iso3)).toBeLessThan(1);
    expect(gdpOf(result, iso3)).toBeLessThan(1);
  }
  expect(share('PRT')).toBeGreaterThan(2 * share('ETH'));
  expect(gdpOf(result, 'DEU')).toBeLessThan(gdpOf(result, 'PRT'));
});

// Not each country: where the money falls more than elsewhere, a country sells more, and others lose just that.
it('makes the world worse off than its countries alone when all lose jobs', () => {
  const scenario = losing(WORLD);
  const result = together(scenario);
  const alone = countries.reduce((sum, country) => {
    const own = scenarioIn(scenario, country.iso3);
    return sum + simulate(country, own, EXAMPLE_EFFECTS, TAXONOMY).metrics.gdp.values[MONTHS]!;
  }, 0);
  expect(result.world.total.metrics.gdp.values[MONTHS]).toBeLessThan(alone);
});

it('does not depend on the order of the countries', () => {
  const one = together(losing('DEU'));
  const other = together(losing('DEU'), [...countries].reverse());
  for (const { iso3 } of countries) {
    expect(gdpOf(other, iso3)).toBeCloseTo(gdpOf(one, iso3), 9);
  }
});

it('runs a country alone as it ran in the world', () => {
  const scenario = losing(WORLD);
  const { world, abroad } = together(scenario);
  countries.forEach((country, c) => {
    const own = scenarioIn(scenario, country.iso3);
    const alone = simulate(country, own, EXAMPLE_EFFECTS, TAXONOMY, abroad.get(country.iso3));
    const slice = world.series.gdp.slice(c * (MONTHS + 1), (c + 1) * (MONTHS + 1));
    expect(slice).toEqual(Float32Array.from(alone.metrics.gdp.values));
  });
});

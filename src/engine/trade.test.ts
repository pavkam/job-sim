import { expect, it } from 'vitest';
import { emptyScenario, GROUP_IDS, presetYears, WORLD, type Scenario } from '../contract';
import { EXAMPLE_EFFECTS, exampleCountry } from './example';
import { beginRun, simulate } from './model/run';
import { TAXONOMY } from './taxonomy';
import { linkTrade } from './trade';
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
const together = (scenario: Scenario, order = countries) =>
  runWorld(scenario, order, (country, own, abroad) =>
    beginRun(country, own, EXAMPLE_EFFECTS, TAXONOMY, abroad),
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

it('stays still when no country loses jobs', () => {
  const { world, abroad } = together(quiet);
  for (const { exportsLost } of abroad.values()) {
    expect(Array.from(exportsLost).every(share => Math.abs(share) < 1e-9)).toBe(true);
  }
  expect(gdpOf({ world, abroad }, 'PRT')).toBeCloseTo(1, 6);
});

it('carries the losses of one country to those that sell to it, the most to who sells it the most', () => {
  const result = together(losing('DEU'));
  const share = (iso3: string): number => result.abroad.get(iso3)!.exportsLost[MONTHS]!;
  for (const iso3 of ['USA', 'PRT', 'ETH']) {
    expect(share(iso3)).toBeGreaterThan(0);
    expect(share(iso3)).toBeLessThan(1);
    expect(gdpOf(result, iso3)).toBeLessThan(1);
  }
  expect(share('PRT')).toBeGreaterThan(2 * share('ETH'));
  expect(gdpOf(result, 'DEU')).toBeLessThan(gdpOf(result, 'PRT'));
});

it('makes everyone worse off than alone when all lose jobs', () => {
  const scenario = losing(WORLD);
  const result = together(scenario);
  for (const country of countries) {
    const { gdp } = simulate(
      country,
      scenarioIn(scenario, country.iso3),
      EXAMPLE_EFFECTS,
      TAXONOMY,
    ).metrics;
    expect(gdpOf(result, country.iso3)).toBeLessThan(gdp.values[MONTHS]! / gdp.baseline);
  }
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

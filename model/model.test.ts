import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, GROUP_IDS, type Fact, type Scenario } from '../src/contract';
import { openLibrary } from '../src/engine/data/library';
import { ownCurrency } from '../src/engine/model/currency';
import { simulate } from '../src/engine/model/run';
import { TAXONOMY } from '../src/engine/taxonomy';
import * as world from './countries';
import type { Country, OnlyOnMap } from './kit/country';
import type { Code } from './kit/names';
import { factsOf, forEngine } from './pack';
import * as places from './places';
import { EFFECTS, simulation } from './simulation';

const COUNTRIES: readonly Country[] = Object.values(world);
const PLACES: readonly OnlyOnMap[] = Object.values(places);
const { brazil, ecuador, germany, india, saudiArabia, usa } = world;
/** Milliseconds for what runs every country of the world. */
const ALL_OF_THEM = 240_000;
const ROOT = join(import.meta.dirname, '..');
const library = openLibrary(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
/** This share of the jobs of every group lost each year. */
const lost = (where: string, share: number): Scenario => {
  const scenario = emptyScenario(where, 2026, 2035);
  const groups = { ...scenario.groups };
  for (const id of GROUP_IDS) {
    groups[id] = { ...groups[id], lost: groups[id].lost.map(() => share) };
  }
  return { ...scenario, groups };
};

describe('the places that are only on the map', () => {
  it('are not countries that can be simulated, and none is there twice', () => {
    const codes = [...COUNTRIES, ...PLACES].map(({ code }) => code);
    expect(new Set(codes).size).toBe(codes.length);
    expect(PLACES.filter(({ work }) => work?.force !== undefined)).toEqual([]);
  });
});

describe('the countries of model/', () => {
  it('run from the files that the app loads to the same result, to the last bit', async () => {
    const effects = await library.effects();
    for (const country of [brazil, germany, saudiArabia, usa]) {
      const scenario = lost(country.code, 0.02);
      const place = await library.country(country.code);
      expect(forEngine(country), country.name).toEqual(place);
      const own = simulation({ countries: [country], scenario }).get(country.code)!;
      const loaded = simulate(place, scenario, effects, TAXONOMY);
      expect(JSON.stringify(own), country.name).toBe(JSON.stringify(loaded));
    }
  });

  it('have every fact that the engine asks for', { timeout: ALL_OF_THEM }, () => {
    const missing = new Set<string>();
    for (const country of COUNTRIES) {
      const own = forEngine(country);
      const lent = new Map<string, Fact>(
        [...factsOf(country)].map(([key, { value, year, quality }]) => [
          key,
          { value, year, quality },
        ]),
      );
      // What the country says and the engine isn't given is lent, so that one run finds all of it.
      const look = (key: string | symbol): Fact | undefined => {
        const known = own.facts[key as string];
        if (known === undefined && typeof key === 'string' && lent.has(key)) {
          missing.add(`${country.code} ${key.split(':')[0]!}`);
          return lent.get(key);
        }
        return known;
      };
      const facts = new Proxy(own.facts, {
        get: (_, key) => look(key),
        has: (_, key) => look(key) !== undefined,
      });
      simulate({ ...own, facts }, lost(country.code, 0.02), EFFECTS, TAXONOMY);
    }
    expect(
      [...missing],
      'The engine reads facts that model/pack.ts leaves behind. Give each a place in model/bridge.ts and model/kit/sections.ts',
    ).toEqual([]);
  });

  it('bring their own rule: with money of its own, Saudi Arabia would answer its slump', () => {
    const alone: Country = {
      ...saudiArabia,
      currency: { ...saudiArabia.currency, usedIn: () => ownCurrency(0.045) },
    };
    const rateOf = (country: Country) =>
      simulation({ countries: [country], scenario: lost('SAU', 0.002) }).get('SAU')!.money!
        .policyRate!.values;
    expect(Math.min(...rateOf(alone))).toBeLessThan(Math.min(...rateOf(saudiArabia)));
  });

  it('have the rate of the money they hold on to or use, which no slump of their own moves', () => {
    const money = (country: Country) => {
      const scenario = lost(country.code, 0.002);
      return simulation({ countries: [country], scenario }).get(country.code)!.money!;
    };
    const [own, pegged, foreign] = [money(usa), money(saudiArabia), money(ecuador)];
    expect(own.policyRate!.values.at(-1)).toBeLessThan(own.policyRate!.values[0]!);
    for (const { policyRate, regime, decidedBy } of [pegged, foreign]) {
      expect(new Set(policyRate!.values).size).toBe(1);
      expect(decidedBy).toBe('the US Federal Reserve');
      expect(regime).not.toBe('target');
    }
    // Who uses the dollar has the rate of the dollar.
    expect(foreign.policyRate!.values[0]).toBe(usa.currency.bank.rate!.value);
  });

  it("follow the dollar's bank when the slump is in the United States", () => {
    const runs = simulation({
      countries: [usa, saudiArabia, ecuador],
      scenario: lost('USA', 0.03),
    });
    const [home, pegged, foreign] = ['USA', 'SAU', 'ECU'].map(
      code => runs.get(code as Code)!.money!.policyRate!.values,
    );
    // It cuts as far as it can. That is a little above 0: its usual rate comes down only as far as prices calm down.
    expect(home!.at(-1)).toBeLessThan(0.01);
    expect(foreign!.at(-1)).toBe(home!.at(-1));
    // The riyal's rate stood above the dollar's, and that distance stays.
    expect(pegged!.at(-1)! - home!.at(-1)!).toBeCloseTo(pegged![0]! - home![0]!, 12);
  });

  it('are linked when they run together', () => {
    const scenario = lost('USA', 0.02);
    const together = simulation({
      countries: [brazil, ecuador, germany, india, saudiArabia, usa],
      scenario,
    });
    const quiet = simulation({ countries: [brazil], scenario: emptyScenario('BRA', 2026, 2035) });
    // At the bottom of the slump. Years later its money has moved and Brazil may stand a little above.
    const gdp = (runs: typeof together) => Math.min(...runs.get('BRA')!.metrics.gdp.values);
    expect(gdp(together)).toBeLessThan(gdp(quiet));
  });
});

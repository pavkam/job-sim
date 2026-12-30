import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, GROUP_IDS, type Run, type Scenario } from '../src/contract';
import { parseCsv } from '../src/engine/csv';
import { openLibrary } from '../src/engine/data/library';
import { ownCurrency } from '../src/engine/model/currency';
import { simulate } from '../src/engine/model/run';
import { TAXONOMY } from '../src/engine/taxonomy';
import { brazil } from './countries/brazil';
import { ecuador } from './countries/ecuador';
import { germany } from './countries/germany';
import { india } from './countries/india';
import { saudiArabia } from './countries/saudiArabia';
import { usa } from './countries/usa';
import type { Country } from './kit/country';
import type { Code } from './kit/names';
import { factsOf, forEngine } from './pack';
import { simulation } from './simulation';

const COUNTRIES: readonly Country[] = [brazil, ecuador, germany, india, saudiArabia, usa];
/** Facts still land in the tables every day, so the two are compared when asked, and on the day of the switch. */
const COMPARE = process.env.WORLD === 'check';
const ROOT = join(import.meta.dirname, '..');
const read = (folder: string) =>
  readdirSync(join(ROOT, 'data', folder))
    .filter(name => name.endsWith('.csv'))
    .flatMap(name => parseCsv(readFileSync(join(ROOT, 'data', folder, name), 'utf8')));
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

describe('the countries of model/', () => {
  it.runIf(COMPARE)(
    'say the same as the tables: every number, year, origin, method and note',
    () => {
      const titles = (folder: string, id: string) =>
        new Map(read(folder).map(row => [row[id]!, row.title!]));
      const sources = titles('sources', 'source_id');
      const methods = titles('methods', 'method_id');
      const rows = read('facts');
      for (const country of COUNTRIES) {
        const facts = factsOf(country);
        const told = Object.fromEntries(
          [...facts].map(([key, { value, year, quality, source, method, note }]) => [
            key,
            [value, year, quality, source.title, method?.title ?? '', note],
          ]),
        );
        const tables = Object.fromEntries(
          rows
            .filter(row => row.iso3 === country.code)
            .map(row => [
              row.category === '' ? row.indicator! : `${row.indicator!}:${row.category!}`,
              [
                Number(row.value),
                Number(row.year),
                row.quality,
                sources.get(row.source_id!),
                methods.get(row.method_id!) ?? '',
                row.note,
              ],
            ]),
        );
        expect(told, country.name).toEqual(tables);
      }
    },
  );

  it.runIf(COMPARE)(
    'give the engine the same facts, those lent by the world included',
    async () => {
      for (const country of COUNTRIES) {
        expect(forEngine(country), country.name).toEqual(await library.country(country.code));
      }
    },
  );

  it.runIf(COMPARE)('run to the same result as the tables, to the last bit', async () => {
    const effects = await library.effects();
    // Ecuador uses the dollar, and the tables have no rate for it, so its line of the rate starts at 0 there.
    const told = (run: Run, rateKnown: boolean) =>
      JSON.stringify(rateKnown ? run : { ...run, money: { ...run.money, policyRate: undefined } });
    for (const country of COUNTRIES) {
      const scenario = lost(country.code, 0.02);
      const own = simulation({ countries: [country], scenario }).get(country.code)!;
      const place = await library.country(country.code);
      const tables = simulate(place, scenario, effects, TAXONOMY);
      const known = 'policy_rate' in place.facts;
      expect(told(own, known), country.name).toBe(told(tables, known));
    }
  });

  it('bring their own rule: with money of its own, Germany would get its whole gap answered', () => {
    const alone: Country = {
      ...germany,
      currency: { ...germany.currency, usedIn: () => ownCurrency(0.025) },
    };
    const rateOf = (country: Country) =>
      simulation({ countries: [country], scenario: lost('DEU', 0.002) }).get('DEU')!.money!
        .policyRate!.values;
    expect(Math.min(...rateOf(alone))).toBeLessThan(Math.min(...rateOf(germany)));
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
    // Who uses the dollar has the rate of the dollar. The tables know no rate for Ecuador.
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
    expect(home!.at(-1)).toBe(0);
    expect(foreign!.at(-1)).toBe(0);
    // The riyal's rate stood above the dollar's, and that distance stays.
    expect(pegged!.at(-1)).toBeCloseTo(pegged![0]! - home![0]!, 12);
  });

  it('are linked when they run together', () => {
    const scenario = lost('USA', 0.02);
    const together = simulation({ countries: COUNTRIES, scenario });
    const quiet = simulation({ countries: [brazil], scenario: emptyScenario('BRA', 2026, 2035) });
    const gdp = (runs: typeof together) => runs.get('BRA')!.metrics.gdp.values.at(-1)!;
    expect(gdp(together)).toBeLessThan(gdp(quiet));
  });
});

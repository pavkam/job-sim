/** Homes, offices and shops stand whoever works in property (buildingsStandOf.ts): from the accounts, for one kind of business and in a run. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, type Country } from '../../contract';
import { buildingsLack, madeByPeople } from '../model/buildingsStandOf';
import { industriesOf, type Made, type SectorWork } from '../model/industries';
import { simulate } from '../model/run';
import { TAXONOMY } from '../taxonomy';
import { byGroup, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const PROPERTY = 'real_estate';
const LETS = TAXONOMY.sectors.findIndex(({ id }) => id === PROPERTY);

const makes = (byPeople: number, work: Partial<SectorWork>, sales = 1): Made => {
  const made: Made = { output: 1, less: 0, more: 0, growth: 0, undone: 0 };
  const [property] = industriesOf([PROPERTY], {}, new Map([[PROPERTY, byPeople]]));
  const nobody = { work: 100, missing: 0, extra: 0, grown: 0, perPerson: 1, lessDone: 0 };
  property!.make(sales, { ...nobody, ...work }, 0, made);
  return made;
};

/** Half of all jobs and of what they make goes within ten years. */
const halfLost = (where: string) => {
  const quiet = emptyScenario(where, 2027, 2046);
  return {
    ...quiet,
    outputKept: 0,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: quiet.groups[id].lost.map((_, year) => (year < 10 ? 0.05 : 0)),
    })),
  };
};

describe('buildings that stand without staff', () => {
  // Accounting: what isn't earned by work there is rent, and a building is there whoever manages it.
  it('BS1 with everybody gone who works in property, only what they made is gone', () => {
    for (const byPeople of [0.04, 0.3, 1]) {
      expect(makes(byPeople, { missing: 100 }).output).toBeCloseTo(1 - byPeople, 12);
    }
  });

  // Accounting: one more agent lets homes that are there, and builds none.
  it('BS2 one more person adds what one person there makes, never a part of the rent', () => {
    const { growth, output } = makes(0.08, { grown: 10 }, 2);
    expect(growth).toBeCloseTo(0.008, 12);
    expect(output).toBeCloseTo(1.008, 12);
    // Nor does worry leave a home unlived in.
    expect(makes(0.08, { lessDone: 0.5 }).undone).toBeCloseTo(0.04, 12);
  });

  it('BS3 the part is one in every country that has the facts, and where one is missing nobody guesses', async () => {
    let known = 0;
    for (const iso3 of await places()) {
      const country = await library.country(iso3);
      const part = madeByPeople(country).get(PROPERTY);
      expect(part === undefined, iso3).toBe(buildingsLack(country).length > 0);
      if (part !== undefined) {
        known += 1;
        expect(part, iso3).toBeGreaterThan(0);
        expect(part, iso3).toBeLessThanOrEqual(1);
      }
    }
    expect(known).toBeGreaterThan(150);
  });

  // Held apart: the rule never reads these facts. Homes are a part of all buildings, so what homes bring is no more than the accounts leave
  // for all of them. 5% for facts from two publishers. Only where both facts are measured.
  it('BS4 what homes bring by their own facts fits into what the accounts leave for buildings', async () => {
    const measured = (country: Country, id: Parameters<typeof factOf>[1], of?: string) => {
      const fact = of === undefined ? factOf(country, id) : factOf(country, id, of);
      return fact?.quality === 'measured' ? fact.value : undefined;
    };
    let compared = 0;
    for (const iso3 of await places()) {
      const country = await library.country(iso3);
      const part = madeByPeople(country).get(PROPERTY);
      const adds = measured(country, 'sector_value_added', PROPERTY);
      const stock = measured(country, 'dwellings_stock');
      const rent = measured(country, 'home_rent_yield');
      const land = factOf(country, 'home_land_share')?.value;
      const upkeep = factOf(country, 'home_upkeep_share')?.value;
      if (!part || !adds || !stock || !rent || land === undefined || upkeep === undefined) {
        continue;
      }
      compared += 1;
      const homes = (stock / (1 - land)) * (rent - upkeep);
      expect(homes, iso3).toBeLessThanOrEqual(1.05 * adds * (1 - part));
    }
    expect(compared).toBeGreaterThan(15);
  });

  // In a run: property loses no more than its people made, and GDP falls less by just about the rent that no longer goes.
  it('BS5 in Mexico, with half of all jobs and their work gone, homes stay', async () => {
    const country = await library.country('MEX');
    const effects = await library.effects();
    const run = (buildings?: 'stand without staff') =>
      simulate(country, halfLost('MEX'), effects, TAXONOMY, undefined, undefined, {
        newRules: { ...NEW_RULES[0], state: 'soon', ...(buildings && { buildings }) },
      });
    const [now, stand] = [run(), run('stand without staff')];
    const month = 15 * 12;
    const part = madeByPeople(country).get(PROPERTY)!;
    expect(now.sectors[LETS]!.sales[month]).toBeLessThan(0.7);
    expect(stand.sectors[LETS]!.sales[month]).toBeGreaterThan(0.9);
    const lost = ({ metrics }: typeof now) => 1 - metrics.gdp.values[month]! / metrics.gdp.baseline;
    const adds = factOf(country, 'sector_value_added', PROPERTY)!.value;
    expect(lost(now) - lost(stand)).toBeGreaterThan(0.5 * 0.5 * adds * (1 - part));
    expect(lost(now) - lost(stand)).toBeLessThan(adds);
  });

  // Theory: nothing happened, so nothing moves.
  it('BS7 without a shock nothing moves', async () => {
    const effects = await library.effects();
    for (const where of ['USA', 'DEU', 'BRA', 'IND', 'KEN', 'JPN']) {
      const country = await library.country(where);
      const { metrics } = simulate(
        country,
        emptyScenario(where, 2027, 2036),
        effects,
        TAXONOMY,
        undefined,
        undefined,
        { newRules: { ...NEW_RULES[0], buildings: 'stand without staff' } },
      );
      const { values, baseline } = metrics.gdp;
      expect(Math.max(...values.map(value => Math.abs(value / baseline - 1))), where).toBeLessThan(
        1e-9,
      );
    }
  });

  it('BS6 a country that lacks a fact says which, and does not run by a guess', async () => {
    const country = await library.country('MEX');
    const facts = { ...country.facts };
    delete facts[`sector_pay_share:${PROPERTY}`];
    const effects = await library.effects();
    expect(() =>
      simulate(
        { ...country, facts },
        emptyScenario('MEX', 2027, 2028),
        effects,
        TAXONOMY,
        undefined,
        undefined,
        { newRules: { buildings: 'stand without staff' } },
      ),
    ).toThrow('sector_pay_share:real_estate');
  });
});

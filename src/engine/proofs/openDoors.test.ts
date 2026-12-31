/**
 * Whole runs in which places close and open. The rule for one kind of business is proved in openPlaces.test.ts, what a place costs in
 * closingOf.test.ts. Rule and equations: docs/model/closing.md.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, type Country, type Run, type Scenario } from '../../contract';
import { holds } from '../model/centralBank';
import { definitionOf } from '../model/define';
import { readEffects } from '../model/effects';
import { beginOpenDoors } from '../model/openDoors';
import { employedOf } from '../model/ownWork';
import { beginRun, simulate } from '../model/run';
import type { NewRules } from '../model/simulation';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { byGroup, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, heldAt } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const ONLY_EMPLOYEES: NewRules = { ownWork: 'nobody lays them off' };
const CLOSING: NewRules = { ...ONLY_EMPLOYEES, closing: 'whole places' };
const MONTHS = 240;

async function follow(country: Country, story: Scenario, newRules: NewRules, stateCut = 0) {
  return simulate(country, story, await library.effects(), TAXONOMY, undefined, undefined, {
    newRules,
    stateCut,
  });
}
/** Machines take over 4% of the work of every group in each of five years. */
function machines(where: string): Scenario {
  const quiet = emptyScenario(where, 2027, 2038);
  return {
    ...quiet,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: quiet.groups[id].lost.map((_, year) => (year < 5 ? 0.04 : 0)),
    })),
  };
}
const furthest = (run: Run): number =>
  Math.max(
    ...Object.values(run.metrics).flatMap(({ values, baseline }) =>
      baseline > 0 ? Array.from(values, value => Math.abs(value / baseline - 1)) : [],
    ),
  );

const whole = TAXONOMY.sectors.map(() => 1);

/** The places of the United States, and which part of each kind has an employer. */
async function doorsHere(alone = 0.1) {
  const country = await library.country('USA');
  const start = prepare(country, readEffects(await library.effects(), country), TAXONOMY);
  const employed = employedOf(
    start.sectors.jobs,
    TAXONOMY.sectors.map(() => alone),
    start.jobs,
  );
  const doors = beginOpenDoors({
    country,
    start,
    taxonomy: TAXONOMY,
    months: 2 * MONTHS,
    employed,
    expectMonths: 6,
    buildMonths: 24,
  });
  return { doors, employed };
}

describe('places that close and open in a whole run', () => {
  it('OD1 where nothing happens nothing moves, though places close and open every month', async () => {
    const usa = await library.country('USA');
    expect(furthest(await follow(usa, emptyScenario('USA', 2027, 2046), CLOSING))).toBeLessThan(
      1e-6,
    );
  });

  // Theory: a place needs its customers, so in the end there are as many places as customers fill, however they got there.
  it('OD2 where a tenth of the customers stay away for good, a tenth of the jobs with an employer go in the end', async () => {
    const { doors, employed } = await doorsHere();
    const sales = TAXONOMY.sectors.map(() => 0.9);
    for (let month = 1; month <= MONTHS; month++) {
      doors.step(month, sales, whole);
    }
    let looked = 0;
    TAXONOMY.sectors.forEach(({ id }, s) => {
      const moved = doors.jobsMoved(s, MONTHS);
      if (moved) {
        const gone = -(moved.byDoors + moved.bySales) / employed.ofKind[s]!;
        expect(gone, id).toBeGreaterThan(0.0995);
        expect(gone, id).toBeLessThan(0.1005);
        looked++;
      }
    });
    expect(looked).toBeGreaterThan(20);
  });

  // Accounting: nobody can lose a job who has none with a company.
  it('OD3 without any customer no more jobs go than there are with an employer', async () => {
    const { doors, employed } = await doorsHere();
    const nobody = TAXONOMY.sectors.map(() => 0);
    for (let month = 1; month <= 60; month++) {
      doors.step(month, nobody, whole);
      TAXONOMY.sectors.forEach(({ id }, s) => {
        const { byDoors, bySales } = doors.jobsMoved(s, month) ?? { byDoors: 0, bySales: 0 };
        expect(byDoors + bySales, `${id}, month ${month}`).toBeGreaterThanOrEqual(
          -employed.ofKind[s]! - 1e-9,
        );
      });
    }
  });

  it('OD4 a country without the facts follows the rule of today, to the last bit', async () => {
    const usa = await library.country('USA');
    const without: Country = {
      ...usa,
      facts: Object.fromEntries(
        Object.entries(usa.facts).filter(([key]) => !key.startsWith('cash_months')),
      ),
    };
    const [today, closing] = await Promise.all(
      [ONLY_EMPLOYEES, CLOSING].map(rules => follow(without, machines('USA'), rules)),
    );
    expect(closing!.metrics).toEqual(today!.metrics);
    expect(closing!.people).toEqual(today!.people);
  });

  it('OD5 says no without the rule for people who work for themselves', async () => {
    const usa = await library.country('USA');
    await expect(
      follow(usa, emptyScenario('USA', 2027, 2030), { closing: 'whole places' }),
    ).rejects.toThrow('ownWork');
  });

  /**
   * Theory: a place needs its customers, so in the end jobs with an employer follow customers one to one, and today's strength is below
   * that. Asked with the rate held, since otherwise the bank answers the deeper hole and hides it.
   */
  it('OD6 customers who stay away for good cost more jobs than by the rule of today, also after 20 years', async () => {
    const usa = await library.country('USA');
    for (const rules of [
      { rate: 'comes back', lasting: 'alike' },
      { rate: 'stays', lasting: 'pile up' },
    ] as const) {
      const [today, closing] = await Promise.all(
        [ONLY_EMPLOYEES, CLOSING].map(own => heldAt(usa, 0, { ...rules, ...own }, 20, 0.01)),
      );
      for (const month of [12, 60, 120, 240]) {
        const gone = (run: Run): number =>
          1 - run.metrics.employed.values[month]! / run.metrics.employed.baseline;
        expect(gone(closing!), `${rules.lasting}, month ${month}`).toBeGreaterThan(gone(today!));
      }
    }
  });

  it('OD7 a run names every kind whose places it does not follow, and why', async () => {
    const usa = await library.country('USA');
    const told = (await follow(usa, emptyScenario('USA', 2027, 2028), CLOSING)).places!;
    const named = [...Object.keys(told.open), ...Object.keys(told.without)].sort();
    expect(named).toEqual(TAXONOMY.sectors.map(({ id }) => id).sort());
    expect(told.without.public_admin).toEqual({ why: 'other', missing: [] });
    for (const { why, missing } of Object.values(told.without)) {
      expect(missing.length > 0).toBe(why === 'facts');
    }
    expect((await follow(usa, emptyScenario('USA', 2027, 2028), {})).places).toBeUndefined();
  });

  // Accounting: runs of one country share the places as they are at the start, and nothing else.
  it('OD8 a run doesn’t hang on the runs before it', async () => {
    const usa = await library.country('USA');
    const first = await follow(usa, machines('USA'), CLOSING);
    await follow(usa, emptyScenario('USA', 2027, 2038), CLOSING, 0.05);
    const again = await follow(usa, machines('USA'), CLOSING);
    expect(again.metrics).toEqual(first.metrics);
    expect(again.places).toEqual(first.places);
  });

  it('OD9 where the shock takes places together with their customers, nobody else loses the job', async () => {
    const { doors } = await doorsHere();
    let most = 0;
    for (let month = 1; month <= MONTHS; month++) {
      // A tenth goes in five years, evenly, and stays gone. What is sold falls by as much.
      const left = TAXONOMY.sectors.map(() => 1 - 0.1 * Math.min(1, month / 60));
      doors.step(month, left, left);
      TAXONOMY.sectors.forEach((_, s) => {
        const moved = doors.jobsMoved(s, month);
        most = Math.max(most, Math.abs(moved?.byDoors ?? 0), Math.abs(moved?.bySales ?? 0));
      });
    }
    expect(most).toBeLessThan(1e-9);
  });

  it('OD10 where their customers stay, new places open in time and take people on', async () => {
    const { doors } = await doorsHere();
    const left = TAXONOMY.sectors.map(() => 0.9);
    const shops = TAXONOMY.sectors.findIndex(({ id }) => id === 'retail');
    for (let month = 1; month <= MONTHS; month++) {
      doors.step(month, whole, left);
    }
    const open = doors.told(MONTHS).open.retail!;
    // An employer has nine tenths of the work here, and all that went were places: a ninth of them. Some that were shut open at once.
    expect(open[1]).toBeGreaterThan(1 - 0.1 / 0.9);
    expect(open[1]).toBeLessThan(0.93);
    expect(open[MONTHS]).toBeGreaterThan(0.97);
    expect(doors.jobsMoved(shops, MONTHS)!.byDoors).toBeGreaterThan(0);
  });

  // The quarter is the one that H22 asks for (placesAndJobs.test.ts). In Brazil and India it holds for jobs and not yet for GDP.
  it.each(['USA', 'DEU'])(
    'OD11 lost places come back by themselves, with the rate held, as H22 asks: %s',
    async where => {
      const country = await library.country(where);
      const quiet = emptyScenario(where, 2027, 2046);
      const lost: Scenario = {
        ...quiet,
        outputKept: 0,
        groups: byGroup(id => ({
          ...quiet.groups[id],
          lost: quiet.groups[id].lost.map((_, year) => (year < 2 ? 0.05 : 0)),
        })),
      };
      const own = definitionOf(country);
      const held = {
        ...own,
        money: { ...own.money, currency: { ...own.money.currency, bank: holds(0) } },
      };
      const effects = await library.effects();
      for (const rules of [{}, ...NEW_RULES]) {
        const probe = { newRules: { ...rules, ...CLOSING } };
        const going = beginRun(country, lost, effects, TAXONOMY, undefined, probe, held);
        for (let month = 1; month <= MONTHS; month++) {
          going.step(month);
        }
        const { metrics } = going.finish();
        for (const { values, baseline } of [metrics.employed, metrics.gdp]) {
          const gaps = Array.from(values, value => 1 - value / baseline);
          expect(Math.max(...gaps)).toBeGreaterThan(0.04);
          expect(gaps.at(-1)! / Math.max(...gaps)).toBeLessThan(1 / 4);
        }
      }
    },
  );

  // Theory: who works alone doesn't work longer, so every customer of a lost place looks for another place.
  it.each([0.1, 0.8])(
    'OD12 where all customers stay, all places are back in the end: %s work alone',
    async alone => {
      const { doors } = await doorsHere(alone);
      const left = TAXONOMY.sectors.map(() => 0.9);
      for (let month = 1; month <= 2 * MONTHS; month++) {
        doors.step(month, whole, left);
      }
      for (const [id, open] of Object.entries(doors.told(2 * MONTHS).open)) {
        expect(open[1], id).toBeLessThan(0.95);
        expect(open.at(-1), id).toBeGreaterThan(0.99);
      }
    },
  );
});

/** Pay by kind of work, set up from the facts of every country. No run reads it yet. The rule: docs/model/pay-by-kind.md. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Country } from '../../contract';
import { readEffects } from '../model/effects';
import { beginPayOfWork } from '../model/payOfWork';
import {
  payOfWorkHere,
  payOfWorkLacks,
  setupOf,
  SHARED,
  type PayGiven,
  type PayHere,
} from '../model/payOfWorkOf';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
/** The ends of what free time may be worth. What hiring costs is of the size that studies find. */
const FREE_TIME = [0, 2 / 3];
const HIRING = { simple: 0.7, trained: 3.6 };

/** Every country that has the facts, at every end. */
async function everywhere(): Promise<{ country: Country; given: PayGiven; here: PayHere }[]> {
  const effects = await library.effects();
  const countries = await Promise.all((await places()).map(iso3 => library.country(iso3)));
  return countries
    .filter(country => payOfWorkLacks(country, TAXONOMY.occupations).length === 0)
    .flatMap(country => {
      const start = prepare(country, readEffects(effects, country), TAXONOMY);
      return SHARED.flatMap(shared =>
        FREE_TIME.map(freeTime => {
          const given = { shared, hiring: HIRING, freeTime };
          return {
            country,
            given,
            here: payOfWorkHere(country, start, TAXONOMY.occupations, given)!,
          };
        }),
      );
    });
}
/** Everybody looks in their own kind only, and the state sets no pay. */
const setup = (here: PayHere) =>
  setupOf(
    here,
    here.kinds.map(() => 0),
    here.kinds.map((_, k) => here.kinds.map((__, h) => (k === h ? here.finding : 0))),
  );

describe('pay by kind of work from the facts of a country', () => {
  // Theory: people work, so a job is worth more to them than none, and a place earns more than it pays, or nobody would open it.
  it('finds a gain to share in every kind of work of every country, at every end', async () => {
    const all = await everywhere();
    expect(all.length).toBeGreaterThan(100);
    for (const { country, given, here } of all) {
      const where = `${country.iso3} ${given.shared} ${given.freeTime}`;
      expect(here.without, where).toBeGreaterThanOrEqual(0);
      expect(here.without, where).toBeLessThan(1);
      expect(Math.min(...here.kinds.map(({ above }) => above)), where).toBeGreaterThan(0);
    }
  });

  // Every country where somebody has looked closes nursing by law, and none closes shops, kitchens and offices.
  it('closes a part of care work with a degree, and leaves work in shops and offices open', async () => {
    for (const { country, here } of await everywhere()) {
      here.work.forEach(({ kind }, k) => {
        const where = `${country.iso3} ${kind.group} ${kind.schooling}`;
        expect(here.open[k], where).toBeGreaterThanOrEqual(0);
        if (kind.group === 'care' && kind.schooling === 4) {
          expect(here.open[k], where).toBeLessThan(1);
        } else if (kind.group === 'services' || kind.group === 'office') {
          expect(here.open[k], where).toBe(1);
        }
      });
    }
  });

  // Accounting: as many jobs end as are found, so as many are out of work next month.
  it('keeps the people out of work as many as they are', async () => {
    for (const { country, here } of await everywhere()) {
      const out = country.facts.unemployment_rate!.value;
      expect(out - out * here.finding + (1 - out) * here.ends, country.iso3).toBeCloseTo(out, 12);
    }
  });

  // The minimum is for a full week, pay by occupation for the hours people work (task 1360). Until both count alike the rule refuses.
  it('is refused for one reason only: a minimum by law above what a kind of work earns', async () => {
    for (const { country, here } of await everywhere()) {
      const above = here.kinds.some(({ minimum }) => (minimum?.part ?? 0) >= 1);
      if (above) {
        expect(() => beginPayOfWork(setup(here)), country.iso3).toThrow('minimum by law');
      } else {
        const pays = beginPayOfWork(setup(here));
        for (const pay of pays.offered({ finds: setup(here).finds }).pay) {
          expect(pay, country.iso3).toBeCloseTo(1, 9);
        }
      }
    }
  });
});

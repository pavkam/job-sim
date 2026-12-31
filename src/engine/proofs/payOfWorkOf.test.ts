/** Pay by kind of work, set up from the facts of every country. No run reads it yet. The rule: docs/model/pay-by-kind.md. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Country } from '../../contract';
import { readEffects } from '../model/effects';
import { beginPayOfWork } from '../model/payOfWork';
import {
  abovePay,
  payOfWorkHere,
  payOfWorkLacks,
  setupOf,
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
/** Somebody new is there at once, or nobody ever comes. How long it takes is a fact still asked for (task 1554). */
const EMPTY = [0, Infinity];
const HIRING = { simple: 0.7, trained: 3.6 };

/** Every country that has the facts, at every end. */
async function everywhere(): Promise<{ country: Country; given: PayGiven; here: PayHere }[]> {
  const effects = await library.effects();
  const countries = await Promise.all((await places()).map(iso3 => library.country(iso3)));
  return countries
    .filter(country => payOfWorkLacks(country, TAXONOMY.occupations).length === 0)
    .flatMap(country => {
      const start = prepare(country, readEffects(effects, country), TAXONOMY);
      return EMPTY.flatMap(empty =>
        FREE_TIME.map(freeTime => {
          const given = { empty, hiring: HIRING, freeTime };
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

describe('what a filled place earns above what it brings its owner empty', () => {
  const months = { asked: 0.002, ends: 0.011 };

  // Theory: what a place is worth filled and empty, month after month, worked out without the formula. An empty one brings nothing and
  // costs what looking for somebody takes. The difference between the two, over the time that a place stays filled, is what is shared.
  it('PE1 is the worth of a filled place less that of an empty one', () => {
    const { asked, ends } = months;
    for (const notPay of [0.1, 0.4, 0.67]) {
      for (const hiring of [0.7, 3.6]) {
        for (const empty of [1, 2, 6, 24]) {
          const fills = 1 / empty;
          let [filled, vacant] = [0, 0];
          for (let k = 0; k < 40_000; k++) {
            const gain = filled - vacant;
            filled = (filled + notPay - ends * gain) / (1 + asked);
            vacant = (vacant - hiring * fills + fills * gain) / (1 + asked);
          }
          const shared = (asked + ends) * (filled - vacant);
          const by = abovePay({ notPay, hiring, empty }, months);
          expect(Math.abs(by / shared - 1), `${notPay} ${hiring} ${empty}`).toBeLessThan(1e-9);
        }
      }
    }
  });

  // Consequence: the two ends of before are its limits.
  it('PE2 is the cost of hiring where a place fills at once, and all that is not pay where it never does', () => {
    const place = { notPay: 0.6, hiring: 3.6 };
    expect(abovePay({ ...place, empty: 0 }, months)).toBeCloseTo(3.6 * 0.013, 12);
    expect(abovePay({ ...place, empty: Infinity }, months)).toBe(0.6);
    expect(abovePay({ ...place, empty: 1e9 }, months)).toBeCloseTo(0.6, 6);
  });

  // Theory: the longer a machine would stand idle, the more its owner loses with whoever leaves.
  it('PE3 grows with the time that a place stays empty', () => {
    let last = 0;
    for (const empty of [0, 0.5, 1, 2, 6, 24, Infinity]) {
      const above = abovePay({ notPay: 0.6, hiring: 0.7, empty }, months);
      expect(above).toBeGreaterThan(last);
      last = above;
    }
  });
});

describe('pay by kind of work from the facts of a country', () => {
  // Theory: people work, so a job is worth more to them than none, and a place earns more than it pays, or nobody would open it.
  it('finds a gain to share in every kind of work of every country, at every end', async () => {
    const all = await everywhere();
    expect(all.length).toBeGreaterThan(100);
    for (const { country, given, here } of all) {
      const where = `${country.iso3} ${given.empty} ${given.freeTime}`;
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

  // Accounting: whom the minimum reaches can't be paid more than all people of the kind together.
  it('is refused for one reason only: the minimum by law alone is more than a kind of work earns', async () => {
    for (const { country, here } of await everywhere()) {
      const above = here.kinds.some(
        ({ minimum }) => (minimum ? minimum.part * minimum.reaches! : 0) >= 1,
      );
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

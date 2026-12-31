/** Kinds of work, worked out from the occupations and the facts of every country. No run reads them yet. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { factOf, GROUP_IDS, type Country } from '../../contract';
import { kindsOfWork, schoolingOf, workHere } from '../model/kindsOfWork';
import { TAXONOMY } from '../taxonomy';
import { openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const { occupations } = TAXONOMY;
const countries = async (): Promise<readonly Country[]> =>
  Promise.all((await places()).map(iso3 => library.country(iso3)));

describe('kinds of work', () => {
  it('hold every occupation once, and each kind lies in one group', () => {
    const own = occupations.filter(({ parent }) => parent === undefined);
    const kinds = kindsOfWork(occupations);
    expect(kinds.flatMap(({ of }) => of).sort()).toEqual(own.map(({ id }) => id).sort());
    for (const { group, of } of kinds) {
      expect(own.filter(({ id }) => of.includes(id)).every(one => one.group === group)).toBe(true);
    }
  });

  it('part carers from nurses, and cleaners from shop assistants', () => {
    const kindWith = (id: string) =>
      kindsOfWork(occupations).findIndex(({ of }) => of.includes(id));
    expect(kindWith('care_personal')).not.toBe(kindWith('health_pro'));
    expect(kindWith('cleaners')).not.toBe(kindWith('sales'));
  });

  it('refuse a code that the list does not have', () => {
    expect(() => schoolingOf('')).toThrow('No level of schooling');
  });

  // Accounting: cutting a group into kinds makes no people and no pay.
  it('add up to the people and the pay of their group in every country', async () => {
    for (const country of await countries()) {
      const here = workHere(country, occupations);
      expect(here, country.iso3).toBeDefined();
      for (const group of GROUP_IDS) {
        const inside = here!.filter(({ kind }) => kind.group === group);
        const people = inside.reduce((all, one) => all + one.people, 0);
        const paid = inside.reduce((all, one) => all + one.people * one.pay, 0);
        const where = `${country.iso3} ${group}`;
        // The facts are rounded to a millionth each.
        const published = factOf(country, 'employment_by_group', group)!.value;
        expect(Math.abs(people - published), where).toBeLessThan(1e-5);
        expect(paid / people, where).toBeCloseTo(factOf(country, 'pay_by_group', group)!.value, 9);
      }
    }
  });
});

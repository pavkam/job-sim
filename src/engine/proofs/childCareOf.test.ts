/** Child care set up from the facts of every country. No run reads it yet. The rule: docs/model/need.md. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { factOf, type Country } from '../../contract';
import { childCareLacks, childCareOf, familiesOf } from '../model/childCareOf';
import { beginChildCare } from '../model/needOfCare';
import { openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

const countries = async (): Promise<readonly Country[]> =>
  Promise.all((await places()).map(iso3 => library.country(iso3)));

describe('child care from the facts of a country', () => {
  it('is set up for every country that has the facts, and only there', async () => {
    const all = await countries();
    const ready = all.filter(country => childCareOf(country) !== undefined);
    expect(ready.map(({ iso3 }) => iso3)).toEqual(
      all.filter(country => childCareLacks(country).length === 0).map(({ iso3 }) => iso3),
    );
    expect(all.filter(country => familiesOf(country) !== undefined).length).toBeGreaterThan(100);
    expect(ready.map(({ iso3 }) => iso3)).toContain('USA');
  });

  // Accounting: child care is a part of social care, and the state pays a part of it.
  it('is a part of social care, never all of it', async () => {
    for (const country of await countries()) {
      const care = childCareOf(country);
      if (care === undefined) {
        continue;
      }
      for (const part of [care.jobs, care.sales]) {
        expect(part, country.iso3).toBeGreaterThan(0);
        expect(part, country.iso3).toBeLessThan(1);
      }
      for (const part of [care.alone, care.statePays]) {
        expect(part, country.iso3).toBeGreaterThanOrEqual(0);
        expect(part, country.iso3).toBeLessThanOrEqual(1);
      }
    }
  });

  // Consequence of the rule, with no number of ours: a couple has two jobs to lose, a parent alone one.
  it('asks in every country for 1 to 2% fewer places when 1% of all people at work lose their job', async () => {
    for (const country of await countries()) {
      const families = familiesOf(country);
      if (families === undefined) {
        continue;
      }
      const wanted = beginChildCare({ families, staysHome: 1, statePays: 0 });
      const jobs = { men: 0.99, women: 0.99, parentAlone: 0.99 };
      const fewer = 1 - wanted({ jobs, state: 1, buy: 1 }).places;
      expect(fewer, country.iso3).toBeGreaterThan(0.01 - 1e-9);
      expect(fewer, country.iso3).toBeLessThan(0.02 + 1e-9);
    }
  });

  it('counts a couple as one family of two people', async () => {
    const country = await library.country('USA');
    const people = factOf(country, 'household_kind', 'couple_children')!.value;
    expect(familiesOf(country)!.couples * 2).toBeCloseTo(people, 12);
  });
});

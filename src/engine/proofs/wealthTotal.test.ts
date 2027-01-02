/** A country where only the total is known of what people own: nothing may split it into shares, homes or money at the bank. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { factOf } from '../../contract';
import { ownersOf } from '../model/ownersHere';
import { openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const PLACES = 'ALB ARE CHN CRI HKG KAZ MKD MUS MYS SAU THA'.split(' ');

describe('a total of what people own, without its kinds', () => {
  it('WT1 is an estimate with a range, and no kind of asset is made from it', async () => {
    for (const iso3 of PLACES) {
      const country = await library.country(iso3);
      expect(factOf(country, 'household_wealth')?.quality, iso3).toBe('estimated');
      expect(
        Object.keys(country.facts).filter(key => key.startsWith('wealth_by_asset')),
        iso3,
      ).toEqual([]);
    }
  });

  it('WT2 leaves what owners spend when the rate moves switched off', async () => {
    for (const iso3 of PLACES) {
      const owners = ownersOf(await library.country(iso3), 0.35, 'bonds run for years');
      expect('missing' in owners && owners.missing, iso3).toContain('wealth_by_asset');
    }
  });
});

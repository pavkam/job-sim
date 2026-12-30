/**
 * Mistakes that must not compile. The type check fails here as soon as one of them gets through, so this file guards the types
 * themselves. The tests below hold what types can't see.
 */
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { INDICATORS } from '../src/contract';
import { brazil } from './countries/brazil';
import { germany } from './countries/germany';
import { usa } from './countries/usa';
import type { Country } from './kit/country';
import * as names from './kit/names';
import { estimated, joined, measured, ofGdp, share } from './kit/number';
import { factsOf } from './pack';
import { euroCountry } from './regions/euro';
import { worldBank } from './sources';
import { normalTaxation } from './taxation/normal';

const here = worldBank.at('A.CODE', 2025);

export const mistakes = [
  // @ts-expect-error A plain number says neither its unit nor its source.
  (): Country['work'] => ({ ...brazil.work, unemployed: 0.05 }),
  // @ts-expect-error GDP is not a share of people.
  (): Country['work'] => ({ ...brazil.work, unemployed: measured(ofGdp(0.05), here) }),
  // @ts-expect-error An estimate says how it was made.
  () => estimated(share(0.05), here),
  // @ts-expect-error There is no such fact.
  (): Country['crime'] => ({ ...brazil.crime, robberies: measured(share(0.05), here) }),
  // @ts-expect-error A misspelled tenth.
  () => measured(share({ d1: 0.4, d22: 0.6 }), here),
  () =>
    // @ts-expect-error Two taxes alone are not all the taxes.
    normalTaxation.adjusted({ brings: measured(ofGdp({ income: 0.1, social: 0.1 }), here) }),
  () =>
    normalTaxation.adjusted({
      // @ts-expect-error Two places together still leave out most taxes.
      brings: joined(
        measured(ofGdp({ income: 0.1 }), here),
        measured(ofGdp({ social: 0.1 }), here),
      ),
    }),
  // @ts-expect-error A country with the euro still has to say what is its own.
  () => euroCountry({ name: 'France', code: 'FRA' }),
];

describe('what types don’t see', () => {
  it('names every row and column of the large tables as the world does', () => {
    const AXES: Readonly<Record<string, readonly string[]>> = {
      group: names.GROUPS,
      occupation: names.OCCUPATIONS,
      sector: names.INDUSTRIES,
      band: names.TENTHS,
      spending: names.SPENDINGS,
      country: [...names.CODES, 'other'],
    };
    const by = new Map(INDICATORS.map(one => [one.id as string, one.by.split('|')]));
    for (const country of [brazil, germany, usa]) {
      const wrong = [...factsOf(country).keys()].filter(key => {
        const [indicator = '', category = ''] = key.split(':');
        return category
          .split('|')
          .some((name, k) => AXES[by.get(indicator)?.[k] ?? '']?.includes(name) === false);
      });
      expect(wrong, country.name).toEqual([]);
    }
  });

  it('checks within its budget: 15 seconds and 1.5 GB', () => {
    const said = execFileSync(
      'npx',
      ['tsc', '-p', 'tsconfig.model.json', '--noEmit', '--incremental', 'false', '--diagnostics'],
      { cwd: join(import.meta.dirname, '..'), encoding: 'utf8' },
    );
    const of = (name: string): number =>
      Number(new RegExp(`${name}:\\s+([\\d.]+)`).exec(said)?.[1] ?? Number.NaN);
    expect(of('Memory used')).toBeLessThan(1_500_000);
    expect(of('Total time')).toBeLessThan(15);
  }, 60_000);
});

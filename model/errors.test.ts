import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parseCsv } from '../src/engine/csv';
import { brazil } from './countries/brazil';
import { ecuador } from './countries/ecuador';
import { germany } from './countries/germany';
import { india } from './countries/india';
import { saudiArabia } from './countries/saudiArabia';
import { usa } from './countries/usa';
import { factsOf } from './pack';

const read = (folder: string) => {
  const root = join(import.meta.dirname, '..', 'data', folder);
  return readdirSync(root)
    .filter(name => name.endsWith('.csv'))
    .flatMap(name => parseCsv(readFileSync(join(root, name), 'utf8')));
};
const keyOf = ({ iso3, indicator, category }: Readonly<Record<string, string>>): string =>
  `${iso3!} ${category === '' ? indicator! : `${indicator!}:${category!}`}`;

describe('errors that publishers state', () => {
  const errors = read('errors');

  it('stand each beside a published number, inside their range, with a source from the register', () => {
    const facts = new Map(read('facts').map(row => [keyOf(row), row]));
    const sources = new Set(read('sources').map(row => row.source_id));
    const wrong = errors.filter(row => {
      const fact = facts.get(keyOf(row));
      const value = Number(fact?.value);
      return (
        fact === undefined ||
        fact.quality === 'estimated' ||
        !(Number(row.low) <= value && value <= Number(row.high)) ||
        !sources.has(row.source_id) ||
        row.locator === ''
      );
    });
    expect(wrong.map(keyOf)).toEqual([]);
    expect(new Set(errors.map(keyOf)).size).toBe(errors.length);
  });

  it('are all in the countries of model/, and nowhere else', () => {
    for (const country of [brazil, ecuador, germany, india, saudiArabia, usa]) {
      const own = [...factsOf(country)].flatMap(([key, { error }]) =>
        error ? [[`${country.code} ${key}`, error.said] as const] : [],
      );
      const wanted = errors
        .filter(row => row.iso3 === country.code)
        .map(row => [
          keyOf(row),
          { low: Number(row.low), high: Number(row.high), covers: Number(row.covers) },
        ]);
      expect(Object.fromEntries(own), country.name).toEqual(Object.fromEntries(wanted));
    }
  });
});

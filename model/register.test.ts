import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parseCsv } from '../src/engine/csv';
import { listOf } from '../src/engine/files';
import * as methods from './methods';
import * as sources from './sources';

const COMPARE = process.env.WORLD === 'check';
const ROOT = join(import.meta.dirname, '../data');
const read = (folder: string) =>
  readdirSync(join(ROOT, folder))
    .filter(name => name.endsWith('.csv'))
    .flatMap(name => parseCsv(readFileSync(join(ROOT, folder, name), 'utf8')));
const parts = (text = '') =>
  text
    .split('|')
    .map(one => one.trim())
    .filter(one => one !== '');
const byId = <T extends { readonly id: string }>(all: readonly T[]) =>
  // One source may stand in the tables of two topics, with the same words.
  [...new Map(all.map(one => [one.id, one])).values()].sort((a, b) => (a.id < b.id ? -1 : 1));

describe('sources and methods in model/', () => {
  it('each have a name of their own', () => {
    for (const all of [Object.values(sources), Object.values(methods)]) {
      expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
    }
  });

  it.runIf(COMPARE)('say of a source all that the tables say', () => {
    const told = Object.values(sources).map(
      ({ id, title, publisher, url, read: day, licence }) => ({
        ...{ id, title, publisher, url, day, licence },
      }),
    );
    const tables = read('sources').map(row => ({
      ...{ id: row.source_id!, title: row.title, publisher: row.publisher, url: row.url },
      ...{ day: row.accessed, licence: row.licence },
    }));
    expect(byId(told)).toEqual(byId(tables));
  });

  it.runIf(COMPARE)('say of a method all that the tables say, its maths too', () => {
    const maths = new Map(read('formulas').map(row => [row.method_id, row]));
    const tables = read('methods').map(row => {
      const own = maths.get(row.method_id);
      return {
        ...{ id: row.method_id!, title: row.title, explanation: row.explanation },
        ...{ formula: row.formula, inputs: listOf(row.inputs) },
        ...(own && {
          maths: {
            tex: own.formula_tex,
            where: parts(own.where),
            ...(own.numbers_tex && {
              numbers: { tex: own.numbers_tex, from: parts(own.values) },
            }),
          },
        }),
      };
    });
    expect(byId(Object.values(methods))).toEqual(byId(tables));
  });
});

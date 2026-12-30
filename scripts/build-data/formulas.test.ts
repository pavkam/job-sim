import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { readTable } from './data.ts';
import { mathOf, wordsOf } from './formulas.ts';

const root = join(import.meta.dirname, '../../data');
const allMethods = readTable(root, 'methods');
const formulas = new Map(
  readTable(root, 'formulas').map(({ cells }) => [cells.method_id ?? '', cells]),
);
const tex = new Map([...formulas].map(([id, cells]) => [id, cells.formula_tex ?? '']));

/** Names in a plain formula such as benefit_coverage, but not subscripts such as value_i or sum_c. */
const namesOf = (formula: string) =>
  (formula.match(/\b[a-z][a-z0-9]*(?:_[a-z0-9]+)+\b/g) ?? []).filter(
    name => !/_[a-z]$/.test(name) && !name.startsWith('sum_'),
  );

describe('formulas as maths', () => {
  const methods = allMethods.filter(({ cells }) => (cells.formula ?? '') !== '');

  it('are read from every file of data/methods', () => {
    expect(methods.length).toBeGreaterThan(100);
    expect(readdirSync(join(root, 'methods')).length).toBeGreaterThan(10);
  });

  // A merge that keeps both sides once put 133 old copies back beside the rewritten ones, and the last one won.
  it.each(['methods', 'formulas'] as const)('stand only once in %s', table => {
    const ids = readTable(root, table).map(({ cells }) => cells.method_id);
    expect(ids.filter((id, at) => ids.indexOf(id) !== at)).toEqual([]);
  });

  it('exist for every method with a formula, and for no other', () => {
    const ids = new Set(allMethods.map(({ cells }) => cells.method_id));
    expect(
      methods
        .filter(({ cells }) => !tex.get(cells.method_id ?? ''))
        .map(({ cells }) => cells.method_id),
    ).toEqual([]);
    expect([...tex.keys()].filter(id => !ids.has(id))).toEqual([]);
  });

  it('convert without an error and name the same quantities as the plain formula', () => {
    const wrong: string[] = [];
    for (const { cells } of methods) {
      const id = cells.method_id ?? '';
      const own = tex.get(id) ?? '';
      try {
        expect(mathOf(own)[0]).toBe('math');
      } catch (error) {
        wrong.push(`${id}: ${String(error).slice(0, 120)}`);
        continue;
      }
      // A symbol such as s_g names its quantity in the "where" list.
      const words = `${wordsOf(own)} ${formulas.get(id)?.where ?? ''}`.toLowerCase();
      for (const name of new Set(namesOf(cells.formula ?? ''))) {
        if (!words.includes(name.replaceAll('_', ' ')) && !words.includes(name)) {
          wrong.push(`${id}: the maths doesn't name ${name}`);
        }
      }
    }
    expect(wrong).toEqual([]);
  }, 60_000);

  it('keep their file in the agreed columns', () => {
    const header = readFileSync(join(root, 'formulas/methods.csv'), 'utf8').split('\n')[0];
    expect(header).toBe('method_id,formula_tex,where,numbers_tex,values');
  });
});

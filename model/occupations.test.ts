/** Two occupations with exactly the same share may be one figure given to both by mistake, and parts never exceed their whole. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { rowsBy } from '../scripts/build-data/check';
import { parseCsv } from '../src/engine/csv';
import { tablesOfModel } from './rows';

const shares = tablesOfModel().facts.filter(
  ({ cells }) => cells.indicator === 'employment_by_occupation' && cells.category !== '',
);

/** Read against their raw source on 2026-12-29 and found to be coincidences. */
const COINCIDENCES: Readonly<Record<string, string>> = {
  'DOM ict_pro ict_tech':
    'ILO survey table EMP_TEMP_SEX_OC2_NB_A, 2025: ISCO 25 = 18.647 thousand, ISCO 35 = 18.649 thousand, equal to six decimals.',
  'BDI callcentre fastfood':
    'fast_food 0.000709 x US share 0.292 and clerks_cust 0.000368 x US share 0.5625 both give 0.000207: other parents, other factors.',
};

it('no two occupations have the same share from the same source and method, unless we know why', () => {
  const alike = rowsBy(
    shares.filter(({ cells }) => Number(cells.value) > 0),
    ({ cells }) => `${cells.iso3!} ${cells.value!}`,
  );
  const open = [...alike.values()]
    .map(rows => rows.map(({ cells }) => cells))
    .filter(rows => {
      const ways = rows.map(row => `${row.source_id!} ${row.method_id!}`);
      return new Set(ways).size < ways.length;
    })
    .filter(rows => !rows.every(({ note }) => /by coincidence|were scaled by/.test(note ?? '')))
    .map(rows => [rows[0]!.iso3, ...rows.map(({ category }) => category!).sort()].join(' '))
    .filter(pair => !(pair in COINCIDENCES));
  expect(shares.length).toBeGreaterThan(5000);
  expect(open).toEqual([]);
});

it('the parts of an occupation never add up to more than the whole', () => {
  const list = parseCsv(
    readFileSync(join(import.meta.dirname, '../data/taxonomy/occupations.csv'), 'utf8'),
  );
  const parentOf = new Map(list.filter(({ parent }) => parent).map(row => [row.id!, row.parent!]));
  const own = new Map(
    shares.map(({ cells }) => [`${cells.iso3!} ${cells.category!}`, Number(cells.value)]),
  );
  const parts = new Map<string, number>();
  for (const { cells } of shares) {
    const { iso3, category, value } = cells;
    const parent = parentOf.get(category!);
    if (parent !== undefined) {
      const key = `${iso3!} ${parent}`;
      parts.set(key, (parts.get(key) ?? 0) + Number(value));
    }
  }
  const over = [...parts].filter(
    ([key, sum]) => (own.get(key) ?? 0) > 0 && sum > own.get(key)! * 1.001,
  );
  expect(parts.size).toBeGreaterThan(100);
  expect(over).toEqual([]);
});

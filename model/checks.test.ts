import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { rowsBy } from '../scripts/build-data/check';
import { isOwnCheck } from '../scripts/build-data/entered';
import { parseCsv } from '../src/engine/csv';
import * as countries from './countries';
import { check, checksIn, every } from './kit/check';
import type { Country, OnlyOnMap, World } from './kit/country';
import { checksOf, factsOf } from './pack';
import * as places from './places';
import { wholeWorld } from './world';

const COMPARE = process.env.WORLD === 'check';
const ALL_OF_THEM = 240_000;
const ROOT = join(import.meta.dirname, '../data');
const ALL: readonly (Country | OnlyOnMap | World)[] = [
  ...Object.values(countries),
  ...Object.values(places),
  wholeWorld,
];
const read = (folder: string) =>
  readdirSync(join(ROOT, folder))
    .filter(name => name.endsWith('.csv'))
    .flatMap(name =>
      parseCsv(readFileSync(join(ROOT, folder, name), 'utf8')).map(cells => ({
        at: `${folder}/${name}`,
        cells,
      })),
    );

describe('the checks of model/', () => {
  it.runIf(COMPARE)(
    'are those of the tables, word for word, for every number',
    () => {
      const titles = new Map(read('sources').map(({ cells }) => [cells.source_id!, cells.title!]));
      const facts = rowsBy(read('facts'), ({ cells }) => cells.iso3!);
      const looks = rowsBy(read('checks'), ({ cells }) => cells.iso3!);
      const number = (text: string | undefined) =>
        text === undefined || text === '' ? undefined : Number(text);
      let compared = 0;
      for (const place of ALL) {
        const there = factsOf(place);
        const byNumber = rowsBy(
          looks.get(place.code) ?? [],
          ({ cells }) => `${cells.indicator!}:${cells.category!}`,
        );
        const tables: Record<string, string[]> = {};
        for (const row of facts.get(place.code) ?? []) {
          const { indicator, category } = row.cells;
          const key = category === '' ? indicator! : `${indicator!}:${category!}`;
          if (!there.has(key)) {
            continue;
          }
          const ids = new Set([`${indicator!}:${category!}`, `${indicator!}:`]);
          const own = [...ids].flatMap(id => byNumber.get(id) ?? []);
          if (own.length > 0) {
            tables[key] = own
              .map(one =>
                JSON.stringify([
                  one.cells.check,
                  one.cells.result,
                  one.cells.checked_by,
                  one.cells.checked_on,
                  one.cells.note,
                  isOwnCheck(row, one),
                  titles.get(one.cells.second_source_id!),
                  number(one.cells.second_value),
                  number(one.cells.difference_pct),
                  number(one.cells.second_year),
                  number(one.cells.compared_value),
                ]),
              )
              .sort();
            compared += own.length;
          }
        }
        const told = Object.fromEntries(
          [...checksOf(place)]
            .filter(([, own]) => own.length > 0)
            .map(([key, own]) => [
              key,
              own
                .map(one =>
                  JSON.stringify([
                    one.check,
                    one.result,
                    one.by,
                    one.on,
                    one.note,
                    one.own ?? false,
                    one.source?.title,
                    one.value,
                    one.off,
                    one.year,
                    one.compared,
                  ]),
                )
                .sort(),
            ]),
        );
        expect(told, place.name).toEqual(tables);
      }
      expect(compared).toBeGreaterThan(300_000);
    },
    ALL_OF_THEM,
  );

  it('stand by a number that is there', { timeout: ALL_OF_THEM }, () => {
    for (const place of ALL) {
      expect(() => checksOf(place), place.name).not.toThrow();
    }
  });

  it('do not cover a number that came later', () => {
    const range = [
      check('range', 'agrees', 'reviewer-1', '2026-12-29', 'Between 0 and 1').of({
        'BRA IND': every(2),
      }),
    ];
    expect(checksIn(range, 'IND', ['d1', 'd2']).get('d2')).toHaveLength(1);
    expect(() => checksIn(range, 'IND', ['d1', 'd2', 'd3'])).toThrow('now there are 3');
  });

  it('put their numbers into the words, and stop at a number that is gone', () => {
    const second = [
      check('second_source', 'agrees', 'reviewer-1', '2026-12-29', 'The table says {a}%').with(
        ['value', 'off', 'a'],
        { BRA: { d1: [0.31, 2.4, '31.0'] }, IND: [0.2, 0, 20] },
      ),
    ];
    expect(checksIn(second, 'BRA', ['d1']).get('d1')).toEqual([
      expect.objectContaining({ note: 'The table says 31.0%', value: 0.31, off: 2.4 }),
    ]);
    expect(checksIn(second, 'IND', ['whole']).get('whole')).toHaveLength(1);
    expect(() => checksIn(second, 'BRA', ['d2'])).toThrow('no such number');
  });
});

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { isOwnCheck } from '../scripts/build-data/entered';
import { INDICATORS } from '../src/contract';
import { parseCsv } from '../src/engine/csv';
import { listOf, toEffect } from '../src/engine/files';
import { EFFECTS, OWN_RULES, spans, ties } from './effects';
import { checksIn } from './kit/check';
import { effect } from './kit/effect';
import { past } from './kit/past';
import type { Source } from './kit/number';
import { PAST } from './past';
import * as sources from './sources';

const COMPARE = process.env.WORLD === 'check';
const ROOT = join(import.meta.dirname, '../data');
const read = (folder: string) =>
  readdirSync(join(ROOT, folder))
    .filter(name => name.endsWith('.csv'))
    .flatMap(name =>
      parseCsv(readFileSync(join(ROOT, folder, name), 'utf8')).map(cells => ({
        at: `${folder}/${name}`,
        cells,
      })),
    );
const ids = (from: readonly Source[]) => from.map(({ id }) => id);
const number = (text: string | undefined) =>
  text === undefined || text === '' ? undefined : Number(text);
/** Lists in the same order, whatever their files were. */
const sorted = (rows: readonly unknown[]) => rows.map(row => JSON.stringify(row)).sort();

describe('what studies found, in model/', () => {
  it.runIf(COMPARE)('is what the tables say, word for word', () => {
    const byId = (a: { readonly id: string }, b: { readonly id: string }) =>
      a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
    const told = EFFECTS.map(one => ({ ...one, sources: ids(one.sources) }));
    const tables = read('effects').map(({ cells }) => ({
      ...toEffect(cells),
      ...(cells.cohort && { cohort: cells.cohort }),
    }));
    expect(told.sort(byId)).toEqual(tables.sort(byId));
  });

  it.runIf(COMPARE)('is drawn together as the tables say', () => {
    const told = ties.flatMap(one =>
      one.members.map(([of, appliesTo, direction]) => [
        ...[one.tie, of, appliesTo, direction, one.loading, one.low, one.high],
        ...[one.basis, one.reason, ids(one.sources)],
      ]),
    );
    const tables = read('ties').map(({ cells }) => [
      ...[cells.tie_id, cells.effect_id, cells.applies_to, Number(cells.direction)],
      ...[Number(cells.rho), Number(cells.rho_low), Number(cells.rho_high)],
      ...[cells.basis, cells.reason, listOf(cells.source_ids)],
    ]);
    expect(sorted(told)).toEqual(sorted(tables));
  });

  it.runIf(COMPARE)('has the spans of the tables', () => {
    const told = spans.map(one => [
      ...[one.effect, one.input, one.low, one.high, one.unit, one.at, one.note, ids(one.sources)],
    ]);
    const tables = read('spans').map(({ cells }) => [
      ...[cells.effect_id, cells.input, number(cells.low), number(cells.high), cells.unit],
      ...[cells.locator, cells.note, listOf(cells.source_ids)],
    ]);
    expect(sorted(told)).toEqual(sorted(tables));
  });

  it('ties and spans only effects that are there', () => {
    const there = new Set(EFFECTS.map(({ id }) => id));
    const used = [
      ...ties.flatMap(({ members }) => members.map(([of]) => of)),
      ...spans.map(one => one.effect),
    ];
    expect(used.filter(id => !there.has(id))).toEqual([]);
  });

  it('names only sources of model/', () => {
    const known = new Set<Source>(Object.values(sources));
    const named = [...EFFECTS, ...ties, ...spans].flatMap(one => one.sources);
    expect(named.filter(one => !known.has(one))).toEqual([]);
  });

  it('keeps the middle between the low and the high', () => {
    const [own] = OWN_RULES;
    expect(() => effect({ ...own!, low: 0.1, default: 0.4, high: 0.3 })).toThrow('lies outside');
    // A fall is at its strongest where the number is lowest.
    expect(effect({ ...own!, low: -0.1, default: -0.2, high: -0.3 }).high).toBe(-0.3);
  });
});

describe('past crises in model/', () => {
  it.runIf(COMPARE)('are those of the tables, word for word', () => {
    const told = Object.entries(PAST).flatMap(([indicator, own]) =>
      own.numbers.map(one => [
        ...[one.country, indicator, one.category, one.year, one.value, one.quality],
        ...[one.source.id, one.at, one.method?.id ?? '', one.note],
        one.unit ?? INDICATORS.find(({ id }) => id === indicator)?.unit,
      ]),
    );
    const tables = read('episodes').map(({ cells }) => [
      ...[cells.iso3, cells.indicator, cells.category, Number(cells.year), Number(cells.value)],
      ...[cells.quality, cells.source_id, cells.locator, cells.method_id, cells.note],
      cells.unit,
    ]);
    expect(told.length).toBeGreaterThan(2000);
    expect(sorted(told)).toEqual(sorted(tables));
  });

  it.runIf(COMPARE)('have the checks of the tables', () => {
    const cellOf = ({ year, category }: Readonly<Record<string, string>>) =>
      category === '' ? year! : `${year!}.${category!.replaceAll('|', '.')}`;
    const key = (cells: Readonly<Record<string, string>>) =>
      [cells.iso3, cells.indicator, cellOf(cells)].join(' ');
    const rows = new Map(read('episodes').map(row => [key(row.cells), row]));
    const tables = read('episodes/checks').map(row => [
      ...[key(row.cells), row.cells.check, row.cells.result, row.cells.checked_by],
      ...[row.cells.checked_on, row.cells.note, isOwnCheck(rows.get(key(row.cells))!, row)],
      ...[row.cells.second_source_id, number(row.cells.second_value)],
      ...[number(row.cells.difference_pct), number(row.cells.second_year)],
    ]);
    const told = Object.entries(PAST).flatMap(([indicator, own]) =>
      [...new Set(own.numbers.map(({ country }) => country))].flatMap(country => {
        const cells = own.numbers
          .filter(one => one.country === country)
          .map(one => cellOf({ year: String(one.year), category: one.category }));
        return [...checksIn(own.checks, country, cells)].flatMap(([cell, looks]) =>
          looks.map(one => [
            ...[[country, indicator, cell].join(' '), one.check, one.result, one.by, one.on],
            ...[one.note, one.own ?? false, one.source?.id ?? '', one.value, one.off, one.year],
          ]),
        );
      }),
    );
    expect(told.length).toBeGreaterThan(2000);
    expect(sorted(told)).toEqual(sorted(tables));
  });

  it('put the country, the year and their own numbers into the words', () => {
    const [source] = Object.values(sources);
    const [one] = past('measured', source!, 'Table 3, {code}, {year}, line {a}', {
      note: 'Read as {b}',
    }).with(['a', 'b'], { ESP: { '2009.y1': [0.18, 12, '18.0'] } });
    expect(one).toMatchObject({
      ...{ country: 'ESP', year: 2009, category: 'y1', value: 0.18 },
      ...{ at: 'Table 3, ESP, 2009, line 12', note: 'Read as 18.0' },
    });
  });
});

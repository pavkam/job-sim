/** A gap filled with the median of similar countries follows from the figures that stand here for those countries today. */
import { expect, test } from 'vitest';
import { readTable } from '../scripts/data/lib/csv.mjs';
import { donors, median } from '../scripts/data/lib/fill.mjs';
import { fillMedian, highestOfSimilar } from './methods';
import { tablesOfModel } from './rows';
import { oecdTiva } from './sources';

/** Numbers of this method that are more than the bare median, and why. */
const MORE: Readonly<Record<string, string>> = {
  income_source_by_band:
    'the medians of all sources of a band are scaled, so that they add up to 1',
  tax_by_type: 'the median is of each tax in all taxes, times the taxes of the country',
  consumption_import_share: 'only from countries with a FIGARO table',
  sector_value_added: 'only from countries whose accounts tell this kind of business apart',
};
/**
 * Only from countries in these tables. Trade records were taken where the ground earns much, so those countries say nothing about
 * what is usual elsewhere.
 */
const ONLY: Readonly<Record<string, string>> = { 'sector_export_share mining': oecdTiva.id };
/** A little out of date: five of the countries they were made from have trade records by now. */
const OLD = new Set(['sector_export_share mining']);
const FROM_OTHERS = new Set([fillMedian.id, highestOfSimilar.id]);
/** A few were scaled a little afterwards, such as shares that have to add up to 1. */
const NEAR = 0.02;
/** Shares are written with four decimals. */
const ROUNDED = 0.00006;

const facts = tablesOfModel().facts.map(({ cells }) => cells);
const places = new Map(
  readTable('data/taxonomy/countries.csv').map(({ iso3, region, income_level: income }) => [
    iso3!,
    { region: region!, income: income! },
  ]),
);
const kinds = new Map<string, typeof facts>();
for (const row of facts) {
  const kind = `${row.indicator!} ${row.category!}`.trim();
  kinds.set(kind, [...(kinds.get(kind) ?? []), row]);
}

const off = [...kinds].flatMap(([kind, rows]) => {
  // A figure from similar countries never makes another one. What we worked out from a country's own sources does.
  const own = new Map(
    rows
      .filter(
        row =>
          row.source_id !== 'ours_fill' &&
          !FROM_OTHERS.has(row.method_id!) &&
          (ONLY[kind] ?? row.source_id) === row.source_id,
      )
      .map(row => [row.iso3!, Number(row.value)]),
  );
  return rows
    .filter(row => row.method_id === fillMedian.id && !((row.indicator ?? '') in MORE))
    .flatMap(({ iso3, value }) => {
      const { d, label } = donors(iso3!, own, places);
      const is = Number(value);
      const again = median(d.map(({ v }) => v)) ?? NaN;
      return Math.abs(is - again) <= Math.max(ROUNDED, NEAR * Math.abs(is))
        ? []
        : [{ kind, words: `${iso3!} ${kind}: ${is}, but ${again} from ${d.length} of ${label}` }];
    });
});

test('every filled gap is the median of the countries that it names', () => {
  expect(off.filter(({ kind }) => !OLD.has(kind)).map(({ words }) => words)).toEqual([]);
});

test('what is listed as out of date still is', () => {
  expect([...OLD].filter(kind => !off.some(one => one.kind === kind))).toEqual([]);
});

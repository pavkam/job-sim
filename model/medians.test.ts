/** A gap filled with the median of similar countries follows from the figures that stand here for those countries today. */
import { surveyFills } from './kit/surveyFills';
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
const FROM_OTHERS = new Set([fillMedian.id, highestOfSimilar.id]);
/** A few were scaled a little afterwards, such as shares that have to add up to 1. */
const NEAR = 0.02;
/** Shares are written with four decimals. */
const ROUNDED = 0.00006;

const records = tablesOfModel().facts;
const facts = records.map(({ cells }) => cells);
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
        : [`${iso3!} ${kind}: ${is}, but ${again} from ${d.length} of ${label}`];
    });
});

test('every filled gap is the median of the countries that it names', () => {
  expect(off).toEqual([]);
});

test('spending by income and jobs by industry come from the surveys named, allowing only for the published rounding', () => {
  const saved = new Map(
    records.filter(r => r.working?.[0]?.countries).map(r => [r.cells, r.working?.[0]]),
  );
  const count = new Map<string, number>();
  const wrong: string[] = [];
  for (const { row, countries, value, low, high } of surveyFills(facts)) {
    const said = Number(row.value);
    const named = Number(row.locator?.match(/(\d+) (?:surveyed|measured) countries/i)?.[1]);
    count.set(row.indicator!, 1 + (count.get(row.indicator!) ?? 0));
    const step = saved.get(row);
    if (
      step?.countries?.join() !== countries.join() ||
      Number(step?.value) !== Number(value.toPrecision(8)) ||
      named !== countries.length ||
      !(said >= low && said <= high)
    ) {
      wrong.push(
        [row.iso3, row.indicator, row.category, said, 'against', value, 'from', ...countries].join(
          ' ',
        ),
      );
    }
  }
  expect(wrong.slice(0, 20)).toEqual([]);
  expect(Object.fromEntries(count)).toEqual({
    spending_ratio_by_band: 41440,
    spending_share_by_band: 16060,
    group_by_sector: 19080,
  });
});

test('every median gives its donors and actual arithmetic, including two middle inputs for even counts', () => {
  let checked = 0;
  const wrong: string[] = [];
  for (const { cells, working } of records) {
    if (cells.method_id !== fillMedian.id) {
      continue;
    }
    const at = cells.locator ?? '';
    const pool = at.split('. ').at(-1)?.split(', ') ?? [];
    const count = Number(/^Median of (\d+)/.exec(at)?.[1]);
    const math = working?.[0]?.numbers ?? '';
    if (
      !count ||
      pool.length !== count ||
      new Set(pool).size !== count ||
      pool.includes(cells.iso3!) ||
      pool.includes('WLD') ||
      (math.match(/[A-Z]{3} /g) ?? []).length !== (count % 2 === 0 ? 2 : 1) ||
      Number(working?.at(-1)?.value) !== Number(cells.value)
    ) {
      wrong.push([cells.iso3, cells.indicator, cells.category, at, math].join(' '));
    }
    checked++;
  }
  expect(checked).toBeGreaterThan(0);
  expect(wrong.slice(0, 5)).toEqual([]);
});

test('each tax is a share of the total here, from ratios to the donors’ own totals', () => {
  const totals = new Map(
    facts.filter(f => f.indicator === 'tax_revenue').map(row => [row.iso3!, Number(row.value)]),
  );
  const projected = new Map<string, Map<string, number>>();
  const forCountry = new Map<string, Map<string, number>>();
  for (const [kind, rows] of kinds) {
    if (!kind.startsWith('tax_by_type ')) {
      continue;
    }
    const base = new Map(
      rows
        .filter(r => r.method_id !== fillMedian.id && r.source_id !== 'ours_fill')
        .map(r => [r.iso3!, Number(r.value) / totals.get(r.iso3!)!]),
    );
    for (const row of rows.filter(r => r.method_id === fillMedian.id)) {
      const iso = row.iso3!;
      const byType = projected.get(iso) ?? new Map<string, number>();
      const actual = forCountry.get(iso) ?? new Map<string, number>();
      byType.set(kind, median(donors(iso, base, places).d.map(x => x.v))!);
      actual.set(kind, Number(row.value));
      projected.set(iso, byType);
      forCountry.set(iso, actual);
    }
  }
  expect(projected.size).toBeGreaterThan(0);
  for (const [iso, byType] of projected) {
    const sum = [...byType.values()].reduce((s, n) => s + n, 0);
    for (const [kind, ratio] of byType) {
      expect(forCountry.get(iso)?.get(kind), iso + ' ' + kind).toBe(
        Number(((ratio / sum) * totals.get(iso)!).toPrecision(6)),
      );
    }
  }
});

test('the medians for all industries together add to the normal total of value added', () => {
  const own = new Map<string, number>();
  const filled = new Map<string, number>();
  for (const row of facts) {
    if (row.indicator !== 'sector_value_added' || row.iso3 === 'WLD') {
      continue;
    }
    const table = row.method_id === fillMedian.id ? filled : own;
    table.set(row.iso3!, (table.get(row.iso3!) ?? 0) + Number(row.value));
  }
  const expected = median([...own.values()])!;
  // The trade and UN series are added after the similar-country calculation. They cannot change its donor list.
  const sourceTables = new Set(['oecd_nasu', 'oecd_namain10', 'eurostat_nama']);
  for (const [name, rows] of kinds) {
    if (!name.startsWith('sector_value_added ')) {
      continue;
    }
    const observed = new Map(
      rows
        .filter(
          r => sourceTables.has(r.source_id!) && r.quality !== 'estimated' && Number(r.value) > 0,
        )
        .map(r => [r.iso3!, Number(r.value)]),
    );
    for (const row of rows.filter(r => r.method_id === fillMedian.id)) {
      const peers = donors(row.iso3!, observed, places)
        .d.map(x => x.c)
        .sort();
      expect(row.locator!.split('. ').at(-1)?.split(', '), name).toEqual(peers);
    }
  }
  expect(filled.size).toBeGreaterThan(0);
  for (const [iso, value] of filled) {
    if (!own.has(iso)) {
      expect(value, iso).toBeCloseTo(expected, 4);
    }
  }
});

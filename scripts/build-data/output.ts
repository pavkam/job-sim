/** Writes what the app loads (public/data) and a database to ask questions of (data/build/job-shock.sqlite). */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { SUMMARY_INDICATORS } from '../../src/contract/country.ts';
import { INDICATORS } from '../../src/contract/indicators.ts';
import type {
  AllCountriesFile,
  CountryFile,
  LibraryFile,
  PackedCheck,
  PackedCountry,
  PackedEpisode,
  PackedFact,
  PackedRecord,
} from '../../src/engine/files.ts';
import { ALL_COUNTRIES, listOf, toEffect } from '../../src/engine/files.ts';
import { episodeId, factId, wholeId } from './check.ts';
import { coverageOf } from './coverage.ts';
import { isOwnCheck } from './entered.ts';
import { noticesOf, sourcesOf } from './sources.ts';
import { OPTIONAL, TABLES, type Data, type Row, type TableId } from './data.ts';
import { equationsOf, spokenOf } from './equations.ts';
import { mathOf, whereOf } from './formulas.ts';

type Cells = Row['cells'];
const text = (cells: Cells, column: string): string => cells[column] ?? '';
const keyOf = (cells: Cells): string =>
  text(cells, 'category') === ''
    ? text(cells, 'indicator')
    : `${text(cells, 'indicator')}:${text(cells, 'category')}`;

/** The World Bank's surveys count income in some countries and spending in others. The locator says which. */
const countsSpending = (cells: Cells) =>
  ['gini', 'income_share_by_band'].includes(text(cells, 'indicator')) &&
  text(cells, 'locator').includes('welfare_type=consumption');

/** A published count that we made smaller, see scripts/data/labour_detail_counts.mjs. */
const isLowered = (cells: Cells) => text(cells, 'method_id') === 'm_detail_published_lowered';

function packCheck(check: Row, record: Row): PackedCheck {
  const { cells } = check;
  const second = text(cells, 'second_value');
  const difference = text(cells, 'difference_pct');
  const year = text(cells, 'second_year');
  const compared = text(cells, 'compared_value');
  return {
    check: text(cells, 'check') as PackedCheck['check'],
    result: text(cells, 'result') as PackedCheck['result'],
    ...(text(cells, 'second_source_id') === '' ? {} : { source: text(cells, 'second_source_id') }),
    ...(second === '' ? {} : { value: Number(second) }),
    ...(year === '' ? {} : { secondYear: Number(year) }),
    ...(compared === '' ? {} : { comparedValue: Number(compared) }),
    ...(difference === '' ? {} : { differencePct: Number(difference) }),
    ...(isOwnCheck(record, check) && { own: true }),
    by: text(cells, 'checked_by'),
    on: text(cells, 'checked_on'),
    note: text(cells, 'note'),
  };
}

/** Library licences and the font's are read from `root`. */
export function writeApp(data: Data, folder: string, root: string): void {
  rmSync(folder, { recursive: true, force: true });
  const save = (path: string, content: unknown): void => {
    const full = join(folder, path);
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, JSON.stringify(content));
  };
  const checks = new Map<string, Row[]>();
  const facts = new Set(data.tables.facts.map(factId));
  for (const row of data.tables.checks) {
    const known = facts.has(factId(row)) ? factId(row) : wholeId(row);
    const list = checks.get(known) ?? [];
    checks.set(known, list);
    list.push(row);
  }
  const episodeChecks = new Map<string, Row[]>();
  for (const row of data.tables.episode_checks) {
    episodeChecks.set(episodeId(row), [...(episodeChecks.get(episodeId(row)) ?? []), row]);
  }

  const packed = new Map<string, Record<string, PackedFact>>();
  const records = new Map<string, Record<string, PackedRecord>>();
  for (const row of data.tables.facts) {
    const { cells } = row;
    const iso3 = text(cells, 'iso3');
    const own = packed.get(iso3) ?? {};
    packed.set(iso3, own);
    const fact: PackedFact = [
      Number(text(cells, 'value')),
      Number(text(cells, 'year')),
      text(cells, 'quality') as PackedFact[2],
    ];
    const counts = countsSpending(cells) ? 'spending' : isLowered(cells) ? 'lowered' : undefined;
    own[keyOf(cells)] = counts ? [fact[0], fact[1], fact[2], counts] : fact;
    const ownRecords = records.get(iso3) ?? {};
    records.set(iso3, ownRecords);
    ownRecords[keyOf(cells)] = {
      source: text(cells, 'source_id'),
      locator: text(cells, 'locator'),
      ...(text(cells, 'method_id') === '' ? {} : { method: text(cells, 'method_id') }),
      note: text(cells, 'note'),
      checks: [...new Set([factId(row), wholeId(row)])].flatMap(id =>
        (checks.get(id) ?? []).map(check => packCheck(check, row)),
      ),
    };
  }

  save('coverage.json', coverageOf(data));
  save('sources.json', sourcesOf(data, root));
  writeFileSync(join(folder, 'notices.txt'), noticesOf(root));

  const summary: readonly string[] = SUMMARY_INDICATORS;
  const list: PackedCountry[] = data.countries.map(({ cells }) => {
    const iso3 = text(cells, 'iso3');
    const own = Object.entries(packed.get(iso3) ?? {});
    const guessed = own.filter(([, [, , quality]]) => quality === 'estimated').length;
    const share = own.length === 0 ? 1 : guessed / own.length;
    return {
      iso3,
      name: text(cells, 'name'),
      region: text(cells, 'region'),
      incomeLevel: text(cells, 'income_level'),
      detail: share < 0.35 ? 'rich' : share < 0.7 ? 'standard' : 'filled',
      facts: Object.fromEntries(own.filter(([key]) => summary.includes(key.split(':')[0] ?? ''))),
    };
  });
  save('countries.json', list);
  for (const [iso3, own] of packed) {
    save(`country/${iso3}.json`, own satisfies CountryFile);
    save(`records/${iso3}.json`, records.get(iso3));
  }
  const able = [...packed].filter(([, own]) => 'workforce' in own);
  save(ALL_COUNTRIES, Object.fromEntries(able) satisfies AllCountriesFile);
  const byId = (rows: readonly Row[], column: string): Record<string, Cells> =>
    Object.fromEntries(rows.map(({ cells }) => [text(cells, column), cells]));
  const formulas = byId(data.tables.formulas, 'method_id');
  save('library.json', {
    sources: Object.fromEntries(
      Object.entries(byId(data.tables.sources, 'source_id')).map(([id, cells]) => [
        id,
        {
          id,
          title: text(cells, 'title'),
          publisher: text(cells, 'publisher'),
          url: text(cells, 'url'),
          accessed: text(cells, 'accessed'),
          licence: text(cells, 'licence'),
        },
      ]),
    ),
    methods: Object.fromEntries(
      Object.entries(byId(data.tables.methods, 'method_id')).map(([id, cells]) => {
        const tex = text(formulas[id] ?? {}, 'formula_tex');
        const inputs = listOf(text(cells, 'inputs'));
        return [
          id,
          {
            id,
            title: text(cells, 'title'),
            explanation: text(cells, 'explanation'),
            formula: text(cells, 'formula'),
            inputs,
            ...(tex && {
              formulaMath: mathOf(tex),
              where: whereOf(tex, text(formulas[id] ?? {}, 'where'), inputs),
            }),
          },
        ];
      }),
    ),
    equations: Object.fromEntries(
      equationsOf(readFileSync(join(root, 'docs/model/equations.md'), 'utf8')).map(
        ({ label, title, spoken, math, where }) => [
          label,
          {
            label,
            title,
            spoken,
            math,
            where: where.map(part => ({ ...part, name: spokenOf(part.name) })),
          },
        ],
      ),
    ),
  } satisfies LibraryFile);
  save(
    'episodes.json',
    data.tables.episodes
      .filter(({ cells }) => text(cells, 'category') === '')
      .map(row => ({ row, cells: row.cells }))
      .map(({ row, cells }) => ({
        iso3: text(cells, 'iso3'),
        indicator: text(cells, 'indicator'),
        year: Number(text(cells, 'year')),
        value: Number(text(cells, 'value')),
        quality: text(cells, 'quality') as PackedEpisode['quality'],
        source: text(cells, 'source_id'),
        locator: text(cells, 'locator'),
        ...(text(cells, 'method_id') === '' ? {} : { method: text(cells, 'method_id') }),
        note: text(cells, 'note'),
        checks: (episodeChecks.get(episodeId(row)) ?? []).map(check => packCheck(check, row)),
      })) satisfies PackedEpisode[],
  );
  save(
    'effects.json',
    data.tables.effects.map(({ cells }) => toEffect(cells)),
  );
}

const NUMBERS = [
  'value',
  'year',
  'second_value',
  'difference_pct',
  'second_year',
  'compared_value',
  'default',
  'low',
  'high',
  'lag_months',
];

export function writeDatabase(data: Data, path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  rmSync(path, { force: true });
  const database = new DatabaseSync(path);
  const fill = (table: string, columns: readonly string[], rows: readonly Row[]): void => {
    if (columns.length === 0) {
      return;
    }
    const names = columns.map(column => `"${column}"`);
    const types = columns.map(
      (column, k) => `${names[k] ?? ''} ${NUMBERS.includes(column) ? 'REAL' : 'TEXT'}`,
    );
    database.exec(`CREATE TABLE "${table}" (${types.join(', ')})`);
    const insert = database.prepare(
      `INSERT INTO "${table}" VALUES (${columns.map(() => '?').join(', ')})`,
    );
    for (const { cells } of rows) {
      const values = columns.map(column => {
        const value = text(cells, column);
        return value === '' ? null : NUMBERS.includes(column) ? Number(value) : value;
      });
      insert.run(...values);
    }
  };
  database.exec('BEGIN');
  for (const table of Object.keys(TABLES) as TableId[]) {
    fill(table, [...TABLES[table], ...(OPTIONAL[table] ?? [])], data.tables[table]);
  }
  for (const table of ['groups', 'occupations', 'sectors', 'countries'] as const) {
    fill(table, Object.keys(data[table][0]?.cells ?? {}), data[table]);
  }
  fill(
    'indicators',
    ['id', 'unit', 'by', 'topic', 'need', 'what'],
    INDICATORS.map(indicator => ({ at: 'indicators.ts', cells: { ...indicator } })),
  );
  database.exec('CREATE INDEX facts_by_place ON facts (iso3, indicator, category)');
  database.exec('CREATE INDEX checks_by_place ON checks (iso3, indicator, category)');
  database.exec('COMMIT');
  database.close();
}

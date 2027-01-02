/** Writes what the app loads (public/data) and a database to ask questions of (data/build/job-shock.sqlite). */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { detailOf, SUMMARY_INDICATORS } from '../../src/contract/country.ts';
import { INDICATORS } from '../../src/contract/indicators.ts';
import type {
  AllCountriesFile,
  CountryFile,
  LibraryFile,
  PackedCheck,
  PackedCountry,
  PackedEpisode,
  PackedKind,
  PackedFact,
  PackedRecord,
} from '../../src/engine/files.ts';
import type {
  FormulaPart,
  MethodRecord,
  NumberSource,
  PublishedRange,
} from '../../src/contract/provenance.ts';
import { WORLD } from '../../src/contract/ids.ts';
import { ALL_COUNTRIES, listOf, toEffect } from '../../src/engine/files.ts';
import { chooseDifferences } from '../../src/different/choose.ts';
import type { PackedTie } from '../../src/engine/ties.ts';
import { checkIds, episodeId, factId, outlivedAt, placeOf, rowsBy, wholeId } from './check.ts';
import type { Coverage } from './coverage.ts';
import { isOwnCheck } from './entered.ts';
import { noticesOf, sourcesOf } from './sources.ts';
import { OPTIONAL, TABLES, type Data, type Row, type TableId } from './data.ts';
import { equationsOf, spokenOf } from './equations.ts';
import { mathOf, texOfName, whereOf } from './formulas.ts';

type Cells = Row['cells'];

/** A symbol such as s_g or V_s is shown as maths in the "where" list; a name of words stays words. */
const withMath = (part: FormulaPart): FormulaPart => {
  const tex = texOfName(part.name);
  return tex === undefined ? part : { ...part, math: mathOf(tex, true) };
};

/** The second line with the numbers in, and where each of its numbers comes from. */
function numbersOf(cells: Cells): Pick<MethodRecord, 'numbersMath' | 'values'> {
  const tex = cells.numbers_tex ?? '';
  if (tex === '') {
    return {};
  }
  const values = (cells.values ?? '').split('|').map((part): NumberSource => {
    const [symbol = '', from = ''] = part.split('=').map(one => one.trim());
    const [a, b] = from.startsWith('sum:') ? from.slice(4).split('*') : [];
    return a !== undefined && b !== undefined ? { symbol, sum: [a, b] } : { symbol, key: from };
  });
  const wanted = [...tex.matchAll(/⟨([^⟩]+)⟩/g)].map(([, symbol]) => symbol!);
  const missing = wanted.filter(symbol => !values.some(one => one.symbol === symbol));
  if (missing.length > 0) {
    throw new Error(`model/methods.ts: no value for ${missing.join(', ')} in ${cells.method_id}`);
  }
  // The formula and the line with the numbers in one block, so that their equals signs stand under each other.
  const formula = cells.formula_tex ?? '';
  const at = formula.indexOf('=');
  const aligned = String.raw`\begin{aligned} ${formula.slice(0, at)} &= ${formula.slice(at + 1)} \\ &${tex} \end{aligned}`;
  return { numbersMath: mathOf(aligned), values };
}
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
  const seen = outlivedAt(check, Number(text(record.cells, 'value')), record.cells.year);
  return {
    check: text(cells, 'check') as PackedCheck['check'],
    result: text(cells, 'result') as PackedCheck['result'],
    ...(text(cells, 'second_source_id') === '' ? {} : { source: text(cells, 'second_source_id') }),
    ...(second === '' ? {} : { value: Number(second) }),
    ...(year === '' ? {} : { secondYear: Number(year) }),
    ...(compared === '' ? {} : { comparedValue: Number(compared) }),
    ...(difference === '' ? {} : { differencePct: Number(difference) }),
    ...(seen !== undefined && { seenValue: seen }),
    ...(seen !== undefined && cells.seen_year && { seenYear: Number(cells.seen_year) }),
    ...(isOwnCheck(record, check) && { own: true }),
    by: text(cells, 'checked_by'),
    on: text(cells, 'checked_on'),
    note: text(cells, 'note'),
  };
}

function packError(error: Row | undefined, record: Row): Pick<PackedRecord, 'error' | 'range'> {
  if (error === undefined) {
    return {};
  }
  const [low, high] = [Number(text(error.cells, 'low')), Number(text(error.cells, 'high'))];
  if (text(error.cells, 'covers') === '') {
    return { range: { low, high, why: text(error.cells, 'locator') } };
  }
  const source = text(error.cells, 'source_id');
  return {
    error: {
      low,
      high,
      covers: Number(text(error.cells, 'covers')) as PublishedRange['covers'],
      locator: text(error.cells, 'locator'),
      ...(source !== text(record.cells, 'source_id') && { source }),
    },
  };
}

/** Library licences and the font's are read from `root`. */
export function writeApp(data: Data, coverage: Coverage, folder: string, root: string): void {
  rmSync(folder, { recursive: true, force: true });
  const save = (path: string, content: unknown): void => {
    const full = join(folder, path);
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, JSON.stringify(content));
  };
  const episodeChecks = rowsBy(data.tables.episode_checks, episodeId);
  const checksOf = rowsBy(data.tables.checks, placeOf);
  const errors = new Map(data.tables.errors.map(row => [factId(row), row]));
  const packed = new Map<string, Record<string, PackedFact>>();
  for (const [iso3, rows] of rowsBy(data.tables.facts, placeOf)) {
    const ids = new Set(rows.map(factId));
    const checks = rowsBy(checksOf.get(iso3) ?? [], check => {
      const id = factId(check);
      return ids.has(id) ? id : wholeId(check);
    });
    const own: Record<string, PackedFact> = {};
    // The records are 200 MB in all, so those of one place are written before those of the next are made.
    const records: Record<string, PackedRecord> = {};
    for (const row of rows) {
      const { cells } = row;
      const key = keyOf(cells);
      const fact: PackedFact = [
        Number(text(cells, 'value')),
        Number(text(cells, 'year')),
        text(cells, 'quality') as PackedFact[2],
      ];
      const counts = countsSpending(cells) ? 'spending' : isLowered(cells) ? 'lowered' : undefined;
      own[key] = counts ? [fact[0], fact[1], fact[2], counts] : fact;
      records[key] = {
        ...(row.working && { working: row.working }),
        source: text(cells, 'source_id'),
        locator: text(cells, 'locator'),
        ...(text(cells, 'method_id') === '' ? {} : { method: text(cells, 'method_id') }),
        note: text(cells, 'note'),
        ...packError(errors.get(factId(row)), row),
        checks: checkIds(row).flatMap(id =>
          (checks.get(id) ?? []).map(check => packCheck(check, row)),
        ),
      };
    }
    packed.set(iso3, own);
    save(`country/${iso3}.json`, own satisfies CountryFile);
    save(`records/${iso3}.json`, records);
  }

  // A place on the map of which nobody publishes anything still has a page.
  for (const { cells } of data.countries) {
    const iso3 = text(cells, 'iso3');
    if (!packed.has(iso3)) {
      save(`country/${iso3}.json`, {} satisfies CountryFile);
      save(`records/${iso3}.json`, {});
    }
  }

  save('coverage.json', coverage);
  save('sources.json', sourcesOf(data, root));
  writeFileSync(join(folder, 'notices.txt'), noticesOf(root));

  const summary: readonly string[] = SUMMARY_INDICATORS;
  const list: PackedCountry[] = data.countries.map(({ cells }) => {
    const iso3 = text(cells, 'iso3');
    const own = Object.entries(packed.get(iso3) ?? {});
    const guessed = own.filter(([, [, , quality]]) => quality === 'estimated').length;
    return {
      iso3,
      name: text(cells, 'name'),
      region: text(cells, 'region'),
      incomeLevel: text(cells, 'income_level'),
      detail: detailOf(guessed, own.length),
      facts: Object.fromEntries(own.filter(([key]) => summary.includes(key.split(':')[0] ?? ''))),
    };
  });
  save('countries.json', list);
  const able = [...packed].filter(([, own]) => 'workforce' in own);
  save(ALL_COUNTRIES, Object.fromEntries(able) satisfies AllCountriesFile);
  const compared = list
    .filter(({ iso3 }) => iso3 !== WORLD && able.some(([one]) => one === iso3))
    .map(one => ({
      ...one,
      facts: Object.fromEntries(
        Object.entries(packed.get(one.iso3)!).map(([key, [value, year, quality, counts]]) => [
          key,
          { value, year, quality, ...(counts && { counts }) },
        ]),
      ),
    }));
  save('different.json', chooseDifferences(compared));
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
              where: whereOf(tex, text(formulas[id] ?? {}, 'where'), inputs).map(withMath),
            }),
            ...numbersOf(formulas[id] ?? {}),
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
  const kindsThen = new Set([
    'sector_value_added',
    'employment_by_sector',
    'construction_share_by_buyer',
  ]);
  save(
    'crisis-kinds.json',
    data.tables.episodes
      .filter(({ cells }) => kindsThen.has(text(cells, 'indicator')))
      .map(({ cells }) => ({
        iso3: text(cells, 'iso3'),
        indicator: text(cells, 'indicator') as PackedKind['indicator'],
        category: text(cells, 'category'),
        year: Number(text(cells, 'year')),
        value: Number(text(cells, 'value')),
        quality: text(cells, 'quality') as PackedKind['quality'],
      })) satisfies PackedKind[],
  );
  save(
    'effects.json',
    data.tables.effects.map(({ cells }) => toEffect(cells)),
  );
  save(
    'ties.json',
    data.tables.ties.map(({ cells }) => toTie(cells, data.tables.effects)),
  );
}

/** Reads a row of the ties. A tie of an effect that doesn't exist, or a loading outside its own range, stops the build. */
function toTie(cells: Readonly<Record<string, string>>, effects: readonly Row[]): PackedTie {
  const effect = text(cells, 'effect_id');
  if (!effects.some(row => row.cells.effect_id === effect)) {
    throw new Error(`model/effects/ties.ts: no effect ${effect}`);
  }
  const [loading, low, high] = ['rho', 'rho_low', 'rho_high'].map(column =>
    Number(text(cells, column)),
  );
  const direction = Number(text(cells, 'direction'));
  if (
    !(direction === 1 || direction === -1) ||
    !(0 <= low! && low! <= loading! && loading! <= high! && high! <= 1)
  ) {
    throw new Error(
      `model/effects/ties.ts: ${effect} needs direction 1 or -1 and 0 <= rho_low <= rho <= rho_high <= 1`,
    );
  }
  return {
    tie: text(cells, 'tie_id'),
    effect,
    direction,
    loading: loading!,
    low: low!,
    high: high!,
    basis: text(cells, 'basis'),
    reason: text(cells, 'reason'),
    sources: listOf(text(cells, 'source_ids')),
  };
}

const NUMBERS = [
  'value',
  'year',
  'second_value',
  'difference_pct',
  'second_year',
  'compared_value',
  'seen_value',
  'seen_year',
  'default',
  'low',
  'high',
  'lag_months',
  'covers',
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
    const isNumber = columns.map(column => NUMBERS.includes(column));
    for (const { cells } of rows) {
      const values = columns.map((column, k) => {
        const value = text(cells, column);
        return value === '' ? null : isNumber[k] ? Number(value) : value;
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

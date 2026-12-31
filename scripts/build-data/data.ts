/** The columns of each table of records, and the lists of data/taxonomy as they stand. check.ts judges them. */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseCsv } from '../../src/engine/csv.ts';

/** A row with the file and line it came from, so that a problem can be found. */
export interface Row {
  readonly at: string;
  readonly cells: Readonly<Record<string, string>>;
}

/** There are hundreds of thousands, so where each stands is put into words only when someone asks. */
class Read implements Row {
  readonly #path: string;
  readonly #record: number;
  readonly cells: Row['cells'];

  constructor(path: string, record: number, cells: Row['cells']) {
    this.#path = path;
    this.#record = record;
    this.cells = cells;
  }

  get at(): string {
    return `${this.#path}, record ${this.#record}`;
  }
}

export const TABLES = {
  facts: [
    'iso3',
    'indicator',
    'category',
    'value',
    'unit',
    'year',
    'source_id',
    'locator',
    'quality',
    'method_id',
    'note',
  ],
  episodes: [
    'iso3',
    'indicator',
    'category',
    'value',
    'unit',
    'year',
    'source_id',
    'locator',
    'quality',
    'method_id',
    'note',
  ],
  sources: ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'],
  methods: ['method_id', 'title', 'explanation', 'formula', 'inputs'],
  /** Each method's formula in TeX, see docs/engine/formulas.md. */
  formulas: ['method_id', 'formula_tex', 'where', 'numbers_tex', 'values'],
  checks: [
    'iso3',
    'indicator',
    'category',
    'check',
    'second_source_id',
    'second_value',
    'difference_pct',
    'result',
    'checked_by',
    'checked_on',
    'note',
  ],
  /** Checks of the episodes. They name the year, since an episode has a record for every year. */
  episode_checks: [
    'iso3',
    'indicator',
    'category',
    'year',
    'check',
    'second_source_id',
    'second_value',
    'difference_pct',
    'result',
    'checked_by',
    'checked_on',
    'note',
  ],
  /**
   * What publishers say themselves about how far off a fact may be: the ends, and how much of all cases lies between them. Beside an
   * estimate it is what we think: `covers` and `source_id` are empty, and `locator` says where the two ends come from.
   */
  errors: ['iso3', 'indicator', 'category', 'low', 'high', 'covers', 'source_id', 'locator'],
  effects: [
    'effect_id',
    'cause',
    'outcome',
    'form',
    'default',
    'low',
    'high',
    'unit',
    'lag_months',
    'applies_to',
    'source_ids',
    'locator',
    'confidence',
    'note',
  ],
  ties: [
    'tie_id',
    'effect_id',
    'applies_to',
    'direction',
    'rho',
    'rho_low',
    'rho_high',
    'basis',
    'reason',
    'source_ids',
  ],
} as const;
export type TableId = keyof typeof TABLES;
/** Columns that a row may leave out. */
export const OPTIONAL: Readonly<Partial<Record<TableId, readonly string[]>>> = {
  checks: ['second_year', 'compared_value', 'seen_value'],
  episode_checks: ['second_year', 'compared_value', 'seen_value'],
};
/** Effects set by the model itself, see docs/MODEL.md. */
const OWN_RULES = 'effects/model.';

export interface Data {
  readonly tables: Readonly<Record<TableId, readonly Row[]>>;
  readonly groups: readonly Row[];
  readonly occupations: readonly Row[];
  readonly sectors: readonly Row[];
  readonly countries: readonly Row[];
  /** Taxonomy codes by the name used in an indicator's `by`. */
  readonly codes: Readonly<Record<string, ReadonlySet<string>>>;
  /** Files whose columns are not the agreed ones. */
  readonly problems: readonly string[];
}

function readFile(
  root: string,
  path: string,
  columns: readonly string[],
  problems: string[],
): Row[] {
  const text = readFileSync(join(root, path), 'utf8');
  const rows = parseCsv(text).map((cells, k): Row => new Read(path, k + 1, cells));
  const found = Object.keys(rows[0]?.cells ?? {});
  const missing = rows.length === 0 ? [] : columns.filter(column => !found.includes(column));
  if (missing.length > 0) {
    problems.push(`${path}: missing columns ${missing.join(', ')}`);
  }
  return rows;
}

/** A rule of ours gives way as soon as a study gives an effect with the same ID. */
export function inForce(effects: readonly Row[]): Row[] {
  const sourced = new Set(
    effects
      .filter(({ at, cells }) => !at.startsWith(OWN_RULES) && cells.form !== 'note')
      .map(({ cells }) => cells.effect_id),
  );
  return effects.filter(
    ({ at, cells }) => !at.startsWith(OWN_RULES) || !sourced.has(cells.effect_id),
  );
}

/** The names of places, groups and kinds of work. */
export function readLists(root: string): Omit<Data, 'tables'> {
  const problems: string[] = [];
  const readTaxonomy = (name: string): Row[] =>
    existsSync(join(root, 'taxonomy', `${name}.csv`))
      ? readFile(root, `taxonomy/${name}.csv`, [], problems)
      : [];
  const first = (rows: readonly Row[]): Set<string> =>
    new Set(rows.map(({ cells }) => Object.values(cells)[0] ?? ''));

  const groups = readTaxonomy('groups');
  const occupations = readTaxonomy('occupations');
  const sectors = readTaxonomy('sectors');
  const countries = readTaxonomy('countries');
  return {
    groups,
    occupations,
    sectors,
    countries,
    codes: {
      group: first(groups),
      occupation: first(occupations),
      sector: first(sectors),
      isco08: first(readTaxonomy('isco08')),
      isic4: first(readTaxonomy('isic4')),
    },
    problems,
  };
}

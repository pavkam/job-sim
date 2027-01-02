/**
 * Who looked at a number after it was entered, and what came out. One check often covers thousands of numbers, so it is said once,
 * with the places and cells that it covers:
 *
 *   check('range', 'agrees', 'reviewer-1', '2026-12-29', 'Between 0 and 1').of({ 'BRA IND': every(10), USA: 'd1 d10' })
 *   check('second_source', 'agrees', 'reviewer-1', '2026-12-29', 'The OECD has {a}%', from.oecdTaxes)
 *     .with(['value', 'off', 'year', 'a'], { BRA: { d1: [0.31, 2.4, 2024, 31] } })
 */
import type { PackedCheck } from '../../src/engine/files';
import type { Source } from './number';

/** One check of one number. */
export interface Look {
  readonly check: PackedCheck['check'];
  readonly result: PackedCheck['result'];
  readonly by: string;
  readonly on: string;
  readonly note: string;
  /** Whoever entered the number did it, so it isn't a second pair of eyes. */
  readonly own?: true;
  readonly source?: Source;
  /** What the second source says. */
  readonly value?: number;
  /** How far apart the two are, in percent. */
  readonly off?: number;
  /** The year of the second value, where it isn't that of the number. */
  readonly year?: number;
  /** Our number that it was compared with, where that isn't the number itself. */
  readonly compared?: number;
  /** Our number when somebody looked, where it is another one now. The check doesn't hold any more. */
  readonly saw?: number;
  /** Year of the record seen, if a later import changed the year. */
  readonly sawYear?: number;
}

/**
 * All cells that a table had when somebody looked at it, and how many those were. A cell that comes later was not looked at, so
 * `cellsOf` then stops.
 */
export interface Every {
  readonly every: number;
}
export const every = (cells: number): Every => ({ every: cells });

type Told = string | number | null;
/** By country. The names of countries, and of cells, stand side by side: `'BRA IND': 'd1 d2'`. */
type Covered = Readonly<Record<string, string | Every>>;
/** A line for each cell of a country. A number without a table is its own line. */
type Lines = readonly Told[] | Readonly<Record<string, readonly Told[]>>;
type Rows = Readonly<Record<string, Lines>>;
const isLine = (lines: Lines): lines is readonly Told[] => Array.isArray(lines);
/** The name for a number that is no table, and for a check of a table as a whole. */
export const WHOLE = 'whole';

export interface Check {
  readonly look: Look;
  readonly covers: Covered;
  readonly columns: readonly string[];
  readonly rows: Rows;
}
const NUMBERS = new Set(['value', 'off', 'year', 'compared', 'saw', 'sawYear']);

interface Unplaced {
  /** The same words and numbers for every cell that it covers. */
  of(covers: Covered): Check;
  /** A line for each cell. A column that is no field of a check, such as `a`, goes into the note, where {a} stands. */
  with(columns: readonly string[], rows: Rows): Check;
  /** Whoever entered the numbers did this check. */
  own(): Unplaced;
}
export function check(
  kind: Look['check'],
  result: Look['result'],
  by: string,
  on: string,
  note: string,
  source?: Source,
): Unplaced {
  const make = (look: Look): Unplaced => ({
    of: covers => ({ look, covers, columns: [], rows: {} }),
    with: (columns, rows) => ({ look, covers: {}, columns, rows }),
    own: () => make({ ...look, own: true }),
  });
  return make({ check: kind, result, by, on, note, ...(source && { source }) });
}

function filled(look: Look, columns: readonly string[], row: readonly Told[]): Look {
  if (columns.length !== row.length) {
    throw new Error(`A check by ${look.by} has ${row.length} numbers for ${columns.join(', ')}`);
  }
  const told = columns.map((column, k) => [column, row[k]] as const);
  const words = Object.fromEntries(told.filter(([column]) => !NUMBERS.has(column)));
  return {
    ...look,
    ...Object.fromEntries(told.filter(([column, one]) => NUMBERS.has(column) && one !== null)),
    note: look.note.replace(/\{([a-z]+)\}/g, (all, name: string) => String(words[name] ?? all)),
  };
}

/** The checks of one fact of a country, by cell. `cells` are all that the fact has there. */
export function checksIn(
  checks: readonly Check[],
  country: string,
  cells: readonly string[],
): ReadonlyMap<string, readonly Look[]> {
  const found = new Map<string, Look[]>();
  const add = (cell: string, look: Look): void => {
    if (cell !== WHOLE && !cells.includes(cell)) {
      throw new Error(`${country}: a check of ${cell}, and there is no such number`);
    }
    found.set(cell, [...(found.get(cell) ?? []), look]);
  };
  for (const { look, covers, columns, rows } of checks) {
    for (const [countries, which] of Object.entries(covers)) {
      if (!countries.split(' ').includes(country)) {
        continue;
      }
      if (typeof which !== 'string' && which.every !== cells.length) {
        throw new Error(
          `${country}: ${look.by} looked at ${which.every} numbers on ${look.on}, and now there are ${cells.length}`,
        );
      }
      for (const cell of typeof which === 'string' ? which.split(' ') : cells) {
        add(cell, look);
      }
    }
    const lines = rows[country] ?? {};
    for (const [cell, row] of Object.entries(isLine(lines) ? { [WHOLE]: lines } : lines)) {
      add(cell, filled(look, columns, row));
    }
  }
  return found;
}

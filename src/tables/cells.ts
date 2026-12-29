/** Numbers of a table, each with the facts it was made from. */
import {
  factKey,
  type Country,
  type FactKey,
  type IndicatorId,
  type Iso3,
  type Quality,
  type Unit,
} from '../contract';

export interface Cell {
  readonly value: number;
  /** The weakest quality among the facts behind it. */
  readonly quality: Quality;
  readonly keys: readonly FactKey[];
  /** Said instead of the number, where the number would be more exact than its source: in the table and in the file. */
  readonly said?: { readonly table: string; readonly file: string };
}

/** undefined: no number yet. null: the column makes no sense for this row. */
export type MaybeCell = Cell | undefined | null;

export interface Row {
  readonly id: string;
  readonly name: string;
  /** Place of the facts behind the row. A sum over several countries has none. */
  readonly iso3?: Iso3;
  readonly cells: readonly MaybeCell[];
  readonly members: readonly Row[];
  /** It is a part of the member above it and never added to the group. */
  readonly part?: boolean;
  /** It isn't a part of the same whole as the other rows, so a bar beside theirs would mislead. */
  readonly bare?: boolean;
  /** Something to know about this row alone, said in its (i). */
  readonly note?: string;
  /** How its numbers were worked out, step by step with the numbers themselves, for its (i). */
  readonly steps?: readonly string[];
}

export interface Column {
  readonly name: string;
  readonly unit: Unit;
  readonly bar?: boolean;
  /** How the number is made, when it isn't a record as it is. */
  readonly how?: string;
  /** Something to know about the column as a whole. It stands in the explanation of the table. */
  readonly note?: string;
  /** Why the column is away, when no row of this country may have it (all its cells are null). */
  readonly away?: string;
  /** How a region gets this number from its countries. */
  readonly region?: string;
  /** Its numbers in words of its own. */
  readonly say?: (value: number) => string;
}

const WEAKNESS: Readonly<Record<Quality, number>> = { measured: 0, modelled: 1, estimated: 2 };

export function weakest(qualities: readonly Quality[]): Quality {
  return qualities.reduce((a, b) => (WEAKNESS[b] > WEAKNESS[a] ? b : a), 'measured');
}

/**
 * The mark at the end of a row. Our own estimates carry "≈" where they stand, so the mark tells the quality of the other
 * numbers: measured pay beside an estimated share reads as measured. A row of only our estimates is marked so.
 */
export function rowMark(qualities: readonly Quality[]): Quality {
  const others = qualities.filter(quality => quality !== 'estimated');
  return others.length > 0 ? weakest(others) : 'estimated';
}

/** "≈ 12.5 million": our estimate, marked where the number stands. */
export const markedNumber = (text: string, quality: Quality) =>
  quality === 'estimated' ? `≈ ${text}` : text;

const known = (cells: readonly MaybeCell[]): cells is readonly Cell[] => cells.every(Boolean);

/** A number made from others. Without all of them there is none. */
export function derive(
  parts: readonly MaybeCell[],
  calculate: (...values: number[]) => number,
): Cell | undefined {
  if (!known(parts)) {
    return undefined;
  }
  const value = calculate(...parts.map(part => part.value));
  return Number.isFinite(value)
    ? {
        value,
        quality: weakest(parts.map(({ quality }) => quality)),
        keys: [...new Set(parts.flatMap(({ keys }) => keys))],
      }
    : undefined;
}

export function read(
  country: Country,
  indicator: IndicatorId,
  ...category: readonly string[]
): Cell | undefined {
  const key = factKey(indicator, ...category);
  const fact = country.facts[key];
  return fact && { value: fact.value, quality: fact.quality, keys: [key] };
}

export const times = (...parts: readonly MaybeCell[]) =>
  derive(parts, (...values) => values.reduce((a, b) => a * b, 1));

export const sum = (parts: readonly MaybeCell[]) =>
  parts.length === 0 ? undefined : derive(parts, (...values) => values.reduce((a, b) => a + b, 0));

/** An average in which every part counts as much as its weight. */
export function average(
  parts: readonly { readonly cell: MaybeCell; readonly weight: MaybeCell }[],
): Cell | undefined {
  const products = sum(parts.map(({ cell, weight }) => times(cell, weight)));
  const weights = sum(parts.map(({ weight }) => weight));
  return derive([products, weights], (all, weight) => all / weight);
}

export type Order = 'down' | 'up';

export interface Sorting {
  /** -1 is the name. */
  readonly column: number;
  readonly order: Order;
}

/** Groups change places among each other, members only inside their group. No number always stands last. */
export function sortRows(rows: readonly Row[], sorting: Sorting | undefined): readonly Row[] {
  if (!sorting) {
    return rows;
  }
  const { column, order } = sorting;
  const sign = order === 'down' ? -1 : 1;
  const compare = (a: Row, b: Row) => {
    if (column < 0) {
      return sign * a.name.localeCompare(b.name, 'en');
    }
    const [x, y] = [a.cells[column], b.cells[column]];
    if (!x || !y) {
      return Number(!x) - Number(!y);
    }
    return sign * (x.value - y.value);
  };
  /** Parts stay below the member they belong to. */
  const inOrder = (list: readonly Row[]): Row[] => {
    const blocks: Row[][] = [];
    list.forEach(row => {
      const last = blocks.at(-1);
      if (row.part && last) {
        last.push(row);
      } else {
        blocks.push([row]);
      }
    });
    return blocks
      .sort(([a], [b]) => compare(a!, b!))
      .flatMap(([head, ...parts]) => [head!, ...parts.sort(compare)]);
  };
  return inOrder(rows).map(row =>
    row.members.length > 0 ? { ...row, members: inOrder(row.members) } : row,
  );
}

export interface Trimmed {
  readonly columns: readonly Column[];
  readonly rows: readonly Row[];
  /** Columns without a single number, where one could stand. */
  readonly missing: readonly string[];
  /** Columns that make no sense for any row here, with the reason they are away. */
  readonly away: readonly string[];
  /** Columns with numbers for groups only. The cells of their members stay empty. */
  readonly groupsOnly: readonly string[];
  /** Rows without a single number. */
  readonly without: number;
}

const allRows = (rows: readonly Row[]): Row[] => rows.flatMap(row => [row, ...row.members]);

/** Takes out columns and rows without a single number, and counts them. */
export function trim(columns: readonly Column[], rows: readonly Row[]): Trimmed {
  const every = allRows(rows);
  const has = (list: readonly Row[], index: number) => list.some(({ cells }) => cells[index]);
  const kept = columns.map((_, index) => has(every, index));
  const members = rows.flatMap(row => row.members);
  const groups = columns.map(
    // A column that makes no sense for members (null) has nothing to explain.
    (_, index) =>
      kept[index] === true &&
      members.some(({ cells }) => cells[index] === undefined) &&
      !has(members, index),
  );
  const isKnown = ({ cells }: Row) => cells.some(Boolean);
  const cut = (row: Row): Row => ({
    ...row,
    cells: row.cells.filter((_, index) => kept[index]),
    members: row.members
      .filter(isKnown)
      .map(member => ({
        ...member,
        cells: member.cells.map((cell, index) => (groups[index] ? null : cell)),
      }))
      .map(cut),
  });
  const names = (which: readonly boolean[]) =>
    columns.filter((_, index) => which[index]).map(({ name }) => name);
  return {
    columns: columns.filter((_, index) => kept[index]),
    rows: rows.filter(row => isKnown(row) || row.members.some(isKnown)).map(cut),
    missing: names(
      kept.map((one, index) => !one && every.some(({ cells }) => cells[index] === undefined)),
    ),
    away: columns.flatMap(({ away }, index) =>
      !kept[index] && away && !every.some(({ cells }) => cells[index] === undefined) ? [away] : [],
    ),
    groupsOnly: names(groups),
    without: every.filter(row => !isKnown(row)).length,
  };
}

/** Longest bar of a column. All of them stand on one scale. */
export function largest(rows: readonly Row[], column: number): number {
  return Math.max(
    0,
    ...allRows(rows).map(({ cells, bare }) => (bare ? 0 : (cells[column]?.value ?? 0))),
  );
}

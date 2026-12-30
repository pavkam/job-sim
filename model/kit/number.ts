/**
 * A number of the world and where it comes from. A plain number in a country doesn't compile: it needs a unit, a source, the place in
 * that source and a year, and an estimate also needs its method.
 */
import type { AnyName } from './names';

export type Unit =
  | 'share'
  | 'of GDP'
  | 'people'
  | 'dollars a year'
  | 'dollars'
  | 'months'
  | 'years'
  | 'ratio'
  | 'index'
  | 'count'
  | 'per 100,000'
  | 'per million'
  | 'a year';

/** One text for all, or one for each cell of a table, by the names of its axes joined with a point: `d1.wages`. `rest` holds for the others. */
export type Text = string | Readonly<Record<string, string>>;

/** Where a number stands: its source, the code, table or page in it, and the year it is for. */
export interface Place {
  readonly source: Source;
  readonly at: Text;
  readonly year: number;
  readonly note?: Text;
}

export interface Source {
  readonly title: string;
  readonly publisher: string;
  readonly url: string;
  /** The day it was read. */
  readonly read: string;
  readonly at: (place: Text, year: number, note?: Text) => Place;
}
export const source = (own: Omit<Source, 'at'>): Source => {
  const made: Source = {
    ...own,
    at: (at, year, note) => ({ source: made, at, year, ...(note !== undefined && { note }) }),
  };
  return made;
};

export interface Method {
  readonly title: string;
  readonly explanation: string;
}

export interface Quantity<U extends Unit, V = number> {
  readonly unit: U;
  readonly value: V;
}
/** A part of a number with one origin. A single number has one part, a table can have several. */
export interface Part {
  readonly quality: 'measured' | 'modelled' | 'estimated';
  readonly from: Place;
  readonly method?: Method;
  readonly value: unknown;
}
export interface Known<U extends Unit, V = number> extends Quantity<U, V> {
  readonly parts: readonly Part[];
}

/** Every name in a table must be a name of the world, so a misspelled one doesn't compile. */
export type Named<V> = V extends number
  ? V
  : { readonly [K in keyof V]: K extends AnyName ? Named<V[K]> : never };
const quantity =
  <U extends Unit>(unit: U) =>
  <V>(value: V & Named<V>): Quantity<U, V> => ({ unit, value });
export const share = quantity('share');
export const ofGdp = quantity('of GDP');
export const people = quantity('people');
export const dollarsAYear = quantity('dollars a year');
export const dollars = quantity('dollars');
export const months = quantity('months');
export const years = quantity('years');
export const ratio = quantity('ratio');
export const index = quantity('index');
export const per100k = quantity('per 100,000');
export const perMillion = quantity('per million');
export const aYear = quantity('a year');
export const count = quantity('count');

const known =
  (quality: Part['quality']) =>
  <U extends Unit, V>(is: Quantity<U, V>, from: Place, method?: Method): Known<U, V> => ({
    ...is,
    parts: [{ quality, from, value: is.value, ...(method && { method }) }],
  });
/** Published for this country. With a method where we worked it out from published numbers. */
export const measured = known('measured');
/** The publisher's own estimate. */
export const modelled = known('modelled');
/** Ours. It always says how. */
export const estimated = <U extends Unit, V>(
  is: Quantity<U, V>,
  method: Method,
  from: Place,
): Known<U, V> => known('estimated')(is, from, method);

type Both<T> = (T extends unknown ? (one: T) => void : never) extends (all: infer A) => void
  ? A
  : never;
type Cells = number | { readonly [name: string]: Cells };
const merged = (a: Cells, b: Cells): Cells => {
  if (typeof a === 'number' || typeof b === 'number') {
    throw new Error('Two origins for the same cell');
  }
  const all = { ...a };
  for (const [name, own] of Object.entries(b)) {
    const other = all[name];
    all[name] = other === undefined ? own : merged(other, own);
  }
  return all;
};
/** One table from several places. Together they fill every cell, or it doesn't compile. No cell may come twice. */
export const joined = <U extends Unit, P extends readonly Known<U, unknown>[]>(
  ...parts: P
): Known<U, Both<P[number]['value']>> => ({
  unit: parts[0]!.unit,
  value: parts.map(one => one.value as Cells).reduce(merged) as never,
  parts: parts.flatMap(one => one.parts),
});

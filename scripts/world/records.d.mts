import type { Row } from '../build-data/data';

type Cells = Row['cells'];
/** The records of model/ by table: facts, checks, sources, methods and so on. */
export type Rows = Readonly<Record<string, readonly Row[]>>;
/** What the script that writes model/ reads of the engine: indicators, names and lists. */
export type Tools = Readonly<Record<string, unknown>>;

export interface Given {
  /** Who runs the script, as in `checked_by`. */
  readonly by?: string;
  /** Which rows are yours. All of them make room for the ones you give. */
  readonly mine?: (row: Cells) => boolean;
  /** Which topic your effects are of, as the name of its file in model/effects. They take the place of all that is there. */
  readonly topic?: string;
  readonly [table: string]: unknown;
}

export function placeOf(id: string, ids: readonly string[]): number;
export function rowsAfter(before: Rows, given: Given): Rows;
/** Whether a check is by whoever entered the number. A gap in what we know makes it their own. */
export function ownIn(
  rows: Rows,
  name?: 'checks' | 'episode_checks',
  only?: (indicator: string) => boolean,
): (check: Cells) => boolean;
export function outdated(before: Rows, after: Rows): string[];
export const compare: { on: boolean; found: OtherNumber[] };
interface OtherNumber {
  readonly id: string;
  readonly was: number;
  /** What the script makes of the records of today, missing where it makes none. */
  readonly is: number | undefined;
}
export function otherNumbers(
  before: Rows,
  own: { readonly mine: (row: Cells) => boolean; readonly facts: readonly Cells[] },
  apart?: number,
): OtherNumber[];
export function listed(
  given: Given,
  places: ReadonlySet<string>,
): { readonly kept: Given; readonly out: ReadonlyMap<string, number> };
export function changesOf(
  before: Rows,
  after: Rows,
  tools: Tools,
  read: (path: string) => string | undefined,
): Promise<Map<string, string | undefined>>;
interface Changed {
  readonly gone: readonly Row[];
  readonly came: readonly Row[];
}
export function changedIn(was: readonly Row[], now: readonly Row[]): Changed;
export function rowsTaken(
  before: Rows,
  changes: Readonly<Record<string, Changed>>,
  isOwn: (record: Row, check: Row) => boolean,
): Rows;
export function records(
  name: string,
  options?: { readonly without?: (row: Cells) => boolean },
): Promise<Cells[]>;
export function keep(given: Given): Promise<void>;

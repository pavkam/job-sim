/**
 * What really happened in past crises, year by year. These numbers only test the engine, no country is built from them:
 *
 *   past('measured', from.worldBank, 'NY.GDP.MKTP.KD', { note: 'In dollars of 2015' }).of({ ESP: { 2014: 1_159_095_456_000 } })
 */
import type { Method, Source } from './number';

type Told = string | number | null;
/** By country, then by year. A number of a table has its name behind the year: `'2008.y1'`. */
type Years<V> = Readonly<Record<string, Readonly<Record<string, V>>>>;
interface More {
  readonly note?: string;
  /** Where it isn't in the unit of the fact, such as pay in the country's own money of that year. */
  readonly unit?: string;
  readonly method?: Method;
}
/** One number of the past. */
export interface Then {
  readonly country: string;
  readonly year: number;
  /** Its name in a table, or nothing. */
  readonly category: string;
  readonly value: number;
  readonly quality: 'measured' | 'modelled' | 'estimated';
  readonly source: Source;
  readonly at: string;
  readonly note: string;
  readonly unit?: string;
  readonly method?: Method;
}
interface Untold {
  /** {code} and {year} in the words are those of the number. */
  of(numbers: Years<number>): readonly Then[];
  /** A line for each number, which comes first. The other columns go into the words, where {a} stands. */
  with(columns: readonly string[], lines: Years<readonly [number, ...Told[]]>): readonly Then[];
}
export function past(
  quality: Then['quality'],
  source: Source,
  at: string,
  { note = '', unit, method }: More = {},
): Untold {
  const made = (columns: readonly string[], lines: Years<readonly [number, ...Told[]]>) =>
    Object.entries(lines).flatMap(([country, own]) =>
      Object.entries(own).map(([cell, [value, ...told]]): Then => {
        const [year = '', ...names] = cell.split('.');
        const words = new Map<string, Told | undefined>([
          ['code', country],
          ['year', year],
          ...columns.map((column, k) => [column, told[k]] as const),
        ]);
        const filled = (text: string) =>
          text.replace(/\{([a-z]+)\}/g, (all, name: string) => String(words.get(name) ?? all));
        return {
          ...{ country, year: Number(year), category: names.join('|'), value, quality, source },
          ...{ at: filled(at), note: filled(note) },
          ...(unit !== undefined && { unit }),
          ...(method && { method }),
        };
      }),
    );
  return {
    of: numbers =>
      made(
        [],
        Object.fromEntries(
          Object.entries(numbers).map(([country, own]) => [
            country,
            Object.fromEntries(Object.entries(own).map(([cell, one]) => [cell, [one] as const])),
          ]),
        ),
      ),
    with: made,
  };
}

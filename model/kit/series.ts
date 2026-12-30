/**
 * What one publisher says about many countries. The list says once what holds for all of them: whose it is, where it stands, in which
 * unit, and how we worked it out. A country then says its number and the year.
 */
import {
  estimated,
  measured,
  modelled,
  reworded,
  type Known,
  type noneKnown,
  type Method,
  type Named,
  type Place,
  type Source,
  type Text,
  type Unit,
} from './number';

/** What is different in one country: the place in the source, or what there is to say about its number. */
export interface Here {
  readonly at?: Text;
  readonly note?: Text;
}
export interface Series<U extends Unit> {
  readonly of: <V>(
    value: V & Named<V>,
    year: number,
    here?: Here,
  ) => Known<U, V extends number ? number : V>;
}
/** A list of ours. Its numbers stay in the type, so that an editor shows them. */
export interface Guesses<U extends Unit> {
  readonly of: <const V>(value: V & Named<V>, year: number, here?: Here) => Known<U, V>;
}
interface More {
  /** How far off the numbers may be. A list that says nothing about it doesn't compile. */
  readonly error: typeof noneKnown;
  readonly note?: Text;
  readonly method?: Method;
}
/** In the words, {year} stands for the year of the number, {cell} for the name of a cell, {country} and {code} for the country. */
const series = <U extends Unit>(
  from: Source,
  at: Text,
  { note }: More,
  give: <V>(value: V, place: Place) => Known<U, V>,
): Guesses<U> & Series<U> => ({
  of: (value, year, here = {}): never => {
    const inYear = (words: Text): Text =>
      reworded(words, one => one.replaceAll('{year}', String(year)));
    const said = here.note ?? (note === undefined ? undefined : inYear(note));
    return give(value, from.at(here.at ?? inYear(at), year, said)) as never;
  },
});

/** Published for each country. With a method where we worked it out from published numbers. */
export const measures = <U extends Unit>(unit: U, from: Source, at: Text, more: More): Series<U> =>
  series(from, at, more, (value, place) => measured({ unit, value }, place, more.method));
/** The publisher's own estimates. */
export const models = <U extends Unit>(unit: U, from: Source, at: Text, more: More): Series<U> =>
  series(from, at, more, (value, place) => modelled({ unit, value }, place, more.method));
/** Ours. They always say how. */
export const guesses = <U extends Unit>(
  unit: U,
  from: Source,
  at: Text,
  more: More & { readonly method: Method },
): Guesses<U> =>
  series(from, at, more, (value, place) => estimated({ unit, value }, more.method, place));

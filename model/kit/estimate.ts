/**
 * What nobody published for a country. The country names the method, and the result stands in model/estimates/, marked as ours, until
 * the method is a function that works it out.
 */
import type { By, Code } from './names';
import { joined, type Known, type Method, type Sealed, type Unit } from './number';

/** A fact that a method gives. */
export interface Estimate<in Gives = unknown> {
  readonly methods: readonly [Method, ...Method[]];
  /** Only a type: an editor shows the number of the country with the name of the fact. */
  readonly gives?: (result: Gives) => void;
}
/** A table of which a part is published. A method gives the rest. */
export interface Completed<U extends Unit, in Gives = unknown> extends Estimate<Gives> {
  readonly known: Known<U, unknown>;
}
export type NotWorkedOut = 'nobody has worked it out for this country';
/** How a country may say a fact: as it is known, or by the method that gives it, if somebody has worked it out. */
export type Said<T, Gives> =
  T extends Known<infer U, infer V>
    ? Known<U, V> | ([Gives] extends [NotWorkedOut] ? never : Estimate<Gives> | Completed<U, Gives>)
    : T;

export const estimatedBy = (...methods: Estimate['methods']): Estimate => ({ methods });
export const withRest = <U extends Unit, V>(
  known: Known<U, V>,
  { methods }: Estimate,
): Completed<U> => ({ known, methods });

/** One fact of many countries. */
export type ByCountry = Readonly<Partial<By<Code, Sealed>>>;
/** The results, by section, fact and country. */
export type Results = Readonly<Record<string, Readonly<Record<string, ByCountry>>>>;
export const isEstimate = (said: unknown): said is Estimate & { readonly known?: Sealed } =>
  typeof said === 'object' && said !== null && 'methods' in said;

/** What the methods that a country names give for one of its facts. */
export function resultOf(
  results: Results,
  [section, fact, country]: readonly [string, string, Code],
  { methods, known }: Estimate & { readonly known?: Sealed },
): Sealed {
  const found = results[section]?.[fact]?.[country];
  if (found === undefined) {
    throw new Error(`${country}: nobody has worked out ${section}.${fact} yet`);
  }
  const used = new Set(found.parts.map(({ method }) => method));
  if (used.size !== methods.length || !methods.every(one => used.has(one))) {
    throw new Error(
      `${country}: ${section}.${fact} was made by another method than the country says`,
    );
  }
  return known === undefined ? found : joined(known, found);
}

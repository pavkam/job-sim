/**
 * What nobody published for a country. The country names the method, and the result stands in model/estimates/, marked as ours, until
 * the method is a function that works it out.
 */
import type { By, Code } from './names';
import {
  joined,
  withCalculation,
  type Part,
  type Quantity,
  type Text,
  type Known,
  type Method,
  type Sealed,
  type Unit,
} from './number';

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

/** A method with no stored result. Only the cells to be filled and the dated origin are in the file. */
export interface Middle<U extends Unit = Unit> {
  readonly indicator: string;
  readonly unit: U;
  readonly make: (value: unknown, at: Text, steps: NonNullable<Part['steps']>) => Sealed;
  readonly categories: readonly string[];
}
export function middle<U extends Unit>(
  indicator: string,
  unit: U,
  categories: readonly string[],
  give: (value: Quantity<U, unknown>, at: Text) => Known<U, unknown>,
): Middle<U> {
  return {
    indicator,
    unit,
    categories,
    make: (value, at, steps) => withCalculation(give({ unit, value }, at), steps),
  };
}
export interface Recipe {
  readonly partsToMake: readonly (Middle | Sealed)[];
}
export const asEstimated = (...partsToMake: readonly (Middle | Sealed)[]): Recipe => ({
  partsToMake,
});
export type Result = Sealed | Recipe;
export const pending = (one: Result): one is Recipe => 'partsToMake' in one;
export type Resolve = (country: Code, plan: Middle) => Sealed;
export const knownPart = (one: Result): readonly Sealed[] =>
  pending(one) ? one.partsToMake.filter((p): p is Sealed => 'parts' in p) : [one];

/** One fact of many countries. */
export type ByCountry = Readonly<Partial<By<Code, Result>>>;
/** The results, by section, fact and country. */
export type Results = Readonly<Record<string, Readonly<Record<string, ByCountry>>>>;
export const isEstimate = (said: unknown): said is Estimate & { readonly known?: Sealed } =>
  typeof said === 'object' && said !== null && 'methods' in said;

/** What the methods that a country names give for one of its facts. */
export function resultOf(
  results: Results,
  resolve: Resolve,
  [section, fact, country]: readonly [string, string, Code],
  { methods, known }: Estimate & { readonly known?: Sealed },
): Sealed {
  const answer = results[section]?.[fact]?.[country];
  if (answer === undefined) {
    throw new Error(`${country}: nobody has worked out ${section}.${fact} yet`);
  }
  let found: Sealed;
  if (pending(answer)) {
    const [first, ...rest] = answer.partsToMake.map(p => ('parts' in p ? p : resolve(country, p)));
    if (!first) {
      throw new Error('Empty estimate for ' + country + ' ' + section + '.' + fact);
    }
    found = rest.length > 0 ? joined(first, ...rest) : first;
  } else {
    found = answer;
  }
  const used = new Set(found.parts.map(({ method }) => method));
  if (used.size !== methods.length || !methods.every(one => used.has(one))) {
    throw new Error(
      `${country}: ${section}.${fact} was made by another method than the country says`,
    );
  }
  return known === undefined ? found : joined(known, found);
}

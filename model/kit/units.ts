/**
 * What units make of each other. Types and code read the same table, so what doesn't compile can't be worked out either. A pair that
 * isn't here has no meaning yet: add it when a calculation needs it.
 */
export type Unit =
  | 'share'
  | 'of GDP'
  | 'people'
  | 'dollars a year'
  | 'dollars a year each'
  | 'dollars'
  | 'months'
  | 'months a year'
  | 'years'
  | 'ratio'
  | 'index'
  | 'count'
  | 'per 100,000'
  | 'per million'
  | 'a year'
  /** A year of the calendar, such as 1999. Nothing is worked out from it. */
  | 'calendar year';

export const PRODUCTS = {
  people: { 'dollars a year each': 'dollars a year' },
  'dollars a year each': { people: 'dollars a year' },
  'of GDP': { 'dollars a year': 'dollars a year' },
  'dollars a year': { 'of GDP': 'dollars a year', years: 'dollars' },
  years: { 'dollars a year': 'dollars', 'a year': 'share', 'months a year': 'months' },
  'a year': { years: 'share' },
  'months a year': { years: 'months' },
} as const;
export const QUOTIENTS = {
  'dollars a year': { people: 'dollars a year each', 'dollars a year each': 'people' },
  dollars: { 'dollars a year': 'years', years: 'dollars a year' },
  months: { 'months a year': 'years', years: 'months a year' },
} as const;

type Found<T, A, B> = A extends keyof T ? (B extends keyof T[A] ? T[A][B] & Unit : never) : never;
/** A ratio changes no unit, a share of something is counted in the same. */
export type Product<A extends Unit, B extends Unit> = A extends 'ratio'
  ? B
  : B extends 'ratio'
    ? A
    : A extends 'share'
      ? B
      : B extends 'share'
        ? A
        : Found<typeof PRODUCTS, A, B>;
type Plain = 'share' | 'ratio' | 'of GDP' | 'index' | 'per 100,000' | 'per million';
/** Like by like: people by people is a share, two shares make a ratio. */
export type Quotient<A extends Unit, B extends Unit> = B extends 'ratio'
  ? A
  : [A, B] extends [B, A]
    ? A extends Plain
      ? 'ratio'
      : 'share'
    : B extends 'share'
      ? A
      : Found<typeof QUOTIENTS, A, B>;

type Table = Readonly<Record<string, Readonly<Record<string, Unit>> | undefined>>;
const PLAIN: readonly Unit[] = ['share', 'ratio', 'of GDP', 'index', 'per 100,000', 'per million'];
export function productOf(a: Unit, b: Unit): Unit | undefined {
  if (a === 'ratio' || a === 'share') {
    return a === 'share' && b === 'ratio' ? a : b;
  }
  return b === 'ratio' || b === 'share' ? a : (PRODUCTS as Table)[a]?.[b];
}
export function quotientOf(a: Unit, b: Unit): Unit | undefined {
  if (b === 'ratio') {
    return a;
  }
  if (a === b) {
    return PLAIN.includes(a) ? 'ratio' : 'share';
  }
  return b === 'share' ? a : (QUOTIENTS as Table)[a]?.[b];
}

/**
 * A number of the world and where it comes from. A plain number in a country doesn't compile: it needs a unit, a source, the place in
 * that source and a year, and an estimate also needs its method. Only the functions here can make one. What is worked out from such
 * numbers is one too, and keeps the whole calculation: `poor.divide(everyone).annotate('Share of people who are poor')`.
 */
import type { FactStep } from '../../src/contract';
import type { AnyName } from './names';
import { productOf, quotientOf, type Product, type Quotient, type Unit } from './units';

export type { Unit } from './units';

/** One text for all, or one for each cell of a table, by the names of its axes joined with a point: `d1.wages`. `rest` holds for the others. */
export type Text = string | Readonly<Record<string, string>>;

/** Only `source` below makes one, so nobody can name a source that isn't in the register. */
const registered: unique symbol = Symbol('in the register');

/** Where a number stands: its source, the code, table or page in it, and the year it is for. */
export interface Place {
  readonly [registered]: true;
  readonly source: Source;
  readonly at: Text;
  readonly year: number;
  readonly note?: Text;
}

export interface Source {
  readonly [registered]: true;
  /** What the app calls it in its files and links. */
  readonly id: string;
  readonly title: string;
  readonly publisher: string;
  readonly url: string;
  /** The day it was read. */
  readonly read: string;
  /** What the publisher allows, from its own page. */
  readonly licence: string;
  readonly at: (place: Text, year: number, note?: Text) => Place;
}
/** Puts a source into the register, which is model/sources.ts. The app leaves out those that nothing in it names. */
/* @__NO_SIDE_EFFECTS__ */
export const source = (own: Omit<Source, 'at' | typeof registered>): Source => {
  if (!isDay(own.read)) {
    throw new Error(`${own.title} needs the day it was read, such as 2026-12-28`);
  }
  const made: Source = {
    ...own,
    [registered]: true,
    at: (at, year, note) => {
      if (!Number.isInteger(year) || year < 1900 || year > 2100) {
        throw new Error(`${own.title}: ${year} is no year`);
      }
      return { [registered]: true, source: made, at, year, ...(note !== undefined && { note }) };
    },
  };
  return made;
};
const isDay = (text: string): boolean => {
  const day = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(day.getTime()) && day.toISOString().startsWith(text) && text.length === 10;
};
/** A page of ours can explain an estimate. It can't be where a published number stands. */
const published = (from: Place): Place => {
  if (!/^https?:/.test(from.source.url)) {
    throw new Error(`${from.source.title} is ours, so its numbers are estimated`);
  }
  return from;
};

export interface Method {
  /** What the app calls it in its files and links. */
  readonly id: string;
  readonly title: string;
  /** Shown in the app. A blank line begins a new paragraph. */
  readonly explanation: string;
  /** In plain signs, as a screen reader reads it. */
  readonly formula: string;
  /** What goes into it: facts, effects, or words for something else. */
  readonly inputs: readonly string[];
  /** Left out where the formula is only words. */
  readonly maths?: Maths;
}
/** The formula as in a textbook, in TeX. */
export interface Maths {
  readonly tex: string;
  /** What each sign means: `s_g: pay share`. */
  readonly where: readonly string[];
  /** A second line with the numbers of the country in, and where each comes from: `u=unemployment_rate`. */
  readonly numbers?: { readonly tex: string; readonly from: readonly string[] };
}

export interface Quantity<U extends Unit, V = number> {
  readonly unit: U;
  readonly value: V;
}
/** A part of a number with one origin. A single number has one part, a table can have several. */
export interface Part {
  /** Calculation before it received the source, method and year for use as a country fact. */
  readonly working?: Single;
  readonly steps?: Readonly<Record<string, readonly FactStep[]>>;
  readonly quality: 'measured' | 'modelled' | 'estimated';
  readonly from: Place;
  readonly method?: Method;
  readonly value: unknown;
  /** What the publisher says about how far off it may be, and where. */
  readonly error?: PublishedError;
  /** Only for an estimate: what we think possible. */
  readonly range?: OwnRange;
}

/** The source gives no error. That isn't an error of 0: everything worked out from this number says so. */
export const notStated = 'not stated';
/** No error is known to us: the publisher states none, or nobody has read it yet. Where a country has one it says it with `within`. */
export const noneKnown = 'none known to us';
/**
 * How far off a number may be. A plain number is one standard error, in the unit of the value: about two times in three the truth
 * lies no further away. `covers` is the interval that a source gives. A low and a high alone are the ends of what we think possible,
 * and become a standard error through the triangle that the ranges of the engine draw from.
 */
export type Spread =
  number | { readonly low: number; readonly high: number; readonly covers?: 0.9 | 0.95 | 0.99 };
export type ErrorSaid = Spread | typeof notStated;
/** For a table, one for each cell that has one. */
export type Errors<V> = V extends number ? Spread : { readonly [K in keyof V]?: Errors<V[K]> };
export interface PublishedError {
  readonly said: unknown;
  readonly from: Place;
}
/** For a table, one for each cell that has one. */
export type Ends<V> = V extends number
  ? { readonly low: number; readonly high: number }
  : { readonly [K in keyof V]?: Ends<V[K]> };
/**
 * Between which two ends we think an estimate of ours lies, and where the two come from. Nobody measured it, so it is no error:
 * `error()` of what is worked out from the number still says that none is stated.
 */
export interface OwnRange {
  readonly ends: unknown;
  readonly why: string;
}
const STANDARD_ERRORS = { 0.9: 1.6449, 0.95: 1.96, 0.99: 2.5758 } as const;

/** One standard error, whichever way the error was said. */
export function standardError(value: number, said: Spread): number {
  if (typeof said === 'number') {
    return said;
  }
  const { low, high, covers } = said;
  return covers === undefined
    ? Math.sqrt(((high - low) ** 2 - (value - low) * (high - value)) / 18)
    : (high - low) / 2 / STANDARD_ERRORS[covers];
}

/** How a number came about: given, or worked out from others. */
export interface Made {
  readonly how: 'given' | 'exact' | 'named' | 'times' | 'over' | 'plus' | 'minus' | 'sum';
  readonly of: readonly Single[];
}
/** Only this file has the seal, so an object put together elsewhere never passes for a number of the world. */
const seal: unique symbol = Symbol('made here');
/** Any number or table of the world, to look at. */
export interface Sealed {
  readonly [seal]: true;
  readonly unit: Unit;
  readonly value: unknown;
  readonly parts: readonly Part[];
}
/** Any single number, to look at. To work with one its unit has to be known. */
export interface Single extends Sealed {
  readonly value: number;
  readonly made: Made;
  readonly what: string | undefined;
  readonly said: ErrorSaid | undefined;
  slopes(): ReadonlyMap<Single, number>;
  /** The same with every step taken as a rise: what a slope is measured against to see that it cancelled out. */
  reach(): ReadonlyMap<Single, number>;
  error(): Uncertainty;
}
/** Tables hold many numbers, so they have to be opened with `cell` first. */
interface OneNumber {
  readonly value: number;
}
/** What one number that was given adds to the error of a result. */
export interface Adds {
  readonly input: Single;
  /** How far the result moves when this input moves by 1. */
  readonly slope: number;
  /** The square of what it adds. These add up to the square of the whole error. */
  readonly squared: number;
}
export interface Uncertainty {
  /** One standard error, from all inputs that state one. With others in `notStated` the true one is larger. */
  readonly atLeast: number;
  readonly adds: readonly Adds[];
  readonly notStated: readonly Single[];
}

interface Making<U extends Unit, V> {
  readonly unit: U;
  readonly value: V;
  readonly parts: readonly Part[];
  readonly made?: Made;
  readonly what?: string;
  readonly said?: ErrorSaid;
  readonly slopes?: ReadonlyMap<Single, number>;
  readonly reach?: ReadonlyMap<Single, number>;
}
const GIVEN: Made = { how: 'given', of: [] };
/** What rounding leaves of an input that cancels out, against all its ways into the result. */
const NOTHING = 1e-13;
/** Lets a pair of units through only if they make another unit. */
type Makes<U> = [U] extends [never] ? never : unknown;
let make: <U extends Unit, V>(from: Making<U, V>) => Known<U, V>;

class Known<U extends Unit, V = number> implements Sealed {
  readonly [seal] = true;
  readonly unit: U;
  readonly value: V;
  /** Where it comes from. Empty where it was worked out: then `made` leads to numbers that have a source. */
  readonly parts: readonly Part[];
  readonly made: Made;
  /** What the number is, in words. */
  readonly what: string | undefined;
  /** The error as the source or we put it. Undefined for what was worked out, see `error()`. */
  readonly said: ErrorSaid | undefined;
  /** How the value moves with each number that was given. One that is used twice stands here once. */
  readonly #slopes: ReadonlyMap<Single, number> | undefined;
  readonly #reach: ReadonlyMap<Single, number> | undefined;
  readonly #cells = new Map<string, unknown>();

  static {
    make = from => new Known(from);
  }

  private constructor({
    unit,
    value,
    parts,
    made = GIVEN,
    what,
    said,
    slopes,
    reach,
  }: Making<U, V>) {
    this.unit = unit;
    this.value = value;
    this.parts = parts;
    this.made = made;
    this.what = what;
    this.said = said;
    this.#slopes = slopes;
    this.#reach = reach;
    Object.freeze(this);
  }

  /** One cell of a table, or one row of a larger one. The same cell is always the same number. */
  cell<K extends keyof V & string>(name: K): Known<U, NonNullable<V[K]>> {
    const before = this.#cells.get(name) as Known<U, NonNullable<V[K]>> | undefined;
    if (before !== undefined) {
      return before;
    }
    const parts = this.parts.flatMap(({ value, from, error, range, ...rest }) => {
      const said = (error?.said as Readonly<Record<string, unknown>> | undefined)?.[name];
      const ends = (range?.ends as Readonly<Record<string, unknown>> | undefined)?.[name];
      const own = (value as Readonly<Record<string, unknown>>)[name];
      const { at, note } = from;
      const place = {
        ...from,
        at: textAt(at, name),
        ...(note !== undefined && { note: textAt(note, name) }),
      };
      return own === undefined
        ? []
        : [
            {
              ...rest,
              from: place,
              value: own,
              ...(error !== undefined && said !== undefined && { error: { ...error, said } }),
              ...(range !== undefined && ends !== undefined && { range: { ...range, ends } }),
            },
          ];
    });
    const value = this.value[name];
    if (value === undefined || value === null || parts.length === 0) {
      throw new Error(`This table has no ${name}`);
    }
    const cell = make<U, NonNullable<V[K]>>({
      unit: this.unit,
      value,
      parts,
      said: typeof value === 'number' ? saidIn(parts) : notStated,
    });
    this.#cells.set(name, cell);
    return cell;
  }

  /** The error that the publisher gives for this number, and where. For a table, by cell. */
  within(said: Errors<V>, from: Place): Known<U, V> {
    const [part, ...others] = this.parts;
    if (part === undefined || others.length > 0 || part.error !== undefined) {
      throw new Error('Give each published number its error once, before it is joined or used');
    }
    checkedAll(this.value, said);
    const parts = [{ ...part, error: { said, from: published(from) } }];
    return make({
      unit: this.unit,
      value: this.value,
      parts,
      said: typeof this.value === 'number' ? saidIn(parts) : notStated,
      ...(this.what !== undefined && { what: this.what }),
    });
  }

  /** Between which two ends we think an estimate of ours lies, and where they come from. For a table, by cell. */
  between(ends: Ends<V>, why: string): Known<U, V> {
    const [part, ...others] = this.parts;
    if (part === undefined || others.length > 0 || part.range !== undefined) {
      throw new Error('Give each estimate its range once, before it is joined or used');
    }
    if (part.quality !== 'estimated') {
      throw new Error(
        'A published number has the error that its publisher states: say it with within',
      );
    }
    checkedAll(this.value, ends);
    return make({
      unit: this.unit,
      value: this.value,
      parts: [{ ...part, range: { ends, why: worded(why, 'A range of ours') } }],
      said: notStated,
      ...(this.what !== undefined && { what: this.what }),
    });
  }

  multiply<B extends Unit>(
    this: OneNumber,
    by: Known<B> & Makes<Product<U, B>>,
  ): Known<Product<U, B>> {
    const [a, b] = [this as Single, by as Single];
    const unit = productOf(a.unit, b.unit) as Product<U, B>;
    return calculated('times', [a, b], unit, [b.value, a.value]);
  }
  divide<B extends Unit>(
    this: OneNumber,
    by: Known<B> & Makes<Quotient<U, B>>,
  ): Known<Quotient<U, B>> {
    const [a, b] = [this as Single, by as Single];
    if (b.value === 0) {
      throw new Error(`Divided by 0: ${b.what ?? b.unit}`);
    }
    const unit = quotientOf(a.unit, b.unit) as Quotient<U, B>;
    return calculated('over', [a, b], unit, [1 / b.value, -a.value / b.value / b.value]);
  }
  plus(this: OneNumber, other: Known<U>): Known<U> {
    const both = [this as Single, other as Single] as const;
    return calculated('plus', both, sameUnit<U>(both), [1, 1]);
  }
  minus(this: OneNumber, other: Known<U>): Known<U> {
    const both = [this as Single, other as Single] as const;
    return calculated('minus', both, sameUnit<U>(both), [1, -1]);
  }
  /** Says what this number is. It then stands under this name in every formula that uses it, with a line of its own. */
  annotate(this: OneNumber, what: string): Known<U> {
    const own = this as Known<U>;
    return make({
      unit: own.unit,
      value: own.value,
      parts: own.parts,
      made: { how: 'named', of: [own] },
      what: worded(what, 'A note'),
      slopes: own.slopes(),
      reach: own.reach(),
    });
  }

  /** How far the value moves when a number that was given moves by 1. */
  slopes(): ReadonlyMap<Single, number> {
    if (typeof this.value !== 'number') {
      throw new Error('A table has many numbers. Take one with cell()');
    }
    return this.#slopes ?? new Map<Single, number>([[this as unknown as Single, 1]]);
  }
  reach(): ReadonlyMap<Single, number> {
    return this.#reach ?? this.slopes();
  }
  /**
   * How far off the value may be, from what it was worked out of: the square root of the sum of (slope x error) squared. It holds
   * where the inputs are wrong independently of each other and by little against their size.
   */
  error(): Uncertainty {
    const adds: Adds[] = [];
    const without: Single[] = [];
    const reach = this.reach();
    for (const [input, slope] of this.slopes()) {
      const { said, value } = input;
      // Only what cancels out is left out. An input of 0 is as unsure as any other.
      if (Math.abs(slope) <= NOTHING * reach.get(input)!) {
        continue;
      }
      if (said === undefined || said === notStated) {
        without.push(input);
      } else {
        adds.push({ input, slope, squared: (slope * standardError(value, said)) ** 2 });
      }
    }
    adds.sort((a, b) => b.squared - a.squared);
    const atLeast = Math.sqrt(adds.reduce((sum, { squared }) => sum + squared, 0));
    return { atLeast, adds, notStated: without };
  }
}
export type { Known };
export const isKnown = (one: unknown): one is Sealed => one instanceof Known;

/** The one place where numbers are worked out, so that going through a calculation again gives the same to the last bit. */
export function worked(how: Made['how'], of: readonly number[]): number {
  const [a = 0, b = 0] = of;
  switch (how) {
    case 'times':
      return a * b;
    case 'over':
      return a / b;
    case 'plus':
      return a + b;
    case 'minus':
      return a - b;
    case 'sum':
      return of.reduce((total, one) => total + one, 0);
    default:
      return a;
  }
}

/** Changes every text of it. */
export const reworded = (text: Text, change: (words: string) => string): Text =>
  typeof text === 'string'
    ? change(text)
    : Object.fromEntries(Object.entries(text).map(([cell, own]) => [cell, change(own)]));
/**
 * Words that differ from cell to cell only in the middle: `words('Page ', { d1: '4', 'd2 d3': '5' }, ' of the yearbook')`. Cells with
 * the same words stand together. In a table with rows and columns the name of a row stands for all its cells.
 */
export const words = (
  before: string,
  cells: Readonly<Record<string, string>>,
  after = '',
): Readonly<Record<string, string>> =>
  Object.fromEntries(
    Object.entries(cells).flatMap(([names, own]) =>
      names.split(' ').map(name => [name, before + own + after]),
    ),
  );
/** The words for one cell. {cell} stands for its name. */
export const wordsAt = (text: Text | undefined, cell: string): string =>
  typeof text === 'object'
    ? (text[cell] ?? text[cell.split('.')[0]!] ?? text.rest ?? '')
    : (text ?? '').replaceAll('{cell}', cell);
const textAt = (text: Text, name: string): Text => {
  if (typeof text === 'string') {
    return text.replaceAll('{cell}', name);
  }
  const inside = Object.entries(text).flatMap(([cell, own]) =>
    cell === 'rest'
      ? [[cell, own]]
      : cell.startsWith(`${name}.`)
        ? [[cell.slice(name.length + 1), own]]
        : [],
  );
  return (
    text[name] ??
    (inside.length === 1 && text.rest !== undefined
      ? text.rest
      : (Object.fromEntries(inside) as Text))
  );
};
const worded = (text: string, who: string): string => {
  if (text.trim().length < 3) {
    throw new Error(`${who} needs words`);
  }
  return text;
};
/** What is said about one number. */
const saidIn = (parts: readonly Part[]): ErrorSaid =>
  (parts[0]?.error?.said as Spread | undefined) ?? notStated;
const isSpread = (said: unknown): said is Spread =>
  typeof said === 'number' ||
  (typeof (said as { low?: unknown }).low === 'number' &&
    typeof (said as { high?: unknown }).high === 'number');
function checkedAll(value: unknown, said: unknown): void {
  if (typeof value === 'number') {
    if (!isSpread(said)) {
      throw new Error('One number has one error');
    }
    checked(value, said);
    return;
  }
  for (const [name, own] of Object.entries(said as Readonly<Record<string, unknown>>)) {
    const cell = (value as Readonly<Record<string, unknown>>)[name];
    if (cell === undefined) {
      throw new Error(`An error for ${name}, which isn't in the table`);
    }
    checkedAll(cell, own);
  }
}
const sameUnitOf = (all: readonly Sealed[]): Unit | undefined =>
  all.every(({ unit }) => unit === all[0]!.unit) ? all[0]!.unit : undefined;
const sameUnit = <U extends Unit>(all: readonly Single[]): U | undefined =>
  sameUnitOf(all) as U | undefined;

function calculated<U extends Unit>(
  how: Made['how'],
  of: readonly Single[],
  unit: U | undefined,
  moves: readonly number[],
): Known<U> {
  if (unit === undefined) {
    throw new Error(`These units make no sense together: ${of.map(one => one.unit).join(', ')}`);
  }
  const value = worked(
    how,
    of.map(one => one.value),
  );
  if (!Number.isFinite(value)) {
    throw new Error('This has no finite result');
  }
  const slopes = new Map<Single, number>();
  const reach = new Map<Single, number>();
  of.forEach((one, k) => {
    for (const [input, slope] of one.slopes()) {
      slopes.set(input, (slopes.get(input) ?? 0) + slope * moves[k]!);
    }
    for (const [input, most] of one.reach()) {
      reach.set(input, (reach.get(input) ?? 0) + Math.abs(most * moves[k]!));
    }
  });
  return make({ unit, value, parts: [], made: { how, of }, slopes, reach });
}
/** All of them together. */
export const sum = <U extends Unit>(...all: readonly [Known<U>, ...Known<U>[]]): Known<U> =>
  calculated(
    'sum',
    all,
    sameUnit<U>(all),
    all.map(() => 1),
  );
/** The same with other words about its place and in its notes. */
export function withWords(known: Sealed, change: (words: string) => string): Sealed {
  const parts = known.parts.map(part => {
    const { at, note } = part.from;
    const words = {
      at: reworded(at, change),
      ...(note !== undefined && { note: reworded(note, change) }),
    };
    const range = part.range && { ...part.range, why: change(part.range.why) };
    const same =
      range?.why === part.range?.why &&
      JSON.stringify(words) === JSON.stringify({ at, ...(note !== undefined && { note }) });
    return same ? part : { ...part, from: { ...part.from, ...words }, ...(range && { range }) };
  });
  return parts.every((part, k) => part === known.parts[k])
    ? known
    : make({ unit: known.unit, value: known.value, parts, said: saidIn(parts) });
}
export function withCalculation<U extends Unit, V>(
  fact: Known<U, V>,
  steps: NonNullable<Part['steps']>,
): Known<U, V> {
  const parts = fact.parts.map(part => ({ ...part, steps }));
  return make({ unit: fact.unit, value: fact.value, parts, said: saidIn(parts) });
}

/** The same number in a country that uses it as its own, with what that means there. */
export const lent = <U extends Unit>(known: Known<U>, note: string, method: Method): Known<U> =>
  make({
    unit: known.unit,
    value: known.value,
    parts: known.parts.map(part => ({ ...part, from: { ...part.from, note }, method })),
    made: { how: 'named', of: [known] },
    what: note,
    slopes: known.slopes(),
    reach: known.reach(),
  });

function checked(value: number, said: ErrorSaid): void {
  if (!Number.isFinite(value)) {
    throw new Error('A number has to be finite');
  }
  if (said === notStated) {
    return;
  }
  const fine =
    typeof said === 'number'
      ? said > 0 && said < Infinity
      : said.low < said.high && said.low <= value && value <= said.high;
  if (!fine) {
    throw new Error(
      'An error is above 0, or a low and a high around the value. Without one, say notStated',
    );
  }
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
export const calendarYear = quantity('calendar year');
export const count = quantity('count');
export const dollarsAYearEach = quantity('dollars a year each');
export const monthsAYear = quantity('months a year');

const known =
  (quality: Part['quality']) =>
  <U extends Unit, V>(is: Quantity<U, V>, from: Place, method?: Method): Known<U, V> =>
    make({
      ...is,
      parts: [
        {
          quality,
          from: quality === 'estimated' ? from : published(from),
          value: is.value,
          ...(method && { method }),
        },
      ],
      said: notStated,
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

/**
 * Record an assumption or a result under the method and year of an estimate.
 * Keep the original inputs, including their common sources of error, if the estimate enters another calculation.
 */
export function estimateFrom<U extends Unit>(one: Known<U>, method: Method, from: Place): Known<U> {
  return make({
    unit: one.unit,
    value: one.value,
    parts: [{ quality: 'estimated', value: one.value, from, method, working: one }],
    made: { how: 'named', of: [one] },
    what: one.what ?? wordsAt(from.at, ''),
    slopes: one.slopes(),
    reach: one.reach(),
  });
}

/** A number that somebody published, with its error, the place where it stands, and what it is. */
export const statistic = <U extends Unit>(
  is: Quantity<U>,
  error: ErrorSaid,
  from: Place,
  description: string,
): Known<U> => {
  checked(is.value, error);
  return make({
    ...is,
    parts: [
      {
        quality: 'measured',
        from: published(from),
        value: is.value,
        ...(error !== notStated && { error: { said: error, from } }),
      },
    ],
    what: worded(description, 'A statistic'),
    said: error,
  });
};
/** A number of ours. It says why, and how far off it may be: nobody else can. */
export const assumption = <U extends Unit>(
  is: Quantity<U>,
  error: Spread,
  reason: string,
): Known<U> => {
  checked(is.value, error);
  return make({ ...is, parts: [], what: worded(reason, 'An assumption'), said: error });
};
/** A number that is right by definition, such as 12 months in a year. They stand together in model/definitions.ts. */
export const definition = <U extends Unit>(is: Quantity<U>, reason: string): Known<U> =>
  make({
    ...is,
    parts: [],
    made: { how: 'exact', of: [] },
    what: worded(reason, 'A definition'),
    slopes: new Map(),
  });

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
export const joined = <const P extends readonly [Sealed, ...Sealed[]]>(
  ...parts: P
): Known<P[number]['unit'], Both<P[number]['value']>> => {
  if (sameUnitOf(parts) === undefined) {
    throw new Error('One table has one unit');
  }
  return make({
    unit: parts[0].unit,
    value: parts.map(one => one.value as Cells).reduce(merged) as never,
    parts: parts.flatMap(one => one.parts),
    said: notStated,
  });
};

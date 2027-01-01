/** Arithmetic imported only by the recording engine. One synchronous replay owns the recorder.
 * Nodes keep the actual operands, so the path can be checked without evaluating a string. */
import type { StepId } from './steps';

export type Value = number | Note;
type Operation =
  | 'add'
  | 'subtract'
  | 'multiply'
  | 'divide'
  | 'power'
  | 'remainder'
  | 'negate'
  | 'equation'
  | 'fact'
  | `Math.${string}`;

export class Note {
  readonly amount: number;
  readonly operation: Operation;
  readonly terms: readonly Value[];
  readonly name: StepId | undefined;
  readonly key: string | undefined;
  constructor(
    amount: number,
    operation: Operation,
    terms: readonly Value[],
    name?: StepId,
    key?: string,
  ) {
    this.amount = amount;
    this.operation = operation;
    this.terms = terms;
    this.name = name;
    this.key = key;
  }
  valueOf() {
    return this.amount;
  }
  toString() {
    return String(this.amount);
  }
  toFixed(places?: number) {
    return this.amount.toFixed(places);
  }
  toPrecision(places?: number) {
    return this.amount.toPrecision(places);
  }
  toJSON() {
    return this.amount;
  }
}

export const plain = (value: unknown) => (value instanceof Note ? value.amount : value);
export const numberOf = (value: Value) => (value instanceof Note ? value.amount : value);
export const and = (value: unknown, next: () => unknown) => (plain(value) ? next() : value);
export const or = (value: unknown, next: () => unknown) => (plain(value) ? value : next());
export const equal = (a: unknown, b: unknown) => plain(a) === plain(b);
export const different = (a: unknown, b: unknown) => plain(a) !== plain(b);
export const same = (a: unknown, b: unknown) => Object.is(plain(a), plain(b));
export const isFinite = (value: unknown) => Number.isFinite(plain(value));
export const isNaN = (value: unknown) => Number.isNaN(plain(value));
export const isInteger = (value: unknown) => Number.isInteger(plain(value));
export const isSafeInteger = (value: unknown) => Number.isSafeInteger(plain(value));

interface Recorder {
  readonly named: Map<StepId, Note>;
  readonly month: number;
  made: number;
}

let active: Recorder | undefined;

export function outsideCountry<A extends unknown[], R>(calculate: (...args: A) => R) {
  return (...args: A): R => {
    const current = active;
    try {
      active = undefined;
      return calculate(...args);
    } finally {
      active = current;
    }
  };
}

export function record<T>(month: number, calculate: () => T) {
  const prior = active;
  const recorder: Recorder = { named: new Map(), month, made: 0 };
  try {
    active = recorder;
    const result = calculate();
    return { result, ...recorder };
  } finally {
    active = prior;
  }
}

/** Remember only the requested month, also when the earnings distribution is calculated at the end. */
export function equation(id: StepId, value: Value, month?: Value): Value {
  if (!active || (month !== undefined && numberOf(month) !== active.month)) {
    return value;
  }
  const step = new Note(numberOf(value), 'equation', [value], id);
  active.named.set(id, step);
  return step;
}

// Whole people go to the largest remainders. An occupation can also keep its previous
// integer count when it lies within one person of its share. Describe the branch actually taken.
export function allocation(
  count: Value,
  weights: readonly Value[],
  index: Value,
  assigned: Value,
  month: Value,
): Value {
  if (numberOf(month) !== active?.month) {
    return assigned;
  }
  const i = numberOf(index);
  const total = weights.reduce<number>((sum, w) => sum + numberOf(w), 0);
  const fraction = total > 0 ? numberOf(weights[i]!) / total : Number(i === 0);
  const exact = equation(
    'allocated',
    multiply(equation('jobShare', fraction), equation('employmentPool', count)),
  );
  const value = numberOf(exact);
  const seats = numberOf(assigned);
  if (seats === Math.floor(value) || seats === Math.ceil(value)) {
    const operation = seats === Math.floor(value) ? 'Math.floor' : 'Math.ceil';
    return equation('rounded', result(seats, operation, exact));
  }
  if (seats === value + 1 || seats === value - 1) {
    return equation('rounded', result(seats, seats > value ? 'add' : 'subtract', exact, 1));
  }
  return assigned;
}

/** Facts read when setting up a country must keep their identity when first used in a later month. */
export function recordedFact(
  indicator: string,
  value: number,
  categories: readonly string[],
): Note {
  const key = categories.length ? indicator + ':' + categories.join('|') : indicator;
  return new Note(value, 'fact', [value], undefined, key);
}

function result(amount: number, op: Operation, a: Value, b?: Value): Value {
  if (!active) {
    return amount;
  }
  active.made++;
  return new Note(amount, op, b === undefined ? [a] : [a, b]);
}

export function add(a: Value | string, b: Value | string) {
  const left = plain(a);
  const right = plain(b);
  if (typeof left !== 'number' || typeof right !== 'number') {
    // Includes concatenation with a boxed number.
    if (typeof left === 'string' || typeof right === 'string') {
      return String(left) + String(right);
    }
    return Number(left) + Number(right);
  }
  return result(left + right, 'add', a as Value, b as Value);
}
export const subtract = (a: Value, b: Value) => result(numberOf(a) - numberOf(b), 'subtract', a, b);
export const multiply = (a: Value, b: Value) => result(numberOf(a) * numberOf(b), 'multiply', a, b);
export const divide = (a: Value, b: Value) => result(numberOf(a) / numberOf(b), 'divide', a, b);
export const power = (a: Value, b: Value) => result(numberOf(a) ** numberOf(b), 'power', a, b);
export const remainder = (a: Value, b: Value) =>
  result(numberOf(a) % numberOf(b), 'remainder', a, b);
export const negate = (a: Value) => result(-numberOf(a), 'negate', a);

export function update(
  target: Record<PropertyKey, unknown>,
  key: PropertyKey,
  op: (a: unknown, b: unknown) => unknown,
  right: () => unknown,
) {
  return (target[key] = op(target[key], right()));
}

type MathFunction = (...args: number[]) => number;
const maths = Math as unknown as Record<string, MathFunction | number>;
type RecordedMath = number | ((...args: Value[]) => Value);
export const math: Record<string, RecordedMath> = Object.fromEntries(
  Object.getOwnPropertyNames(Math).map((key): [string, RecordedMath] => {
    const fn = maths[key]!;
    if (typeof fn !== 'function') {
      return [key, fn];
    }
    return [
      key,
      (...args: Value[]) => {
        const value = fn(...args.map(numberOf));
        if (!active) {
          return value;
        }
        active.made++;
        return new Note(value, `Math.${key}`, args);
      },
    ];
  }),
);

/** Repeat each operation with unboxed numbers, in the same order, including negative zero. */
export function recompute(step: Note): number {
  const args = step.terms.map(numberOf);
  const [a = NaN, b = NaN] = args;
  switch (step.operation) {
    case 'add':
      return a + b;
    case 'subtract':
      return a - b;
    case 'multiply':
      return a * b;
    case 'divide':
      return a / b;
    case 'power':
      return a ** b;
    case 'remainder':
      return a % b;
    case 'negate':
      return -a;
    case 'equation':
    case 'fact':
      return a;
    default: {
      const fn = maths[step.operation.slice(5)];
      if (typeof fn !== 'function') {
        throw new Error('Unrecognised arithmetic ' + step.operation);
      }
      return fn(...args);
    }
  }
}

export function visitNotes(values: readonly Value[], visit: (step: Note) => void): void {
  const pending = [...values];
  const seen = new Set<Note>();
  while (pending.length) {
    const step = pending.pop();
    if (!(step instanceof Note) || seen.has(step)) {
      continue;
    }
    seen.add(step);
    visit(step);
    for (const term of step.terms) {
      pending.push(term);
    }
  }
}

/** Typed arrays silently discard arithmetic history. Array methods on this copy preserve it. */
export class Floats extends Array<Value> {
  constructor(input: Value | ArrayLike<Value> = 0) {
    if (typeof input === 'number' || input instanceof Note) {
      super(Math.trunc(numberOf(input)));
      this.fill(0);
    } else {
      super(input.length);
      this.set(input);
    }
  }
  set(from: ArrayLike<Value>, offset: Value = 0): void {
    const at = numberOf(offset);
    const copy = Array.from(from);
    if (at < 0 || at + copy.length > this.length) {
      throw new RangeError('Outside the array');
    }
    copy.forEach((value, i) => {
      this[at + i] = value;
    });
  }
  subarray(start: Value = 0, end: Value = this.length): Floats {
    const offset = (index: number) =>
      index < 0 ? Math.max(this.length + index, 0) : Math.min(this.length, index);
    const a = offset(numberOf(start));
    const b = offset(numberOf(end));
    const view = new Floats(Math.max(0, b - a));
    for (let i = a; i < b; i++) {
      Object.defineProperty(view, i - a, {
        enumerable: true,
        configurable: true,
        get: () => this[i],
        set: (value: Value) => {
          this[i] = value;
        },
      });
    }
    return view;
  }
  override sort(compare?: (a: Value, b: Value) => number): this {
    return super.sort(compare ?? ((a, b) => numberOf(a) - numberOf(b)));
  }
}

export function List(...items: unknown[]) {
  if (items.length === 1 && typeof plain(items[0]) === 'number') {
    return new Array<unknown>(Number(items[0]));
  }
  return items;
}

export const isArray = (value: unknown) => !(value instanceof Floats) && Array.isArray(value);
export const isFloat = (value: unknown) => value instanceof Floats || value instanceof Float64Array;

/** Two equal numeric keys refer to the same entry even when two different calculations produced them. */
export class Keys extends Map<unknown, unknown> {
  override get(key: unknown): unknown {
    return super.get(plain(key));
  }
  override has(key: unknown): boolean {
    return super.has(plain(key));
  }
  override set(key: unknown, value: unknown): this {
    return super.set(plain(key), value);
  }
  override delete(key: unknown): boolean {
    return super.delete(plain(key));
  }
}
export class Members extends Set<unknown> {
  override add(key: unknown): this {
    return super.add(plain(key));
  }
  override has(key: unknown): boolean {
    return super.has(plain(key));
  }
  override delete(key: unknown): boolean {
    return super.delete(plain(key));
  }
}

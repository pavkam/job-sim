/** Reads a number back: the formula it came from, each step with its source and error, and the same calculation with other inputs. */
import type { MathNode } from '../../src/contract';
import {
  standardError,
  worked,
  type Place,
  type Single,
  type Text,
  type Uncertainty,
} from './number';

/** Goes through the calculation again, with each number that was given taken from `given`. One that is used twice is asked for once. */
export function evaluate(result: Single, given: (input: Single) => number): number {
  const known = new Map<Single, number>();
  const at = (one: Single): number => {
    const before = known.get(one);
    if (before !== undefined) {
      return before;
    }
    const { how, of } = one.made;
    const value =
      how === 'given' ? given(one) : how === 'exact' ? one.value : worked(how, of.map(at));
    known.set(one, value);
    return value;
  };
  return at(result);
}

const DIGITS = 3;
const plain = (value: number): string =>
  Number(value.toPrecision(DIGITS)).toLocaleString('en-US', { maximumSignificantDigits: DIGITS });
/** A value in words of its unit. Large counts in full, so that anyone can work it out again. */
export function say(value: number, unit: Single['unit']): string {
  switch (unit) {
    case 'share':
      return `${Number((value * 100).toPrecision(DIGITS + 1))}%`;
    case 'of GDP':
      return `${Number((value * 100).toPrecision(DIGITS + 1))}% of GDP`;
    case 'people':
      return Math.round(value).toLocaleString('en-US');
    case 'dollars':
    case 'dollars a year':
    case 'dollars a year each':
      return `$${Math.round(value).toLocaleString('en-US')}`;
    case 'ratio':
    case 'index':
    case 'count':
      return plain(value);
    default:
      return `${plain(value)} ${unit}`;
  }
}

const firstOf = (text: Text): string =>
  typeof text === 'string' ? text : (Object.values(text)[0] ?? '');
/** The name of a number: what somebody wrote beside it, else its place in the source. */
const nameOf = ({ what, parts }: Single): string => {
  const from = parts[0]?.from;
  return what ?? (from ? `${from.source.title}, ${firstOf(from.at)}` : 'Result');
};

interface Written {
  readonly text: string;
  readonly math: MathNode;
  /** How tightly it holds together: 1 for sums, 2 for products, 3 for a single thing. */
  readonly holds: 1 | 2 | 3;
}
const bracketed = ({ text, math, holds }: Written, atLeast: number): Written =>
  holds >= atLeast
    ? { text, math, holds }
    : { text: `(${text})`, math: ['mrow', {}, ['mo', {}, '('], math, ['mo', {}, ')']], holds: 3 };
const row = (all: readonly Written[], sign: string): MathNode => [
  'mrow',
  {},
  ...all.flatMap(({ math }, k): MathNode[] => (k === 0 ? [math] : [['mo', {}, sign], math])),
];
const between = (all: readonly Written[], sign: string): string =>
  all.map(({ text }) => text).join(` ${sign} `);

/**
 * Writes out one calculation. Numbers with a name of their own stand in it by that name, or by their value. With `whole` it goes on
 * through all of them to the numbers that were given.
 */
function written(one: Single, leaf: (one: Single) => Written, whole = false, top = true): Written {
  const { how, of } = one.made;
  const goesOn = top || (whole && isWorkedOut(one));
  if (how === 'given' || how === 'exact' || (how === 'named' && !goesOn)) {
    return leaf(one);
  }
  if (how === 'named') {
    return written(of[0]!, leaf, whole);
  }
  const inside = of.map(each => written(each, leaf, whole, false));
  if (how === 'over') {
    const [a, b] = inside as [Written, Written];
    return {
      text: `${bracketed(a, 2).text} ÷ ${bracketed(b, 3).text}`,
      math: ['mfrac', {}, a.math, b.math],
      holds: 2,
    };
  }
  const [sign, needs, holds] =
    how === 'times' ? (['×', 2, 2] as const) : ([how === 'minus' ? '−' : '+', 1, 1] as const);
  // What is taken off has to hold together: a − (b + c).
  const parts = inside.map((each, k) => bracketed(each, how === 'minus' && k > 0 ? 2 : needs));
  return { text: between(parts, sign), math: row(parts, sign), holds };
}
/** Whether there is a calculation behind it, under whatever names. */
const isWorkedOut = ({ made: { how, of } }: Single): boolean =>
  how === 'named' ? isWorkedOut(of[0]!) : how !== 'given' && how !== 'exact';
const byName = (one: Single): Written => ({
  text: nameOf(one),
  math: ['mtext', {}, nameOf(one)],
  holds: 3,
});
/** How a number is written where it stands in a formula. */
export type Saying = (one: Single, name: string) => string;
const byValue =
  (saying: Saying) =>
  (one: Single): Written => {
    const text = saying(one, nameOf(one));
    return { text, math: ['mn', {}, text], holds: 3 };
  };

/** The whole calculation in one formula, from nothing but numbers that were given. */
export function formulaOf(
  result: Single,
  saying: Saying,
): { readonly text: string; readonly math: MathNode } {
  const { text, math } = written(result, byValue(saying), true);
  return { text, math };
}

export interface Step {
  readonly name: string;
  /** The number itself. */
  readonly of: Single;
  /** What stands behind it: somebody's publication, a guess of ours with its reason, a definition, or the steps before. */
  readonly kind: 'statistic' | 'assumption' | 'definition' | 'calculated';
  readonly value: string;
  /** One standard error, or that nobody states one. */
  readonly error: string;
  /** The formula with names and with numbers. Only for what was worked out. */
  readonly formula?: string;
  readonly numbers?: string;
  readonly math?: { readonly formula: MathNode; readonly numbers: MathNode };
  /** Where a number that was given comes from, and where its error stands. */
  readonly source?: StepSource;
  readonly errorSource?: StepSource;
}
export interface StepSource {
  readonly title: string;
  readonly url: string;
  readonly at: string;
  readonly read: string;
}
const sourceOf = ({ source: { title, url, read }, at }: Place): StepSource => ({
  title,
  url,
  at: firstOf(at),
  read,
});

const inWords = ({ atLeast, notStated }: Uncertainty, unit: Single['unit']): string => {
  const known = atLeast > 0 ? `± ${say(atLeast, unit)}` : '';
  if (notStated.length === 0) {
    return known || 'exact';
  }
  const missing = `${notStated.length} ${notStated.length === 1 ? 'input states no error' : 'inputs state no error'}`;
  return known ? `at least ${known}, ${missing}` : `not stated: ${missing}`;
};

/**
 * Every step from the numbers that were given to the result, each once and after what it needs. The result comes last. In the
 * formula with numbers each stands as `saying` writes it.
 */
export function stepsOf(
  result: Single,
  saying: Saying = one => say(one.value, one.unit),
): readonly Step[] {
  const seen = new Set<Single>();
  const steps: Step[] = [];
  const visit = (one: Single, shown: boolean): void => {
    if (seen.has(one)) {
      return;
    }
    seen.add(one);
    // A name for a number that was given is no step of its own.
    const [inner] = one.made.how === 'named' ? one.made.of : [];
    const given = inner?.made.how === 'given' ? inner : one.made.how === 'given' ? one : undefined;
    if (given !== undefined && given !== one) {
      if (seen.has(given)) {
        return;
      }
      seen.add(given);
    }
    if (given === undefined) {
      one.made.of.forEach(each =>
        visit(each, each.made.how === 'named' || each.made.of.length === 0),
      );
    }
    if (!shown || (inner !== undefined && given === undefined && inner.made.how === 'exact')) {
      return;
    }
    const { from, error } = one.parts[0] ?? {};
    const worksOut = given === undefined && one.made.how !== 'exact';
    const [formula, numbers] = [written(one, byName), written(one, byValue(saying))];
    const said = given?.said;
    steps.push({
      name: nameOf(one),
      of: one,
      kind: worksOut
        ? 'calculated'
        : given === undefined
          ? 'definition'
          : from
            ? 'statistic'
            : 'assumption',
      value: say(one.value, one.unit),
      error:
        given === undefined
          ? inWords(one.error(), one.unit)
          : said === undefined || said === 'not stated'
            ? 'not stated'
            : `± ${say(standardError(given.value, said), given.unit)}`,
      ...(worksOut && {
        formula: formula.text,
        numbers: numbers.text,
        math: { formula: ['math', {}, formula.math], numbers: ['math', {}, numbers.math] },
      }),
      ...(from && { source: sourceOf(from) }),
      ...(error && { errorSource: sourceOf(error.from) }),
    });
  };
  visit(result, true);
  return steps;
}

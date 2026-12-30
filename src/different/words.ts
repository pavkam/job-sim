/** The sentences of one country, and what the (i) of each says. */
import {
  INDICATORS,
  type Country,
  type Explanation,
  type ExplanationStep,
  type FactKey,
  type Unit,
} from '../contract';
import { formatValue } from '../app/format';
import type { Difference } from './choose';
import { IN_THE_EU, sizeInGdp, THINGS, type Said, type Side, type Thing } from './things';

export interface Line {
  readonly id: string;
  readonly said: Said;
  readonly why: string | undefined;
  readonly isRead: boolean;
  readonly keys: readonly FactKey[];
  readonly derive: (explanation: Explanation) => Explanation;
}

export interface OtherValue {
  readonly text: string;
  readonly isEstimate: boolean;
  readonly keys: readonly FactKey[];
}

export const plain = ({ before, number, after }: Said): string => before + number + after;

function ordinal(rank: number): string {
  const tens = rank % 100;
  const end = tens > 10 && tens < 14 ? 'th' : (['th', 'st', 'nd', 'rd'][rank % 10] ?? 'th');
  return `${rank}${end}`;
}

function unitOf(thing: Thing): Unit {
  const [indicator] = thing.keys[0]!.split(':');
  return thing.id === 'fifths' ? 'ratio' : INDICATORS.find(({ id }) => id === indicator)!.unit;
}

function stepsOf(thing: Thing, one: Difference): readonly ExplanationStep[] {
  const { isMore, rank, of, middle, alike } = one;
  if (thing.theme === 'interest rate') {
    return [{ text: `It is so in ${alike} of the ${of} countries for which this is known.` }];
  }
  const end = isMore ? 'highest' : 'lowest';
  const place = rank === 1 ? `the ${end}` : `the ${ordinal(rank)} ${end}`;
  const unit = unitOf(thing);
  return [
    { text: `This is ${place} of the ${of} countries with a published figure.` },
    { text: `In the country in the middle it is ${formatValue(middle, unit)}.` },
  ];
}

const CHOSEN =
  'We show what sets a country furthest apart from all others and from those with a similar income. Only published figures count, none of our estimates. What a run reads counts more.';

/** Why it matters, where a run of this country bears it out. */
export function whyIn({ iso3, facts }: Country, { why }: Side): string | undefined {
  const isTrue = why && !why.except?.includes(iso3) && (!why.needs || facts[why.needs]);
  return isTrue ? why.text : undefined;
}

const REGIME = 'monetary_regime:';
/** Who sets the interest rate there, in the words that follow the name of a country. */
const RATES: Readonly<Record<string, string>> = {
  target: 'sets its own',
  union: 'shares it with other countries',
  peg: 'money tied to another',
  basket: 'money tied to several others',
  dollarised: 'uses the money of another country',
  none: 'none of the kinds that we can model',
};

/** As the sentences say it: from one GDP on in years. */
const sizeOf = (value: number, unit: Unit): string =>
  unit === 'share_of_gdp' && value >= 0 ? `${sizeInGdp(value)} of GDP` : formatValue(value, unit);

/** The same fact in the country beside it, as "−7.6% of GDP", or nothing where nobody publishes it. */
export function valueIn(country: Country, id: string): OtherValue | undefined {
  const thing = THINGS.find(one => one.id === id)!;
  if (thing.theme === 'interest rate') {
    const key = Object.keys(country.facts).find((one): one is FactKey => one.startsWith(REGIME));
    const kind = key?.slice(REGIME.length).split('|')[0];
    const how = kind && RATES[kind];
    const isOutside = id === 'rate_own' && !IN_THE_EU.includes(country.iso3);
    const text = how && (isOutside ? `not in the European Union, ${how}` : how);
    return key && text
      ? { text, isEstimate: country.facts[key]?.quality === 'estimated', keys: [key] }
      : undefined;
  }
  const fact = thing.read(country);
  return (
    fact && {
      text: thing.there?.(fact.value) ?? sizeOf(fact.value, unitOf(thing)),
      isEstimate: fact.quality === 'estimated',
      keys: thing.keys,
    }
  );
}

/** Numbers this close, as a part of the larger one, tell no difference between two countries. */
const ALIKE = 0.2;

function isAlike(country: Country, other: Country, id: string): boolean {
  const thing = THINGS.find(one => one.id === id)!;
  if (thing.theme === 'interest rate') {
    const there = valueIn(other, id);
    return there !== undefined && valueIn(country, id)?.text === there.text;
  }
  const [a, b] = [thing.read(country)?.value, thing.read(other)?.value];
  return (
    a !== undefined &&
    b !== undefined &&
    Math.abs(a - b) <= ALIKE * Math.max(Math.abs(a), Math.abs(b))
  );
}

/** Below so many lines, what both have, but one far more of it, stays too. */
const ENOUGH = 3;

/**
 * What sets a country apart from the one beside it. Where both are alike there is nothing to say, even if few lines are left. What
 * sets both apart from the world in the same way goes too, but only as far as enough is left.
 */
export function apart(
  { country, own }: { readonly country: Country; readonly own: readonly Difference[] },
  other: { readonly country: Country; readonly own: readonly Difference[] },
): readonly Difference[] {
  const differ = own.filter(({ id }) => !isAlike(country, other.country, id));
  const isShared = ({ id, isMore }: Difference) =>
    other.own.some(one => one.id === id && one.isMore === isMore);
  const kept = differ
    .filter(isShared)
    .slice(0, Math.max(0, ENOUGH - differ.filter(one => !isShared(one)).length));
  return differ.filter(one => !isShared(one) || kept.includes(one));
}

export function linesOf(country: Country, differences: readonly Difference[]): readonly Line[] {
  return differences.flatMap(one => {
    const thing = THINGS.find(({ id }) => id === one.id);
    const side = one.isMore ? thing?.more : thing?.less;
    const fact = thing?.read(country);
    if (!thing || !side || !fact) {
      return [];
    }
    const said = side.say(fact.value);
    const derive = (found: Explanation): Explanation => ({
      ...found,
      ...(thing.id === 'fifths' && { value: fact.value, unit: 'ratio', quality: fact.quality }),
      steps: [...found.steps, ...stepsOf(thing, one), { text: CHOSEN }],
    });
    return [
      {
        id: thing.id,
        said,
        why: whyIn(country, side),
        isRead: thing.isRead,
        keys: thing.keys,
        derive,
      },
    ];
  });
}

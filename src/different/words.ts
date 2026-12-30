/** The sentences of one country, and what the (i) of each says. */
import {
  INDICATORS,
  type Country,
  type Explanation,
  type ExplanationStep,
  type FactKey,
} from '../contract';
import { formatValue } from '../app/format';
import type { Difference } from './choose';
import { THINGS, type Said, type Side, type Thing } from './things';

export interface Line {
  readonly id: string;
  readonly said: Said;
  readonly why: string | undefined;
  readonly isRead: boolean;
  readonly keys: readonly FactKey[];
  readonly derive: (explanation: Explanation) => Explanation;
}

export const plain = ({ before, number, after }: Said): string => before + number + after;

function ordinal(rank: number): string {
  const tens = rank % 100;
  const end = tens > 10 && tens < 14 ? 'th' : (['th', 'st', 'nd', 'rd'][rank % 10] ?? 'th');
  return `${rank}${end}`;
}

function stepsOf(thing: Thing, one: Difference): readonly ExplanationStep[] {
  const { isMore, rank, of, middle, alike } = one;
  if (thing.theme === 'interest rate') {
    return [{ text: `It is so in ${alike} of the ${of} countries for which this is known.` }];
  }
  const end = isMore ? 'highest' : 'lowest';
  const place = rank === 1 ? `the ${end}` : `the ${ordinal(rank)} ${end}`;
  const [indicator] = thing.keys[0]!.split(':');
  const unit =
    thing.id === 'fifths' ? 'ratio' : INDICATORS.find(({ id }) => id === indicator)!.unit;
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

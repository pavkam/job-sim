import { follows } from '../model/centralBank';
import type { Currency } from '../model/currency';

/**
 * What can't be in a story where machines take jobs, whatever the rules. The table of the new rules isn't written while a run shows it,
 * so a fault in a rule shows by itself and not only to who reads all rows.
 */
export interface Told {
  /** Against the start, a share of it, at the end of each year. */
  readonly gdp: readonly number[];
  /** Out of work against the start, a share of all who work or look for work, at the end of each year. */
  readonly unemploymentRate: readonly number[];
  /** People at work against the start, a share of them, at the end of each year. */
  readonly employed: readonly number[];
  /** Out of work at the start, the same share. */
  readonly unemployed0: number;
  /** What the story by itself adds by the end to what can be made, a share of GDP at the start. */
  readonly added: number;
  /** What machines and the people at work can make by the end, against the start, a share of GDP at the start. */
  readonly canMake: number;
  /** Jobs that the story itself takes by the end, and those that it opens, shares of all jobs at the start. */
  readonly lost: number;
  readonly created: number;
}

/**
 * Whose bank can take a boom back here, as the engine itself has it and not by a list of names: one that looks at this country, alone or
 * with others, one abroad that doesn't see it, or none.
 */
export type BankHere = 'answers' | 'from abroad' | 'none';
export const bankHere = ({ bank, follows: whose }: Pick<Currency, 'bank' | 'follows'>): BankHere =>
  bank !== undefined && bank !== follows ? 'answers' : whose !== undefined ? 'from abroad' : 'none';

/** What the page shows is rounded to this, so less than it is no finding. */
const SHOWN = 0.001;
/** Below this part out of work, nobody is left whom a company could hire. */
const NOBODY_LEFT = 0.01;

const inPercent = (share: number): string => (100 * share).toFixed(1);

/** In how many years more people are at work at the end than at the start, where it is two or more. */
export function moreAtWork({ employed }: Pick<Told, 'employed'>): string | undefined {
  const years = employed.filter(change => change > SHOWN).length;
  return years >= 2
    ? `more people at work than at the start at the end of ${years} years, by up to ${inPercent(Math.max(...employed))}%`
    : undefined;
}

/**
 * Where fewer are out of work than at the start for two years or more, though no more have work: the part of all who worked or looked for
 * work that no longer does either at the end. So a lower number out of work isn't read as good news.
 */
export function gaveUp({
  employed,
  unemploymentRate,
  unemployed0,
}: Pick<Told, 'employed' | 'unemploymentRate' | 'unemployed0'>): number | undefined {
  const fewer = unemploymentRate.filter(change => change < -SHOWN).length;
  if (fewer < 2 || moreAtWork({ employed })) {
    return undefined;
  }
  const outNow = unemployed0 + unemploymentRate.at(-1)!;
  return 1 - ((1 + employed.at(-1)!) * (1 - unemployed0)) / (1 - outNow);
}

/** Fewer out of work than a country can have, where it began with more. */
function nobodyLeft({ unemploymentRate, unemployed0 }: Told): string | undefined {
  const least = unemployed0 + Math.min(...unemploymentRate);
  return unemployed0 >= NOBODY_LEFT && least < NOBODY_LEFT
    ? `only ${inPercent(least)}% out of work, ${inPercent(unemployed0)}% at the start`
    : undefined;
}

/** What a bank takes back: more people at work than at the start, or nobody left to hire. */
export const overheats = (told: Told): string[] =>
  [moreAtWork(told), nobodyLeft(told)].filter(what => what !== undefined);

/**
 * One line for each thing that can't be. In a story of lost jobs nobody hires more people than before for long: a bank takes such a boom
 * back. Where the engine has no bank that looks at the country nothing does, so the page says that it is no result yet. `boomExplained`:
 * its own bank should have done it, somebody has tested why it doesn't, and the page says it.
 */
export function cannotBe(
  told: Told,
  { bank = 'answers', boomExplained = false }: { bank?: BankHere; boomExplained?: boolean } = {},
): string[] {
  const { gdp, canMake, lost, created } = told;
  const end = gdp.at(-1)!;
  const boom = boomExplained ? undefined : moreAtWork(told);
  const left = nobodyLeft(told);
  return [
    ...(bank === 'answers' ? [boom, left].filter(what => what !== undefined) : []),
    ...(end > canMake + SHOWN
      ? [
          `GDP ends at ${inPercent(end)}% against the start, machines and people can make ${inPercent(canMake)}%`,
        ]
      : []),
    ...(created > lost + SHOWN
      ? [`the story opens ${inPercent(created)}% of the jobs and takes ${inPercent(lost)}%`]
      : []),
  ];
}

/** Something found in one run of a country, and how much of it. */
export interface Found {
  readonly where: string;
  readonly run: string;
  readonly size: number;
}
/** One entry a country, the largest first: in which runs it was found, the one with the most of it in front. */
export function byCountry(
  found: readonly Found[],
): { where: string; runs: string[]; most: number }[] {
  const of = new Map<string, Found[]>();
  for (const one of found) {
    of.set(one.where, [...(of.get(one.where) ?? []), one]);
  }
  return [...of]
    .map(([where, some]) => {
      const sorted = [...some].sort((a, b) => Math.abs(b.size) - Math.abs(a.size));
      return { where, runs: sorted.map(({ run }) => run), most: sorted[0]!.size };
    })
    .sort((a, b) => Math.abs(b.most) - Math.abs(a.most));
}

/**
 * More output at the end than the story itself adds. That can be, where a bank's lower rate gets people hired who lost their work, so it is
 * no fault by itself. But it is much to ask of a bank, so the table names it.
 */
export function moreThanAdded({ gdp, added }: Told): string | undefined {
  const end = gdp.at(-1)!;
  const own = Math.max(0, added);
  return end > own + SHOWN
    ? `GDP ends ${inPercent(end)}% above the start, the story itself adds ${inPercent(own)}%`
    : undefined;
}

/** Points of GDP and of the rate by which they rise in five years before we call it running away: a point and half a point a year. */
const FAST = { debt: 0.05, rate: 0.025 };

/**
 * What of the state's debt and the bank's rate rises ever faster: more in the last five years than in the five before. Then the numbers at
 * the end say when the story stops, and not where a country ends. Both limits are judgement.
 */
export function runsAway({
  publicDebt,
  rate,
}: {
  readonly publicDebt: readonly number[];
  readonly rate?: readonly number[] | undefined;
}): string[] {
  const rises = (name: string, values: readonly number[], fast: number): string[] => {
    const [end, middle, before] = [values.at(-1), values.at(-6), values.at(-11)];
    if (end === undefined || middle === undefined || before === undefined) {
      return [];
    }
    const [last, earlier] = [end - middle, middle - before];
    return last > fast && last > earlier
      ? [
          `${name} rises by ${inPercent(last)} points in the last five years, by ${inPercent(earlier)} in the five before`,
        ]
      : [];
  };
  return [
    ...rises('the state’s debt', publicDebt, FAST.debt),
    ...rises('the bank’s rate', rate ?? [], FAST.rate),
  ];
}

/** Points of GDP: what counts as still on the move in five years, and as up and down again within ten. A choice of ours for the page. */
const MOVES = 0.02;
const TURNS = 0.01;
/** By how much a path moved in its last five years, and in the five before. */
export const lastMoves = (gdp: readonly number[]): { last: number; before: number } => ({
  last: gdp.at(-1)! - gdp.at(-6)!,
  before: gdp.at(-6)! - gdp.at(-11)!,
});
/**
 * Whether the last number of a path is no place where it stays: it still moves, or it went up and down within ten years. A path that is about
 * to turn can't be told from one that has settled, so that this finds nothing doesn't make a number a level.
 */
export function stillMoving(gdp: readonly number[]): boolean {
  let [low, high, up, down] = [Infinity, -Infinity, 0, 0];
  for (const one of gdp.slice(-11)) {
    [low, high] = [Math.min(low, one), Math.max(high, one)];
    [up, down] = [Math.max(up, one - low), Math.max(down, high - one)];
  }
  return Math.abs(lastMoves(gdp).last) >= MOVES || Math.min(up, down) >= TURNS;
}

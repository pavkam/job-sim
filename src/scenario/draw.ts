/**
 * From a few answers about AI to the curves that the engine plays. Pure: the same answers and the same country always give the
 * same curves. The form is explained in docs/SCENARIOS.md.
 */
import type { GroupId, Yearly } from '../contract';
import { GROUP_IDS } from '../contract';
import {
  DIAL_STEPS,
  lengthOf,
  mapGroups,
  rounded,
  SHARE_STEPS,
  WEIGHT_STEPS,
} from '../curves/shape';
import type { CurveDraft, Line, Span } from '../curves/shape';
import { AI_START, ROBOTS_START } from './judgements';

export interface Answers {
  /** How much better AI gets each year: 0.25 is a quarter. */
  readonly growth: number;
  /** The last year in which it gets better. Null: it goes on. */
  readonly stops: number | null;
  /** In this year it gets `times` as good at once. */
  readonly leap: { readonly year: number; readonly times: number } | null;
  /** Years until half of what AI can do is in use, beyond what is in use today. */
  readonly useYears: number;
  /** The first year in which robots are sold, and the years until half of what they can do is in use. */
  readonly robots: { readonly year: number; readonly useYears: number } | null;
  /** The part of the time saved that costs jobs while AI does little of a job. With the rest companies make more. See `jobsLost`. */
  readonly costsJobs: number;
  /** New jobs for each one lost, how many years later, and their pay against the old one. */
  readonly newWork: { readonly share: number; readonly later: number; readonly pay: number };
}

/** An occupation, as far as the answers need it. */
export interface Work {
  readonly id: string;
  readonly group: GroupId;
  /** People in it. Only their proportions count. */
  readonly people: number;
  /** Share of its tasks that today's AI can do, 0 to 1. */
  readonly exposure: number;
  /** Shares of its tasks that need hands, and that robots could do when they come: a part of those, so that no task is counted twice. */
  readonly hands: number;
  readonly robots: number;
}

export const SPAN: Span = { from: 2027, to: 2045 };
export const YEARS: readonly number[] = Array.from(
  { length: lengthOf(SPAN) },
  (_, k) => SPAN.from + k,
);

/** Running totals for each year, as shares of the work or the jobs at the start. */
export interface Course {
  /** What AI and robots could do. */
  readonly reach: readonly number[];
  /** What is really done by them. */
  readonly use: readonly number[];
  readonly lost: readonly number[];
  readonly created: readonly number[];
}

export interface Drawn {
  readonly draft: CurveDraft;
  /** Share of the work that is in firms with AI in the country today. */
  readonly from: number;
  readonly country: Course;
  /** What AI and robots could do if they got better without end. Without robots work with hands stays out of reach. */
  readonly ceiling: number;
  readonly groups: Readonly<Record<GroupId, Course>>;
}

/** How long it takes from `start` until half of the rest has it, counted in the time that a speed of 1 needs. */
const wayFrom = (start: number) => Math.log((1 + start) / start);

/**
 * Part of the gap that closes in year `k` after the start, 1 for the first. New technology spreads slowly at first, then fast, then
 * slowly again (a logistic curve). It begins with `start` of all, and after `years` half of the rest has it. A country where less is
 * in use today, `from`, goes the same way at the same speed, but from further back.
 */
export function closes(years: number, start: number, k: number, from = start): number {
  const rate = wayFrom(start) / years;
  const left = (time: number) => 1 / (1 + (from / (1 - from)) * Math.exp(rate * time));
  return 1 - left(k) / left(k - 1);
}

/** Years until half of the rest uses AI in a country that begins with `from`, when it takes `years` in the US. */
export const yearsFrom = (from: number, years: number): number =>
  (years * wayFrom(from)) / wayFrom(AI_START);

/** How good AI is in each year of the span. Today, the year before it, is 1. */
export function abilityOf({ growth, stops, leap }: Answers): number[] {
  let ability = 1;
  return YEARS.map(year => {
    ability *= stops === null || year <= stops ? 1 + growth : 1;
    ability *= leap?.year === year ? leap.times : 1;
    return ability;
  });
}

/**
 * Share of the tasks that software can do. Each doubling of its ability takes the same part of what is left, so today it is the
 * published exposure and it never falls. Work with hands is out of its reach.
 */
export const softwareReach = ({ exposure, hands }: Work, ability: number): number =>
  partOf(1 - hands, exposure, ability);

/** The same law for robots and the work with hands. AI steers them, so they get better as it does. When they come, their ability is 1. */
export const robotReach = ({ robots, hands }: Work, ability: number): number =>
  partOf(hands, robots, ability);

/** What is reached of `all`, when `today` of it is reached with an ability of 1. */
const partOf = (all: number, today: number, ability: number): number =>
  all <= 0 ? 0 : all * (1 - (1 - Math.min(1, today / all)) ** ability);

/**
 * Jobs lost in an occupation in which AI and robots do `use` of the work. A little help makes people faster, and `costsJobs` of
 * the time saved costs jobs. The more is done, the more of it does, because nobody pays for a job in which nothing is left to do.
 */
export const jobsLost = (use: number, costsJobs: number): number =>
  use * (costsJobs + (1 - costsJobs) * use);

/** What is in use follows what is possible: every year a part of the gap closes. Nothing spreads before the year `first`. */
function follow(
  possible: readonly number[],
  years: number,
  start: number,
  { first = 0, from = start }: { readonly first?: number; readonly from?: number },
): number[] {
  let used = 0;
  return possible.map((value, k) =>
    k < first ? 0 : (used += closes(years, start, k - first + 1, from) * (value - used)),
  );
}

const average = (list: readonly Work[], of: (work: Work) => number): number => {
  const people = list.reduce((sum, one) => sum + one.people, 0);
  return people > 0 ? list.reduce((sum, one) => sum + one.people * of(one), 0) / people : 0;
};

function courseOf(answers: Answers, one: Work, ability: readonly number[], from: number) {
  const { robots, useYears } = answers;
  const software = ability.map(value => softwareReach(one, value));
  const come = robots ? YEARS.indexOf(robots.year) : -1;
  const machines = ability.map((value, k) =>
    come < 0 || k < come ? 0 : robotReach(one, value / ability[come]!),
  );
  const [bySoftware, byRobots] = [
    follow(software, useYears, AI_START, { from }),
    follow(machines, robots?.useYears ?? useYears, ROBOTS_START, { first: Math.max(0, come) }),
  ];
  // Robots do only what needs hands, software only what doesn't. So the two never do the same task twice.
  const use = bySoftware.map((value, k) => value + byRobots[k]!);
  return {
    reach: software.map((value, k) => value + machines[k]!),
    use,
    lost: use.map(value => jobsLost(value, answers.costsJobs)),
    // Of the jobs lost so far robots have the part that they have of the work that machines do.
    toRobots: use.map((value, k) =>
      value > 0 ? (jobsLost(value, answers.costsJobs) * byRobots[k]!) / value : 0,
    ),
  };
}

/** From running totals. They are rounded before the years are taken apart, so that the years never add up to more than all. */
function toLine(totals: readonly number[]): Line {
  const steps = totals.map(value => rounded(value, SHARE_STEPS));
  const values = steps.map((value, k) => rounded(value - (steps[k - 1] ?? 0), SHARE_STEPS));
  const first = values.findIndex(value => value > 0);
  return {
    start: SPAN.from + Math.max(0, first),
    end: first < 0 ? SPAN.to : SPAN.from + values.findLastIndex(value => value > 0),
    values,
  };
}

/**
 * How much of the lost jobs of its group each occupation takes: by what it has lost itself by the last year. Only the
 * proportions inside a group count, so the largest of each is 1.
 */
function weightsOf(work: readonly Work[], of: (work: Work) => number): Record<string, number> {
  const most = (group: GroupId) =>
    Math.max(...work.filter(one => one.group === group).map(one => of(one)));
  return Object.fromEntries(
    work
      .map(one => [one.id, rounded(of(one) / (most(one.group) || 1), WEIGHT_STEPS)] as const)
      .filter(([, weight]) => weight > 0),
  );
}

/**
 * Which part of the jobs lost in each year robots take, from two running totals. Neither total ever falls, so it lies between 0
 * and 1. Undefined where robots take none.
 */
function partOfRobots(toRobots: Yearly, lost: Yearly): number[] | undefined {
  const parts = lost.map((value, k) => {
    const more = value - (lost[k - 1] ?? 0);
    const part = more > 0 ? (toRobots[k]! - (toRobots[k - 1] ?? 0)) / more : 0;
    return rounded(Math.min(1, Math.max(0, part)), WEIGHT_STEPS);
  });
  return parts.some(part => part > 0) ? parts : undefined;
}

/** `from` is the share of work that is in firms with AI in the country today. */
export function drawScenario(
  answers: Answers,
  work: readonly Work[],
  from: number = AI_START,
): Drawn {
  const ability = abilityOf(answers);
  const { newWork } = answers;
  const paths = new Map(work.map(one => [one, courseOf(answers, one, ability, from)]));

  const yearlyOf = (list: readonly Work[], which: 'reach' | 'use' | 'lost' | 'toRobots') =>
    YEARS.map((_, k) => average(list, one => paths.get(one)![which][k]!));
  const over = (list: readonly Work[]): Course => {
    const yearly = (which: 'reach' | 'use' | 'lost') => yearlyOf(list, which);
    const lost = yearly('lost');
    const created = YEARS.map((_, k) => newWork.share * (lost[k - newWork.later] ?? 0));
    return { reach: yearly('reach'), use: yearly('use'), lost, created };
  };

  const inGroup = mapGroups(id => work.filter(({ group }) => group === id));
  const groups = mapGroups(id => over(inGroup[id]));
  const robotShare = Object.fromEntries(
    GROUP_IDS.map(
      id => [id, partOfRobots(yearlyOf(inGroup[id], 'toRobots'), groups[id].lost)] as const,
    ).filter(([, parts]) => parts !== undefined),
  );
  const pay = YEARS.map(() => rounded(newWork.pay, DIAL_STEPS));
  return {
    from,
    country: over(work),
    ceiling: answers.robots ? 1 : average(work, ({ hands }) => 1 - hands),
    groups,
    draft: {
      ...SPAN,
      lossesByOccupation: weightsOf(work, one => paths.get(one)!.lost.at(-1)!),
      ...(Object.keys(robotShare).length > 0 && { robotShare }),
      groups: mapGroups(id => ({
        lost: toLine(groups[id].lost),
        created: toLine(groups[id].created),
        pay,
      })),
    },
  };
}

/** Groups in the order in which they lose the most, for words and rows. */
export const hardestHit = ({ groups }: Drawn): GroupId[] =>
  GROUP_IDS.toSorted((a, b) => groups[b].lost.at(-1)! - groups[a].lost.at(-1)!);

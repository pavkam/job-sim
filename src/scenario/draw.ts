/**
 * From a few answers about AI to the curves that the engine plays. Pure: the same answers and the same country always give the
 * same curves. The form was agreed with the mathematician on task 623, see docs/SCENARIOS.md.
 */
import type { GroupId } from '../contract';
import { GROUP_IDS } from '../contract';
import { DIAL_STEPS, lengthOf, mapGroups, rounded, SHARE_STEPS } from '../curves/shape';
import type { CurveDraft, Line, Span } from '../curves/shape';

export interface Answers {
  /** How much better AI gets each year: 0.25 is a quarter. */
  readonly growth: number;
  /** The last year in which it gets better. Null: it goes on. */
  readonly stops: number | null;
  /** In this year it gets `times` as good at once. */
  readonly leap: { readonly year: number; readonly times: number } | null;
  /** Years until half of what AI can do is in use. */
  readonly useYears: number;
  /** The first year in which robots are sold, and the years until half of what they can do is in use. */
  readonly robots: { readonly year: number; readonly useYears: number } | null;
  /** The part of the time saved that costs jobs. With the rest companies make more. */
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
  /** Shares of its tasks that need hands, and that robots could do. */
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
  readonly country: Course;
  readonly groups: Readonly<Record<GroupId, Course>>;
}

/** Part of the gap that closes in a year, when half of it closes in `years`. */
export const closes = (years: number): number => 1 - 2 ** (-1 / years);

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
export function softwareReach({ exposure, hands }: Work, ability: number): number {
  const desk = 1 - hands;
  return desk <= 0 ? 0 : desk * (1 - (1 - Math.min(1, exposure / desk)) ** ability);
}

/** What is in use follows what is possible, every year by the same part of the gap. */
function follow(possible: readonly number[], years: number): number[] {
  const part = closes(years);
  let used = 0;
  return possible.map(value => (used += part * (value - used)));
}

const average = (list: readonly Work[], of: (work: Work) => number): number => {
  const people = list.reduce((sum, one) => sum + one.people, 0);
  return people > 0 ? list.reduce((sum, one) => sum + one.people * of(one), 0) / people : 0;
};

function courseOf(answers: Answers, one: Work, ability: readonly number[]) {
  const { robots, useYears } = answers;
  const software = ability.map(value => softwareReach(one, value));
  const machines = YEARS.map(year =>
    robots && year >= robots.year ? Math.min(one.robots, one.hands) : 0,
  );
  const [bySoftware, byRobots] = [
    follow(software, useYears),
    follow(machines, robots?.useYears ?? useYears),
  ];
  // Robots do only what needs hands, software only what doesn't. So the two never do the same task twice.
  return {
    reach: software.map((value, k) => value + machines[k]!),
    use: bySoftware.map((value, k) => value + byRobots[k]!),
    byRobots,
  };
}

/** Values of a year that say how much was added since the year before. */
const added = (totals: readonly number[]) => totals.map((value, k) => value - (totals[k - 1] ?? 0));

function toLine(yearly: readonly number[]): Line {
  const values = yearly.map(value => rounded(Math.max(0, value), SHARE_STEPS));
  const first = values.findIndex(value => value > 0);
  return {
    start: SPAN.from + Math.max(0, first),
    end: first < 0 ? SPAN.to : SPAN.from + values.findLastIndex(value => value > 0),
    values,
  };
}

export function drawScenario(answers: Answers, work: readonly Work[]): Drawn {
  const ability = abilityOf(answers);
  const { costsJobs, newWork } = answers;
  const courses = new Map(work.map(one => [one, courseOf(answers, one, ability)]));

  const over = (list: readonly Work[]): Course => {
    const yearly = (which: 'reach' | 'use') =>
      YEARS.map((_, k) => average(list, one => courses.get(one)![which][k]!));
    const use = yearly('use');
    const lost = use.map(value => costsJobs * value);
    const created = YEARS.map((_, k) => newWork.share * (lost[k - newWork.later] ?? 0));
    return { reach: yearly('reach'), use, lost, created };
  };

  const groups = mapGroups(id => over(work.filter(({ group }) => group === id)));
  const pay = YEARS.map(() => rounded(newWork.pay, DIAL_STEPS));
  // The engine can split the losses of a group by what software can do, but not yet by what robots can do.
  const robotsUse = average(work, one => courses.get(one)!.byRobots.at(-1)!);
  const country = over(work);
  const mostlySoftware = robotsUse * 2 <= country.use.at(-1)!;
  return {
    country,
    groups,
    draft: {
      ...SPAN,
      ...(mostlySoftware && { lossesWithin: 'exposure' as const }),
      groups: mapGroups(id => ({
        lost: toLine(added(groups[id].lost)),
        created: toLine(added(groups[id].created)),
        pay,
      })),
    },
  };
}

/** Groups in the order in which they lose the most, for words and rows. */
export const hardestHit = ({ groups }: Drawn): GroupId[] =>
  GROUP_IDS.toSorted((a, b) => groups[b].lost.at(-1)! - groups[a].lost.at(-1)!);

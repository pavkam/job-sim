/**
 * What the person playing decides. Everything the engine needs besides the country's data.
 */
import type { GroupId, Iso3 } from './ids';
import { GROUP_IDS } from './ids';
import type { PolicyId } from './policies';

/** The years a scenario may use. */
export const FIRST_YEAR = 2026;
export const LAST_YEAR = 2060;

/** One value for each calendar year of the scenario. The first belongs to `from`, the last to `to`. */
export type Yearly = readonly number[];

export interface GroupShock {
  /**
   * Jobs lost to the outside shock: the share (0 to 1) of the group's starting jobs lost during that year,
   * not the running total. Spread evenly over the twelve months.
   */
  readonly lost: Yearly;
  /** New jobs, read the same way: share of the group's starting jobs created during that year. */
  readonly created: Yearly;
  /** Pay of the jobs created that year compared with the group's starting pay, 0 to 1.5. 1 is the same pay. */
  readonly pay: Yearly;
}

export interface Scenario {
  /** A country, or WORLD for every country at once with this same shock. */
  readonly where: Iso3;
  /** The run covers January of `from` to December of `to`. */
  readonly from: number;
  readonly to: number;
  readonly groups: Readonly<Record<GroupId, GroupShock>>;
  /**
   * Which occupations of a group lose the jobs drawn for it. `evenly`, also when left out: all the same share.
   * `exposure`: more where generative AI can do more of the tasks (`automation_exposure`). It says nothing about robots.
   * The group as a whole loses the same either way.
   */
  readonly lossesWithin?: 'evenly' | 'exposure';
  /**
   * How much each occupation of a group loses of the jobs drawn for its group, relative to the others: occupation IDs of
   * data/taxonomy/occupations.csv with weights of 0 or more, such as the share of its jobs that robots or software take. Inside a
   * group the drawn losses are spread by weight × jobs; an occupation not named weighs 0, and its details follow their occupation.
   * A group without any named occupation goes by `lossesWithin`. The group as a whole loses the same either way.
   */
  readonly lossesByOccupation?: Readonly<Record<string, number>>;
  /** 1: companies produce as much without the people they let go. 0: output falls by all of their work. 2: twice as much, the most. */
  readonly outputKept: number;
  /**
   * Of the jobs each group loses to the shock in each year, the share (0 to 1) that robots take over; the rest is AI. It sets
   * what the machines cost a company. Absent for a group: all AI.
   */
  readonly robotShare?: Readonly<Partial<Record<GroupId, Yearly>>>;
  /** Multiplies what benefits pay and how long they last. 1 is as today, 0 is none, 2 is the most. */
  readonly benefits: number;
  /** What the state does about it, one of POLICIES. Absent: nothing new. Compare it with the same scenario without it. */
  readonly policy?: PolicyId;
  /** A story told everywhere. First try the saved world or the largest buyers, then use the whole world.
   * Absent for a run on its own, in particular a historical crisis. */
  readonly buyers?: 'first' | 'world' | 'unchanged';
  /** Same scenario, same data and same seed give exactly the same run. */
  readonly seed: number;
}

export function yearCount(scenario: Pick<Scenario, 'from' | 'to'>): number {
  return scenario.to - scenario.from + 1;
}
export function monthCount(scenario: Pick<Scenario, 'from' | 'to'>): number {
  return yearCount(scenario) * 12;
}

/**
 * The shares the engine uses: never negative, and losses stop when the group's starting jobs are used up.
 * The editor shows these, so that preview and run can't differ.
 */
export function effectiveShares(
  scenario: Scenario,
  group: GroupId,
  which: 'lost' | 'created',
): number[] {
  const wanted = scenario.groups[group][which];
  let left = 1;
  return Array.from({ length: yearCount(scenario) }, (_, k) => {
    const share = Math.max(0, wanted[k] ?? 0);
    if (which === 'created') {
      return share;
    }
    const taken = Math.min(share, left);
    left -= taken;
    return taken;
  });
}

export const PRESET_IDS = ['steady', 'slowStart', 'fastStart', 'sCurve', 'sudden', 'wave'] as const;
export type PresetId = (typeof PRESET_IDS)[number];

/** Height of a preset (0 to 1) at a position from 0 (first year) to 1 (last year). */
const PRESET_SHAPES: Readonly<Record<PresetId, (x: number) => number>> = {
  steady: () => 1,
  slowStart: x => 0.08 + 0.92 * x ** 2.2,
  fastStart: x => 0.08 + 0.92 * (1 - x) ** 2.2,
  sCurve: x => 0.04 + 0.96 / (1 + Math.exp(-10 * (x - 0.5))),
  sudden: x => (x <= 0 ? 1 : 0.1 * (1 - x)),
  wave: x => 0.1 + 0.9 * Math.sin(Math.PI * x) ** 2,
};

/** Yearly values of a ready-made curve from `start` to `end`, zero outside. `peak` is about its highest year. */
export function presetYears(
  preset: PresetId,
  span: Pick<Scenario, 'from' | 'to'>,
  start: number,
  end: number,
  peak: number,
): number[] {
  return Array.from({ length: yearCount(span) }, (_, k) => {
    const year = span.from + k;
    if (year < start || year > end) {
      return 0;
    }
    return peak * PRESET_SHAPES[preset](end === start ? 0 : (year - start) / (end - start));
  });
}

/** A scenario in which nothing happens. */
export function emptyScenario(where: Iso3, from: number, to: number): Scenario {
  const years = yearCount({ from, to });
  const quiet = (): GroupShock => ({
    lost: Array<number>(years).fill(0),
    created: Array<number>(years).fill(0),
    pay: Array<number>(years).fill(1),
  });
  return {
    where,
    from,
    to,
    groups: Object.fromEntries(GROUP_IDS.map(id => [id, quiet()])) as Record<GroupId, GroupShock>,
    outputKept: 1,
    benefits: 1,
    seed: 1,
  };
}

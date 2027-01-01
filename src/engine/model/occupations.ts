import {
  effectiveShares,
  factOf,
  GROUP_IDS,
  shareOut,
  type Country,
  type GroupId,
  type OccupationSeries,
  type Scenario,
  type Taxonomy,
} from '../../contract';

import { allocation, equation } from './named';

const sumOf = (values: readonly number[]): number => values.reduce((all, value) => all + value, 0);

/** Part of the group's starting jobs that the drawn losses have left, by month. `employed` is the part of it that can be laid off. */
function leftByDrawing(
  scenario: Scenario,
  group: GroupId,
  entries: number,
  employed: number,
): Float64Array {
  const lost = effectiveShares(scenario, group, 'lost');
  const left = new Float64Array(entries).fill(1);
  for (let m = 1; m < entries; m++) {
    left[m] = Math.max(0, left[m - 1]! - (employed * lost[Math.floor((m - 1) / 12)]!) / 12);
  }
  return left;
}

/** How the people of one group are spread over its occupations in a month: places in the list of occupations, and the weight of each. */
export interface InGroup {
  readonly list: readonly number[];
  readonly weightAt: (k: number, m: number) => number;
  /** Whether the weights of two months may differ. */
  readonly moves: (m: number, before: number) => boolean;
}

/** The spread by month, before anybody is counted. It hangs on what is drawn alone, so a month that runs can ask for its own. */
export function spreadInGroups(
  country: Country,
  { occupations }: Taxonomy,
  scenario: Scenario,
  entries: number,
  /** By group, the part that has an employer. Without it everybody can be laid off. */
  employed?: ArrayLike<number>,
): InGroup[] {
  const weights = occupations.map(
    ({ id }) => factOf(country, 'employment_by_occupation', id)?.value ?? 0,
  );
  return GROUP_IDS.map((group, g) => {
    const list = occupations.flatMap((one, k) =>
      one.group === group && one.parent === undefined ? [k] : [],
    );
    const left = leftByDrawing(scenario, group, entries, employed?.[g] ?? 1);
    const powers = powersOf(country, occupations, weights, list);
    const given = givenWeights(scenario, occupations, weights, list);
    const byExposure = given === undefined && scenario.lossesWithin === 'exposure';
    const moves = byExposure || given !== undefined;
    return {
      list,
      weightAt: (k, m) =>
        given !== undefined
          ? weights[k]! * Math.max(0, 1 - (1 - left[m]!) * given(k))
          : byExposure
            ? weights[k]! * left[m]! ** powers(k)
            : weights[k]!,
      moves: (m, before) => moves && left[m] !== left[before],
    };
  });
}

/**
 * Splits the people working in each group over its occupations. Evenly, every occupation keeps its share of the group. By exposure,
 * what the drawn losses leave of an occupation is what they leave of the group, to the power of its exposure divided by the
 * average exposure in the group. So it stays between nothing and all, and twice the exposure loses about twice as much at first.
 * By weights given for occupations (`lossesByOccupation`), the part an occupation loses of the drawn losses is the group's part times
 * its weight over the average weight of the group, at most all of it. All other changes, knock-on losses, returns and new jobs, are
 * shared by size.
 */
export function splitOccupations(
  country: Country,
  taxonomy: Taxonomy,
  people: readonly Float64Array[],
  scenario: Scenario,
  /** By group, the part that has an employer. Without it everybody can be laid off. */
  employed?: ArrayLike<number>,
): OccupationSeries[] {
  const { occupations } = taxonomy;
  const entries = people[0]!.length;
  const series = occupations.map(({ id }) => ({ id, people: new Float64Array(entries) }));
  const weights = occupations.map(
    ({ id }) => factOf(country, 'employment_by_occupation', id)?.value ?? 0,
  );
  const inside = occupations.map(({ id }) =>
    occupations.flatMap(({ parent }, k) => (parent === id ? [k] : [])),
  );
  const spread = spreadInGroups(country, taxonomy, scenario, entries, employed);
  spread.forEach(({ list, weightAt, moves }, g) => {
    for (let m = 0; m < entries; m++) {
      const count = people[g]![m]!;
      const same = m > 0 && count === people[g]![m - 1]! && !moves(m, m - 1);
      if (same) {
        list.forEach(
          k =>
            (series[k]!.people[m] = equation(
              'sameJobs',
              equation('previousJobs', series[k]!.people[m - 1]!, m),
              m,
            )),
        );
      } else {
        const now = list.map(k => weightAt(k, m));
        // With every job of the group drawn away, those who are left are shared as at the start.
        const parts = sumOf(now) > 0 ? now : list.map(k => weights[k]!);
        const before = m === 0 ? undefined : list.map(k => series[k]!.people[m - 1]!);
        const next = before === undefined ? shareOut(parts, count) : follow(before, parts, count);
        next.forEach(
          (part, j) => (series[list[j]!]!.people[m] = allocation(count, parts, j, part, m)),
        );
      }
    }
    for (const k of list) {
      const details = inside[k]!;
      for (let m = 0; m < entries && details.length > 0; m++) {
        const now = details.map(d => weightAt(d, m));
        // Details cover only part of their occupation, at most all of it.
        const all = Math.max(sumOf(now), weightAt(k, m));
        details.forEach((d, j) => {
          const part = all > 0 ? now[j]! / all : 0;
          series[d]!.people[m] = equation(
            'detail',
            Math.floor(
              equation('parentJobs', series[k]!.people[m]!, m) * equation('jobShare', part, m),
            ),
            m,
          );
        });
      }
    }
  });
  return series;
}

/**
 * Whole people who add up to `count`, shared by `weights`, starting from those of the month before. A number moves only when it is a
 * whole person off, so that nobody goes back and forth between occupations just because of rounding.
 */
export function follow(
  before: readonly number[],
  weights: readonly number[],
  count: number,
): number[] {
  const all = sumOf(weights);
  if (all <= 0) {
    return shareOut(weights, count);
  }
  const exact = weights.map(weight => (weight / all) * count);
  const next = before.map((old, k) =>
    Math.max(0, Math.min(Math.floor(exact[k]! + 1), Math.max(Math.ceil(exact[k]! - 1), old))),
  );
  for (let missing = count - sumOf(next); missing !== 0;) {
    const step = Math.sign(missing);
    // Next is the one who is furthest off in this direction.
    let first = 0;
    next.forEach((value, k) => {
      if (step * (exact[k]! - value) > step * (exact[first]! - next[first]!)) {
        first = k;
      }
    });
    next[first]! += step;
    missing -= step;
  }
  return next;
}

/**
 * For each occupation of a group and its details, the weight given for it divided by the average of the group, weighed by jobs.
 * Details take their occupation's weight. Undefined where no occupation of the group is named, or all weigh nothing.
 */
function givenWeights(
  scenario: Scenario,
  occupations: Taxonomy['occupations'],
  weights: readonly number[],
  list: readonly number[],
): ((k: number) => number) | undefined {
  const named = scenario.lossesByOccupation;
  if (named === undefined) {
    return undefined;
  }
  const own = (k: number): number => {
    const { id, parent } = occupations[k]!;
    const value = named[parent ?? id];
    return value !== undefined && Number.isFinite(value) && value > 0 ? value : 0;
  };
  const size = sumOf(list.map(k => weights[k]!));
  const average = size > 0 ? sumOf(list.map(k => weights[k]! * own(k))) / size : 0;
  return average > 0 ? k => own(k) / average : undefined;
}

/** For each occupation of a group and its details, their exposure divided by the average of the group. */
function powersOf(
  country: Country,
  occupations: Taxonomy['occupations'],
  weights: readonly number[],
  list: readonly number[],
): (k: number) => number {
  const exposures = occupations.map(({ id }) => factOf(country, 'automation_exposure', id)?.value);
  const known = list.filter(k => exposures[k] !== undefined);
  const size = sumOf(known.map(k => weights[k]!));
  const average = size > 0 ? sumOf(known.map(k => weights[k]! * exposures[k]!)) / size : 0;
  // Who has no score loses like the average.
  return k => (average > 0 ? (exposures[k] ?? average) / average : 1);
}

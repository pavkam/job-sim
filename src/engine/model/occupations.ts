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

const sumOf = (values: readonly number[]): number => values.reduce((all, value) => all + value, 0);

/** Part of the group's starting jobs that the drawn losses have left, by month. */
function leftByDrawing(scenario: Scenario, group: GroupId, entries: number): Float64Array {
  const lost = effectiveShares(scenario, group, 'lost');
  const left = new Float64Array(entries).fill(1);
  for (let m = 1; m < entries; m++) {
    left[m] = Math.max(0, left[m - 1]! - lost[Math.floor((m - 1) / 12)]! / 12);
  }
  return left;
}

/**
 * Splits the people working in each group over its occupations. Evenly, every occupation keeps its share of the group. By exposure,
 * what the drawn losses leave of an occupation is what they leave of the group, to the power of its exposure divided by the
 * average exposure in the group. So it stays between nothing and all, and twice the exposure loses about twice as much at first.
 * All other changes, knock-on losses, returns and new jobs, are shared by size.
 */
export function splitOccupations(
  country: Country,
  { occupations }: Taxonomy,
  people: readonly Float64Array[],
  scenario: Scenario,
): OccupationSeries[] {
  const entries = people[0]!.length;
  const series = occupations.map(({ id }) => ({ id, people: new Float64Array(entries) }));
  const weights = occupations.map(
    ({ id }) => factOf(country, 'employment_by_occupation', id)?.value ?? 0,
  );
  const inside = occupations.map(({ id }) =>
    occupations.flatMap(({ parent }, k) => (parent === id ? [k] : [])),
  );
  GROUP_IDS.forEach((group, g) => {
    const list = occupations.flatMap((one, k) =>
      one.group === group && one.parent === undefined ? [k] : [],
    );
    const left = leftByDrawing(scenario, group, entries);
    const powers = powersOf(country, occupations, weights, list);
    const byExposure = scenario.lossesWithin === 'exposure';
    const weightAt = (k: number, m: number): number =>
      byExposure ? weights[k]! * left[m]! ** powers(k) : weights[k]!;
    for (let m = 0; m < entries; m++) {
      const count = people[g]![m]!;
      const same =
        m > 0 && count === people[g]![m - 1]! && (!byExposure || left[m] === left[m - 1]);
      if (same) {
        list.forEach(k => (series[k]!.people[m] = series[k]!.people[m - 1]!));
      } else {
        const now = list.map(k => weightAt(k, m));
        // With every job of the group drawn away, those who are left are shared as at the start.
        const parts = sumOf(now) > 0 ? now : list.map(k => weights[k]!);
        const before = m === 0 ? undefined : list.map(k => series[k]!.people[m - 1]!);
        const next = before === undefined ? shareOut(parts, count) : follow(before, parts, count);
        next.forEach((part, j) => (series[list[j]!]!.people[m] = part));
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
          series[d]!.people[m] = Math.floor(series[k]!.people[m]! * part);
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

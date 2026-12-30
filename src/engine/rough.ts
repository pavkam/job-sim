/**
 * The rough range of the world: a few whole world runs, each with every effect drawn within its range and in the same place
 * in all countries, and the band from the lowest to the highest of them. With 16 runs that is about as wide as the band that
 * holds 9 of 10 runs, but the width itself may be a fifth off, so it is marked rough.
 */
import {
  GROUP_IDS,
  fifthsRatio,
  METRIC_IDS,
  type Ranges,
  type RangedMetricId,
  type Run,
  type Scenario,
  type SeriesRange,
} from '../contract';

/** How many world runs make the rough range. */
export const WORLD_DRAWS = 16;

const RANGED = METRIC_IDS.filter((id): id is RangedMetricId => id !== 'unrestChance');

/** Of one run, all series that a range has, in a fixed order: the metrics, the ratio of the fifths, the pay of each group. */
export function roughSeriesOf(run: Run): Float32Array[] {
  return [
    ...RANGED.map(id => Float32Array.from(run.metrics[id].values)),
    Float32Array.from(fifthsRatio(run)),
    ...GROUP_IDS.map(id => Float32Array.from(run.groups[id].pay)),
  ];
}

/** The band from the lowest to the highest of the draws, never without the main run. */
export function roughRanges(
  scenario: Scenario,
  main: Run,
  draws: readonly (readonly Float32Array[])[],
): Ranges {
  const series = roughSeriesOf(main).map((values, i): SeriesRange => {
    const low = Float32Array.from(values);
    const high = Float32Array.from(values);
    for (const draw of draws) {
      const drawn = draw[i]!;
      for (let m = 0; m < values.length; m++) {
        low[m] = Math.min(low[m]!, drawn[m]!);
        high[m] = Math.max(high[m]!, drawn[m]!);
      }
    }
    return { low, high, drivers: [] };
  });
  return {
    scenario,
    draws: draws.length,
    share: 1,
    rough: true,
    effects: [],
    metrics: Object.fromEntries(RANGED.map((id, i) => [id, series[i]!])) as Ranges['metrics'],
    fifthsRatio: series[RANGED.length]!,
    pay: Object.fromEntries(
      GROUP_IDS.map((id, i) => [id, series[RANGED.length + 1 + i]!]),
    ) as Ranges['pay'],
  };
}

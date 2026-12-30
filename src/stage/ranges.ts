import { useMemo } from 'react';
import { formatPercent } from '../app/format';
import { useLoaded, useSimulator } from '../app/simulator';
import type { MetricId, Ranges, Run, SeriesRange } from '../contract';
import { rangeFor } from './runs';

export type Ends = Pick<SeriesRange, 'low' | 'high'>;

const NONE = Promise.resolve(undefined);
const LOOK_AGAIN_MS = 100;

/** Charts must not change their scale under a hand that pulls. */
async function afterThePull<T>(value: T): Promise<T> {
  while (document.querySelector(':active')) {
    await new Promise(resolve => setTimeout(resolve, LOOK_AGAIN_MS));
  }
  return value;
}

/** The ranges of a run, some seconds after it, once nothing is pressed. */
export function useRanges({ scenario }: Run, wanted: boolean): Ranges | undefined {
  const simulator = useSimulator();
  const promise = useMemo(
    () => (wanted ? rangeFor(simulator, scenario).then(afterThePull) : NONE),
    [simulator, scenario, wanted],
  );
  return useLoaded(promise).value;
}

/** The range of a line as it is shown. Inequality is shown as the ratio of the fifths, which has its own. */
export function rangeOf(ranges: Ranges, id: MetricId): Ends | undefined {
  if (id === 'gini') {
    return ranges.fifthsRatio;
  }
  return id === 'unrestChance' ? undefined : ranges.metrics[id];
}

const HIGH = 0.45;

export interface Extent {
  readonly low: number;
  readonly high: number;
  /** The range goes on below or above. */
  readonly cutLow: boolean;
  readonly cutHigh: boolean;
}

/** From where to where a chart reaches: all of the range, as long as the line itself keeps enough of the height. */
export function extentOf(
  values: ArrayLike<number>,
  baseline: number,
  { low, high }: Pick<Band, 'low' | 'high'>,
): Extent {
  const reach = (series: ArrayLike<number>) =>
    Array.from(series).reduce(
      ([least, most], value) => [Math.min(least, value), Math.max(most, value)] as const,
      [baseline, baseline] as const,
    );
  const line = reach(values);
  const all = [reach(low)[0], reach(high)[1]] as const;
  const room = Math.max(baseline - line[0], line[1] - baseline) / HIGH - (line[1] - line[0]);
  const [below, above] = [line[0] - all[0], all[1] - line[1]];
  const part = Math.min(1, room / Math.max(1e-12, below + above));
  return {
    low: line[0] - below * part,
    high: line[1] + above * part,
    cutLow: part < 1 && below > 0,
    cutHigh: part < 1 && above > 0,
  };
}

/** Both ends at one month, as changes: "(3.5% to 14%)", or with signs if not even the direction is sure. */
export function rangeInWords({ low, high }: Ends, baseline: number, entry: number): string {
  const [a, b] = [low[entry]! / baseline - 1, high[entry]! / baseline - 1];
  if (a < 0 && b > 0) {
    return `(${formatPercent(a)} to ${formatPercent(b)})`;
  }
  const [near, far] = [Math.abs(a), Math.abs(b)].sort((x, y) => x - y).map(x => formatPercent(x));
  return near === far ? '' : `(${near} to ${far})`;
}

export interface Band {
  readonly low: readonly number[];
  readonly high: readonly number[];
  /** From the line without the shock to here, it changes in nearly every run. */
  readonly sure: readonly number[];
}

/** What to fill around a line. `share` opens the range from nothing (0) to all of it (1). */
export function bandAround(
  values: ArrayLike<number>,
  baseline: number,
  range: Ends | undefined,
  share: number,
): Band {
  const opened = (ends: Float32Array | undefined) =>
    Array.from(values, (value, k) => value + ((ends?.[k] ?? value) - value) * share);
  const low = opened(range?.low);
  const high = opened(range?.high);
  const sure = low.map((end, k) => {
    const nearest = Math.min(Math.max(baseline, end), high[k]!);
    // Never beyond the line, even if someone passes the range of another run.
    const value = values[k]!;
    return Math.min(Math.max(nearest, Math.min(baseline, value)), Math.max(baseline, value));
  });
  return { low, high, sure };
}

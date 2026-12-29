/** A change so small that its direction hangs on a guess of ours, so it is not called "higher" or "lower". */
import type { MetricId, SimulatedFigure } from '../contract';

/** Only this one (UX). What households spend ends a hair above or below the start depending on how much of the profits reaches the owners. */
const UNSURE: Partial<Readonly<Record<MetricId, number>>> = { consumption: 0.01 };
/** Below this it is no change at all, and is said so. */
const NONE = 0.0005;

export function isAboutAsBefore(
  { of, id }: SimulatedFigure,
  value: number,
  baseline: number,
): boolean {
  const change = Math.abs(value / baseline - 1);
  return change >= NONE && change < ((of === 'metric' ? UNSURE[id] : undefined) ?? 0);
}

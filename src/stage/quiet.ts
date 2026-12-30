import type { Run } from '../contract';
import { isWhole } from './whole';

/** Jobs that are gone when the first people get up, as a share of all. */
const FIRST_LOSSES = 0.002;

/**
 * How many months pass before anything can be seen in the first of these runs. 0 when nothing ever happens. As long as a run is
 * still worked out and nothing has happened in it, all its months so far.
 */
export function quietMonths(...runs: readonly Run[]): number {
  const starts = runs.flatMap(run => {
    const { jobsLostShock, jobsLostKnockOn, employed } = run.metrics;
    const start = jobsLostShock.values.findIndex(
      (lost, k) => lost + jobsLostKnockOn.values[k]! >= employed.baseline * FIRST_LOSSES,
    );
    if (start >= 0) {
      return [start];
    }
    return isWhole(run) ? [] : [run.months];
  });
  return starts.length > 0 ? Math.min(...starts) : 0;
}

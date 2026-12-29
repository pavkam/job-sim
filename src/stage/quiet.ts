import type { Run } from '../contract';

/** Jobs that are gone when the first people get up, as a share of all. */
const FIRST_LOSSES = 0.002;

/** How many months pass before anything can be seen in the first of these runs. 0 when nothing ever happens. */
export function quietMonths(...runs: readonly Run[]): number {
  const starts = runs.flatMap(({ metrics }) => {
    const { jobsLostShock, jobsLostKnockOn, employed } = metrics;
    const start = jobsLostShock.values.findIndex(
      (lost, k) => lost + jobsLostKnockOn.values[k]! >= employed.baseline * FIRST_LOSSES,
    );
    return start < 0 ? [] : [start];
  });
  return starts.length > 0 ? Math.min(...starts) : 0;
}

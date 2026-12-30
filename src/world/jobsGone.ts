/**
 * How many jobs are gone, as people mean it: whoever lost their job and lives from informal work since counts as working, but
 * the job is gone all the same. The world map and a country's own page both count with this, so they agree.
 */
import type { Run, WorldRun } from '../contract';
import { sayWhole } from '../design/values';

export interface Jobs {
  /** People who had work at the start. */
  readonly start: number;
  /** People who work now, those in informal work among them. */
  readonly working: number;
  /** People who lost their job and do informal work now. */
  readonly informal: number;
}

/** Jobs lost, minus new jobs. In the app "jobs lost" is always before new jobs and "jobs gone" after them. Below zero there are more jobs than at the start. */
export const jobsGone = ({ start, working, informal }: Jobs): number => start - working + informal;

/** The same as a part of all who had work at the start. */
export const shareGone = (jobs: Jobs): number => (jobs.start > 0 ? jobsGone(jobs) / jobs.start : 0);

export const jobsOf = ({ metrics: { employed }, informal }: Run, month: number): Jobs => {
  const start = employed.values[0] ?? employed.baseline;
  return { start, working: employed.values[month] ?? start, informal: informal[month] ?? 0 };
};

/** Country `c` of a world run. Undefined when the run has no number. */
export function jobsIn({ total, series, informal }: WorldRun, c: number, m: number) {
  const first = c * (total.months + 1);
  const [start, working] = [series.employed[first], series.employed[first + m]];
  return start === undefined || working === undefined || !Number.isFinite(start + working)
    ? undefined
    : { start, working, informal: informal[first + m] ?? 0 };
}

/**
 * The part of those who lost their job that does informal work now. Undefined where that says nothing: hardly anyone does, or
 * new jobs have made up for more of the losses than are left.
 */
export function informalPart(jobs: Jobs): number | undefined {
  const gone = jobsGone(jobs);
  const part = gone > 0 ? jobs.informal / gone : 0;
  return part >= 0.005 && part <= 1 ? part : undefined;
}

/** "Of these people, 61% now do informal work" */
export function informalWords(jobs: Jobs | undefined): string | undefined {
  const part = jobs && informalPart(jobs);
  return part === undefined ? undefined : `Of these people, ${sayWhole(part)} now do informal work`;
}

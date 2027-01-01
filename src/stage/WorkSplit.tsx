import { useId } from 'react';
import { formatPeople } from '../app/format';
import type { Run } from '../contract';
import { sayPercent } from '../design/values';
import styles from './WorkSplit.module.css';

/** Shares of everybody working at the start, on the same basis as the curves. */
export function WorkSplit({ run, entry }: { readonly run: Run; readonly entry: number }) {
  const id = useId();
  const taken = run.ownWork?.workTaken;
  if (!taken) {
    return <>Working people</>;
  }
  const start = run.metrics.employed.baseline;
  const line = (n: number) => (
    <b>
      {sayPercent(n / start)} <small>({formatPeople(Math.round(n))})</small>
    </b>
  );
  return (
    <>
      <button className={styles.label} type="button" popoverTarget={id}>
        Working people
      </button>
      <section id={id} popover="auto" className={styles.sheet} aria-label="Work taken over">
        <h3>Machines took over {sayPercent(taken.drawn[entry]! / start)} of the work</h3>
        <p>{line(run.metrics.jobsLostShock.values[entry]!)} lost jobs to machines.</p>
        <p>
          {line(taken.alone[entry]!)} worked for themselves. They face lower earnings when machines
          do their work.
        </p>
        <p>{line(run.metrics.jobsCreated.values[entry]!)} took new jobs.</p>
        <p>
          These figures count work since {run.scenario.from} as a share of everyone working at the
          start. A person can lose a job and take a new one.
        </p>
        <button type="button" popoverTarget={id} popoverTargetAction="hide">
          Close
        </button>
      </section>
    </>
  );
}

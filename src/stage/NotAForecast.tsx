import { useId } from 'react';
import type { Run } from '../contract';
import type { StageClock } from './clock';
import { useEntry } from './useClock';
import styles from './stage.module.css';

/** What the figures are not. From the month on in which more jobs are missing than in any real crisis, it says so instead. */
export function NotAForecast({ run, clock }: { readonly run: Run; readonly clock: StageClock }) {
  const entry = useEntry(clock);
  const whyId = useId();
  if (!run.beyond || entry < run.beyond.from) {
    return <span>Simulation, not a forecast</span>;
  }
  return (
    <>
      <button type="button" className={styles.beyond} popoverTarget={whyId}>
        Too extreme for this model
      </button>
      <span id={whyId} popover="auto" className={styles.whyBeyond}>
        So many jobs go at once that the studies behind this model no longer apply. Read the
        direction, not the numbers.
      </span>
    </>
  );
}

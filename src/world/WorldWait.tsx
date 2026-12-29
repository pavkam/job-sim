import { useEffect, useState } from 'react';
import { WorldMap } from '../map/WorldMap';
import { BAND_HEIGHT, INSET, LOOK } from './look';
import styles from './world.module.css';

interface Props {
  /** The first year of the run. */
  readonly from: number;
  /** Part of the work done, 0 to 1. */
  readonly progress: number;
}

const NO_COLOURS = new Map();
/** The map stands where it will stand once the run plays, above the money band. */
const WAIT_INSET = { ...INSET, bottom: INSET.bottom + BAND_HEIGHT };
const nothing = () => undefined;

/**
 * While every country is worked out: the map in one quiet tone, the date and one line. A thin bar fills under it, shown
 * only after 400 ms, so that a short wait shows nothing (DESIGN.md, the wait of a few seconds).
 */
export function WorldWait({ from, progress }: Props) {
  const [late, setLate] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setLate(true), 400);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className={`${styles.world} ${styles.waiting}`} aria-busy="true">
      <WorldMap
        focus={null}
        colours={NO_COLOURS}
        inset={WAIT_INSET}
        look={LOOK}
        describe={() => 'Still being worked out'}
        onHover={nothing}
        onPick={nothing}
      />
      <div className={styles.side}>
        <h2 className={styles.date}>
          January <b>{from}</b>
        </h2>
        <p className={styles.waitLine} role="status">
          Working out 180 countries, month by month
        </p>
        {late && progress > 0 && (
          <div
            className={styles.bar}
            role="progressbar"
            aria-label="Worked out so far"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
          >
            <span style={{ transform: `scaleX(${progress})` }} />
          </div>
        )}
      </div>
    </div>
  );
}

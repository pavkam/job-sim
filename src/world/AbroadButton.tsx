import { useLocation, useNavigate } from 'react-router';
import type { StageClock } from '../stage/clock';
import styles from './world.module.css';

interface Props {
  readonly iso3: string;
  readonly clock: StageClock;
  /** Where the column is narrow, so that both ways on fit in one line. */
  readonly short?: boolean;
}

/**
 * Under the map of a country in Watch: the world map at the same month, with the jobs lost only in this country.
 * A country opened from another country's shock leads back to that world map instead (DESIGN.md).
 */
export function AbroadButton({ iso3, clock, short = false }: Props) {
  const navigate = useNavigate();
  const within = new URLSearchParams(useLocation().search).get('within');
  return (
    <button
      type="button"
      className={styles.abroad}
      onClick={() => {
        clock.pause();
        void navigate(`/country/${within ?? iso3}/abroad?month=${clock.entry()}`);
      }}
    >
      {within ? 'Back to the world map' : `What it does to ${short ? 'others' : 'other countries'}`}
    </button>
  );
}

import type { Run } from '../contract';
import { useSheet } from '../provenance/openSheet';
import type { StageClock } from './clock';
import { useAsked } from './asked';
import { usePlaceIn } from './place';
import styles from './stage.module.css';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  /** The range comes some seconds after the run. Its place is kept, so that nothing moves over. */
  readonly there: boolean;
}

/** Explains the lighter part of the charts, once for all of them. */
export function LessSure({ run, clock, there }: Props) {
  const open = useSheet();
  const inPlace = usePlaceIn();
  const asked = useAsked(run);
  return (
    <button
      type="button"
      className={styles.lessSureKey}
      data-there={there}
      aria-haspopup="dialog"
      title="How sure is this?"
      onClick={() =>
        open({
          question: {
            kind: 'simulated',
            ...asked,
            month: clock.entry(),
            figure: { of: 'metric', id: 'gdp' },
          },
          name: inPlace('GDP'),
          tab: 'why',
          section: 'sure',
          beside: true,
        })
      }
    >
      <i aria-hidden="true" />
      less sure
    </button>
  );
}

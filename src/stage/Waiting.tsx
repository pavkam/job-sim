import { Link } from 'react-router';
import { useProgress, useProgressWords, type Followed } from '../world/progress';
import styles from './waiting.module.css';

export interface Back {
  readonly to: string;
  readonly name: string;
  /** Stops what is worked out, because nobody waits for it any more. */
  readonly onLeave?: () => void;
}

interface Props {
  /** What is being worked out, in plain words. */
  readonly children: string;
  /** Until it tells how far it is there is no bar, rather than one that doesn't move. */
  readonly job: Omit<Followed, 'last'>;
  readonly back: Back;
}

/** While a run is worked out: what is being done, how far it is, and the way back. */
export function Waiting({ children, job, back }: Props) {
  const part = useProgress(job);
  const words = useProgressWords(job);
  return (
    <div className={styles.waiting}>
      {/* The screen around it tells a screen reader once that it waits. How far it is stands at the bar, for whoever looks. */}
      <p>{children}</p>
      <div className={styles.bar}>
        {part > 0 && (
          <div
            role="progressbar"
            aria-label="Worked out so far"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(part * 100)}
            aria-valuetext={words || undefined}
          >
            <span style={{ transform: `scaleX(${part})` }} />
          </div>
        )}
      </div>
      <p className={styles.far} aria-hidden="true">
        {words}
      </p>
      <Link
        to={back.to}
        onClick={({ metaKey, ctrlKey, shiftKey, altKey }) => {
          // With one of these keys it opens elsewhere, and this screen goes on waiting.
          if (!(metaKey || ctrlKey || shiftKey || altKey)) {
            back.onLeave?.();
          }
        }}
      >
        {back.name}
      </Link>
    </div>
  );
}

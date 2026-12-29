import { Link } from 'react-router';
import styles from './waiting.module.css';

export interface Back {
  readonly to: string;
  readonly name: string;
}

interface Props {
  /** What is being worked out, in plain words. */
  readonly children: string;
  /** Part of the work done, 0 to 1. Without it there is no bar, rather than one that doesn't move. */
  readonly part?: number | undefined;
  readonly back: Back;
}

/** While a run is worked out: what is being done, how far it is, and the way back. */
export function Waiting({ children, part = 0, back }: Props) {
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
          >
            <span style={{ transform: `scaleX(${part})` }} />
          </div>
        )}
      </div>
      <Link to={back.to}>{back.name}</Link>
    </div>
  );
}

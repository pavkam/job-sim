import styles from './values.module.css';

interface Props {
  readonly now: number;
  readonly start: number;
  /** The most it reaches, as times the start. The same for all bars that stand below each other, so that their starts line up. */
  readonly most?: number;
  /** On touch: "$62,000 left of $74,600". */
  readonly title?: string;
}

/** Below this it is said to be no change. */
const NO_CHANGE = 0.0005;

/**
 * How much of the start is left, as a short bar in two colours: what is left, and what is gone. It is true to scale from zero. More
 * than at the start goes on past a mark, in a third look. The words always stand beside it.
 */
export function ChangeBar({ now, start, most = 1, title }: Props) {
  const share = start > 0 ? Math.max(0, now / start) : 1;
  const whole = Math.max(1, most, share);
  const width = (part: number) => `${(part / whole) * 100}%`;
  const gone = share < 1 - NO_CHANGE;
  const more = share > 1 + NO_CHANGE;
  return (
    <span className={styles.change} title={title} aria-hidden="true">
      <span className={styles.start} style={{ width: width(1) }}>
        <span className={styles.left} style={{ width: gone ? `${share * 100}%` : '100%' }} />
        {gone && <span className={styles.gone} />}
      </span>
      {more && <span className={styles.more} style={{ width: width(share - 1) }} />}
    </span>
  );
}

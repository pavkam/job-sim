import { sayLevel } from './say';
import styles from './values.module.css';

/** Where something stands on a scale of our own, from nothing to the most it can show. Never a pie: it isn't a part of anything. */
export function Scale({ level }: { readonly level: number }) {
  return (
    <span className={styles.scale} aria-hidden="true">
      <span style={{ left: `${Math.min(1, Math.max(0, level)) * 100}%` }} />
    </span>
  );
}

/** "├──┃─┤ 84%" */
export function Level({ level }: { readonly level: number }) {
  return (
    <span className={styles.value}>
      <Scale level={level} />
      <span className={styles.words}>{sayLevel(level)}</span>
    </span>
  );
}

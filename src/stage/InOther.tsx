import { useOther, whereWords } from './other';
import styles from './compared.module.css';

/** What it is in the other future, behind the stroke that this future has everywhere: white below, ink above. */
export function InOther({
  said,
  room,
  doubted = false,
}: {
  readonly said: string;
  /** Rests on studies from richer countries than the other one: "likely fewer", as on its own stage. */
  readonly doubted?: boolean;
  /** Letters that fit. A country is named where it does, or else it is "the other". */
  readonly room: number;
}) {
  const other = useOther();
  return (
    other && (
      <>
        <p className={styles.inOther} title={other.name}>
          <i aria-hidden="true" />
          <span aria-hidden="true">
            {said}
            <span className={styles.which}>{whereWords(other, said, room)}</span>
          </span>
          <span className={styles.unseen}>
            in {other.name}: {said}
            {doubted && ', likely fewer'}
          </span>
        </p>
        {/* A line of its own, so that the stroke stands beside the number only (UX, task 313). */}
        {doubted && (
          <p className={styles.doubt} aria-hidden="true">
            likely fewer
          </p>
        )}
      </>
    )
  );
}

/** Which stroke is which. A phone has no room for the words beside every number, nor for the name in the top bar. */
export function Futures() {
  const other = useOther();
  return (
    other && (
      <p className={styles.futures}>
        <i data-this="true" aria-hidden="true" />
        <span>this run</span>
        <i aria-hidden="true" />
        <span>{other.name}</span>
      </p>
    )
  );
}

import type { Fact } from '../contract';
import styles from './FactValue.module.css';

interface Props {
  readonly fact: Fact | undefined;
  readonly format: (value: number) => string;
  /** The method in one line, shown when the pointer rests on an estimate. */
  readonly method?: string;
}

/** A fact on screen. An estimate is marked where it stands. */
export function FactValue({ fact, format, method }: Props) {
  if (!fact) {
    return <span className={styles.none}>No number yet</span>;
  }
  if (fact.quality !== 'estimated') {
    return <>{format(fact.value)}</>;
  }
  return (
    <span title={method ?? 'Our estimate. The (i) shows how we made it.'}>
      <span aria-hidden="true">≈ </span>
      <span className={styles.spoken}>Our estimate: </span>
      {format(fact.value)}
    </span>
  );
}

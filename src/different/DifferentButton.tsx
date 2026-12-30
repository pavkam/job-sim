import { useDifferent } from './panel';
import styles from './Different.module.css';

/** The way in on Watch, under the map or under the two countries. */
export function DifferentButton({ isPair = false }: { readonly isPair?: boolean }) {
  const open = useDifferent(state => state.open);
  return (
    <button type="button" className={styles.way} onClick={open}>
      {isPair ? 'What makes each different' : 'What makes it different'}
    </button>
  );
}

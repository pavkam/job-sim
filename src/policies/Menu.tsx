import type { ComponentProps } from 'react';
import styles from './Menu.module.css';

/** The browser's own menu in our clothes. Safari would draw it 24 high, whatever its style says, with an arrow of its own. */
export function Menu(props: ComponentProps<'select'>) {
  return (
    <span className={styles.menu}>
      <select {...props} />
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
      </svg>
    </span>
  );
}

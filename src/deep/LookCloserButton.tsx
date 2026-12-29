import { useEffect, useRef } from 'react';
import styles from './deep.module.css';

interface Props {
  readonly open: boolean;
  readonly onToggle: () => void;
}

/** "Look closer", at the end of the transport row. Outlined, and filled while the closer look is open. */
export function LookCloserButton({ open, onToggle }: Props) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(open);
  useEffect(() => {
    // Closed with Escape or ×, the focus was inside and has nowhere to stand.
    if (wasOpenRef.current && !open && document.activeElement === document.body) {
      buttonRef.current?.focus({ preventScroll: true });
    }
    wasOpenRef.current = open;
  }, [open]);
  return (
    <button
      ref={buttonRef}
      type="button"
      className={styles.lookCloser}
      aria-expanded={open}
      onClick={onToggle}
    >
      Look closer
    </button>
  );
}

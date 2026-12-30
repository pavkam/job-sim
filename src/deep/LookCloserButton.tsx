import { useEffect, useRef } from 'react';
import { NOT_YET } from '../stage/whole';
import styles from './deep.module.css';

interface Props {
  readonly open: boolean;
  readonly onToggle: () => void;
  /** Its scales come from the whole run, so it waits for the last month. */
  readonly isReady?: boolean;
}

/** "Look closer", at the end of the transport row. Outlined, and filled while the closer look is open. */
export function LookCloserButton({ open, onToggle, isReady = true }: Props) {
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
      disabled={!isReady}
      title={isReady ? undefined : NOT_YET}
      onClick={onToggle}
    >
      Look closer
    </button>
  );
}

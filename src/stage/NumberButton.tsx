import { useId, type ReactNode } from 'react';
import styles from './NumberButton.module.css';

/**
 * A number that opens the panel about it. Its name stands beside it, where an ear doesn't connect the two, and what a press does stands
 * only under the pointer. So read aloud it begins with both: "GDP, why it moved: $28.1 trillion 8.8% lower".
 */
export function NumberButton({
  of,
  does,
  className,
  onClick,
  children,
}: {
  /** The name of the number, as it stands beside it. */
  readonly of: string;
  /** "Why it moved" */
  readonly does: string;
  readonly className?: string | undefined;
  readonly onClick: () => void;
  readonly children: ReactNode;
}) {
  const id = useId();
  const asksId = `${id}-asks`;
  return (
    <button
      type="button"
      id={id}
      className={className}
      aria-haspopup="dialog"
      aria-labelledby={`${asksId} ${id}`}
      onClick={onClick}
    >
      <span id={asksId} hidden>
        {of}, {does[0]!.toLowerCase() + does.slice(1)}:
      </span>
      {/* On the button itself the title would be read once more. */}
      <span className={styles.shown} title={does}>
        {children}
      </span>
    </button>
  );
}

import type { ReactNode } from 'react';
import type { Explanation, Question } from '../contract';
import { useSheet } from './openSheet';
import styles from './InfoButton.module.css';

interface Props {
  readonly question: Question;
  /** Name of the number, chart or table beside it, with its place: "Tax income, Portugal". */
  readonly name: string;
  readonly what?: string;
  /** Leaves the screen beside the sheet in use, as Watch needs. */
  readonly beside?: boolean;
  /** Shown first in the sheet, before its tabs. */
  readonly lead?: ReactNode;
  /** What the screen worked out from the records. */
  readonly derive?: (explanation: Explanation) => Explanation | Promise<Explanation>;
  /** For what the screen works out itself. The simulator isn't asked then. */
  readonly known?: () => Explanation;
}

/** The (i). Stands behind the name of every number, chart and table. Takes the colour of the text around it. */
export function InfoButton({ question, name, what, beside, lead, known, derive }: Props) {
  const open = useSheet();
  return (
    <button
      type="button"
      className={styles.info}
      aria-label={`Where this comes from: ${name}`}
      aria-haspopup="dialog"
      onClick={() =>
        open({ question, name, what, beside, tab: 'origin', lead, derive, known: known?.() })
      }
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="7.1" />
        <path d="M8 7.2v4.1M8 4.6v.2" />
      </svg>
    </button>
  );
}

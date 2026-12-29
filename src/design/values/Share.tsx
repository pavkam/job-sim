import type { ReactNode } from 'react';
import { sayPercent } from './say';
import styles from './values.module.css';

const RADIUS = 3;
const AROUND = 2 * Math.PI * RADIUS;

/** A part of a whole as a small pie, as high as the letters beside it. Only a picture: the words stand next to it. */
export function Pie({ share }: { readonly share: number }) {
  const part = Math.min(1, Math.max(0, share));
  return (
    <svg className={styles.pie} viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="7.25" className={styles.rim} />
      <circle
        cx="8"
        cy="8"
        r={RADIUS}
        className={styles.wedge}
        strokeDasharray={`${part * AROUND} ${AROUND}`}
        transform="rotate(-90 8 8)"
      />
    </svg>
  );
}

interface Props {
  /** From 0 to 1. What the whole is, the (i) beside it says. */
  readonly share: number;
  /** The same as a count, said first: "149 million". */
  readonly amount?: string | undefined;
  /** Stands before the amount, such as the sign of an estimate. */
  readonly about?: ReactNode;
  /** What follows, such as the number of another country. */
  readonly children?: ReactNode;
}

/** "◕ 149 million, 88%" */
export function Share({ share, amount, about, children }: Props) {
  return (
    <span className={styles.value}>
      <Pie share={share} />
      <span className={styles.words}>
        {about}
        {amount !== undefined && `${amount}, `}
        {sayPercent(share, { steady: true })}
        {children}
      </span>
    </span>
  );
}

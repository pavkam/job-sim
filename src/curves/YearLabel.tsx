import { useEffect, useRef } from 'react';
import styles from './curves.module.css';

const HOLD_MS = 400;
const REPEAT_MS = 90;

/** `first` is false while a button is held, so that one hold is one step to undo. */
type Step = (by: 1 | -1, first: boolean) => void;

export interface YearRow {
  readonly words: string;
  /** What more of it is called: "more jobs lost". */
  readonly less: string;
  readonly more: string;
  readonly onStep: Step;
}

interface Props {
  readonly year: number;
  /** "2028 alone", or only the year in a narrow card. */
  readonly head: string;
  readonly rows: readonly YearRow[];
  /** What all years come to, of 100. */
  readonly allYears: string;
}

/**
 * The chosen year of a curve with minus and plus, which change that year and no other. It stands at the foot of the
 * card, never in the drawing, where the next click may go.
 */
export function YearLabel({ year, head, rows, allYears }: Props) {
  return (
    <div className={styles.yearPlace}>
      <div className={styles.year} role="group" aria-label={`${year} alone`}>
        {rows.map(({ words, less, more, onStep }, k) => (
          <p key={more}>
            <output>
              {k === 0 && <b>{head}</b>} {words}
            </output>
            <StepButton name={`${year}: ${less}`} by={-1} onStep={onStep} />
            <StepButton name={`${year}: ${more}`} by={1} onStep={onStep} />
          </p>
        ))}
        {rows.length === 1 && <p className={styles.yearTotal}>All years: {allYears} of 100</p>}
      </div>
    </div>
  );
}

function StepButton({
  name,
  by,
  onStep,
}: {
  readonly name: string;
  readonly by: 1 | -1;
  readonly onStep: Step;
}) {
  /** A held button steps on from the newest curve, not from the one it was pressed on. */
  const stepRef = useRef(onStep);
  useEffect(() => {
    stepRef.current = onStep;
  }, [onStep]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const stop = () => clearTimeout(timerRef.current);
  useEffect(() => stop, []);
  const press = () => {
    stop();
    onStep(by, true);
    const again = () => {
      stepRef.current(by, false);
      timerRef.current = setTimeout(again, REPEAT_MS);
    };
    timerRef.current = setTimeout(again, HOLD_MS);
  };
  return (
    <button
      type="button"
      aria-label={name}
      title={name}
      onPointerDown={event => event.button === 0 && press()}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={event => event.preventDefault()}
      // The keyboard and screen readers press without a pointer.
      onClick={event => event.detail === 0 && onStep(by, true)}
    >
      <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
        <path d={by > 0 ? 'M2 6h8M6 2v8' : 'M2 6h8'} />
      </svg>
    </button>
  );
}

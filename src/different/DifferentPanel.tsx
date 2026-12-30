import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useCountry } from '../app/simulator';
import type { Iso3 } from '../contract';
import sheet from '../provenance/Sheet.module.css';
import { Different } from './Different';
import type { StageClock } from '../stage/clock';
import { useDifferent } from './panel';
import styles from './Different.module.css';

interface Props {
  readonly iso3: Iso3;
  /** The country beside it, where two are compared. */
  readonly other: Iso3 | undefined;
  readonly clock: StageClock;
}

/** What makes the country on Watch different, in a sheet as every (i) opens one. With two countries both lists stand side by side. */
export function DifferentPanel(props: Props) {
  const { isOpen, close } = useDifferent();
  // The next run starts without it.
  useEffect(() => close, [close]);
  return isOpen ? <Panel {...props} onClosed={close} /> : null;
}

/** Milliseconds, as --medium in src/design/tokens.css. */
const LEAVE = 240;

function Panel({ iso3, other, clock, onClosed }: Props & { readonly onClosed: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [leaving, setLeaving] = useState(false);
  const { value: own } = useCountry(iso3);
  const { value: beside } = useCountry(other ?? iso3);
  const isPair = other !== undefined;

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  // Nobody misses a month while reading.
  useEffect(() => clock.pause(), [clock]);

  useEffect(() => {
    if (!leaving) {
      return;
    }
    const isCalm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(
      () => {
        // Closed while it is still in the page, otherwise the focus doesn't return to the way in.
        const dialog = dialogRef.current!;
        dialog.close();
        const { activeElement } = document;
        if (activeElement === document.body || dialog.contains(activeElement)) {
          // The entry in the menu of a phone is hidden by then, so the focus goes to the menu.
          document.querySelector<HTMLButtonElement>('[data-more]')?.focus();
        }
        onClosed();
      },
      isCalm ? 0 : LEAVE,
    );
    return () => clearTimeout(timer);
  }, [leaving, onClosed]);

  return (
    <dialog
      ref={dialogRef}
      className={`${sheet.sheet} ${isPair ? styles.wide : ''}`}
      data-leaving={leaving}
      aria-label={isPair ? 'What makes each country different' : 'What makes the country different'}
      onCancel={event => {
        event.preventDefault();
        setLeaving(true);
      }}
      onClick={event => {
        // Only a click on the veil reaches the dialog itself.
        if (event.target === event.currentTarget) {
          setLeaving(true);
        }
      }}
    >
      <div className={styles.page}>
        <button
          type="button"
          className={sheet.close}
          aria-label="Close"
          onClick={() => setLeaving(true)}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="m3.5 3.5 9 9m0-9-9 9" />
          </svg>
        </button>
        <div className={styles.lists} data-pair={isPair}>
          {own && <Different country={own} other={isPair ? beside : undefined} />}
          {isPair && own && beside && <Different country={beside} other={own} />}
        </div>
      </div>
    </dialog>
  );
}

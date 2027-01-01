import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router';
import type { GroupId, SimulatedFigure } from '../contract';
import { useLoaded, useSimulator } from '../app/simulator';
import { useWaitSign } from '../stage/useWaitSign';
import { Origin } from './Origin';
import type { SheetRequest } from './openSheet';
import { whenOf } from './words';
import { Why } from './Why';
import styles from './Sheet.module.css';

interface Props {
  readonly request: SheetRequest;
  readonly onPoint: (figure: SimulatedFigure | null) => void;
  readonly onClosed: () => void;
}

const TABS = [
  { id: 'why', name: 'Why it moved' },
  { id: 'origin', name: 'Where it comes from' },
] as const;

/** Milliseconds, as --medium in src/design/tokens.css. */
const LEAVE = 240;

export function Sheet({ request, onPoint, onClosed }: Props) {
  const simulator = useSimulator();
  const navigate = useNavigate();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState(request.question.kind === 'facts' ? 'origin' : request.tab);
  const [leaving, setLeaving] = useState(false);
  const { question: original, name, what, beside = false, known, derive, lead } = request;
  // A previous month's inputs belong to the same country and story. Inspect them
  // inside this sheet without moving the chart or changing where Close returns focus.
  const [question, setQuestion] = useState(original);
  const previousRef = useRef<HTMLButtonElement>(null);
  const [hasMoved, setHasMoved] = useState(false);
  const promise = useMemo(() => {
    const asked =
      question.kind === 'simulated' && tab === 'origin' && !derive
        ? { ...question, calculation: true as const }
        : question;
    const found = known ? Promise.resolve(known) : simulator.explain(asked);
    return derive ? found.then(derive) : found;
  }, [simulator, question, known, derive, tab]);
  const { value: explanation, failed } = useLoaded(promise);
  // The numbers of a world that still plays its first months wait for its last one.
  const isLong = useWaitSign(!explanation && !failed);

  // Before the effects of what is inside, which may want the focus for one of its parts.
  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    if (!dialog.open) {
      // Safari gives no button the focus on a click. Then the ring would show after every click.
      const focusVisible = document.activeElement?.matches(':focus-visible') ?? false;
      // Both ways give the focus back to the (i) when the dialog closes. A modal one also keeps it inside.
      if (beside) {
        dialog.show();
      } else {
        dialog.showModal();
      }
      // By itself the browser takes the first tab, also when the other one is open.
      dialog.querySelector<HTMLElement>('[role=tab][aria-selected=true]')?.focus({ focusVisible });
    }
    return () => dialog.close();
  }, [beside]);

  useEffect(() => {
    if (!leaving) {
      return;
    }
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(
      () => {
        // Closed while it is still in the page, otherwise the focus doesn't return to the (i).
        dialogRef.current?.close();
        onClosed();
      },
      still ? 0 : LEAVE,
    );
    return () => clearTimeout(timer);
  }, [leaving, onClosed]);

  function goToCurves(group: GroupId | undefined) {
    if (question.kind === 'simulated') {
      setLeaving(true);
      void navigate(`/country/${question.scenario.where}/shape`, { state: { group } });
    }
  }

  function press(event: KeyboardEvent) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      const other = tab === 'why' ? 'origin' : 'why';
      setTab(other);
      dialogRef.current?.querySelector<HTMLElement>(`#sheet-${other}`)?.focus();
    }
  }

  const close = (
    <button
      type="button"
      className={styles.close}
      aria-label="Close"
      onClick={() => setLeaving(true)}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="m3.5 3.5 9 9m0-9-9 9" />
      </svg>
    </button>
  );

  return (
    <dialog
      ref={dialogRef}
      className={styles.sheet}
      data-leaving={leaving}
      aria-label={`About ${name}`}
      onKeyDown={event => {
        // Only a modal dialog closes with Escape by itself.
        if (beside && event.key === 'Escape') {
          setLeaving(true);
        }
      }}
      onCancel={event => {
        event.preventDefault();
        setLeaving(true);
      }}
      onClick={event => {
        // Only a click on the veil reaches the dialog itself. Everything inside sits in the page below.
        if (event.target === event.currentTarget) {
          setLeaving(true);
        }
      }}
    >
      <div className={styles.page} data-lead={lead !== undefined}>
        {/* The bill of an answer comes first and is long, so the way out can't wait below it. */}
        {lead && <div className={styles.leave}>{close}</div>}
        {lead}
        <div className={styles.head}>
          {question.kind === 'facts' && <h2>{name}</h2>}
          {question.kind === 'simulated' && (
            <div role="tablist" className={styles.tabs} onKeyDown={press}>
              {TABS.map(({ id, name: label }) => (
                <button
                  key={id}
                  id={`sheet-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={id === tab}
                  aria-controls="sheet-body"
                  tabIndex={id === tab ? 0 : -1}
                  onClick={() => setTab(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          {!lead && close}
        </div>
        <div
          id="sheet-body"
          aria-busy={tab === 'origin' && !explanation && !failed}
          className={styles.body}
          {...(question.kind === 'simulated' && {
            role: 'tabpanel',
            'aria-labelledby': `sheet-${tab}`,
          })}
        >
          {tab === 'origin' &&
            original.kind === 'simulated' &&
            question.kind === 'simulated' &&
            original.month > 0 &&
            !known &&
            !derive &&
            !lead &&
            (explanation?.calculation !== undefined || hasMoved) && (
              <div className={styles.months} role="group" aria-label="Calculation month">
                <button
                  type="button"
                  ref={previousRef}
                  aria-disabled={!question.month || (!explanation && !failed)}
                  onClick={() => {
                    if (!question.month || (!explanation && !failed)) {
                      return;
                    }
                    setHasMoved(true);
                    setQuestion({ ...question, month: question.month - 1 });
                  }}
                >
                  Previous month
                </button>
                {question.month !== original.month && (
                  <button
                    type="button"
                    onClick={() => {
                      previousRef.current?.focus();
                      setQuestion(original);
                    }}
                  >
                    Back to {whenOf(original)}
                  </button>
                )}
              </div>
            )}
          {failed && tab === 'origin' && (
            <p role="alert">
              The records behind {name} could not be loaded. Close this and try again.
            </p>
          )}
          {!explanation && !failed && tab === 'origin' && question.kind === 'simulated' && (
            <h2 className={styles.waiting}>{name}</h2>
          )}
          {/* It has to be there before the words come, or a screen reader may miss them. */}
          <p className={styles.working} role="status">
            {isLong && !explanation ? (
              'Working it out'
            ) : explanation && hasMoved && tab === 'origin' ? (
              <span className={styles.announced}>{whenOf(question)}</span>
            ) : (
              ''
            )}
          </p>
          {explanation && tab === 'origin' && (
            <Origin question={question} what={what} explanation={explanation} />
          )}
          {tab === 'why' && question.kind === 'simulated' && (
            <Why
              question={question}
              name={name}
              toSure={request.section === 'sure'}
              onPoint={onPoint}
              onCurves={goToCurves}
            />
          )}
        </div>
      </div>
    </dialog>
  );
}

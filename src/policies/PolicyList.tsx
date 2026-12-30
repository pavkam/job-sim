import { useCallback, useEffect, useRef } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import type { PolicyId, Run } from '../contract';
import { useScenario } from '../curves/useScenario';
import { InfoButton } from '../provenance/InfoButton';
import type { StageClock } from '../stage/clock';
import { useEntry, usePlaying } from '../stage/useClock';
import { answerOf, doesNothing, hiredAt, OFFERED } from './answers';
import { useOther } from '../stage/other';
import { formatPeople } from '../app/format';
import { billOf, billParts, debtRange } from './bill';
import { BillPanel } from './BillPanel';
import { useAnswers, useDifference } from './useAnswers';
import { debtWords, paidWords, SHORT } from './words';
import type { Piece } from './words';
import { usePanel } from './panel';
import styles from './policies.module.css';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  readonly place: string;
  /** The sentence on what happens now. While the run plays it stands where the three lines are, paused the lines stand there. */
  readonly caption: ReactNode;
  /** On a phone: a sheet from below over the charts, so that rows and places stay in sight. */
  readonly sheet?: boolean;
}

/** Amounts strong, the rest as it is. */
function Pieces({ pieces }: { readonly pieces: readonly Piece[] }) {
  // Keyed by where each amount begins in the sentence.
  let at = 0;
  return pieces.map(piece => {
    const text = typeof piece === 'string' ? piece : piece.strong;
    const begins = at;
    at += text.length;
    return typeof piece === 'string' ? piece : <b key={begins}>{text}</b>;
  });
}

/** "Here 5.7m are hired, 2.0m others go: 3.7m more work.", from both runs in this month, so that the three add up. */
function hiredWords(run: Run, without: Run, entry: number): string {
  const { hired } = hiredAt(run, entry);
  if (hired < 500) {
    return '';
  }
  const at = (of: Run) =>
    of.metrics.employed.values[Math.min(entry, of.metrics.employed.values.length - 1)] ?? 0;
  const more = at(run) - at(without);
  const people = (value: number) => formatPeople(Math.abs(value), 'short', { steady: true });
  const result = `${people(more)} ${more >= 0 ? 'more' : 'fewer'} work.`;
  const gone = hired - more;
  return gone < 500
    ? ` Here ${people(hired)} are hired, and ${result}`
    : ` Here ${people(hired)} are hired, ${people(gone)} others go: ${result}`;
}

/** After the last step of the arrow keys, before the run follows. */
const FOLLOW_MS = 250;

/** In the place of the map: the answers, one click each, each with what it is, and three sentences on the one chosen. Nothing here ranks them. */
export function PolicyList({ run, clock, place, caption, sheet = false }: Props) {
  const entry = useEntry(clock);
  const { playing } = usePlaying(clock);
  const policy = useScenario(state => state.policy);
  const choosePolicy = useScenario(state => state.choosePolicy);
  const closeList = usePanel(state => state.closeList);
  const openTable = usePanel(state => state.openTable);
  const listRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | undefined>(undefined);
  const chosen = answerOf(policy);
  // The run on the screen has the answer only once it is computed; until then the lines wait for it.
  const shown = run.scenario.policy === policy ? run : undefined;
  // Beside it, the same run without the answer: what the state's budget looks like at the end against it.
  const other = useOther();
  const without = shown && other && other.run.scenario.policy === undefined ? other.run : undefined;
  const ranges = useDifference(shown, without);
  // Once this answer stands, all of them are worked out for "All side by side", so it opens ready.
  useAnswers(shown && without ? run : undefined);
  // The debt as its (i) adds it up from rounded parts, so that both say the same.
  const bill =
    shown && without
      ? { ...billOf(shown, without), debt: billParts(shown, without).debt }
      : undefined;
  const range = without ? debtRange(ranges, without) : undefined;

  const backToPill = useCallback(() => {
    closeList();
    window.requestAnimationFrame(() =>
      document.querySelector<HTMLButtonElement>('[data-policy-pill]')?.focus(),
    );
  }, [closeList]);

  // From wherever the focus is, for example on Pause. A panel that is open over it closes first.
  useEffect(() => {
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (
        event.key === 'Escape' &&
        !event.defaultPrevented &&
        !document.querySelector('dialog[open]')
      ) {
        event.preventDefault();
        backToPill();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [backToPill]);

  // Enter on the pill leads to the chosen answer, else to the first.
  useEffect(() => {
    const radios = listRef.current;
    (
      radios?.querySelector<HTMLButtonElement>('[aria-checked="true"]') ??
      radios?.querySelector<HTMLButtonElement>('[role="radio"]')
    )?.focus();
    return () => window.clearTimeout(timerRef.current);
  }, []);

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step === undefined) {
      return;
    }
    event.preventDefault();
    const at = OFFERED.findIndex(({ id }) => id === policy);
    const next = OFFERED[(at + step + OFFERED.length) % OFFERED.length]!.id;
    listRef.current?.querySelector<HTMLButtonElement>(`[data-answer="${next}"]`)?.focus();
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => choosePolicy(next), FOLLOW_MS);
  };

  const choose = (id: PolicyId) => {
    window.clearTimeout(timerRef.current);
    choosePolicy(id);
  };

  return (
    <section
      className={styles.list}
      data-sheet={sheet}
      aria-label="What could be done?"
      onKeyDown={onKey}
    >
      <header className={styles.head}>
        <h2>What could be done?</h2>
        <button type="button" className={styles.close} aria-label="Close" onClick={backToPill}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="m3.5 3.5 9 9m0-9-9 9" />
          </svg>
        </button>
      </header>
      <div ref={listRef} role="radiogroup" aria-label="Answers" className={styles.answers}>
        {OFFERED.map(answer => (
          <div key={answer.id} className={styles.answer} data-chosen={answer.id === policy}>
            <button
              type="button"
              role="radio"
              aria-checked={answer.id === policy}
              aria-label={answer.name}
              aria-description={SHORT[answer.id].what}
              data-answer={answer.id}
              tabIndex={answer.id === policy || (policy === null && answer === OFFERED[0]) ? 0 : -1}
              onClick={() => choose(answer.id)}
            >
              <span className={styles.dot} aria-hidden="true" />
              <span>
                {answer.name}
                <small>{SHORT[answer.id].what}</small>
              </span>
            </button>
            <InfoButton
              name={`${answer.name}, ${place}`}
              what={`${answer.size}. ${answer.paidBy}.`}
              beside
              question={{
                kind: 'simulated',
                scenario: { ...run.scenario, policy: answer.id },
                month: entry,
                figure: { of: 'metric', id: 'policyCost' },
              }}
              lead={
                <BillPanel
                  run={run}
                  policy={answer.id}
                  place={place}
                  question={{
                    kind: 'simulated',
                    scenario: { ...run.scenario, policy: answer.id },
                    month: entry,
                    figure: { of: 'metric', id: 'policyCost' },
                  }}
                />
              }
            />
          </div>
        ))}
      </div>
      <div className={styles.words}>
        {playing && !sheet ? (
          <div className={styles.caption}>{caption}</div>
        ) : chosen ? (
          <div className={styles.sentences}>
            {bill ? (
              <>
                <p>
                  <Pieces pieces={paidWords(chosen.id, bill, range)} />
                </p>
                <p>
                  <Pieces pieces={debtWords(bill, range)} />
                </p>
              </>
            ) : (
              <p>Working out the debt</p>
            )}
            <p className={styles.soft}>
              {shown && doesNothing(shown)
                ? chosen.id === 'profitTax'
                  ? 'Changes nothing here: profits don’t rise in this run.'
                  : 'Changes nothing here: it pays out nothing in this run.'
                : `Disputed: ${SHORT[chosen.id].disputed}${
                    chosen.id === 'publicJobs' && shown && without
                      ? hiredWords(shown, without, entry)
                      : ''
                  }`}
            </p>
          </div>
        ) : (
          <p className={styles.before}>The same job losses, and one thing done about them.</p>
        )}
      </div>
      <button type="button" className={styles.all} onClick={openTable}>
        All side by side
      </button>
    </section>
  );
}

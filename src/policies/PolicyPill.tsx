import { useRef } from 'react';
import type { Run } from '../contract';
import { useScenario } from '../curves/useScenario';
import type { StageClock } from '../stage/clock';
import { useOther } from '../stage/other';
import { useEntry } from '../stage/useClock';
import { answerOf, firstLoss } from './answers';
import { lineOf } from './brings';
import { usePanel } from './panel';
import { Pieces } from './Pieces';
import { useDifference } from './useAnswers';
import styles from './policies.module.css';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
}

/** The way in, under the map. There from the first month of job losses; with a choice it names it, says its bill and what it brings, and can take it back. */
export function PolicyPill({ run, clock }: Props) {
  const entry = useEntry(clock);
  const chosen = answerOf(useScenario(state => state.policy));
  const choosePolicy = useScenario(state => state.choosePolicy);
  const openList = usePanel(state => state.openList);
  const list = usePanel(state => state.list);
  const other = useOther();
  const isShown = chosen !== undefined && run.scenario.policy === chosen.id;
  const without =
    isShown && other?.run.scenario.policy === undefined && !other?.iso3 ? other?.run : undefined;
  const ranges = useDifference(without && run, without);
  const pillRef = useRef<HTMLButtonElement>(null);
  const first = firstLoss(run);
  if (first === undefined || (entry < first && !chosen)) {
    // The room stays, so that nothing below moves when it appears.
    return <div className={styles.pillRoom} aria-hidden="true" />;
  }
  return (
    <div className={styles.pillRoom} data-chosen={chosen !== undefined}>
      <button
        ref={pillRef}
        type="button"
        className={styles.pill}
        aria-expanded={list}
        data-policy-pill
        // What to do next, once it is said what the run came to.
        data-next={!chosen && entry >= run.months}
        onClick={openList}
      >
        {chosen ? (
          <span>
            <span>
              With <b>{chosen.name}</b>
            </span>
            {/* What it costs and what it brings, or it would stand only behind the list and its (i). */}
            {without && (
              <small>
                <Pieces pieces={lineOf(chosen.id, run, without, ranges, true)} />
              </small>
            )}
          </span>
        ) : (
          'What could be done?'
        )}
      </button>
      {chosen && (
        <button
          type="button"
          className={styles.takeBack}
          aria-label={`Take back: ${chosen.name}`}
          onClick={() => {
            choosePolicy(null);
            pillRef.current?.focus();
          }}
        >
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="m3.5 3.5 9 9m0-9-9 9" />
          </svg>
        </button>
      )}
    </div>
  );
}

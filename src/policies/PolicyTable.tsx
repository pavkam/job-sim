import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { DifferenceRanges, PolicyId, Run } from '../contract';
import { windowSize } from '../app/bigScreen';
import { useScenario } from '../curves/useScenario';
import type { StageClock } from '../stage/clock';
import { useEntry } from '../stage/useClock';
import { Menu } from './Menu';
import { monthOf } from './months';
import { answerOf } from './answers';
import { billOf, debtRange } from './bill';
import { debtCell, paidShort } from './words';
import {
  directionUnsure,
  HARDLY,
  LEFT_OUT,
  MEASURES,
  oneAtATime,
  scaleOf,
  table,
  worstEntry,
} from './overview';
import type { Measure } from './overview';
import { usePanel } from './panel';
import { useAnswers } from './useAnswers';
import { InfoButton } from '../provenance/InfoButton';
import { TableKey } from './TableKey';
import { whySoLittle } from './policyKey';
import styles from './table.module.css';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  /** Where the panel begins, as for Look closer: it covers the country and the places, never the rows of people. */
  readonly left: number;
}

function followWindow(changed: () => void) {
  window.addEventListener('resize', changed);
  return () => window.removeEventListener('resize', changed);
}

/** The band of a difference in this month, for one measure. */
function bandOf(ranges: DifferenceRanges | undefined, measure: Measure, entry: number) {
  if (!ranges) {
    return undefined;
  }
  const band =
    measure.id === 'outOfWork'
      ? ranges.outOfWork
      : measure.id === 'noIncome'
        ? ranges.places.noIncome
        : measure.id === 'gap'
          ? ranges.fifthsRatio
          : measure.id === 'economy'
            ? ranges.metrics.gdp
            : ranges.metrics.publicDebt;
  const at = measure.atEnd ? band.low.length - 1 : entry;
  const low = band.low[at];
  const high = band.high[at];
  // GDP's band is in dollars, the caller turns it into a share of GDP without the shock; the debt's is a share of GDP
  // before the shock, the caller turns it into dollars.
  return low === undefined || high === undefined ? undefined : { low, high };
}

/** "All side by side": every answer at the month of the timeline, as differences to the run without any of them. */
export function PolicyTable({ run, clock, left }: Props) {
  const now = useEntry(clock);
  const { runs, ranges } = useAnswers(run);
  // Not the playhead: early in a run every cell would say "almost the same". The month in which most people are out of
  // work without any answer, or the end of the run, the same for every row and named in the heading.
  const [moment, setMoment] = useState<'worst' | 'end'>('worst');
  const without = runs?.[0]?.run;
  const worst = without ? worstEntry(without) : now;
  const last = without ? without.months : now;
  const entry = moment === 'worst' ? worst : last;
  const policy = useScenario(state => state.policy);
  const choosePolicy = useScenario(state => state.choosePolicy);
  const closeTable = usePanel(state => state.closeTable);
  const closeRef = useRef<HTMLButtonElement>(null);
  const rows = runs ? table(runs, entry) : [];
  const gdpBase = run.metrics.gdp.baseline;
  const anyRange = Object.keys(ranges).length > 0;
  const why = without ? whySoLittle(without, worst) : '';
  // On a phone and in the narrow panel of a tablet one column at a time, chosen from a menu (DESIGN.md). The panel
  // reaches from `left` to the right edge of the window.
  const windowWidth = useSyncExternalStore(followWindow, () => windowSize().width);
  const narrow = oneAtATime(windowWidth - left);
  const [column, setColumn] = useState(0);
  const shownColumn = (k: number) => !narrow || k === column;
  // The debt is always that of the last month, so there is no moment to choose for it.
  const onlyEnd = narrow && MEASURES[column]!.atEnd === true;
  // Where nobody finds work again the worst month is the last: two buttons would show the same table.
  const isWorstAtEnd = without !== undefined && worst === last;
  const isWaiting = rows.slice(1).some(({ answered }) => !ranges[answered.id as PolicyId]);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (event: globalThis.KeyboardEvent) => {
      // The sheet of an (i) closes first: it is a dialog of its own.
      if (event.key === 'Escape' && !document.querySelector('dialog[open]')) {
        closeTable();
        // Back to where it was opened from: the pill under the map, or on a phone in the band.
        window.requestAnimationFrame(() =>
          document.querySelector<HTMLButtonElement>('[data-policy-pill]')?.focus(),
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeTable]);

  // One scale per column, over every row's difference and range.
  const scales = MEASURES.map((measure, k) => {
    const reach: number[] = [];
    for (const row of rows.slice(1)) {
      reach.push(row.cells[k]!.change ?? 0);
      const band = bandOf(ranges[row.answered.id as keyof typeof ranges], measure, entry);
      if (band) {
        const share = measure.id === 'economy' ? 1 / gdpBase : measure.id === 'debt' ? gdpBase : 1;
        reach.push(band.low * share, band.high * share);
      }
    }
    return scaleOf(reach);
  });

  return (
    <section
      className={styles.panel}
      style={{ left }}
      data-narrow={narrow}
      aria-label="What could be done? All side by side"
    >
      <header className={styles.top}>
        <h2>
          All side by side{' '}
          <InfoButton
            beside
            name="All side by side"
            what="Every answer against the same run without any of them."
            question={{
              kind: 'simulated',
              scenario: { ...run.scenario, policy: policy ?? 'benefits' },
              month: entry,
              figure: { of: 'metric', id: 'policyCost' },
            }}
            lead={<TableKey why={why} answer={answerOf(policy ?? 'benefits')?.name} />}
          />
        </h2>
        {/* The moment is chosen in the title row; the same for every row, the debt excepted (DESIGN.md). */}
        {onlyEnd ? (
          <p className={styles.moment}>
            End of <b>{monthOf(run, last).year}</b>
          </p>
        ) : isWorstAtEnd ? (
          <p className={styles.moment}>
            {narrow
              ? 'Most out of work: end of'
              : `Most out of work at the end, ${monthOf(run, last).month}`}{' '}
            <b>{monthOf(run, last).year}</b>
          </p>
        ) : (
          <div className={styles.moment} role="group" aria-label="When">
            {(
              [
                ['worst', 'Most out of work', worst],
                ['end', 'At the end', last],
              ] as const
            ).map(([id, words, at]) => {
              const { month, year } = monthOf(run, at);
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={moment === id}
                  onClick={() => setMoment(id)}
                >
                  {/* In a narrow panel shorter, so both fit: "Most out of work, 2041" and "End of 2045". */}
                  {!narrow ? (
                    <>
                      {words}, {month} <b>{year}</b>
                    </>
                  ) : id === 'end' ? (
                    <>
                      End of <b>{year}</b>
                    </>
                  ) : (
                    <>
                      {words}, <b>{year}</b>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        )}
        <button
          ref={closeRef}
          type="button"
          className={styles.close}
          aria-label="Close"
          onClick={closeTable}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="m3.5 3.5 9 9m0-9-9 9" />
          </svg>
        </button>
      </header>
      <div className={styles.body}>
        {narrow && (
          <label className={styles.pick}>
            Show
            <Menu value={column} onChange={event => setColumn(Number(event.target.value))}>
              {MEASURES.map((measure, k) => (
                <option key={measure.id} value={k}>
                  {measure.name}
                </option>
              ))}
            </Menu>
          </label>
        )}
        {runs ? (
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Same job losses, against the first row</th>
                {MEASURES.map(
                  (measure, k) =>
                    shownColumn(k) && (
                      <th
                        key={measure.id}
                        scope="col"
                        title={measure.what}
                        data-debt={measure.id === 'debt'}
                      >
                        {measure.id === 'debt' ? `Debt, end of ${run.scenario.to}` : measure.name}
                      </th>
                    ),
                )}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, r) => {
                const answer = answerOf(row.answered.id as typeof policy);
                const bill = answer && without ? billOf(row.answered.run, without) : undefined;
                const debt = answer && without ? debtRange(ranges[answer.id], without) : undefined;
                return (
                  <tr
                    key={row.answered.id}
                    data-first={r === 0}
                    data-chosen={answer?.id === policy}
                    onClick={answer ? () => choosePolicy(answer.id) : undefined}
                  >
                    <th scope="row">
                      {answer ? (
                        <button type="button" onClick={() => choosePolicy(answer.id)}>
                          {row.answered.name}
                        </button>
                      ) : (
                        row.answered.name
                      )}
                      {answer && <small>{bill ? paidShort(answer.id, bill, debt) : ''}</small>}
                    </th>
                    {row.cells.map((cell, k) => {
                      if (!shownColumn(k)) {
                        return null;
                      }
                      const scale = scales[k]!;
                      const share =
                        cell.measure.id === 'economy'
                          ? 1 / gdpBase
                          : cell.measure.id === 'debt'
                            ? gdpBase
                            : 1;
                      const raw = answer && bandOf(ranges[answer.id], cell.measure, entry);
                      const band = raw && { low: raw.low * share, high: raw.high * share };
                      // The debt is a number only when its whole range says more; the others when it lies on one side.
                      const unsure =
                        band !== undefined &&
                        (cell.measure.id === 'debt' ? band.low <= 0 : directionUnsure(band));
                      // Strong only when the whole range lies on one side of "no difference": none is ever taken back.
                      // A difference that rounds to nothing has no direction to be sure of.
                      const strong =
                        r === 0 || (band !== undefined && !unsure && cell.text !== HARDLY);
                      const isDebt = r > 0 && cell.measure.id === 'debt';
                      const text = isDebt ? debtCell(debt, cell.text) : cell.text;
                      // Both ends stand there, so nobody has to be told that it could go the other way, and a bar would say it twice.
                      const isRange = isDebt && text.includes(' to ');
                      return (
                        <td key={cell.measure.id} data-debt={cell.measure.id === 'debt'}>
                          <span className={styles.value} data-strong={strong} data-range={isRange}>
                            {text}
                            {unsure && !isRange && (
                              <span className={styles.spoken}>, could also go the other way</span>
                            )}
                          </span>
                          {r > 0 && !isRange && (
                            <span
                              className={styles.line}
                              aria-hidden="true"
                              title={unsure ? 'Not even the direction is sure' : undefined}
                            >
                              {band && (
                                <i
                                  className={styles.band}
                                  style={{
                                    left: `${scale(band.low) * 100}%`,
                                    width: `${(scale(band.high) - scale(band.low)) * 100}%`,
                                  }}
                                />
                              )}
                              <i className={styles.zero} style={{ left: `${scale(0) * 100}%` }} />
                              <i
                                className={styles.guess}
                                style={{ left: `${scale(cell.change ?? 0) * 100}%` }}
                              />
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <p className={styles.wait}>Working out every answer, one after the other</p>
        )}
        <p className={styles.note}>
          {isWaiting ? 'Still working out the debt and how sure each number is. ' : ''}
          {anyRange
            ? 'Bars: 90% of runs. Bold: sure of the direction, thin: could go either way. '
            : ''}
          The order says nothing. Some answers help early, others late. {LEFT_OUT} {why}
        </p>
      </div>
    </section>
  );
}

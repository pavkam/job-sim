import { useRef } from 'react';
import { LAST_YEAR, WORLD } from '../contract';
import type { Country, GroupId } from '../contract';
import { InfoButton } from '../provenance/InfoButton';
import { CurveBoard } from './CurveBoard';
import styles from './curves.module.css';
import { Dial } from './Dial';
import { BENEFITS_MOST, benefitWords, OUTPUT_MOST, outputWords } from './dialWords';
import { respanDraft } from './shape';
import type { CurveDraft, LineId } from './shape';
import { StoryMenu } from './StoryMenu';
import { useScenario } from './useScenario';

interface Props {
  readonly employees?: Float64Array | undefined;
  readonly workers?: Readonly<Record<GroupId, number>> | undefined;
  readonly where?: Country | undefined;
  /** The run is being computed, and the next screen comes as soon as it is there. */
  readonly busy?: boolean;
  /** The group whose curve someone came to change. */
  readonly focusOn?: GroupId | undefined;
  /** The line that someone came to draw. */
  readonly startWith?: LineId | undefined;
  readonly onWatch: () => void;
}

const SHORTEST = 3;

/** Shape the shock: eight curves, three dials, and the button that starts it. Fills its parent. */
export function ShapeScreen({
  employees,
  workers,
  where,
  busy = false,
  focusOn,
  startWith,
  onWatch,
}: Props) {
  const { curves, dispatch, outputKept, setOutputKept, benefits, setBenefits } = useScenario();
  const { from, to } = curves.draft;
  const output = outputWords(outputKept);
  const paid = benefitWords(benefits, where);
  /** The curves before the last year was moved. Going back brings back what was cut. */
  const dialsRef = useRef<HTMLElement>(null);
  const beforeRef = useRef<CurveDraft>(curves.draft);

  return (
    <main className={styles.screen}>
      <div className={styles.work}>
        <header>
          <button
            type="button"
            className={styles.skip}
            onClick={() => dialsRef.current?.querySelector('input')?.focus()}
          >
            Go to the dials
          </button>
          <StoryMenu curves={curves} iso3={where?.iso3 ?? WORLD} workers={workers} />
          <p>
            This story happens everywhere.{' '}
            {employees
              ? 'Pull down for work machines take over. Employees lose jobs. People who work for themselves can earn less. Pull yellow up for new work.'
              : 'Pull the dark area down for jobs lost, yellow up for new jobs.'}{' '}
            Solid yellow shows their pay. Click a year to change it alone.
          </p>
        </header>
        <CurveBoard
          focusOn={focusOn}
          startWith={startWith}
          curves={curves}
          dispatch={dispatch}
          employees={employees}
          workers={workers}
          where={where}
        />
      </div>
      <section ref={dialsRef} className={styles.dials} aria-label="Settings">
        <Dial
          label="Companies produce without them"
          words={output.value}
          meaning={output.meaning}
          value={outputKept}
          min={0}
          max={OUTPUT_MOST}
          step={0.05}
          tick={1}
          onChange={setOutputKept}
        />
        <Dial
          label="Unemployment benefits"
          words={paid.value}
          isGuess={paid.isGuess}
          meaning={paid.meaning}
          info={
            where && (
              <InfoButton
                name={`Unemployment benefits, ${where.name}`}
                what="How much of their last pay people get when they lose their job, for how many months, and how many of those out of work get it. The dial raises or lowers how much and how long together."
                question={{
                  kind: 'facts',
                  iso3: where.iso3,
                  keys: [
                    'benefit_replacement',
                    'benefit_months',
                    'benefit_coverage',
                    ...(where.facts.benefit_paid_months
                      ? [
                          'benefit_paid_months',
                          ...Object.keys(where.facts)
                            .filter(k => k.startsWith('benefit_steps:'))
                            .sort((a, b) => Number(a.split(':m')[1]) - Number(b.split(':m')[1])),
                        ]
                      : []),
                  ],
                }}
              />
            )
          }
          value={benefits}
          min={0}
          max={BENEFITS_MOST}
          step={0.25}
          tick={1}
          onChange={setBenefits}
        />
        <Dial
          label={`Watch from ${from} to`}
          words={String(to)}
          meaning={`${to - from + 1} years. The last can be ${LAST_YEAR}`}
          value={to}
          min={from + SHORTEST}
          max={LAST_YEAR}
          step={1}
          onGrab={() => {
            beforeRef.current = curves.draft;
            dispatch({ type: 'mark' });
          }}
          onChange={next =>
            dispatch({
              type: 'change',
              change: () => respanDraft(beforeRef.current, { from, to: next }),
            })
          }
        />
        <button
          type="button"
          className={styles.go}
          aria-busy={busy}
          disabled={busy}
          onClick={onWatch}
        >
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
            <path d="M5 2.5v15l12-7.5z" />
          </svg>
          Watch what happens
        </button>
      </section>
    </main>
  );
}

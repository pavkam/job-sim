import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { useCountries, useLoaded, useSimulator } from '../app/simulator';
import { NoSuchPage } from '../app/NoSuchPage';
import { metricInfo, type Question } from '../contract';
import { useScenario } from '../curves/useScenario';
import { InfoButton } from '../provenance/InfoButton';
import { useSheet } from '../provenance/openSheet';
import { hasRange, rangeIn, sureOf } from '../provenance/sure';
import { rangeFor } from '../stage/runs';
import { dateWords } from '../stage/words';
import { useProgress } from '../world/progress';
import { answerJob } from './answers';
import { Because } from './Because';
import type { Guess } from './guess';
import { GuessChart } from './GuessChart';
import { useGuesses } from './guesses';
import { MONTHS, QUESTIONS, questionOf, type LessonQuestion } from './questions';
import { reveal } from './reveal';
import { WhoIsHit } from './WhoIsHit';
import styles from './lessons.module.css';

/** The 120 months pass in this time, evenly. */
const PLAY_MS = 7000;
const NONE = Promise.resolve(undefined);
/** As in lessons.module.css. */
const ONE_COLUMN = '(max-width: 1023px)';

const isCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function QuestionScreen() {
  const question = questionOf(useParams().id);
  return question ? <Asking key={question.id} question={question} /> : <NoSuchPage />;
}

/** One question: draw a guess, see what the model says, and read why. Nothing on the screen moves its place. */
function Asking({ question }: { readonly question: LessonQuestion }) {
  const { id, where, seenIn, figure, setup } = question;
  const simulator = useSimulator();
  const navigate = useNavigate();
  const openSheet = useSheet();
  const take = useScenario(state => state.take);
  const keep = useGuesses(state => state.keep);
  const { value: countries } = useCountries();
  const [before] = useState(() => useGuesses.getState().all[id]);
  const [guess, setGuess] = useState<Guess | undefined>(
    before && { values: before.guess, upTo: MONTHS },
  );
  /** The hand has let go at least once. */
  const [isDrawn, setIsDrawn] = useState(before !== undefined);
  const [isAsked, setIsAsked] = useState(before !== undefined);
  const [time, setTime] = useState(before ? MONTHS : 0);
  const nextRef = useRef<HTMLAnchorElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const pageRef = useRef<HTMLElement>(null);
  const isAgainRef = useRef(false);

  const job = useMemo(() => answerJob(simulator, question), [simulator, question]);
  const progress = useProgress(job);
  const { value: answer, failed } = useLoaded(job.promise);
  const isPlaying = isAsked && answer !== undefined && time < MONTHS;
  const isOver = isAsked && answer !== undefined && time >= MONTHS;

  const play = () => {
    if (guess && !isAsked) {
      setIsAsked(true);
      setTime(isCalm() ? MONTHS : 0);
    }
  };

  useEffect(() => {
    if (!isPlaying) {
      return;
    }
    let frame = 0;
    let start: number | undefined;
    const tick = (now: number) => {
      start ??= now;
      const next = Math.min(MONTHS, ((now - start) / PLAY_MS) * MONTHS);
      setTime(next);
      if (next < MONTHS) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isPlaying]);

  const values = guess?.values;
  useEffect(() => {
    if (isOver && values) {
      keep(id, values, answer.line);
      // The button that was pressed is gone, so the next one takes its place for the keyboard.
      if (before?.guess !== values) {
        if (document.activeElement === document.body) {
          nextRef.current?.focus({ preventScroll: true });
        }
        // In one column the answer stands under the chart, and nobody would know that there is one.
        const why = pageRef.current?.querySelector('[data-why]');
        if (pageRef.current && why && window.matchMedia(ONE_COLUMN).matches) {
          reveal(pageRef.current, why);
        }
      }
    }
  }, [isOver, values, answer, id, keep, before]);

  // Worked out while someone draws, and shown only at the end, because it would give the answer away.
  const isRanged = !seenIn && hasRange(figure);
  const ranging = useMemo(
    () => (answer && isRanged ? rangeFor(simulator, answer.scenario) : NONE),
    [simulator, answer, isRanged],
  );
  const { value: ranges } = useLoaded(ranging);
  const range = useMemo(() => {
    const found = ranges && rangeIn(ranges, figure);
    if (!answer || !found || (figure.of !== 'metric' && figure.of !== 'pay')) {
      return undefined;
    }
    const { low, high } = found;
    const [series, unit] =
      figure.of === 'pay'
        ? [answer.run.groups[figure.id].pay, 'usd_per_year' as const]
        : [answer.run.metrics[figure.id].values, metricInfo(figure.id).unit];
    const baseline = series[0]!;
    const place = { value: series[MONTHS]!, baseline, unit, month: MONTHS };
    const relative = (line: Float32Array) => Array.from(line, value => value / baseline - 1);
    return {
      low: relative(low),
      high: relative(high),
      sure: sureOf(found, place),
    };
  }, [answer, ranges, figure]);

  const again = () => {
    isAgainRef.current = true;
    setGuess(undefined);
    setIsDrawn(false);
    setIsAsked(false);
    setTime(0);
  };

  useEffect(() => {
    if (!isAsked && isAgainRef.current) {
      // The button is gone. The keyboard goes on where the new guess begins.
      isAgainRef.current = false;
      panelRef.current?.querySelector<HTMLElement>('[role=slider]')?.focus({ preventScroll: true });
    }
  }, [isAsked]);

  const iso3 = seenIn ?? where;
  const place = countries?.find(country => country.iso3 === iso3)?.name ?? iso3;
  const explained: Question | undefined = answer && {
    kind: 'simulated',
    scenario: answer.scenario,
    ...(seenIn && { inWorld: seenIn }),
    // Until the model has answered on the screen, the sheet doesn't tell either.
    month: isOver ? MONTHS : 0,
    figure,
  };
  const name = seenIn ? question.title : `${question.title}, ${place}`;
  const atEnd = guess?.values[MONTHS];
  const next = QUESTIONS[QUESTIONS.indexOf(question) + 1];
  const date = answer && dateWords(answer.run, Math.floor(time));

  return (
    <main ref={pageRef} className={styles.question}>
      <section className={styles.words}>
        <h1>{question.question}</h1>
        <p className={styles.setting}>{question.setting}</p>
        <WhoIsHit question={question} time={isAsked && answer ? time : 0} />
        <div className={styles.answer} role="status">
          {failed && <p>This could not be worked out. Load the page again to try once more.</p>}
          {isOver && (
            <Because
              question={question}
              answer={answer}
              guessed={atEnd}
              ranges={ranges}
              sure={range?.sure}
              isWithin={
                range !== undefined &&
                atEnd !== undefined &&
                atEnd >= range.low[MONTHS]! &&
                atEnd <= range.high[MONTHS]!
              }
              onHowSure={() =>
                explained && openSheet({ question: explained, name, tab: 'why', section: 'sure' })
              }
            />
          )}
        </div>
      </section>
      <section
        ref={panelRef}
        className={styles.panel}
        data-question-chart
        style={{ viewTransitionName: 'question-chart' }}
      >
        <GuessChart
          question={question}
          guess={guess}
          onGuess={
            isAsked
              ? undefined
              : (drawn, isDone) => {
                  setGuess(drawn);
                  if (isDone) {
                    setIsDrawn(true);
                  }
                }
          }
          onPlay={play}
          given={answer?.given}
          model={isAsked ? answer?.line : undefined}
          time={time}
          range={isOver ? range : undefined}
        />
        <header className={styles.title}>
          <h2>
            {question.title}
            {explained && <InfoButton question={explained} name={name} />}
          </h2>
          <p>compared with no job losses</p>
        </header>
        {isPlaying && date && (
          <p className={styles.date} aria-hidden="true">
            {date.month} <b>{date.year}</b>
          </p>
        )}
        <div className={styles.buttons}>
          {isDrawn && !isAsked && !!answer && (
            <button type="button" className={styles.go} onClick={play}>
              See what happens
            </button>
          )}
          {isDrawn && !answer && !failed && (
            <button type="button" className={styles.go} aria-busy="true" onClick={play}>
              Working it out
              <span
                className={styles.progress}
                role="progressbar"
                aria-label="Worked out so far"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress * 100)}
              >
                <span style={{ transform: `scaleX(${progress})` }} />
              </span>
            </button>
          )}
          {isOver && (
            <>
              <button type="button" className={styles.text} onClick={again}>
                Guess again
              </button>
              <Link ref={nextRef} to={next ? `/questions/${next.id}` : '/'} className={styles.next}>
                {next ? 'Next question' : 'Choose a country'}
              </Link>
              <button
                type="button"
                className={styles.go}
                onClick={() => {
                  take(setup);
                  void navigate(`/country/${where}/shape`);
                }}
              >
                Try it yourself
              </button>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

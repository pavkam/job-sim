import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { useCountry, useLoaded, useSimulator } from '../app/simulator';
import type { Run } from '../contract';
import { useSheetState } from '../provenance/openSheet';
import { useScenario } from '../curves/useScenario';
import { StageClock } from './clock';
import { STORY, STORY_WHERE, storyRun } from './firstStory';
import { hasRoom, markVisited } from './welcome';
import { planTour, STANDING_MS, STEPS, TourContext, YOUR_TURN } from './tour';
import type { TourPlan } from './tour';
import { WatchScreen } from './WatchScreen';
import stage from './stage.module.css';
import styles from './tour.module.css';

/** The short story for someone who has never been here. Later it is one click away on the world screen. */
export function FirstVisit() {
  const simulator = useSimulator();
  const { value: run, failed } = useLoaded(useMemo(() => storyRun(simulator), [simulator]));
  const { value: country } = useCountry(STORY_WHERE);
  useEffect(markVisited, []);
  if (failed || !hasRoom()) {
    return <Navigate to="/" replace />;
  }
  return run && country ? <Told run={run} place={country.name} /> : null;
}

const wantsCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function clockFor(run: Run, plan: TourPlan): StageClock {
  const clock = new StageClock(run.months, {
    calm: wantsCalm(),
    monthsPerSecond: plan.monthsPerSecond,
  });
  clock.seek(plan.from[0]!);
  return clock;
}

/** Also the keys that a remote control for slides sends. */
const STEP_KEYS: Readonly<Record<string, number>> = {
  ArrowRight: 1,
  PageDown: 1,
  ArrowLeft: -1,
  PageUp: -1,
};

function Sign({ d, solid = false }: { readonly d: string; readonly solid?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" data-solid={solid} aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Told({ run, place }: { readonly run: Run; readonly place: string }) {
  const navigate = useNavigate();
  const [plan] = useState(() => planTour(run));
  const [clock] = useState(() => clockFor(run, plan));
  const [step, setStep] = useState(0);
  /** Someone holds the story, to ask a class what they see. */
  const [paused, setPaused] = useState(false);
  const yours = step === YOUR_TURN;
  /** Someone reads what is behind a number. The story waits, also after that, until they go on. */
  const { open: reading } = useSheetState();
  if (reading && !paused) {
    setPaused(true);
  }

  const goTo = useCallback(
    (wanted: number) => {
      const next = Math.min(YOUR_TURN, Math.max(0, wanted));
      if (next !== step) {
        if (!clock.calm) {
          clock.seek(plan.from[next]!);
        }
        setStep(next);
      }
    },
    [clock, plan, step],
  );

  useEffect(() => {
    if (clock.calm) {
      // Still pictures: each one shows where its step ends.
      clock.seek(plan.from[step === 0 ? 0 : Math.min(step + 1, STEPS)]!);
      return;
    }
    if (paused || step === 0) {
      clock.pause();
    }
    if (paused) {
      return;
    }
    if (step === 0) {
      const timer = setTimeout(() => setStep(1), STANDING_MS);
      return () => clearTimeout(timer);
    }
    if (clock.now() < plan.from[step]!) {
      clock.seek(plan.from[step]!);
    }
    if (step === YOUR_TURN) {
      return;
    }
    const unsubscribe = clock.subscribe(() => {
      if (clock.now() >= plan.from[step + 1]!) {
        setStep(step + 1);
      }
    });
    clock.goOn();
    return unsubscribe;
  }, [clock, plan, step, paused]);

  useEffect(() => {
    const onControl = ({ target }: Event) =>
      target instanceof Element && target.closest('button, a, input') !== null;
    const onKey = (event: KeyboardEvent) => {
      // The keys belong to the sheet. Escape closes it and doesn't leave the story.
      if (reading) {
        return;
      }
      if (event.key === 'Escape') {
        void navigate('/');
      } else if (event.key === 'Enter' && (event.repeat || !onControl(event))) {
        // The last step puts the focus on a button, and this same key would press it, now or while it is held.
        event.preventDefault();
        if (!event.repeat) {
          goTo(step + 1);
        }
      } else if (event.key === ' ' && !clock.calm && !yours && !onControl(event)) {
        event.preventDefault();
        if (!event.repeat) {
          setPaused(!paused);
        }
      } else if (event.key in STEP_KEYS && !(event.target instanceof HTMLInputElement)) {
        event.preventDefault();
        goTo(step + STEP_KEYS[event.key]!);
      }
    };
    const onClick = (event: MouseEvent) => {
      if (!reading && !onControl(event)) {
        goTo(step + 1);
      }
    };
    // Before the sheet hears of it, or the press that closes the sheet would count here too.
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('click', onClick, true);
    };
  }, [clock, navigate, goTo, step, paused, yours, reading]);

  const tour = useMemo(
    () => ({
      step,
      place,
      plan,
      run,
      clock,
      onGuess: () => void navigate('/questions'),
      onChoose: () => void navigate('/'),
      onChange: () => {
        const { curves, dispatch } = useScenario.getState();
        // These curves are wanted, and not those of the first ready-made answers.
        useScenario.setState({ fresh: false });
        if (curves.draft !== STORY.draft) {
          dispatch({ type: 'mark' });
          dispatch({ type: 'change', change: () => STORY.draft });
        }
        void navigate(`/country/${STORY_WHERE}/shape`);
      },
    }),
    [step, place, plan, run, clock, navigate],
  );

  return (
    <>
      <header className={styles.bar}>
        <strong>Job Shock</strong>
        <span>{place}</span>
        <ol aria-label={`Step ${Math.min(step + 1, STEPS)} of ${STEPS}`}>
          {Array.from({ length: STEPS }, (_, k) => (
            <li key={k} data-done={k <= step} />
          ))}
        </ol>
        <div
          className={styles.hold}
          role="group"
          aria-label="The story"
          // After a click the space bar still pauses, instead of pressing the same button again.
          onMouseDown={event => event.preventDefault()}
        >
          <button
            type="button"
            aria-label="One step back"
            disabled={step === 0}
            onClick={() => goTo(step - 1)}
          >
            <Sign d="M12.5 4 6.5 10l6 6" />
          </button>
          {!yours && !clock.calm && (
            <button
              type="button"
              aria-label={paused ? 'Go on with the story' : 'Pause the story'}
              onClick={() => setPaused(!paused)}
            >
              <Sign d={paused ? 'M7 4v12l9-6z' : 'M7 4.5v11M13 4.5v11'} solid={paused} />
            </button>
          )}
          {!yours && (
            <button type="button" aria-label="One step on" onClick={() => goTo(step + 1)}>
              <Sign d="m7.5 4 6 6-6 6" />
            </button>
          )}
        </div>
        {!yours && (
          <button type="button" onClick={() => void navigate('/')}>
            Skip
          </button>
        )}
      </header>
      <main className={stage.route}>
        <TourContext value={tour}>
          <WatchScreen run={run} clock={clock} />
        </TourContext>
      </main>
    </>
  );
}

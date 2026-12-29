import { useEffect, useRef } from 'react';
import { formatCount } from '../app/format';
import { withArticle } from '../app/names';
import type { Cast } from './scene';
import type { Run } from '../contract';
import type { StageClock } from './clock';
import { YOUR_TURN } from './tour';
import type { Tour } from './tour';
import { useEntry } from './useClock';
import { dateWords } from './words';
import styles from './tour.module.css';

/** What the first visit says, in the middle of the stage. In its first step it has all the room beside the rows. */
export function TourText({
  tour: { step, place, plan, run, clock, onGuess, onChoose, onChange },
  cast: { layout, peoplePerFigure },
}: {
  readonly tour: Tour;
  readonly cast: Cast;
}) {
  const guessRef = useRef<HTMLButtonElement>(null);
  const yours = step === YOUR_TURN;
  useEffect(() => {
    if (yours) {
      guessRef.current?.focus();
    }
  }, [yours]);

  const rows = layout.plates[0]!;
  const right = rows.x + rows.width;
  const { x, y, width } = layout.middle;
  const { map } = layout;
  const words = plan.words[step - 1];
  return (
    <>
      <div
        className={styles.cover}
        data-away={step > 0}
        style={{ left: right + 1, top: 0, right: 0, bottom: 0 }}
      />
      <div
        className={step === 0 ? styles.opening : styles.words}
        style={
          step === 0
            ? { left: right + 24, right: 24, top: layout.height * 0.36 }
            : { left: x, top: y, width }
        }
      >
        <div aria-live="polite">
          <div key={step} className={styles.said}>
            {step === 0 && (
              <>
                <h1>
                  Each figure is {formatCount(peoplePerFigure)} working people in{' '}
                  {withArticle(place)}.
                </h1>
                <p>The colour is the work they do.</p>
              </>
            )}
            {words && (
              <>
                {words.head && <h1>{words.head}</h1>}
                {words.text && <p>{words.text}</p>}
              </>
            )}
            {yours && (
              <>
                <h1>Now you.</h1>
                <p>Guess what follows, or pick a country and decide how AI changes its work.</p>
                <div className={styles.buttons}>
                  <button ref={guessRef} type="button" className={styles.guess} onClick={onGuess}>
                    Guess first
                  </button>
                  <button type="button" className={styles.choose} onClick={onChoose}>
                    Pick a country
                  </button>
                </div>
                <button type="button" className={styles.change} onClick={onChange}>
                  Change this one
                </button>
              </>
            )}
          </div>
        </div>
        {step > 0 && !yours && <Today run={run} clock={clock} />}
      </div>
      {step > 0 && !yours && !clock.calm && (
        // They cross the map on their way, and someone took that for moving house.
        <p className={styles.walking} style={{ left: x, top: map.y + map.height + 8, width }}>
          A figure that walks changes its work, not its home.
        </p>
      )}
    </>
  );
}

function Today({ run, clock }: { readonly run: Run; readonly clock: StageClock }) {
  const { month, year } = dateWords(run, useEntry(clock));
  return (
    <p className={styles.date}>
      {month} <b>{year}</b>
    </p>
  );
}

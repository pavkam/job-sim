import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { withArticle } from '../app/names';
import { effectRecordsOf, useSimulator } from '../app/simulator';
import { WORLD, type Country, type Taxonomy } from '../contract';
import { Dial } from '../curves/Dial';
import { InfoButton } from '../provenance/InfoButton';
import { DIALS } from './dials';
import { SPAN, type Answers, type Drawn } from './draw';
import { explained, keysOf } from './explained';
import { Groups } from './Groups';
import { marksOf } from './marks';
import { Picture } from './Picture';
import styles from './scenario.module.css';
import { chosenIn, STEPS } from './steps';

interface Props {
  readonly country: Country;
  readonly taxonomy: Taxonomy;
  readonly answers: Answers;
  readonly drawn: Drawn;
  readonly onGive: (answers: Answers) => void;
  /** The run is being computed, and the next screen comes as soon as it is there. */
  readonly busy: boolean;
  readonly onWatch: () => void;
}

/** A few questions about AI, one at a time. The picture follows every answer, and Watch works from the first one on. */
export function ScenarioScreen({
  country,
  taxonomy,
  answers,
  drawn,
  onGive,
  busy,
  onWatch,
}: Props) {
  const simulator = useSimulator();
  const [at, setAt] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const movedRef = useRef(false);
  const groupId = useId();
  const step = STEPS[at]!;
  const next = STEPS[at + 1];
  const chosen = chosenIn(step, answers);
  const marks = useMemo(() => marksOf(answers), [answers]);
  const place = country.iso3 === WORLD ? 'the whole world' : withArticle(country.name);

  const go = (to: number) => {
    movedRef.current = true;
    setAt(to);
  };
  useEffect(() => {
    // A screen reader reads the new question, and Tab goes on from there.
    if (movedRef.current) {
      titleRef.current?.focus({ preventScroll: true });
    }
  }, [at]);

  return (
    <main className={styles.screen}>
      <div className={styles.work}>
        <header>
          <ol className={styles.steps} aria-label="Questions">
            {STEPS.map(({ id, name }, k) => (
              <li key={id}>
                <button
                  type="button"
                  aria-current={k === at ? 'step' : undefined}
                  onClick={() => go(k)}
                >
                  <span>{k + 1}</span> {name}
                </button>
              </li>
            ))}
          </ol>
          <h1 ref={titleRef} tabIndex={-1}>
            {step.question}
          </h1>
          <p>{step.text}</p>
        </header>
        <fieldset className={styles.choices}>
          <legend>Quick answers</legend>
          {step.choices.map(choice => (
            <label key={choice.name}>
              <input
                type="radio"
                name={`${groupId}-${step.id}`}
                checked={choice === chosen}
                onChange={() => onGive(choice.give(answers))}
              />
              <b>{choice.name}</b>
              <span>{choice.text}</span>
            </label>
          ))}
          <Link to={`/country/${country.iso3}/shape`}>Set every curve yourself</Link>
        </fieldset>
        <section className={styles.picture} aria-label="What your answers mean">
          <h2>
            All work in {place}{' '}
            <InfoButton
              name={`Work done by AI, ${country.iso3 === WORLD ? 'the whole world' : country.name}`}
              what="How much of all work AI and robots could do, how much of it companies let them do, and how many jobs that costs. It follows from your answers."
              question={{ kind: 'facts', iso3: country.iso3, keys: keysOf(taxonomy) }}
              derive={async found =>
                explained(found, answers, drawn, await effectRecordsOf(simulator))
              }
            />
          </h2>
          <Picture
            course={drawn.country}
            step={step.id}
            robots={answers.robots !== null}
            marks={marks}
            ceiling={drawn.ceiling}
          />
          <h3>Jobs lost by {SPAN.to}, by kind of work</h3>
          <Groups groups={drawn.groups} />
        </section>
      </div>
      <section className={styles.dials} aria-label="Turn it yourself">
        <div className={styles.sliders}>
          {DIALS.filter(dial => dial.step === step.id).map(dial => {
            const value = dial.read(answers);
            return value === undefined ? null : (
              <Dial
                key={dial.id}
                label={dial.label}
                words={dial.words(value, drawn.from)}
                meaning={dial.meaning(value, drawn.from)}
                value={value}
                min={dial.min}
                max={dial.max}
                step={dial.by}
                {...(dial.tick !== undefined && { tick: dial.tick })}
                onChange={turned => onGive(dial.write(answers, turned))}
              />
            );
          })}
        </div>
        <div className={styles.ways}>
          {next && (
            <button type="button" className={styles.next} onClick={() => go(at + 1)}>
              Next: {next.name}
            </button>
          )}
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
        </div>
      </section>
    </main>
  );
}

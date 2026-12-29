import { useMemo } from 'react';
import { effectRecordsOf, useLoaded, useSimulator } from '../app/simulator';
import type { EffectRecord, Ranges } from '../contract';
import { DEPENDS_ON } from '../how/depends';
import { isOurs } from '../how/effects';
import type { Sure } from '../provenance/sure';
import {
  changeWords,
  endWords,
  MONTHS,
  YEARS,
  type Answer,
  type LessonQuestion,
} from './questions';
import styles from './lessons.module.css';
import { sayWhole } from '../design/values';

interface Props {
  readonly question: LessonQuestion;
  readonly answer: Answer;
  /** The guess for the last month. */
  readonly guessed: number | undefined;
  readonly ranges: Ranges | undefined;
  readonly sure: Sure | undefined;
  /** The guess for the last month lies between the weak and the strong end. */
  readonly isWithin: boolean;
  readonly onHowSure: () => void;
}

function useEffects(): readonly EffectRecord[] {
  const simulator = useSimulator();
  const loading = useMemo(() => effectRecordsOf(simulator), [simulator]);
  return useLoaded(loading).value ?? [];
}

/** "How much pay falls when many look for work, and how many look for another kind of work" */
const joined = (ids: readonly string[]) =>
  ids
    .map((id, k) => {
      const name = DEPENDS_ON[id] ?? id;
      return k === 0 ? name : name.charAt(0).toLowerCase() + name.slice(1);
    })
    .join(', and ');

/** Why the line went where it went, what it is called, and how sure that is. */
export function Because({ question, answer, guessed, ranges, sure, isWithin, onHowSure }: Props) {
  const { why, term, termIs, restsOn = [] } = question;
  const effects = useEffects();
  const known = restsOn.filter(id => effects.some(effect => effect.id === id));
  const ours = known.filter(id => effects.some(effect => effect.id === id && isOurs(effect)));
  const studied = known.filter(id => !ours.includes(id));
  return (
    <>
      {/* The chart shows it at the ends of its lines. */}
      <p className={styles.unseen}>
        The model: {endWords(answer.line[MONTHS]!, question)} in {YEARS.to}.
        {guessed !== undefined && ` Your guess: ${changeWords(guessed)}.`}
      </p>
      <p className={styles.why} data-why>
        {why(answer)}
      </p>
      <p>
        {termIs} <b>{term}</b>.
      </p>
      {ranges && sure && (
        <p className={styles.late}>
          In {sayWhole(ranges.share)} of runs with weaker and stronger effects: {sure.words}.{' '}
          {isWithin && 'Your guess lies within that. '}
          <button type="button" className={styles.text} onClick={onHowSure}>
            How sure is this?
          </button>
        </p>
      )}
      {known.length > 0 && (
        <p className={styles.rests}>
          {studied.length > 0 && `${joined(studied)}: that comes from research. `}
          {ours.length > 0 && `${joined(ours)}: that is our own judgement.`}
        </p>
      )}
    </>
  );
}

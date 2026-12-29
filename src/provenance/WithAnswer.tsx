import { useMemo } from 'react';
import { POLICIES } from '../contract';
import { useLoaded, useSimulator } from '../app/simulator';
import type { Simulated } from './chain';
import { differs, followDifference, whyOf, type DifferenceStep, rowWords } from './difference';
import { amountWords, pointsMoved, said100, sayChange, sayValue, whenOf } from './words';
import styles from './WithAnswer.module.css';

const nameOf = ({ scenario }: Simulated) =>
  POLICIES.find(({ id }) => id === scenario.policy)?.name ?? 'this answer';

/** In a run with an answer to the job losses: how far it is from the same run without it, and through what. */
export function AnswerDifference({ question }: { readonly question: Simulated }) {
  const simulator = useSimulator();
  const promise = useMemo(
    () => followDifference(asked => simulator.explain(asked), question),
    [simulator, question],
  );
  const { value: steps, failed } = useLoaded(promise);
  const [first, ...behind] = steps ?? [];
  if (!first) {
    return failed ? (
      <p role="alert">This could not be worked out. Close this and try again.</p>
    ) : (
      <p className={styles.soft}>We are comparing the two runs.</p>
    );
  }
  const answer = `“${nameOf(question)}”`;
  const why = whyOf(question.scenario.policy, first);
  if (!differs(first)) {
    return (
      <>
        <h2>{first.title}: almost the same</h2>
        <p>
          as without {answer}, in {whenOf(question)}
        </p>
      </>
    );
  }
  return (
    <>
      <h2>
        {first.title}: {farFrom(question, first)}
      </h2>
      <p>
        than without {answer}, in {whenOf(question)}
      </p>
      {first.rows.length > 0 && (
        <>
          <h3 className={styles.part}>Where the difference comes from</h3>
          <Rows question={question} step={first} />
        </>
      )}
      {why && (
        <>
          <h3 className={styles.part}>What the answer has to do with it</h3>
          <p>{why}</p>
        </>
      )}
      {behind.length > 0 && <h3 className={styles.part}>What stands behind it</h3>}
      {behind.map(step => (
        <div key={step.title} className={styles.behind}>
          <p>
            {step.title}: {farFrom(question, step)}
          </p>
          <Rows question={question} step={step} />
        </div>
      ))}
    </>
  );
}

const idOf = (question: Simulated, { figure }: Pick<DifferenceStep, 'figure'>) =>
  said100({ ...question, figure });

function farFrom(question: Simulated, step: DifferenceStep): string {
  const change = step.own - step.other;
  const id = idOf(question, step);
  return id ? pointsMoved(change, id) : amountWords(change, step.unit);
}

function Rows({ question, step }: { readonly question: Simulated; readonly step: DifferenceStep }) {
  const id = idOf(question, step);
  const say = (value: number) => sayChange(value, step.unit, id);
  const size = (value: number) => sayValue(value, step.unit, id);
  const seen = step.rows.filter(({ own, other }) => /[1-9]/.test(say(own - other)));
  if (seen.length === 0) {
    return null;
  }
  return (
    <ul className={styles.rows}>
      {seen.map(({ name, own, other }) => (
        <li key={name}>
          <b>{say(own - other)}</b>
          <span>
            {name}
            <small>{rowWords({ name, own, other }, size)}</small>
          </span>
        </li>
      ))}
      {step.same && (
        <li>
          <b>0</b>
          <span>
            {step.same.name}
            <small>
              {step.same.own > 0 ? 'adds' : 'takes away'} {size(Math.abs(step.same.own))}, the same
              in both
            </small>
          </span>
        </li>
      )}
    </ul>
  );
}

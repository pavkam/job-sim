import type { ExplanationStep } from '../contract';
import { Formula } from './Formula';
import { shortSteps } from './methodParts';
import { MethodText } from './MethodText';
import { plainText } from './plain';
import styles from './Method.module.css';

/**
 * How a fact came about: a few short steps to read, each with its formula as maths, and everything else for those who unfold
 * it. Where there is a formula, the words shrink to the first sentence: the formula says the rest.
 */
export function Method({ steps }: { readonly steps: readonly ExplanationStep[] }) {
  const parts = steps.map(step => {
    const short = shortSteps(step.text);
    return { step, short: step.formula ? short.slice(0, 1) : short };
  });
  const full = parts.some(({ step, short }) => !short.includes(plainText(step.text)));
  return (
    <section className={styles.method}>
      <h3>How it was worked out</h3>
      {parts.map(({ step, short }) => (
        <div key={step.text} className={styles.step}>
          {short.length === 1 ? (
            <p>{short[0]}</p>
          ) : (
            <ol>
              {short.map(words => (
                <li key={words}>{words}</li>
              ))}
            </ol>
          )}
          {step.formula && (
            <Formula
              formula={step.formula}
              math={step.formulaMath}
              where={step.where}
              numbers={step.numbers}
            />
          )}
        </div>
      ))}
      {full && (
        <details>
          <summary>The method in full</summary>
          {steps.map(({ text }) => (
            <MethodText key={text} text={text} />
          ))}
        </details>
      )}
    </section>
  );
}

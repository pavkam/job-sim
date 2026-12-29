import type { ExplanationStep } from '../contract';
import { shortSteps } from './methodParts';
import { MethodText } from './MethodText';
import { plainFormula, plainText } from './plain';
import styles from './Method.module.css';

/** How a fact came about: a few short steps to read, and everything else for those who unfold it. */
export function Method({ steps }: { readonly steps: readonly ExplanationStep[] }) {
  const short = steps.flatMap(({ text }) => shortSteps(text));
  const full = steps.some(({ text, formula }) => formula ?? !short.includes(plainText(text)));
  return (
    <section className={styles.method}>
      <h3>How it was worked out</h3>
      {short.length === 1 ? (
        <p>{short[0]}</p>
      ) : (
        <ol>
          {short.map(step => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      )}
      {full && (
        <details>
          <summary>The method in full</summary>
          {steps.map(({ text, formula }) => (
            <div key={text}>
              <MethodText text={text} />
              {formula && <p className={styles.formula}>{plainFormula(formula)}</p>}
            </div>
          ))}
        </details>
      )}
    </section>
  );
}

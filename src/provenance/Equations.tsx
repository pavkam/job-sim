import type { EquationRecord } from '../contract';
import { Formula } from './Formula';
import styles from './Formula.module.css';

interface Props {
  readonly equations: readonly EquationRecord[];
}

/** The rules of the model behind a simulated number, as maths, with their labels in docs/model/equations.md. */
export function Equations({ equations }: Props) {
  if (equations.length === 0) {
    return null;
  }
  return (
    <section>
      <h3>The rules behind it</h3>
      <ul className={styles.rules}>
        {equations.map(({ label, title, spoken, math, where }) => (
          <li key={label}>
            <span className={styles.rule}>
              <span className={styles.label}>{label}</span> {title}
            </span>
            <Formula formula={spoken} math={math} where={where} />
          </li>
        ))}
      </ul>
    </section>
  );
}

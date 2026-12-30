import type { EquationRecord } from '../contract';
import { Formula } from './Formula';
import styles from './Formula.module.css';

/** The page that writes every rule of the model down and says why it holds. Its labels stand only in this link. */
const PAGE = 'https://github.com/pavkam/job-sim/blob/main/docs/model/equations.md';

interface Props {
  readonly equations: readonly EquationRecord[];
}

/** The rules of the model that say how a simulated number moves, as maths. */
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
            <span className={styles.rule}>{title}</span>
            <Formula formula={spoken} math={math} where={where} />
          </li>
        ))}
      </ul>
      <p className={styles.page}>
        <a href={PAGE} target="_blank" rel="noreferrer">
          All rules of the model and why they hold
        </a>{' '}
        ({equations.map(({ label }) => label).join(', ')})
      </p>
    </section>
  );
}

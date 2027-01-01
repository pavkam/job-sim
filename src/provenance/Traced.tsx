import type { MathNode, Traced as Calculation } from '../contract';
import { formatPercent } from '../app/format';
import { errorWords } from './errorWords';
import { Formula } from './Formula';
import styles from './Traced.module.css';
import { sayValue } from './words';

type Amount = Calculation['amounts'][string];

/** Shares with one decimal, so that a reader who adds them up comes to the same. */
const sayAmount = ({ value, unit }: Amount): string =>
  unit === 'share' || unit === 'share_of_gdp' || unit === 'ratio'
    ? formatPercent(value, 1)
    : sayValue(value, unit, undefined);

/** The same maths with its words changed. */
const filledIn = (node: MathNode, fill: (text: string) => string): MathNode => {
  if (typeof node === 'string') {
    return fill(node);
  }
  const [tag, attributes, ...children] = node;
  return [tag, attributes, ...children.map(child => filledIn(child, fill))];
};

/** How a number was worked out before the run: each step with what comes out, in words and in numbers, and all of it in one formula. */
export function Traced({ traced }: { readonly traced: Calculation }) {
  const { steps, whole, amounts } = traced;
  const filled = (text: string) =>
    text.replace(/⟨(.+?)⟩/g, (_, name: string) => sayAmount(amounts[name]!));
  const last = steps.at(-1)!;
  return (
    <>
      <section>
        <h3>How it was worked out</h3>
        <ol className={styles.steps}>
          {steps.map(({ name, formula, numbers }) => (
            <li key={name}>
              <span>{name}</span>
              <strong>{sayAmount(amounts[name]!)}</strong>
              <span className={styles.formula}>{formula}</span>
              <span className={styles.numbers}>{filled(numbers)}</span>
            </li>
          ))}
        </ol>
        <p className={styles.whole}>
          <span>All in one formula</span>
          <strong>{sayAmount(amounts[last.name]!)}</strong>
        </p>
        <div className={styles.complete}>
          <div className={styles.display}>
            <Formula
              formula={filled(whole.text)}
              math={filledIn(['math', {}, whole.math], filled)}
            />
          </div>
          <div className={styles.compact}>
            <Formula formula={filled(whole.text)} />
          </div>
        </div>
      </section>
      <section>
        <h3>How far off it may be</h3>
        <p>{errorWords(traced, amounts[last.name]!.unit)}</p>
        {traced.alternatives && (
          <>
            <h4>With a different source</h4>
            <p>
              We change one figure at a time. This shows how the choice of source matters. The two
              sources may share a survey.
            </p>
            <ul>
              {traced.alternatives.map(({ label, publisher, value, unit, result }) => (
                <li key={label + publisher}>
                  Using {sayAmount({ value, unit })} for {label.toLowerCase()} from {publisher}{' '}
                  gives{' '}
                  <strong>{sayAmount({ value: result, unit: amounts[last.name]!.unit })}</strong>.
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </>
  );
}

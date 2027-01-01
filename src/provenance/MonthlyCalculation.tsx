import {
  WORLD,
  type Calculation,
  type CalculationStep,
  type CalculationTerm,
  type Explanation,
  type FactRecord,
  type MetricId,
} from '../contract';
import { sayWhole } from '../design/values';
import type { Simulated } from './chain';
import { rangeIn } from './sure';
import { useSure } from './useSure';
import { SourceLink } from './SourceLink';
import { onOwnScale, QUALITY_WORDS, said100, sayValue } from './words';
import styles from './Traced.module.css';

function numberIn({ value, unit }: CalculationTerm, id: MetricId | undefined): string {
  const fine = (amount: number) => amount.toLocaleString('en-US', { maximumSignificantDigits: 6 });
  if (id === 'gini' && unit === 'share') {
    return fine(100 * value);
  }
  if (unit === 'ratio') {
    return fine(value);
  }
  if (unit === 'share' || unit === 'share_of_gdp') {
    return fine(value * 100) + '%';
  }
  if (unit === 'index') {
    return fine(value * 100) + (onOwnScale(id) ? '%' : '');
  }
  return sayValue(value, unit, undefined);
}

/** The same arithmetic in words and with the inputs inserted. Numbers are never evaluated as code. */
function Step({
  row,
  id,
  facts,
}: {
  readonly row: CalculationStep;
  readonly id?: MetricId | undefined;
  readonly facts: readonly FactRecord[];
}) {
  const sources = row.terms.flatMap(term => {
    if (!term.fact) {
      return [];
    }
    const match = facts.find(r => r.key === term.fact && r.value === term.value);
    return match ? [{ term, match }] : [];
  });
  const render = (numbers: boolean) =>
    row.formula
      .map(token => {
        if (typeof token === 'string') {
          return token;
        }
        const term = row.terms[token]!;
        if (!numbers) {
          return term.name;
        }
        const printed = numberIn(term, id);
        return term.value < 0 ? '(' + printed + ')' : printed;
      })
      .join('');
  return (
    <li>
      <span>
        {row.name} {row.rule && <small className={styles.rule}>{row.rule}</small>}
      </span>
      <strong>{sayValue(row.value, row.unit, id)}</strong>
      <span className={styles.formula}>{render(false)}</span>
      <span className={styles.numbers}>{render(true)}</span>
      {sources.map(({ term, match }) => (
        <span className={styles.operand} key={match.key}>
          {term.name} · {QUALITY_WORDS[match.quality]}, {match.year}
          {match.source && (
            <>
              {' '}
              · <SourceLink source={match.source} short />
            </>
          )}
        </span>
      ))}
    </li>
  );
}

interface Props {
  readonly question: Simulated;
  readonly explanation: Explanation;
  readonly calculation: Calculation;
}

/** One month on its own cannot give the uncertainty accumulated over all previous months.
 * Use the same draws as the rest of the sheet and show their actual endpoints. */
function MonthlyRange({ question, explanation }: Omit<Props, 'calculation'>) {
  const { ranges, applies, failed, isMissing } = useSure(question, explanation);
  const { figure, month } = question;
  if (!applies || !month || !explanation.unit) {
    return null;
  }
  const band = ranges && rangeIn(ranges, figure);
  const say = (value: number) => sayValue(value, explanation.unit!, said100(question));
  return (
    <div className={styles.band}>
      <h4>How far the result varies</h4>
      {band && ranges ? (
        <p>
          {ranges.rough
            ? 'Across ' + String(ranges.draws) + ' world runs'
            : 'In ' + sayWhole(ranges.share) + ' of runs'}
          , the result lies between <strong>{say(band.low[month]!)}</strong> and{' '}
          <strong>{say(band.high[month]!)}</strong>. We vary the effects through the whole run and
          keep the starting figures fixed.
        </p>
      ) : (
        <p role="status">
          {failed || isMissing || ranges
            ? 'There is no complete range for this figure.'
            : 'Calculating the range with stronger and weaker effects…'}
        </p>
      )}
    </div>
  );
}

export function MonthlyCalculation({ question, explanation, calculation }: Props) {
  const { steps, note, example, world } = calculation;
  return (
    <section className={styles.monthly} aria-label="Monthly calculation">
      <h3>How it was worked out</h3>
      <p>{note}</p>
      {world && (
        <p>
          {(question.inWorld ?? question.scenario.where) === WORLD
            ? 'The world total combines the countries in this run.'
            : 'This calculation uses the orders, prices and interest rates from the same world run.'}
        </p>
      )}
      <ol className={styles.steps}>
        {steps.map(row => (
          <Step key={row.name} row={row} id={said100(question)} facts={explanation.facts} />
        ))}
      </ol>
      {example && (
        <details>
          <summary>How the tax brackets enter one group’s bill</summary>
          <ol className={styles.steps}>
            <Step row={example} facts={explanation.facts} />
          </ol>
        </details>
      )}
      <p className={styles.rounded}>
        The calculation uses the full figures. The amounts shown here are rounded.
      </p>
      <MonthlyRange question={question} explanation={explanation} />
    </section>
  );
}

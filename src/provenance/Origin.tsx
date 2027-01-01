import { isAboutAsBefore } from '../app/aboutAsBefore';
import { Link } from 'react-router';
import type { Explanation, Question } from '../contract';
import { sayChance, sayRange } from '../design/values';
import { EffectEntry } from './EffectEntry';
import { Equations } from './Equations';
import { Formula } from './Formula';
import { hasNumber } from '../how/effects';
import { FEW, kindsOf } from './groups';
import { RecordEntry } from './RecordEntry';
import { RecordKindEntry } from './RecordKindEntry';
import { Method } from './Method';
import { richestWords } from './richest';
import { roughChange, roughMoney } from '../stage/rough';
import { useInformal, useRough, useStudies } from './studies';
import { MonthlyCalculation } from './MonthlyCalculation';
import { Traced } from './Traced';
import {
  baselineOf,
  changeWords,
  TOO_CLOSE,
  said100,
  sayChange,
  sayStart,
  sayValue,
  whenOf,
  worthSaying,
} from './words';
import styles from './Origin.module.css';

interface Props {
  readonly question: Question;
  /** Said by the chart or table itself. */
  readonly what?: string | undefined;
  readonly explanation: Explanation;
}

/** "Between 1% and 90% is likely. This is our best guess." */
const rangeSentence = ({ low, high }: NonNullable<Explanation['between']>) => {
  const range = sayRange(low, high);
  return range && `This is our best guess. Likely is anything ${range}.`;
};

/** What the percentage beside a number is a part of, where the stage has no room to say it. */
const WHOLE: Readonly<Partial<Record<string, string>>> = {
  employed:
    'The percentage beside it compares with those who had work at the start, so it begins at 100%. New jobs can bring it above that.',
  worry:
    'It is a level on a scale of our own, not a share of the people. 0% is as much worry as before the shock, 100% is only the end of that scale.',
  resentment:
    'It starts at the share of people who do not trust their government. How it moves from there follows rules of our own, so its direction says more than its height.',
};

/** "Where it comes from": the number, the calculation, the records and the effects. */
export function Origin({ question, what, explanation }: Props) {
  const { title, value, unit, quality, facts, limits, between } = explanation;
  const id = said100(question);
  const simulated = quality === 'simulated';
  const steps = simulated ? worthSaying(explanation.steps) : explanation.steps;
  const kinds = kindsOf(facts);
  const effects = [...new Set(explanation.effects.map(one => one.id))]
    .map(effect => explanation.effects.filter(one => one.id === effect))
    .filter(hasNumber);
  const beyond = useStudies(question);
  const rough = useRough(question);
  const informal = useInformal(question);
  const said = what ?? explanation.what;
  const richest = richestWords(facts);
  const when = whenOf(question);
  const baseline = baselineOf(explanation);
  const isShare = unit === 'share' || unit === 'share_of_gdp';
  const isNear =
    question.kind === 'simulated' &&
    value !== undefined &&
    baseline !== undefined &&
    isAboutAsBefore(question.figure, value, baseline);

  return (
    <article className={styles.origin}>
      {simulated && question.kind === 'simulated' && <h2>{title}</h2>}
      {value !== undefined && unit && (
        <p className={styles.value}>
          {quality === 'estimated' && <span aria-label="Our estimate:">≈ </span>}
          {rough ? roughMoney(value) : between ? sayChance(value) : sayValue(value, unit, id)}
        </p>
      )}
      {between && <p>{rangeSentence(between)}</p>}
      {when && value !== undefined && (
        <p>
          {when}
          {baseline !== undefined &&
            (id
              ? `, ${between ? sayChance(baseline) : sayValue(baseline, unit!, id)} without the shock`
              : rough
                ? `, ${roughChange(value, baseline)}`
                : `, ${changeWords(value, baseline, isShare)}${isNear ? TOO_CLOSE : ''}`)}
        </p>
      )}
      {rough && <p>{rough}</p>}
      {question.kind === 'simulated' &&
        question.figure.of === 'metric' &&
        WHOLE[question.figure.id] !== undefined && <p>{WHOLE[question.figure.id]}</p>}
      {informal && <p>{informal}</p>}
      <p className={styles.soft}>
        {`${said}${/[.!?]$/.test(said) ? '' : '.'} `}
        {simulated &&
          (explanation.traced
            ? 'It is worked out from the records below and stands still in a run.'
            : facts.length > 0
              ? 'This is a simulation built on the records below, not a forecast.'
              : 'This is a simulation, not a forecast.')}
      </p>

      {!simulated && steps.length > 0 && <Method steps={steps} />}
      {explanation.traced && <Traced traced={explanation.traced} />}
      {question.kind === 'simulated' && explanation.calculation && (
        <MonthlyCalculation
          question={question}
          explanation={explanation}
          calculation={explanation.calculation}
        />
      )}
      {simulated && !explanation.traced && steps.length > 0 && (
        <section>
          <h3>{explanation.calculation ? 'What changed' : 'How it was worked out'}</h3>
          <ol className={styles.steps}>
            {steps.map((step, index) => {
              const amount = step.value !== undefined && step.unit ? step.value : undefined;
              const between = index > 0 && index < steps.length - 1;
              return (
                <li
                  key={`${step.text} ${step.value ?? ''}`}
                  data-result={index > 0 && index === steps.length - 1 && amount !== undefined}
                >
                  {amount !== undefined && (
                    <span className={styles.amount}>
                      {between && !step.whole
                        ? sayChange(amount, step.unit!, id)
                        : index === 0 && steps.length > 1
                          ? sayStart(amount, step.unit!, id)
                          : sayValue(amount, step.unit!, id)}
                    </span>
                  )}
                  <span className={amount === undefined ? styles.wide : undefined}>
                    {step.text}
                    {step.formula && (
                      <Formula formula={step.formula} math={step.formulaMath} where={step.where} />
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {simulated && explanation.equations && <Equations equations={explanation.equations} />}

      {facts.length > 0 && (
        <section>
          <h3>Records used</h3>
          <ul className={styles.entries}>
            {kinds.map(kind =>
              kind.records.length > FEW ? (
                <RecordKindEntry key={kind.indicator} kind={kind} opened={kinds.length === 1} />
              ) : (
                kind.records.map(record => (
                  <RecordEntry
                    key={`${record.iso3} ${record.key} ${record.year} ${record.locator}`}
                    record={record}
                  />
                ))
              ),
            )}
          </ul>
        </section>
      )}

      {effects.length > 0 && (
        <section>
          <h3>Effects behind it</h3>
          <ul className={styles.entries}>
            {effects.map(parts => (
              <EffectEntry key={parts[0]!.id} parts={parts} beyond={beyond.get(parts[0]!.id)} />
            ))}
          </ul>
        </section>
      )}

      {(limits || richest) && (
        <section>
          <h3>What it can’t tell</h3>
          {richest && <p>{richest}</p>}
          <p className={styles.soft}>{limits}</p>
        </section>
      )}
      <p className={styles.all}>
        <Link to="/sources">All sources and their licences</Link>
      </p>
    </article>
  );
}

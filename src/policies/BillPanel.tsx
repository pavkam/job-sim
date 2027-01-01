import { useMemo } from 'react';
import { formatMoney } from '../app/format';
import { useLoaded, useSimulator } from '../app/simulator';
import type { PolicyId, Run } from '../contract';
import type { Simulated } from '../provenance/chain';
import { differs, whatChanges } from '../provenance/difference';
import { said100, sayValue } from '../provenance/words';
import { answerOf } from './answers';
import { billParts, debtRange } from './bill';
import { useAnswers } from './useAnswers';
import styles from './bill.module.css';

interface Props {
  /** Any run of this shock: the bill compares the answer with the same run without any. */
  readonly run: Run;
  readonly policy: PolicyId;
  /** "Germany". */
  readonly place: string;
  /** The question of the (i), for what the answer changes in people in its month. */
  readonly question: Simulated;
}

const money = (value: number) => formatMoney(Math.abs(value), 'word', { steady: true });

/**
 * The (i) of an answer opens with its bill: the debt it adds by the end, the sum it comes from, what it does in people,
 * what we set ourselves and what economists argue about (DESIGN.md, "The (i) of an answer: the bill"). The studies stay
 * in "Where it comes from" below.
 */
export function BillPanel({ run, policy, place, question }: Props) {
  const answer = answerOf(policy);
  const { runs, ranges } = useAnswers(run);
  const without = runs?.[0]?.run;
  const withIt = runs?.find(one => one.id === policy)?.run;
  if (!answer) {
    return null;
  }
  if (!without || !withIt) {
    return (
      <section className={styles.bill} aria-busy="true">
        <h2>{answer.name}</h2>
        <p className={styles.soft}>Working out the bill</p>
      </section>
    );
  }
  const parts = billParts(withIt, without);
  const range = debtRange(ranges[policy]);
  const sure = range !== undefined && range.low > 0;
  const until = withIt.scenario.to;
  const rangeWords =
    range &&
    `90% of runs: ${money(range.low)} ${range.low < 0 ? 'less' : 'more'} to ${money(range.high)} ${range.high < 0 ? 'less' : 'more'}`;
  return (
    <section className={styles.bill} aria-label={`The bill of ${answer.name}`}>
      <h2>{answer.name}</h2>
      {/* A number only when the whole range says more; otherwise the range is the big line. */}
      <p className={range ? styles.big : styles.soft}>
        {!range
          ? 'Working out the debt'
          : range.low > 0
            ? `${money(parts.debt)} more debt`
            : 'Debt: open'}
      </p>
      <p className={styles.soft}>
        at the end of {until}, {place}
        {rangeWords && (
          <>
            <br />
            {rangeWords}
            {range.high < 0 && '. Our model says less, but it is too hopeful here.'}
          </>
        )}
      </p>
      {/* When the debt is open, the sum is only our best guess, and looks it. */}
      <h3>{sure ? `The bill, ${withIt.scenario.from} to ${until}` : 'The bill, our best guess'}</h3>
      <table className={styles.sum} data-thin={!sure}>
        <tbody>
          <tr>
            <th scope="row">{policy === 'profitTax' ? 'Paid out to everyone' : 'Paid'}</th>
            <td>{money(parts.paid)}</td>
          </tr>
          {Math.abs(parts.tax) > 0 && (
            <tr>
              <th scope="row">
                {parts.tax >= 0 ? 'More tax and other revenue' : 'Less tax and other revenue'}
                {policy === 'profitTax' && ', the profit tax included'}
              </th>
              <td>{`${parts.tax >= 0 ? '−' : '+'}${money(parts.tax)}`}</td>
            </tr>
          )}
          {Math.abs(parts.saved) > 0 && (
            <tr>
              <th scope="row">
                {parts.saved >= 0 ? 'Saved' : 'Spent more'} on welfare, health, police and the rest
              </th>
              <td>{`${parts.saved >= 0 ? '−' : '+'}${money(parts.saved)}`}</td>
            </tr>
          )}
          {Math.abs(parts.interest) > 0 && (
            <tr>
              <th scope="row">{parts.interest >= 0 ? 'More interest' : 'Less interest'}</th>
              <td>{`${parts.interest >= 0 ? '+' : '−'}${money(parts.interest)}`}</td>
            </tr>
          )}
          {Math.abs(parts.banks) > 0 && (
            <tr>
              <th scope="row">
                {parts.banks >= 0 ? 'More to rescue banks' : 'Less to rescue banks'}
              </th>
              <td>{`${parts.banks >= 0 ? '+' : '−'}${money(parts.banks)}`}</td>
            </tr>
          )}
          {Math.abs(parts.prices) > 0 && (
            <tr>
              <th scope="row">
                {parts.prices >= 0
                  ? 'Prices and exchange rates make debt weigh more'
                  : 'Prices and exchange rates make debt weigh less'}
              </th>
              <td>{`${parts.prices >= 0 ? '+' : '−'}${money(parts.prices)}`}</td>
            </tr>
          )}
          <tr className={styles.total}>
            <th scope="row">
              {parts.debt >= 0 ? 'More debt' : 'Less debt'} than without this answer
            </th>
            <td>{money(parts.debt)}</td>
          </tr>
        </tbody>
      </table>
      <InPeople question={{ ...question, month: withIt.months }} until={until} />
      <h3>What we set</h3>
      <p>
        {answer.size}.{' '}
        {policy === 'cheaperHiring'
          ? 'The size of the credit in the French study; to use it everywhere is our choice.'
          : 'Our own choice, not taken from a study.'}
      </p>
      <h3>What economists argue about</h3>
      <p>{answer.argue}</p>
      <p className={styles.soft}>The studies behind it stand in “Where it comes from”.</p>
    </section>
  );
}

/** What the answer changes in people and money at the end of the run, where its debt is counted, against the same run without it. */
function InPeople({ question, until }: { readonly question: Simulated; readonly until: number }) {
  const simulator = useSimulator();
  const promise = useMemo(
    () => whatChanges(asked => simulator.explain(asked), question),
    [simulator, question],
  );
  const { value: changed } = useLoaded(promise);
  if (!changed) {
    return null;
  }
  return (
    <>
      <h3>What it does here, at the end of {until}</h3>
      <ul className={styles.rows}>
        {changed.numbers.map(one => {
          const say = (value: number) =>
            sayValue(value, one.unit, said100({ ...question, figure: one.figure }));
          return (
            <li key={one.title}>
              <b>{say(one.own)}</b>
              <span>
                {one.title}
                <small>
                  {differs(one) && say(one.own) !== say(one.other)
                    ? `instead of ${say(one.other)}`
                    : 'almost the same without it'}
                </small>
              </span>
            </li>
          );
        })}
      </ul>
    </>
  );
}

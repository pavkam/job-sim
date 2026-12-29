import styles from './bill.module.css';

/** How to read "All side by side", first in its (i) (tester, task 313). */
export function TableKey({
  why,
  answer,
}: {
  readonly why: string;
  /** The answer whose cost stands below, in the rest of the panel. */
  readonly answer: string | undefined;
}) {
  return (
    <section className={styles.bill} aria-label="How to read the table">
      <h2>All side by side: how to read it</h2>
      <p>
        Each row has the same job losses with one answer, against the first row, which has none.
      </p>
      <h3>Bold and thin</h3>
      <p>
        <b>Bold</b>: in 9 of 10 runs with weaker and stronger effects the difference goes the same
        way. Thin: it could also go the other way.
      </p>
      <h3>Bars</h3>
      <p>From the lowest to the highest of those 9 runs. The upright line is no difference.</p>
      <h3>“Hardly any” and “open”</h3>
      <p>
        “Hardly any” is a difference that rounds to nothing. Where the debt could end up lower or
        higher, both ends stand there instead of one number and a bar. “Open”: all of the range says
        less debt, but our model is too hopeful there.
      </p>
      <h3>Why the answers do so little</h3>
      <p>
        {why.replace('Why so little: ', '').replace(/^./, first => first.toUpperCase())} Only part
        of it reaches people out of work.
      </p>
      <p className={styles.soft}>The studies behind each answer stand in “Where it comes from”.</p>
      {answer && <h3>{answer}: what it costs in this month</h3>}
    </section>
  );
}

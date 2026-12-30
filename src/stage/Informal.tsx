/** Under the working people: those of them who lost their job and live from informal work now, and what they earn there. */
import type { Run } from '../contract';
import { AboutSign } from './AboutSign';
import { Explain } from './Explain';
import { informalWords } from './informalWords';
import styles from './stage.module.css';

/** A second pair in the row of the working people, since it is part of them. */
export function Informal({ run, entry }: { readonly run: Run; readonly entry: number }) {
  return (
    <>
      <dt className={styles.informal}>
        in informal work
        <Explain
          run={run}
          entry={entry}
          figure={{ of: 'metric', id: 'informalIncome' }}
          name="Earned in informal work"
        />
      </dt>
      <dd className={styles.informal}>
        <AboutSign run={run} id="informalIncome" />
        {informalWords(run, entry)}
      </dd>
    </>
  );
}

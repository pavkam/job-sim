import { useMemo } from 'react';
import { withArticle } from '../app/names';
import { useLoaded } from '../app/simulator';
import type { Country } from '../contract';
import { InfoButton } from '../provenance/InfoButton';
import { loadDifferences } from './load';
import { linesOf, plain } from './words';
import styles from './Different.module.css';

/** Before the last word, and the last word. */
const parted = (text: string): readonly [string, string] => {
  const at = text.lastIndexOf(' ') + 1;
  return [text.slice(0, at), text.slice(at)];
};

/** The three to five facts in which a country lies furthest from the others. Nothing where they aren't known. */
export function Different({ country }: { readonly country: Country }) {
  const { value: all } = useLoaded(useMemo(() => loadDifferences(), []));
  const lines = linesOf(country, all?.[country.iso3] ?? []);
  if (lines.length === 0) {
    return null;
  }
  const title = `What makes ${withArticle(country.name)} different`;
  return (
    <section className={styles.different} aria-label={title}>
      <h2 className={styles.title}>{title}</h2>
      <ul>
        {lines.map(({ id, said, why, isRead, keys, derive }) => {
          // The last word stays with what follows it, so that no (i) begins a line.
          const [start, last] = parted(why ?? said.after);
          return (
            <li key={id}>
              {said.before}
              <b>{said.number}</b>
              {why ? `${said.after} ` : start}
              <span className={why && styles.why}>{why && start}</span>
              <span className={styles.end}>
                <span className={why && styles.why}>{last}</span>
                {!isRead && (
                  <span className={styles.mark} role="img" aria-label="Not in the simulation yet">
                    ○
                  </span>
                )}
                <InfoButton
                  name={plain(said)}
                  question={{ kind: 'facts', iso3: country.iso3, keys }}
                  derive={derive}
                />
              </span>
            </li>
          );
        })}
      </ul>
      <p className={styles.legend}>
        {lines.some(({ said }) => said.after.includes('GDP')) && (
          <span>GDP is all that a country makes in a year.</span>
        )}
        {lines.some(({ isRead }) => !isRead) && (
          <span aria-hidden="true">○ Not in the simulation yet.</span>
        )}
      </p>
    </section>
  );
}

import { useMemo } from 'react';
import { withArticle } from '../app/names';
import { useLoaded } from '../app/simulator';
import type { Country } from '../contract';
import { InfoButton } from '../provenance/InfoButton';
import { loadDifferences } from './load';
import { apart, linesOf, plain, valueIn } from './words';
import styles from './Different.module.css';

/** The same in the other country, with the sheet of its own records. */
function There({ id, country }: { readonly id: string; readonly country: Country }) {
  const found = valueIn(country, id);
  if (!found) {
    return <span className={styles.there}>{country.name}: nobody publishes it</span>;
  }
  const { text, isEstimate, keys } = found;
  return (
    <span className={styles.there}>
      {country.name}: {isEstimate && '≈ '}
      {text}
      <InfoButton
        name={`${country.name}: ${text}`}
        question={{ kind: 'facts', iso3: country.iso3, keys }}
      />
    </span>
  );
}

/** Before the last word, and the last word. */
const parted = (text: string): readonly [string, string] => {
  const at = text.lastIndexOf(' ') + 1;
  return [text.slice(0, at), text.slice(at)];
};

/** The three to five facts in which a country lies furthest from the others. Nothing where they aren't known. */
export function Different({
  country,
  other,
}: {
  readonly country: Country;
  /** Where two are compared: each line also says what it is there. */
  readonly other?: Country | undefined;
}) {
  const { value: all } = useLoaded(useMemo(() => loadDifferences(), []));
  const own = all?.[country.iso3] ?? [];
  const theirs = (other && all?.[other.iso3]) ?? [];
  const lines = linesOf(
    country,
    other ? apart({ country, own }, { country: other, own: theirs }) : own,
  );
  const title = `What makes ${withArticle(country.name)} different`;
  if (lines.length === 0) {
    return other && own.length > 0 ? (
      <section className={styles.different} aria-label={title}>
        <h2 className={styles.title}>{title}</h2>
        <p>What sets it apart from most countries is much the same in {withArticle(other.name)}.</p>
      </section>
    ) : null;
  }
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
              {other && <There id={id} country={other} />}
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

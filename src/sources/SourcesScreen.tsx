import { useEffect, useMemo, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import { INDICATORS } from '../contract';
import { useLoaded } from '../app/simulator';
import { isOwn } from '../provenance/plain';
import { accessNote } from './availability';
import { SourceLink } from '../provenance/SourceLink';
import { day } from '../provenance/words';
import type { SourceUse } from './file';
import { loadSources } from './load';
import { TERMS, termsOf, type Terms } from './terms';
import styles from './sources.module.css';

const WHAT = new Map<string, string>(INDICATORS.map(({ id, what }) => [id, what]));
/** Shown at once. The others open. */
const FEW = 3;

const amount = (count: number, one: string, many = `${one}s`) =>
  `${count.toLocaleString('en-US')} ${count === 1 ? one : many}`;

/** Every source in the app: who published it, what was taken, when it was read, and what its licence asks. */
export function SourcesScreen() {
  const promise = useMemo(() => loadSources(), []);
  const { value, failed } = useLoaded(promise);
  const { hash } = useLocation();
  useEffect(() => {
    if (value && hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' });
    }
  }, [value, hash]);

  const all = value?.sources ?? [];
  const own = all.filter(isOwn);
  const others = all.filter(source => !isOwn(source));
  const inNumbers = others.filter(
    ({ numbers, effects, checks }) => numbers > 0 || !(effects || checks),
  );
  const publishers = TERMS.map(terms => ({
    terms,
    sources: inNumbers.filter(source => termsOf(source) === terms),
  })).filter(({ sources }) => sources.length > 0);
  const reports = inNumbers.filter(source => !termsOf(source));
  const studies = others
    .filter(({ numbers, effects }) => numbers === 0 && effects > 0)
    .sort((a, b) => a.title.localeCompare(b.title, 'en'));
  const onlyChecks = others.filter(
    ({ numbers, effects, checks }) => numbers === 0 && effects === 0 && checks > 0,
  );
  return (
    <main className={styles.screen}>
      <h1>Sources and licences</h1>
      <p className={styles.lead}>
        Who published the numbers in this app, what we took, and what each licence asks for. We
        changed units, worked out shares and filled gaps, so mistakes may be ours. None of the
        publishers has checked this app or stands behind it.
      </p>
      {failed && <p role="alert">The list of sources could not be loaded. Try again.</p>}
      <p className={styles.notice}>
        Reading dates refer to the editions used here. On 1 January 2027 we checked which links a
        program could read again. An unavailable link leaves an earlier comparison in place. A
        change to the figure makes the earlier check expire. A failed request never counts as a new
        check. We removed the UN Office on Drugs and Crime prison figures and replaced Pew’s
        religion table with the CIA World Factbook because of the terms of reuse.
      </p>

      {publishers.length > 0 && (
        <section>
          <h2>Numbers about countries</h2>
          {publishers.map(({ terms, sources }) => (
            <Publisher key={terms.id} terms={terms} sources={sources} />
          ))}
        </section>
      )}

      {reports.length > 0 && (
        <section>
          <h2>Single figures from reports</h2>
          <p className={styles.soft}>
            A few figures that no public office counts. We quote the figure and pass on nothing else
            of the report.
          </p>
          <Table sources={reports} />
        </section>
      )}

      {onlyChecks.length > 0 && (
        <section>
          <h2>Only read to check others</h2>
          <p className={styles.soft}>
            A second source for numbers that came from elsewhere. The app shows its value behind the
            (i), beside the check.
          </p>
          <List>
            {onlyChecks.map(source => (
              <li key={source.id}>
                <Citation source={source} />
                <span className={styles.soft}>
                  {' '}
                  {amount(source.checks, 'check')}, read on {day(source.accessed)}.{' '}
                  {termsOf(source)?.licence ?? source.licence}.
                  {termsOf(source)?.note && ` ${termsOf(source)!.note}`}
                </span>
              </li>
            ))}
          </List>
        </section>
      )}

      {studies.length > 0 && (
        <section>
          <h2>Studies behind the effects</h2>
          <p className={styles.soft}>
            They say how strongly one thing pulls on another. We cite them and use the size of the
            effect. The texts belong to their authors and publishers.
          </p>
          <List>
            {studies.map(source => (
              <li key={source.id}>
                <Citation source={source} />
              </li>
            ))}
          </List>
        </section>
      )}

      {own.length > 0 && (
        <section id="ours">
          <h2>Our own work</h2>
          <p className={styles.soft}>
            We worked these out from the sources above, or set them ourselves. Behind each (i)
            stands how, and estimates carry the mark ≈.
          </p>
          <List>
            {own.map(source => (
              <li key={source.id}>
                <Citation source={source} />
                <span className={styles.soft}>
                  {' '}
                  {[
                    source.numbers > 0 && amount(source.numbers, 'number'),
                    source.effects > 0 && amount(source.effects, 'effect'),
                  ]
                    .filter(Boolean)
                    .join(', ')}
                  .
                </span>
              </li>
            ))}
          </List>
        </section>
      )}

      <section>
        <h2>Map, letters and code</h2>
        <List>
          <li>
            <a href="https://www.naturalearthdata.com/about/terms-of-use/" {...OUTSIDE}>
              Natural Earth
            </a>
            <span className={styles.soft}>
              , the outlines of countries and regions. Public domain. One change is ours: Crimea is
              part of Ukraine, as in{' '}
              <a href="https://digitallibrary.un.org/record/767883" {...OUTSIDE}>
                resolution 68/262
              </a>{' '}
              of the General Assembly of the UN. The other borders are Natural Earth’s and no
              opinion of ours.
            </span>
          </li>
          <li>
            Jost
            <span className={styles.soft}>
              , the typeface, by Owen Earl. SIL Open Font License 1.1.
            </span>
          </li>
          {value && (
            <li>
              Libraries
              <span className={styles.soft}>
                : {value.packages.map(({ name, licence }) => `${name} (${licence})`).join(', ')}.
              </span>
            </li>
          )}
        </List>
        <p className={styles.after}>
          <a href="data/notices.txt" {...OUTSIDE}>
            All licence texts of the typeface and the libraries
          </a>
        </p>
      </section>
    </main>
  );
}

const OUTSIDE = { target: '_blank', rel: 'noreferrer' } as const;

function List({ children }: { readonly children: ReactNode }) {
  return <ul className={styles.list}>{children}</ul>;
}

function Publisher({
  terms: { id, name, licence, url, asks, credit, changed, note },
  sources,
}: {
  readonly terms: Terms;
  readonly sources: readonly SourceUse[];
}) {
  return (
    <section id={id} className={styles.publisher}>
      <h3>{name}</h3>
      <p>
        {url ? (
          <a href={url} {...OUTSIDE}>
            {licence}
          </a>
        ) : (
          licence
        )}
        . {asks}
        {note && ` ${note}`}
      </p>
      <p className={styles.soft}>Name it as: {credit}.</p>
      {changed && <p className={styles.soft}>{changed}</p>}
      <Table sources={sources} />
    </section>
  );
}

function Table({ sources }: { readonly sources: readonly SourceUse[] }) {
  return (
    <div className={styles.scroll}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Source</th>
            <th scope="col">What we took</th>
            <th scope="col">Places</th>
            <th scope="col">Years</th>
            <th scope="col">Read on</th>
          </tr>
        </thead>
        <tbody>
          {sources.map(source => (
            <tr key={source.id}>
              <th scope="row">
                <Citation source={source} />
              </th>
              <td>
                <Taken indicators={source.indicators} />
              </td>
              <td className={styles.number} data-name="Places">
                {source.places > 0 && source.places}
                {source.guessed > 0 && (
                  <span className={styles.soft}>
                    {source.places > 0 ? ', ' : ''}
                    {source.guessed} estimated
                  </span>
                )}
              </td>
              <td className={styles.number} data-name="Years">
                {source.years && [...new Set(source.years)].join(' to ')}
              </td>
              <td className={styles.number} data-name="Read on">
                {day(source.accessed)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Citation({ source }: { readonly source: SourceUse }) {
  const note = accessNote(source);
  const route = source.retrieval;
  return (
    <>
      <SourceLink source={source} />
      {note && <span className={styles.access}>{note}</span>}
      {route && (
        <details className={styles.access}>
          <summary>Data service and series</summary>
          <p>{route.service}</p>
          <p>{route.codes.join(', ')}</p>
          <p>
            Edition read on {day(source.accessed)}. {route.rights}
          </p>
          {route.archived && (
            <p>
              We have the earlier reading only. No automatic update is available for this entry.
            </p>
          )}
        </details>
      )}
    </>
  );
}

function Taken({ indicators }: { readonly indicators: readonly string[] }) {
  const names = indicators.map(id => WHAT.get(id)).filter(name => name !== undefined);
  if (names.length === 0) {
    return 'Names and groups of countries or kinds of work';
  }
  return (
    <>
      {names.slice(0, FEW).join('; ')}
      {names.length > FEW && (
        <details>
          <summary>and {names.length - FEW} more</summary>
          {names.slice(FEW).join('; ')}
        </details>
      )}
    </>
  );
}

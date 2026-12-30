import { useMemo } from 'react';
import { countsSpending } from '../app/facts';
import { useCountry } from '../app/simulator';
import { gapNameIn } from '../app/worldGap';
import { useAsked } from '../stage/asked';
import { useBorrowed } from '../stage/useBorrowed';
import type { Run } from '../contract';
import { Explain } from '../stage/Explain';
import type { OtherFuture } from '../stage/other';
import styles from './futures.module.css';
import { COUNTRY_ROWS, FUTURE_ROWS, placesFor, type FutureRow } from './futures';
import { nodeIndex } from '../contract';

interface Props {
  readonly run: Run;
  readonly other: OtherFuture;
  readonly entry: number;
  /** With another country: this country's name. Then every row is a share, never an amount. */
  readonly ownName?: string | undefined;
}

/** Ten numbers of both futures side by side, and how far each is from a country without the shock. */
export function FuturesView({ run, other, entry, ownName }: Props) {
  // Early deaths rest on studies from richer countries: in a poorer one they are likely fewer, as Watch says.
  const borrowedHere = useBorrowed(run, useAsked(run));
  const otherAsked = useMemo(() => ({ scenario: other.run.scenario }), [other.run.scenario]);
  const borrowedThere = useBorrowed(other.run, otherAsked);
  const said = (row: FutureRow, one: Run, borrowed: readonly string[]) => {
    const words = row.words(one, entry);
    return borrowed.includes(row.id) && one.people[nodeIndex('diedEarly')]![entry]! > 0
      ? `${words.replace(/ more$/, '')}, likely fewer`
      : words;
  };
  const rows = useMemo(
    () =>
      (ownName === undefined ? FUTURE_ROWS : COUNTRY_ROWS).map(row => ({
        row,
        places: placesFor(row, [run, other.run]),
      })),
    [run, other, ownName],
  );
  const { value: here } = useCountry(run.scenario.where);
  const { value: there } = useCountry(other.run.scenario.where);
  // Two countries that count different things have no common word for it.
  const gap =
    countsSpending(here) === countsSpending(there)
      ? gapNameIn(run.scenario.where, here)
      : undefined;
  const nameOf = (row: FutureRow) => (row.id === 'gini' ? (gap ?? row.name) : row.name);
  return (
    <>
      {ownName !== undefined && (
        // The dots and the numbers would otherwise seem to disagree.
        <p className={styles.note}>
          The dots show how far each country has moved from its own start, the numbers where it
          stands now.
        </p>
      )}
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">
              <span className={styles.hidden}>What</span>
            </th>
            <th scope="col" className={styles.ends}>
              <span>no shock</span>
              <span>worst month</span>
            </th>
            <th scope="col">
              <i className={styles.here} aria-hidden="true" />
              {ownName ?? 'This run'}
            </th>
            <th scope="col">
              <i className={styles.there} aria-hidden="true" />
              {other.name}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ row, places }) => (
            <tr key={row.id}>
              <th scope="row">
                {nameOf(row)}
                <Explain run={run} entry={entry} figure={row.figure} name={nameOf(row)} />
              </th>
              <td aria-hidden="true">
                <div className={styles.track}>
                  <Mark places={places(run, entry)} className={styles.here} />
                  <Mark places={places(other.run, entry)} className={styles.there} />
                </div>
              </td>
              <td>{said(row, run, borrowedHere)}</td>
              <td>{said(row, other.run, borrowedThere)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function Mark({
  places,
  className,
}: {
  readonly places: number[];
  readonly className?: string | undefined;
}) {
  const [from, to] = places as [number, number?];
  return (
    <i
      className={className}
      data-band={to !== undefined}
      style={{
        left: `${from * 100}%`,
        ...(to !== undefined && { width: `${(to - from) * 100}%` }),
      }}
    />
  );
}

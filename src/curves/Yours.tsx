import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useCountries } from '../app/simulator';
import type { GroupId } from '../contract';
import { curvesOf } from '../share/code';
import { useKept, type Kept } from '../share/kept';
import { CountryCurve } from './CountryCurve';
import styles from './yours.module.css';
import { useScenario } from './useScenario';

interface Props {
  readonly workers: Readonly<Record<GroupId, number>> | undefined;
  readonly onChosen: () => void;
}

const dayWords = (date: string) =>
  new Date(`${date}T12:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });

/** The last part of the menu of stories: curves of one's own that this browser remembers. */
export function Yours({ workers, onChosen }: Props) {
  const all = useKept(state => state.all);
  const set = useKept(state => state.set);
  const take = useScenario(state => state.take);
  const navigate = useNavigate();
  const { value: countries } = useCountries();
  /** What the menu showed when it opened. A forgotten one keeps its place until it closes. */
  const [rows] = useState(all);

  if (rows.length === 0) {
    return null;
  }
  const choose = ({ setup, iso3 }: Kept) => {
    take(setup);
    onChosen();
    void navigate(`/country/${iso3}/shape`);
  };
  return (
    <section className={styles.yours} aria-label="Yours, on this computer">
      <h2>Yours, on this computer</h2>
      <ul>
        {rows.map(row => {
          const name = countries?.find(({ iso3 }) => iso3 === row.iso3)?.name ?? row.iso3;
          const day = dayWords(row.date);
          return (
            <li key={curvesOf(row.setup.draft)}>
              {all.includes(row) ? (
                <>
                  <button type="button" className={styles.open} onClick={() => choose(row)}>
                    <CountryCurve draft={row.setup.draft} workers={workers} />
                    <span>
                      <b>{name}</b>
                      {day}
                    </span>
                  </button>
                  <button
                    type="button"
                    className={styles.forget}
                    aria-label={`Forget the curves for ${name} from ${day}`}
                    onClick={() => set(all.filter(one => one !== row))}
                  >
                    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                      <path d="m3.5 3.5 9 9m0-9-9 9" />
                    </svg>
                  </button>
                </>
              ) : (
                <p role="status">
                  Forgotten.
                  <button
                    type="button"
                    onClick={() => set(rows.filter(one => one === row || all.includes(one)))}
                  >
                    Undo
                  </button>
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

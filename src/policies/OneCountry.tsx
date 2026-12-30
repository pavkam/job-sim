import { useNavigate } from 'react-router';
import { useCountries } from '../app/simulator';
import type { StageClock } from '../stage/clock';
import { useEntry } from '../stage/useClock';
import { useShockFrom, useWorldRun } from '../world/context';
import { Menu } from './Menu';
import styles from './policies.module.css';

/**
 * In a run of the whole world, where "What could be done?" stands otherwise: the answers are for one country at a time, and
 * here is the way to one, with the same job losses at the same month.
 */
export function OneCountry({
  clock,
  short = false,
}: {
  readonly clock: StageClock;
  /** One row where there is no room for the sentence: the menu itself asks. */
  readonly short?: boolean;
}) {
  const navigate = useNavigate();
  const { value: countries } = useCountries();
  const entry = useEntry(clock);
  const world = useWorldRun();
  const shock = useShockFrom();
  if (!world || shock) {
    // One country on its own has the answers themselves, and the map of a shock in one country leads back to it.
    return null;
  }
  return (
    <section
      className={styles.oneCountry}
      data-short={short}
      data-next={entry >= clock.months}
      aria-label="What could be done?"
    >
      {!short && (
        <p>
          <b>What could be done?</b> The answers are for one country at a time.
        </p>
      )}
      <Menu
        aria-label="Choose a country to see what could be done"
        value=""
        onChange={event => {
          clock.pause();
          void navigate(`/country/${event.target.value}/watch?month=${Math.floor(entry)}`);
        }}
      >
        <option value="" disabled>
          {short ? 'What could be done? Pick a country' : 'Choose a country'}
        </option>
        {(countries ?? [])
          .filter(({ iso3 }) => world.countries.includes(iso3))
          .toSorted((a, b) => a.name.localeCompare(b.name, 'en'))
          .map(({ iso3, name }) => (
            <option key={iso3} value={iso3}>
              {name}
            </option>
          ))}
      </Menu>
    </section>
  );
}

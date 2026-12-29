import { useState } from 'react';
import { Link } from 'react-router';
import { WORLD, type Country } from '../contract';
import { hasRoom, WELCOME } from '../stage/welcome';
import { CountrySearch } from './CountrySearch';
import styles from './WorldIntro.module.css';

const WHOLE_WORLD = `/country/${WORLD}`;

interface Props {
  readonly countries: readonly Country[];
  readonly onPick: (iso3: string) => void;
  readonly isPhone: boolean;
  /** A question stands on the map already, so nothing here needs to lead to them. */
  readonly isAsked: boolean;
}

export function WorldIntro({ countries, onPick, isPhone, isAsked }: Props) {
  /** The words went when the list opened. They don't come back just before the map flies. */
  const [isLeaving, setIsLeaving] = useState(false);
  const pick = (iso3: string) => {
    setIsLeaving(true);
    onPick(iso3);
  };
  return (
    <section className={styles.intro} data-part="words" data-leaving={isLeaving} data-map-clear>
      <h1>What happens when the jobs disappear?</h1>
      <p>Pick a country, draw how its jobs go, and watch its people.</p>
      <div className={styles.find}>
        <CountrySearch countries={countries} onPick={pick} opens={isPhone ? 'screen' : 'up'} />
      </div>
      <p className={styles.ways}>
        {!isAsked && (
          <Link className={styles.guess} to="/questions">
            Guess first: six questions
          </Link>
        )}
        <Link to={WHOLE_WORLD}>The whole world at once</Link>
        {hasRoom() && <Link to={WELCOME}>Play the short story</Link>}
      </p>
    </section>
  );
}

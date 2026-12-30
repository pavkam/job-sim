import { useCountries } from '../app/simulator';
import { WORLD } from '../contract';
import { WorldMap } from '../map/WorldMap';
import { Waiting, type Back } from '../stage/Waiting';
import { isPhone } from '../stage/phone';
import { BAND_HEIGHT, INSET, LOOK, PHONE_INSET } from './look';
import type { Followed } from './progress';
import styles from './world.module.css';

interface Props {
  /** The first year of the run. */
  readonly from: number;
  /** What is being worked out. */
  readonly job: Omit<Followed, 'last'>;
  /** Enough time has gone by for words, a bar and the way back. */
  readonly signed: boolean;
  readonly back: Back;
}

const NO_COLOURS = new Map();
/** The map stands where it will stand once the run plays, above the money band. */
const WAIT_INSET = { ...INSET, bottom: INSET.bottom + BAND_HEIGHT };
const nothing = () => undefined;

/** While every country is worked out: the map in one quiet tone and the date. After a while also what is being done and how far it is. */
export function WorldWait({ from, job, signed, back }: Props) {
  const { value: countries } = useCountries();
  const many = countries?.filter(({ iso3, cannotRun }) => iso3 !== WORLD && !cannotRun).length;
  return (
    <div className={`${styles.world} ${styles.waiting}`} aria-busy="true">
      <div className={styles.mapBox}>
        <WorldMap
          focus={null}
          colours={NO_COLOURS}
          inset={isPhone(window.innerWidth) ? PHONE_INSET : WAIT_INSET}
          look={LOOK}
          describe={() => 'Still being worked out'}
          onHover={nothing}
          onPick={nothing}
        />
      </div>
      <div className={styles.side}>
        <div className={styles.when}>
          <h2 className={styles.date}>
            January <b>{from}</b>
          </h2>
          {signed && (
            <Waiting job={job} back={back}>
              {`Working out ${many ? `${many} countries` : 'all countries'} and what they buy from each other, month by month`}
            </Waiting>
          )}
        </div>
      </div>
    </div>
  );
}

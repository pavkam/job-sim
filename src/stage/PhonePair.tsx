import { useMemo, use } from 'react';
import type { ReactNode } from 'react';
import { formatPeople } from '../app/format';
import { GROUP_IDS, GROUP_NAMES, nodeIndex } from '../contract';
import type { PlaceId, Run } from '../contract';
import { useScenario } from '../curves/useScenario';
import { sayPercent, sayWhole } from '../design/values';
import { usePanel } from '../policies/panel';
import { jobsGoneAt, stillWorkingAt } from '../world/twoCountries';
import { useAsked } from './asked';
import { Caption } from './Caption';
import type { StageClock } from './clock';
import compared from './compared.module.css';
import { NotAForecast } from './NotAForecast';
import type { OtherFuture } from './other';
import { PairLine } from './Pair';
import pair from './phonePair.module.css';
import { PlaceContext } from './place';
import { ofWorkers } from './shares';
import { changeInPeople } from './teamWords';
import { Touch } from './PhoneWords';
import { useBorrowed } from './useBorrowed';
import { useEntry } from './useClock';

const PLACES = [
  ['benefits', 'Out of work, with support'],
  ['noIncome', 'Out of work, no income'],
  ['leftWorkforce', 'Stopped looking or retired'],
  ['ill', 'Too ill to work'],
  ['crime', 'Living from crime'],
  ['diedEarly', 'Died early'],
] as const satisfies readonly (readonly [PlaceId, string])[];
/** So few that they are counted per 100,000 beside another country. */
const FEW: readonly PlaceId[] = ['crime', 'diedEarly'];

interface Props {
  readonly run: Run;
  readonly other: OtherFuture;
  readonly clock: StageClock;
  readonly height: number;
}

/**
 * Two runs on a phone: their numbers in two columns. The rows of people have room for the numbers of one run only, and the
 * other one was nothing but a stroke among them.
 */
export function PhonePair({ run, other, clock, height }: Props) {
  const entry = useEntry(clock);
  const place = use(PlaceContext);
  const compareWith = useScenario(state => state.compareWith);
  const openGroup = usePanel(state => state.openGroup);
  const opened = usePanel(state => state.group);
  const borrowed = useBorrowed(run, useAsked(run));
  const otherAsked = useMemo(() => ({ scenario: other.run.scenario }), [other.run.scenario]);
  const otherBorrowed = useBorrowed(other.run, otherAsked);
  const isCountry = other.iso3 !== undefined;
  /** The same number of both runs. Another country has another size, so there only shares can be compared. */
  const both = (say: (of: Run) => ReactNode) => (
    <>
      <b>{say(run)}</b>
      <span>
        <span className={compared.unseen}>
          {isCountry ? 'in ' : ''}
          {other.name}:{' '}
        </span>
        {say(other.run)}
      </span>
    </>
  );
  const peopleIn = (id: PlaceId) => (of: Run) => {
    const people = of.people[nodeIndex(id)]![entry]!;
    const doubted = (of === run ? borrowed : otherBorrowed).includes(id) && people > 0;
    const said = !isCountry
      ? formatPeople(people, 'short', { steady: true })
      : FEW.includes(id)
        ? ofWorkers(of, people)
        : sayPercent(people / of.metrics.employed.values[0]!, { steady: true });
    return (
      <>
        {said}
        {doubted && <small>likely fewer</small>}
      </>
    );
  };
  return (
    <div className={pair.pair} style={{ height }}>
      <NotAForecast run={run} clock={clock} />
      <div className={pair.head}>
        <button
          type="button"
          onClick={() => {
            compareWith(null);
            // This button goes with the numbers. Where the next comparison begins the keyboard goes on.
            document.querySelector<HTMLButtonElement>('[data-more]')?.focus();
          }}
        >
          Stop comparing
        </button>
        <b>{isCountry ? place : 'This run'}</b>
        <span>{other.name}</span>
      </div>
      <ul className={pair.rows} aria-label={`Compared with ${other.name}`}>
        <li>
          <Touch
            run={run}
            entry={entry}
            figure={{ of: 'metric', id: 'employed' }}
            name="Working people"
          >
            <span>Working people</span>
            {both(of => sayPercent(stillWorkingAt(of, entry)))}
          </Touch>
        </li>
        <li>
          <Touch
            run={run}
            entry={entry}
            figure={{ of: 'metric', id: 'employed' }}
            name="Working people"
          >
            <span>
              Jobs gone<small>jobs lost, minus new jobs</small>
            </span>
            {both(of => sayWhole(Math.max(0, jobsGoneAt(of, entry)) / 100))}
          </Touch>
        </li>
        {PLACES.map(([id, name]) => (
          <li key={id}>
            <Touch run={run} entry={entry} figure={{ of: 'people', id }} name={name}>
              <span>
                {name}
                {isCountry && FEW.includes(id) && <small>of 100,000 workers</small>}
              </span>
              {both(peopleIn(id))}
            </Touch>
          </li>
        ))}
        <li className={pair.part}>People in each kind of work, since {run.scenario.from}</li>
        {GROUP_IDS.map(id => (
          <li key={id}>
            <button
              type="button"
              data-row={id}
              aria-expanded={id === opened}
              onClick={() => openGroup(id)}
            >
              <span>{GROUP_NAMES[id]}</span>
              {both(({ people }) => {
                const row = people[nodeIndex(id)]!;
                return changeInPeople(row[entry]!, row[0]!);
              })}
            </button>
          </li>
        ))}
      </ul>
      <div className={pair.said}>
        {isCountry ? (
          <PairLine run={run} other={other} phone />
        ) : (
          <Caption run={run} clock={clock} />
        )}
      </div>
    </div>
  );
}

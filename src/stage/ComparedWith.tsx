import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useLocation, useMatch } from 'react-router';
import { CountrySearch } from '../app/CountrySearch';
import { useCountries } from '../app/simulator';
import { useArrival } from '../share/arrival';
import { WORLD, type Iso3 } from '../contract';
import { CountryCurve } from '../curves/CountryCurve';
import { choices, isDrawn, sameFuture, spokenName } from '../curves/futures';
import type { Future } from '../curves/futures';
import { useScenario } from '../curves/useScenario';
import { useComparing } from './comparing';
import { useReady } from '../scenario/useReady';
import { useKept } from '../share/kept';
import styles from './compared.module.css';
import { WITHOUT_IT } from '../policies/words';

/** Offered after the countries that were just watched. */
const OFTEN: readonly Iso3[] = ['DEU', 'USA', 'IND', 'BRA'];

/** In the top bar while a run plays: which other future stands beside it, and a list to choose another. */
export function ComparedWith() {
  const iso3 = useMatch('/country/:iso3/watch')?.params.iso3;
  return iso3 === undefined ? null : <Chip iso3={iso3} />;
}

function Chip({ iso3 }: { readonly iso3: Iso3 }) {
  const compared = useScenario(state => state.compared);
  const compareWith = useScenario(state => state.compareWith);
  const answer = useScenario(state => state.policy);
  const choosePolicy = useScenario(state => state.choosePolicy);
  const { other } = compared;
  const { value: countries } = useCountries();
  const wanted = useScenario(state => state.beside);
  const standBeside = useScenario(state => state.standBeside);
  const seen = useArrival(state => state.seen);
  const isWithin = new URLSearchParams(useLocation().search).has('within');
  const isAlone = iso3 !== WORLD && !isWithin;
  /** An answer belongs to one country on its own. In the world it waits until someone comes back. */
  const policy = isAlone ? answer : null;
  /** The countries that can stand beside this one, and the one that does. */
  const neighbours = useMemo(
    () =>
      isAlone
        ? (countries ?? []).filter(one => one.iso3 !== WORLD && one.iso3 !== iso3 && !one.cannotRun)
        : [],
    [countries, iso3, isAlone],
  );
  const beside = neighbours.find(one => one.iso3 === wanted);
  const near = [...new Set([...seen, ...OFTEN])]
    .flatMap(id => neighbours.find(one => one.iso3 === id) ?? [])
    .slice(0, 3);
  const isOn = other !== null || policy !== null || beside !== undefined;
  const kept = useKept(state => state.all);
  const ready = useReady(iso3);
  const offered = useMemo(
    () => choices(compared, { kept, iso3 }, ready),
    [compared, kept, iso3, ready],
  );
  const { open, opener, openFrom, close } = useComparing();
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const chipRef = useRef<HTMLButtonElement>(null);
  /** The × needs no list, and what it ended may have come by itself. */
  const goBack = useCallback(() => {
    (open ? opener : chipRef.current)?.focus();
    close();
  }, [open, close, opener]);
  // The next screen starts without it.
  useEffect(() => close, [close]);
  // Opened from the menu of a phone it stands elsewhere, so the keyboard goes along.
  useEffect(() => {
    if (open && !rootRef.current?.contains(opener)) {
      listRef.current?.querySelector('button')?.focus();
    }
  }, [open, opener]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onEvent = (event: Event) => {
      if (event instanceof KeyboardEvent) {
        if (event.key === 'Escape') {
          goBack();
        }
      } else if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        close();
      }
    };
    document.addEventListener('pointerdown', onEvent);
    document.addEventListener('keydown', onEvent);
    return () => {
      document.removeEventListener('pointerdown', onEvent);
      document.removeEventListener('keydown', onEvent);
    };
  }, [open, close, goBack]);

  const choose = (next: Future | null) => {
    // With an answer on, the × takes the answer back, and a comparison chosen before returns.
    if (next === null && beside) {
      standBeside(null);
    } else if (next === null && policy) {
      choosePolicy(null);
    } else {
      compareWith(next);
    }
    goBack();
  };

  const chooseCountry = (next: Iso3) => {
    standBeside(next);
    goBack();
  };

  return (
    <div ref={rootRef} className={styles.root} data-on={isOn}>
      <button
        ref={chipRef}
        type="button"
        className={styles.chip}
        aria-expanded={open}
        onClick={event => (open ? close() : openFrom(event.currentTarget))}
      >
        {beside ? (
          <>
            <i aria-hidden="true" />
            Compared with <b>{beside.name}</b>
          </>
        ) : policy ? (
          <>
            <i aria-hidden="true" />
            Compared with <b>{WITHOUT_IT}</b>
          </>
        ) : other ? (
          <>
            <i aria-hidden="true" />
            Compared with <b>{isDrawn(other) ? spokenName(other).toLowerCase() : other.name}</b>
          </>
        ) : (
          'Compare with'
        )}
      </button>
      {isOn && (
        <button
          type="button"
          className={styles.clear}
          aria-label={policy && !beside ? 'Take the answer back' : 'Stop comparing'}
          onClick={() => choose(null)}
        >
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="m3.5 3.5 9 9m0-9-9 9" />
          </svg>
        </button>
      )}
      {open && (
        <ul ref={listRef} className={styles.list} aria-label="Other futures">
          {offered.length > 0 && near.length > 0 && (
            <li>
              <h3>Another scenario, same country</h3>
            </li>
          )}
          {offered.map(one => (
            <li key={one.name}>
              <button
                type="button"
                aria-pressed={!beside && other !== null && sameFuture(one, other)}
                onClick={() => choose(one)}
              >
                {isDrawn(one) && <CountryCurve draft={one.draft} workers={undefined} />}
                {one.name}
              </button>
            </li>
          ))}
          {near.length > 0 && (
            <li className={styles.countries}>
              <h3>Another country, same scenario</h3>
              <CountrySearch countries={neighbours} opens="down" onPick={chooseCountry} />
              <ul aria-label="Countries to compare with">
                {near.map(({ iso3: id, name }) => (
                  <li key={id}>
                    <button
                      type="button"
                      aria-pressed={id === beside?.iso3}
                      onClick={() => chooseCountry(id)}
                    >
                      {name}
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          )}
          {(other ?? beside) && (
            <li>
              <button type="button" data-stop onClick={() => choose(null)}>
                Stop comparing
              </button>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

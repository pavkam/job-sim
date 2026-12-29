import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { Run } from '../contract';
import type { StageClock } from '../stage/clock';
import { useOther } from '../stage/other';
import { useEntry } from '../stage/useClock';
import { dateWords } from '../stage/words';
import { BusinessView } from './BusinessView';
import styles from './deep.module.css';
import { countryDifferenceWords, differenceWords, isOtherCountry } from './futures';
import { useCountries } from '../app/simulator';
import { withArticle } from '../app/names';
import { FuturesView } from './FuturesView';
import { HomesView } from './HomesView';
import { hardestNamed, lastJanuary, reasonFor, sectorName } from './logic';
import { rememberedView, rememberView } from './memory';
import type { TabId } from './memory';
import { SocietyView } from './SocietyView';
import { StateView } from './StateView';
import { useSteady } from './useSteady';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  /** Where the panel begins, in CSS pixels from the left of its positioned parent: 16 right of the rows of people. */
  readonly left: number;
  readonly onClose: () => void;
  /** Opened by the app, as when a compared run ends. Then the keyboard focus stays where the person is. */
  readonly byItself?: boolean;
}

interface View {
  readonly id: TabId;
  readonly name: string;
  /** The end of the name that only a wide panel shows; screen readers always hear it. */
  readonly more?: string;
}

const VIEWS: readonly View[] = [
  { id: 'business', name: 'Business' },
  { id: 'state', name: 'The state' },
  { id: 'homes', name: 'Homes', more: ' and banks' },
  { id: 'society', name: 'Society' },
];
const WITH_FUTURES: readonly View[] = [...VIEWS, { id: 'futures', name: 'Two futures' }];
const WITH_COUNTRIES: readonly View[] = [...VIEWS, { id: 'futures', name: 'Two countries' }];

/**
 * Look closer: the money one level deeper, over the country and the places, while the people keep moving beside it.
 * Fills its positioned parent from `left` to the right edge. Escape or × closes it.
 */
export function CloserLook({ run, clock, left, onClose, byItself = false }: Props) {
  const other = useOther();
  const countries = other !== null && isOtherCountry(run, other.run);
  // Another country under the same curves: the tab says so (DESIGN.md, "Two countries").
  const views = other ? (countries ? WITH_COUNTRIES : WITH_FUTURES) : VIEWS;
  const { value: known } = useCountries();
  const ownName =
    known?.find(country => country.iso3 === run.scenario.where)?.name ?? run.scenario.where;
  const [chosen, setChosen] = useState<TabId>(rememberedView);
  // The comparison can end while its view is open.
  const view = chosen === 'futures' && !other ? 'business' : chosen;
  const entry = useEntry(clock);
  const { month, year } = dateWords(run, entry);
  const tabsRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const named = hardestNamed(run, lastJanuary(entry));
  const hardest = named === undefined ? undefined : sectorName(named);

  const choose = (next: TabId) => {
    rememberView(next);
    setChosen(next);
  };

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      // The sheet of an (i) closes first: it is a dialog of its own.
      if (event.key === 'Escape' && !document.querySelector('dialog[open]')) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  // A person who opened it goes on in it; one who is on the timeline or the play button keeps their place.
  useEffect(() => {
    if (!byItself) {
      tabsRef.current
        ?.querySelector<HTMLButtonElement>('[aria-selected="true"]')
        ?.focus({ preventScroll: true });
    }
  }, [byItself]);

  const onTabKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (step === undefined) {
      return;
    }
    event.preventDefault();
    const at = views.findIndex(({ id: viewId }) => viewId === view);
    const next = views[(at + step + views.length) % views.length]!.id;
    choose(next);
    tabsRef.current?.querySelector<HTMLButtonElement>(`[data-view="${next}"]`)?.focus();
  };

  return (
    <section className={styles.closer} data-ground="deep" style={{ left }} aria-label="Look closer">
      <header className={styles.top}>
        <div
          ref={tabsRef}
          className={styles.tabs}
          role="tablist"
          aria-label="Views"
          onKeyDown={onTabKey}
        >
          {views.map(({ id: viewId, name, more }) => (
            <button
              key={viewId}
              type="button"
              role="tab"
              data-view={viewId}
              id={`${id}-${viewId}`}
              aria-selected={view === viewId}
              aria-controls={`${id}-panel`}
              tabIndex={view === viewId ? 0 : -1}
              onClick={() => choose(viewId)}
            >
              {name}
              {more && <span className={styles.more}>{more}</span>}
            </button>
          ))}
        </div>
        <p className={styles.date}>
          {month} <b>{year}</b>
        </p>
        <button
          type="button"
          className={styles.close}
          aria-label="Close the closer look"
          onClick={onClose}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="m3.5 3.5 9 9m0-9-9 9" />
          </svg>
        </button>
      </header>
      <div
        id={`${id}-panel`}
        className={styles.body}
        role="tabpanel"
        aria-labelledby={`${id}-${view}`}
      >
        {view === 'futures' ? (
          // It holds a number that the table repeats, so it changes together with the table.
          other && (
            <p className={styles.reason}>
              {countries
                ? countryDifferenceWords(
                    run,
                    { run: other.run, name: withArticle(other.name) },
                    withArticle(ownName),
                    entry,
                  )
                : differenceWords(run, other, entry)}
            </p>
          )
        ) : (
          <Reason key={view} text={reasonFor(view, run, entry, hardest)} />
        )}
        {view === 'business' && <BusinessView run={run} clock={clock} entry={entry} />}
        {view === 'state' && <StateView run={run} clock={clock} entry={entry} />}
        {view === 'homes' && <HomesView run={run} clock={clock} entry={entry} />}
        {view === 'society' && <SocietyView run={run} clock={clock} entry={entry} />}
        {view === 'futures' && other && (
          <FuturesView
            run={run}
            other={other}
            entry={entry}
            ownName={countries ? ownName : undefined}
          />
        )}
      </div>
    </section>
  );
}

/** The sentence on why the view moves. A new view shows its own at once, after that it changes at most every 4 seconds. */
function Reason({ text }: { readonly text: string }) {
  const shown = useSteady(text);
  return (
    <p key={shown} className={styles.reason} aria-live="polite">
      {shown}
    </p>
  );
}

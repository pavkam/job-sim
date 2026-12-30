import { useEffect, useId, useRef, useState, type RefObject } from 'react';
import { Link, NavLink, useLocation, useMatch, useNavigate } from 'react-router';
import { WORLD } from '../contract';
import { useDifferent } from '../different/panel';
import { useScenario } from '../curves/useScenario';
import { answersOf } from '../scenario/useBuilder';
import { shockIn } from '../share/address';
import { SaveRun } from '../export/SaveRun';
import { SAME_MONTH, useArrival } from '../share/arrival';
import { CopyLink } from '../share/CopyLink';
import { QuestionBars } from '../lessons/QuestionBars';
import { ComparedWith } from '../stage/ComparedWith';
import { useComparing } from '../stage/comparing';
import { hasRoom, WELCOME } from '../stage/welcome';
import { BackToApp } from './BackToApp';
import { CountrySearch } from './CountrySearch';
import { MenuIcon } from './MenuIcon';
import { NAME } from './name';
import { ShockIn } from './ShockIn';
import { useCountries } from './simulator';
import { useMedia } from './useMedia';
import styles from './TopBar.module.css';

const PHONE = '(max-width: 640px)';
/** Also a laptop at 150% and more. Beside six questions the links have no room there. */
const NARROW = '(max-width: 1023px)';
/** Beside a country with the way back to its scenario, and what it is compared with, they need more. */
const CROWDED = '(max-width: 1279px)';

/** GitHub's mark, from its own icons (Octicons, MIT licence). */
const GITHUB =
  'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z';

export function TopBar() {
  const countryPath = useMatch('/country/:iso3/*');
  const summary = useMatch('/country/:iso3');
  const world = useMatch('/');
  const question = useMatch('/questions/:id')?.params.id;
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const { value: countries = [] } = useCountries();
  const searchRef = useRef<HTMLDivElement>(null);
  const [searching, setSearching] = useOpen(searchRef);
  const iso3 = countryPath?.params.iso3;
  const country = countries.find(entry => entry.iso3 === iso3);
  const step = countryPath?.params['*'];
  const draft = useScenario(state => state.curves.draft);
  const goTo = (next: string) => {
    setSearching(false);
    void navigate(`/country/${next}${step ? `/${step}` : ''}`, {
      state: step === 'watch' ? SAME_MONTH : null,
    });
  };
  const isRunning = iso3 !== undefined && !summary;
  const [isPhone, isNarrow, isCrowded] = [useMedia(PHONE), useMedia(NARROW), useMedia(CROWDED)];
  const isAbroad = step === 'abroad' || shockIn(search) !== undefined;

  return (
    <header
      className={styles.bar}
      data-part="bar"
      data-left={world || summary ? 'deep' : 'ground'}
      data-right={world ? 'deep' : 'ground'}
      data-summary={summary !== null}
      data-running={isRunning}
      // Over the map of the world nothing stands but the name and this button.
      data-menu={
        world !== null ||
        isPhone ||
        (isCrowded && isRunning) ||
        (isNarrow && question !== undefined)
      }
    >
      <div className={styles.left}>
        <Link to="/" className={styles.name}>
          {NAME}
        </Link>
        <BackToApp />
        {iso3 && !summary && (
          <div ref={searchRef} className={styles.country}>
            <button
              type="button"
              className={styles.link}
              aria-expanded={searching}
              aria-label={`${country?.name ?? iso3}. Choose another country`}
              onClick={() => setSearching(!searching)}
            >
              <span>{country?.name ?? iso3}</span>
              <svg className={styles.caret} viewBox="0 0 12 12" aria-hidden="true">
                <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
              </svg>
            </button>
            {searching && (
              <div className={styles.search}>
                <CountrySearch countries={countries} opens="down" autoFocus onPick={goTo} />
                {iso3 !== WORLD && (
                  <button type="button" className={styles.whole} onClick={() => goTo(WORLD)}>
                    <MenuIcon name="globe" className="" />
                    The whole world
                  </button>
                )}
              </div>
            )}
          </div>
        )}
        {/* Forward goes the yellow button, because a run has to be calculated first. Here is only the way back. */}
        {iso3 && isRunning && step !== 'scenario' && (
          <Link
            className={styles.link}
            to={`/country/${iso3}/${step === 'shape' || answersOf(draft) ? 'scenario' : 'shape'}`}
          >
            {step === 'shape' ? 'Back to the scenario' : 'Change scenario'}
          </Link>
        )}
        {isAbroad ? <ShockIn className={styles.wide} /> : <ComparedWith />}
        {question !== undefined && <QuestionBars id={question} />}
      </div>
      <More
        key={pathname}
        iso3={iso3}
        isWorld={world !== null}
        isAbroad={isAbroad}
        hasWayAbroad={isPhone && step === 'watch' && iso3 !== WORLD}
        canCompare={isPhone && step === 'watch' && !isAbroad}
      />
    </header>
  );
}

/** The links on the right. Where they have no room they stand behind a button with two lines. */
function More({
  iso3,
  isWorld,
  isAbroad,
  hasWayAbroad,
  canCompare,
}: {
  readonly iso3: string | undefined;
  readonly isWorld: boolean;
  readonly isAbroad: boolean;
  readonly hasWayAbroad: boolean;
  /** On a phone, where the bar has no room for it. */
  readonly canCompare: boolean;
}) {
  const moreRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useOpen(moreRef);
  const menuRef = useRef<HTMLButtonElement>(null);
  const openList = useComparing(state => state.openFrom);
  const openDifferent = useDifferent(state => state.open);
  const beside = useScenario(state => state.beside);
  const isWithin = new URLSearchParams(useLocation().search).has('within');
  const isPair = beside !== null && beside !== iso3 && !isWithin;
  const id = useId();
  return (
    <nav ref={moreRef} className={styles.right} aria-label="More">
      <button
        ref={menuRef}
        type="button"
        className={styles.menu}
        data-more
        aria-label="Menu"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d={open ? 'm4.5 4.5 11 11m0-11-11 11' : 'M2 7h16M2 13h16'} />
        </svg>
      </button>
      <div id={id} className={styles.links} data-open={open}>
        {canCompare && (
          <button
            type="button"
            className={styles.link}
            onClick={() => {
              setOpen(false);
              openList(menuRef.current);
            }}
          >
            <MenuIcon name="compare" />
            Compare with
          </button>
        )}
        {hasWayAbroad && iso3 && <WayAbroad iso3={iso3} />}
        {hasWayAbroad && (
          <button
            type="button"
            className={styles.link}
            onClick={() => {
              setOpen(false);
              openDifferent();
            }}
          >
            <MenuIcon name="different" />
            {isPair ? 'What makes each different' : 'What makes it different'}
          </button>
        )}
        {isWorld && hasRoom() && (
          <Link to={WELCOME} className={styles.link}>
            <MenuIcon name="play" />
            Play the short story
          </Link>
        )}
        {isAbroad && <ShockIn className={styles.narrow} />}
        <CopyLink className={styles.link} />
        <SaveRun className={styles.link} />
        <NavLink to="/questions" className={styles.link}>
          <MenuIcon name="question" />
          Questions
        </NavLink>
        <NavLink to={iso3 ? `/tables/occupations/${iso3}` : '/tables'} className={styles.link}>
          <MenuIcon name="table" />
          Tables
        </NavLink>
        <NavLink to="/how-it-works" className={styles.link}>
          <MenuIcon name="steps" />
          How it works
        </NavLink>
        {!isWorld && (
          <NavLink to="/" end className={`${styles.link} ${styles.home}`}>
            <MenuIcon name="map" />
            Map of the world
          </NavLink>
        )}
        <a
          href="https://github.com/pavkam/job-sim"
          target="_blank"
          rel="noreferrer"
          className={`${styles.link} ${styles.source}`}
          aria-label="The code on GitHub, in a new tab"
          title="The code on GitHub"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d={GITHUB} />
          </svg>
          <span>The code on GitHub</span>
        </a>
      </div>
    </nav>
  );
}

/** On a phone, where Watch has no room for the button under its map (src/world/AbroadButton.tsx). */
function WayAbroad({ iso3 }: { readonly iso3: string }) {
  const navigate = useNavigate();
  const within = new URLSearchParams(useLocation().search).get('within');
  return (
    <button
      type="button"
      className={styles.link}
      onClick={() => {
        // The month at this moment, also while it plays.
        const { month } = useArrival.getState();
        void navigate(`/country/${within ?? iso3}/abroad?month=${month}`);
      }}
    >
      <MenuIcon name="globe" />
      {within ? 'Back to the world map' : 'What it does to other countries'}
    </button>
  );
}

/** Something that opens over the page and closes with Escape or a touch elsewhere. */
function useOpen(ref: RefObject<HTMLElement | null>) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) {
      return;
    }
    const close = (event: Event) => {
      const key = event instanceof KeyboardEvent;
      if (key ? event.key === 'Escape' : !ref.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open, ref]);
  return [open, setOpen] as const;
}

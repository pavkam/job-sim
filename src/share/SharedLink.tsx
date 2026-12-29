import { useEffect, useLayoutEffect, useMemo } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import { taxonomyOf, useCountry, useLoaded, useSimulator } from '../app/simulator';
import { useVisit } from '../app/visit';
import { WORLD } from '../contract';
import { useScenario } from '../curves/useScenario';
import { needsDrawing, settingsIn, shockAt } from '../scenario/first';
import { answersOf, remember, useBuilder } from '../scenario/useBuilder';
import { besideIn, comparedIn, fromSearch, policyIn, shockIn, toSearch } from './address';
import { useArrival } from './arrival';
import type { Setup } from './code';
import styles from './share.module.css';

/** After the last change, before the address follows. Browsers refuse too many changes. */
const CALM_MS = 300;

/** Around Shape and Watch: settings that came with a link are there before the screen is. */
export function SharedLink() {
  const location = useVisit();
  const link = useMemo(() => fromSearch(location.search), [location.search]);
  const opened = useArrival(state => state.opened);
  const older = useArrival(state => state.older);
  const arrive = useArrival(state => state.arrive);
  const open = useScenario(state => state.open);
  const standBeside = useScenario(state => state.standBeside);
  const arrived = opened === location;
  // Curves that come from answers are those of the country on the screen.
  const where = shockAt(location) ?? WORLD;
  const country = useCountry(where);
  const taxonomy = useLoaded(taxonomyOf(useSimulator()));
  const needed = useScenario(state => needsDrawing(state, location));
  const cannot = [country.value?.cannotRun, country.failed, taxonomy.failed].some(Boolean);
  const ready = !needed || cannot;
  useLayoutEffect(() => {
    if (needed && !cannot && country.value && taxonomy.value) {
      const settings = settingsIn(country.value, taxonomy.value, useScenario.getState());
      useScenario.setState({ ...settings, fresh: false });
    }
  }, [needed, cannot, country.value, taxonomy.value]);

  // Also after the way back: what the address says counts, not what was on the screen.
  useLayoutEffect(() => {
    if (arrived || link === 'damaged') {
      return;
    }
    if (link) {
      open(link.setup, link.other, link.policy);
      if (link.answers) {
        useBuilder.getState().give(link.answers);
        remember(useScenario.getState().curves.draft, link.answers, where);
      }
      if (link.beside) {
        standBeside(link.beside);
      } else if (useScenario.getState().beside !== null) {
        // Only the country goes: the future or answer that the link brought stays.
        useScenario.setState({ beside: null });
      }
    }
    arrive(location, link?.older ?? false);
  }, [arrived, link, location, where, open, standBeside, arrive]);

  if (link === 'damaged') {
    return (
      <main className={styles.damaged}>
        <h1>This link is incomplete, so we can’t show what was sent</h1>
        <p>A part of it was lost on the way. Ask for it again, or start with a country.</p>
        <Link to="/">Choose a country</Link>
      </main>
    );
  }
  return arrived && ready ? (
    <div className={styles.shared} data-older={older}>
      {older && <Older />}
      <Outlet />
      <AddressWriter />
    </div>
  ) : null;
}

function Older() {
  const close = useArrival(state => state.closeOlder);
  return (
    <p className={styles.older} role="status">
      <span className={styles.wide}>
        The data is newer than this link. The curves are the same, some numbers may differ.
      </span>
      <span className={styles.brief}>Newer data: some numbers may differ.</span>
      <button type="button" aria-label="Close" onClick={close}>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path d="m3.5 3.5 9 9m0-9-9 9" />
        </svg>
      </button>
    </p>
  );
}

function useSetup(): Setup {
  const draft = useScenario(state => state.curves.draft);
  const outputKept = useScenario(state => state.outputKept);
  const benefits = useScenario(state => state.benefits);
  return useMemo(() => ({ draft, outputKept, benefits }), [draft, outputKept, benefits]);
}

/** The address always says what is on the screen. It adds no steps to the way back. */
function AddressWriter() {
  const { pathname, search, key } = useLocation();
  const within = shockIn(search);
  // Before the run there is no month yet.
  const shape = /\/(scenario|shape)$/.test(pathname);
  const month = useArrival(state => (shape ? 0 : state.month));
  const setup = useSetup();
  const answers = answersOf(setup.draft);
  const compared = useScenario(state => state.compared.other);
  const other = comparedIn(pathname, within, compared);
  const chosen = useScenario(state => state.policy);
  const policy = policyIn(pathname, within, chosen);
  const country = besideIn(
    pathname,
    within,
    useScenario(state => state.beside),
  );
  useEffect(() => {
    const timer = setTimeout(() => {
      // Someone is on the way to another screen, and the address is already that one's.
      const place = window.history.state as { readonly key?: string } | null;
      if ((place?.key ?? 'default') !== key) {
        return;
      }
      window.history.replaceState(
        window.history.state,
        '',
        `#${pathname}${toSearch(setup, month, within, other, policy, country, answers)}`,
      );
    }, CALM_MS);
    return () => clearTimeout(timer);
  }, [pathname, key, setup, month, within, other, policy, country, answers]);
  return null;
}

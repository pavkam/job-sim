/** What the next screen needs, loaded before the present one goes. */
import type { Path } from 'react-router';
import { WORLD, type Simulator } from '../contract';
import { opened, scenarioFor, useScenario, watched, type Settings } from '../curves/useScenario';
import { loadLayers } from '../map/layers';
import { needsDrawing, settingsIn, shockAt } from '../scenario/first';
import { fromSearch } from '../share/address';
import { STORY_WHERE, storyRun } from '../stage/firstStory';
import { worldFor } from '../stage/runs';
import { firstOf, secondOf, worldOf, type Watched } from '../stage/watched';
import { FIRST_COUNTRY } from '../tables/first';
import { loadSources } from '../sources/load';
import {
  ABROAD,
  FIRST,
  HOW,
  MAP,
  placeAt,
  SCENARIO,
  SCREENS,
  SHAPE,
  SOURCES,
  TABLES,
  WATCH,
} from './screens';
import { countriesOf, countryOf, effectRecordsOf, settle, taxonomyOf } from './simulator';

/** Longer than this nobody waits without a sign. Then the next screen comes and says itself what it is working on. */
const PATIENCE = 500;
/** A country without its figures would stand alone on an empty sea, so on a slow line the map waits for them a little longer. */
const FIGURES_PATIENCE = 3000;
/** The world takes seconds, and its screen shows how far it is. So only a world that was worked out before is waited for. */
const WORLD_PATIENCE = 60;
/** The other screens load once the first one stands. */
const LATER = 1200;

/** The settings with which Watch will open: those of the link, or the present ones. */
function watchedAt(iso3: string, search: string, state: Settings): Watched {
  const link = fromSearch(search);
  const { curves, outputKept, benefits, compared, policy } = watched(
    link && link !== 'damaged' ? opened(state, link.setup, link.other, link.policy) : state,
  );
  return {
    iso3,
    within: new URLSearchParams(search).get('within'),
    setup: { draft: curves.draft, outputKept, benefits },
    other: compared.other,
    policy,
    beside: useScenario.getState().beside,
  };
}

const after = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const briefly = (...promises: Promise<unknown>[]) =>
  Promise.race([Promise.all(promises.map(settle)), after(WORLD_PATIENCE)]);

/** The settings as the next screen will have them. The present one keeps its own until it goes. */
async function settingsAt(simulator: Simulator, to: Pick<Path, 'pathname' | 'search'>) {
  const state = useScenario.getState();
  if (!needsDrawing(state, to)) {
    return state;
  }
  const [country, taxonomy] = await Promise.all([
    countryOf(simulator, shockAt(to) ?? WORLD),
    taxonomyOf(simulator),
  ]);
  return settingsIn(country, taxonomy, state);
}

function dataFor(
  simulator: Simulator,
  { pathname, search }: Pick<Path, 'pathname' | 'search'>,
  state: Settings,
) {
  const { screen, iso3 = WORLD } = placeAt(pathname);
  const waits: Promise<unknown>[] = [settle(countriesOf(simulator))];
  const wait = (promise: Promise<unknown>) => waits.push(settle(promise));
  if (screen === MAP) {
    waits.push(loadLayers());
  }
  if ([MAP, SCENARIO, SHAPE, WATCH, ABROAD].some(one => one === screen)) {
    wait(countryOf(simulator, iso3));
  }
  if (screen === TABLES || screen === SCENARIO) {
    wait(taxonomyOf(simulator));
  }
  if (screen === TABLES) {
    wait(countryOf(simulator, placeAt(pathname).iso3 ?? FIRST_COUNTRY));
  }
  if (screen === FIRST) {
    wait(countryOf(simulator, STORY_WHERE));
    wait(storyRun(simulator));
  }
  if (screen === SOURCES) {
    wait(loadSources());
  }
  if (screen === HOW) {
    wait(effectRecordsOf(simulator));
  }
  if (screen === ABROAD || (screen === WATCH && iso3 === WORLD)) {
    waits.push(loadLayers());
  }
  if (screen === ABROAD) {
    const { promise, total } = worldFor(
      simulator,
      scenarioFor(iso3, watchedAt(iso3, search, state).setup),
    );
    waits.push(briefly(promise, total));
  }
  if (screen === WATCH) {
    const wanted = watchedAt(iso3, search, state);
    const first = firstOf(simulator, wanted);
    waits.push(
      iso3 === WORLD
        ? briefly(worldOf(simulator, wanted).promise, first)
        : settle(first).then(() => settle(secondOf(simulator, wanted))),
    );
  }
  return Promise.all(waits);
}

/** Resolves when the screen at this address can stand complete, or when waiting for its data takes too long. */
export async function prepare(
  simulator: Simulator,
  to: Pick<Path, 'pathname' | 'search'>,
): Promise<void> {
  const { screen, iso3 } = placeAt(to.pathname);
  const code = screen?.load() ?? Promise.resolve();
  const patience = screen === MAP && iso3 ? FIGURES_PATIENCE : PATIENCE;
  const isRun = [SHAPE, WATCH, ABROAD].some(one => one === screen);
  const present = useScenario.getState();
  const settings = isRun
    ? settingsAt(simulator, to).catch(() => present)
    : Promise.resolve(present);
  const data = settings.then(state => dataFor(simulator, to, state));
  // A failure is told by the screen itself.
  await Promise.allSettled([code, Promise.race([data, after(patience)])]);
}

/** Loads the code of all screens and the map once the first screen stands. Returns how to call it off. */
export function prepareRest(): () => void {
  const timer = setTimeout(() => {
    void Promise.allSettled([...SCREENS.map(({ load }) => load()), loadLayers()]);
  }, LATER);
  return () => clearTimeout(timer);
}

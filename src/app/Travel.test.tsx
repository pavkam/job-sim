import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import { Link, MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import type { EffectRecord, Simulator } from '../contract';
import { exampleCountry } from '../engine/example';
import { ABROAD, HOW, MAP, placeAt, SHAPE, TABLES, WATCH } from './screens';
import { settle, SimulatorContext, useLoaded } from './simulator';
import { Travel } from './Travel';

const never = () => Promise.reject(new Error('not used here'));

/** The effects arrive when the test says so. */
function slowSimulator() {
  const post: { arrive?: (records: readonly EffectRecord[]) => void } = {};
  const effects = new Promise<readonly EffectRecord[]>(resolve => {
    post.arrive = resolve;
  });
  const simulator: Simulator = {
    taxonomy: never,
    countries: () => Promise.resolve([exampleCountry('PRT')]),
    country: iso3 => Promise.resolve(exampleCountry(iso3)),
    run: never,
    world: never,
    runInWorld: never,
    explain: never,
    effects: () => effects,
    range: never,
    rangeOfDifference: never,
    comparison: never,
    priceCrises: never,
    contrast: never,
    cancel: () => undefined,
    dispose: () => undefined,
  };
  return { simulator, arrive: () => post.arrive?.([]) };
}

function Address() {
  return <p>address {useLocation().pathname}</p>;
}

const app = (simulator: Simulator) => (
  <SimulatorContext value={simulator}>
    <MemoryRouter>
      <Address />
      <Link to="/how-it-works">to how</Link>
      <Link to="/questions">to questions</Link>
      <Travel>
        <Routes>
          <Route path="/" element={<h1>The world</h1>} />
          <Route path="/how-it-works" element={<h1>How</h1>} />
          <Route path="/questions" element={<h1>Questions</h1>} />
        </Routes>
      </Travel>
    </MemoryRouter>
  </SimulatorContext>
);

beforeEach(async () => {
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
  // Only the data is slow in these tests.
  await HOW.load();
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  Reflect.deleteProperty(document, 'startViewTransition');
});

test('the present screen stays until the next one has its data', async () => {
  const { simulator, arrive } = slowSimulator();
  render(app(simulator));
  act(() => screen.getByText('to how').click());
  expect(screen.getByText('address /how-it-works')).toBeDefined();
  await act(() => new Promise(resolve => setTimeout(resolve, 100)));
  expect(screen.getByRole('heading').textContent).toBe('The world');
  arrive();
  await waitFor(() => expect(screen.getByRole('heading').textContent).toBe('How'));
});

test('nobody waits long for slow data: the next screen comes and says so itself', async () => {
  render(app(slowSimulator().simulator));
  act(() => screen.getByText('to how').click());
  await waitFor(() => expect(screen.getByRole('heading').textContent).toBe('How'), {
    timeout: 1500,
  });
});

test('who changes their mind on the way arrives at the last address, and nothing stays behind', async () => {
  const start = vi.fn((build: () => Promise<void>) => {
    const done = Promise.resolve().then(build);
    return { finished: done, ready: done, updateCallbackDone: done };
  });
  Object.assign(document, { startViewTransition: start });
  const { simulator, arrive } = slowSimulator();
  render(app(simulator));
  act(() => screen.getByText('to how').click());
  act(() => screen.getByText('to questions').click());
  arrive();
  await waitFor(() => expect(screen.getByRole('heading').textContent).toBe('Questions'));
  await waitFor(() => expect(document.documentElement.dataset.way).toBeUndefined());
  expect(start).toHaveBeenCalledTimes(1);
  // The next change works as the first one did.
  act(() => screen.getByText('to how').click());
  await waitFor(() => expect(screen.getByRole('heading').textContent).toBe('How'));
  expect(start).toHaveBeenCalledTimes(2);
});

test('what is known already is in the first picture', async () => {
  const pictures: (string | undefined)[] = [];
  const promise = Promise.resolve('known');
  function Reader() {
    pictures.push(useLoaded(promise).value);
    return null;
  }
  await settle(promise);
  render(<Reader />);
  expect(pictures[0]).toBe('known');
});

test('an address leads to its screen', () => {
  expect(placeAt('/')).toEqual({ screen: MAP, iso3: undefined });
  expect(placeAt('/country/PRT')).toEqual({ screen: MAP, iso3: 'PRT' });
  expect(placeAt('/country/PRT/shape')).toEqual({ screen: SHAPE, iso3: 'PRT' });
  expect(placeAt('/country/PRT/watch')).toEqual({ screen: WATCH, iso3: 'PRT' });
  expect(placeAt('/country/PRT/abroad')).toEqual({ screen: ABROAD, iso3: 'PRT' });
  expect(placeAt('/tables/occupations/PRT')).toEqual({ screen: TABLES, iso3: 'PRT' });
  expect(placeAt('/nowhere').screen).toBeUndefined();
});

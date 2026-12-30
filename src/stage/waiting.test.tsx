import { act, cleanup, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { SimulatorContext } from '../app/simulator';
import { emptyScenario, type Progress, type Run, type Scenario, type Simulator } from '../contract';
import { useScenario } from '../curves/useScenario';
import { useWatch } from '../curves/useWatch';
import { exampleCountry, exampleHost } from '../engine/example';
import { SIGN_AFTER, SIGN_LEAST, useWaitSign } from './useWaitSign';
import { WatchRoute } from './WatchRoute';

vi.mock('./WatchScreen', () => ({ WatchScreen: () => <p>the run plays</p> }));
vi.mock('../map/countryShape', () => ({ countryShape: () => Promise.resolve(null) }));

beforeEach(() => void vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});
const pass = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

test('a quick run shows no sign, and a sign that came stays long enough to be read', async () => {
  const { result, rerender } = renderHook(({ waiting }) => useWaitSign(waiting), {
    initialProps: { waiting: true },
  });
  await pass(SIGN_AFTER - 10);
  rerender({ waiting: false });
  await pass(5000);
  expect(result.current).toBe(false);

  rerender({ waiting: true });
  await pass(SIGN_AFTER + 10);
  expect(result.current).toBe(true);
  rerender({ waiting: false });
  await pass(SIGN_LEAST - 100);
  expect(result.current).toBe(true);
  await pass(200);
  expect(result.current).toBe(false);
});

/** The runs are answered by hand, in the order in which they were asked for. */
function open() {
  const asked: ((run: Run | undefined) => void)[] = [];
  const simulator = {
    countries: () => Promise.resolve([exampleCountry('USA')]),
    country: () => Promise.resolve(exampleCountry('USA')),
    run: () => new Promise<Run | undefined>(resolve => asked.push(resolve)),
  } as unknown as Simulator;
  render(
    <SimulatorContext value={simulator}>
      <MemoryRouter initialEntries={['/country/USA/watch']}>
        <Routes>
          <Route path="/country/:iso3/watch" element={<WatchRoute />} />
        </Routes>
      </MemoryRouter>
    </SimulatorContext>,
  );
  return asked;
}

test('a slow run says what is being worked out and shows the way back, until it plays', async () => {
  const asked = open();
  await pass(SIGN_AFTER - 50);
  expect(screen.queryByRole('link', { name: /^Back to the/ })).toBeNull();
  await pass(100);
  expect(screen.getByRole('link', { name: /^Back to the/ })).toBeDefined();
  expect(screen.getByRole('status').textContent).toBe('Your scenario is being worked out');
  asked[0]!(await exampleHost().run(emptyScenario('USA', 2027, 2030)));
  await pass(SIGN_LEAST + 50);
  expect(screen.getByText('the run plays')).toBeDefined();
  expect(screen.queryByRole('link', { name: /^Back to the/ })).toBeNull();
});

test('a run whose place another took is asked for again, so nobody waits for ever', async () => {
  const asked = open();
  await pass(10);
  expect(asked).toHaveLength(1);
  asked[0]!(undefined);
  await pass(10);
  expect(asked).toHaveLength(2);
  asked[1]!(await exampleHost().run(emptyScenario('USA', 2027, 2030)));
  await pass(10);
  expect(screen.getByText('the run plays')).toBeDefined();
});

/** Watch and the screen before it, with a simulator that keeps each run until it is answered or cancelled. */
function openWithWayBack() {
  const asked: { scenario: Scenario; tell: (progress: Progress) => void }[] = [];
  const open = new Map<string, (run: Run | undefined) => void>();
  const simulator = {
    countries: () => Promise.resolve([exampleCountry('USA')]),
    country: () => Promise.resolve(exampleCountry('USA')),
    range: () => Promise.resolve(undefined),
    run: (scenario: Scenario, tell: (progress: Progress) => void) =>
      new Promise<Run | undefined>(resolve => {
        asked.push({ scenario, tell });
        open.set(JSON.stringify(scenario), resolve);
      }),
    cancel: (scenario: Scenario) => open.get(JSON.stringify(scenario))?.(undefined),
  } as unknown as Simulator;
  function Before() {
    const { watch } = useWatch('USA');
    return <button onClick={watch}>Watch what happens</button>;
  }
  render(
    <SimulatorContext value={simulator}>
      <MemoryRouter initialEntries={['/country/USA/watch']}>
        <Routes>
          <Route path="/country/:iso3/watch" element={<WatchRoute />} />
          <Route path="/country/:iso3/:screen" element={<Before />} />
        </Routes>
      </MemoryRouter>
    </SimulatorContext>,
  );
  return asked;
}
const CALM = 5000;

test('the way back stops the run, and it begins again only when someone watches again', async () => {
  const asked = openWithWayBack();
  await pass(SIGN_AFTER + 50);
  act(() => asked[0]!.tell({ part: 0.25, doing: 'months', done: 54, of: 216 }));
  expect(screen.getByRole('progressbar').getAttribute('aria-valuetext')).toBe('Month 54 of 216');
  fireEvent.click(screen.getByRole('link', { name: /^Back to the/ }));
  await pass(CALM);
  expect(asked).toHaveLength(1);

  fireEvent.click(screen.getByRole('button', { name: 'Watch what happens' }));
  await pass(10);
  expect(asked).toHaveLength(2);
  expect(asked[1]!.scenario).toEqual(asked[0]!.scenario);
});

test('after the way back a changed scenario is worked out ahead again', async () => {
  const asked = openWithWayBack();
  await pass(SIGN_AFTER + 50);
  fireEvent.click(screen.getByRole('link', { name: /^Back to the/ }));
  await pass(CALM);
  act(() => useScenario.setState({ benefits: 0.5 }));
  await pass(CALM);
  expect(asked).toHaveLength(2);
  // Nobody has seen the one that was stopped, so nothing stands beside the new one.
  fireEvent.click(screen.getByRole('button', { name: 'Watch what happens' }));
  await pass(10);
  expect(useScenario.getState().compared.other).toBeNull();
  act(() => useScenario.setState({ benefits: 1 }));
});

test('the way back opened in a new tab stops nothing', async () => {
  const asked = openWithWayBack();
  await pass(SIGN_AFTER + 50);
  fireEvent.click(screen.getByRole('link', { name: /^Back to the/ }), { metaKey: true });
  await pass(10);
  expect(screen.queryByRole('link', { name: /^Back to the/ })).not.toBeNull();
  expect(asked).toHaveLength(1);
});

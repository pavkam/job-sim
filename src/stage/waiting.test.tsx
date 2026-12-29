import { act, cleanup, render, renderHook, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { SimulatorContext } from '../app/simulator';
import { emptyScenario, type Run, type Simulator } from '../contract';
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

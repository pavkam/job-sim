import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useLayoutEffect, useState, type ComponentProps } from 'react';
import { Link, MemoryRouter, Route, Routes } from 'react-router';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { SimulatorContext } from '../app/simulator';
import { POLICY_IDS, type Scenario, type Simulator, type WorldRun } from '../contract';
import { STORIES } from '../curves/stories';
import { useScenario } from '../curves/useScenario';
import { exampleCountry, exampleHost } from '../engine/example';
import { SAME_MONTH, useArrival } from '../share/arrival';
import { WatchRoute } from './WatchRoute';
import type { WatchScreen } from './WatchScreen';

let mounted = 0;
vi.mock('./WatchScreen', () => ({
  WatchScreen: ({ run, resume, onMonth }: ComponentProps<typeof WatchScreen>) => {
    const [mount] = useState(() => ++mounted);
    const [before] = useState(() => resume?.());
    // As the real one does, it says where it begins.
    useLayoutEffect(
      () => onMonth?.(before?.month ?? 0, before?.playing ?? true),
      [before, onMonth],
    );
    return (
      <>
        <p>
          screen {mount} policy {run.scenario.policy ?? 'none'}
        </p>
        <p>
          {run.scenario.where} from month {before?.month ?? 0}
          {before?.playing === false && ', paused'}
        </p>
        <p>
          screen {mount} has {run.months} months
        </p>
        <button onClick={() => onMonth?.(37, false)}>Pause in month 37</button>
      </>
    );
  },
}));
vi.mock('../world/WorldWait', () => ({ WorldWait: () => <p>all countries are worked out</p> }));
vi.mock('../map/countryShape', () => ({ countryShape: () => Promise.resolve(null) }));

const start = useScenario.getState();
beforeEach(() => {
  mounted = 0;
  useArrival.setState(useArrival.getInitialState(), true);
  useScenario.setState(start, true);
});
afterEach(cleanup);

const never = () => Promise.reject(new Error('not used here'));

/** Runs with an answer wait for the promise. */
function simulatorWith(held: Promise<void>): Simulator {
  const host = exampleHost();
  return {
    taxonomy: never,
    countries: () => Promise.resolve([exampleCountry('USA'), exampleCountry('DEU')]),
    country: iso3 => Promise.resolve(exampleCountry(iso3)),
    run: async (scenario: Scenario) => {
      if (scenario.policy) {
        await held;
      }
      return host.run(scenario);
    },
    world: never,
    runInWorld: never,
    explain: never,
    effects: never,
    range: never,
    rangeOfDifference: never,
    comparison: never,
    priceCrises: never,
    contrast: never,
    cancel: () => undefined,
    dispose: () => undefined,
  };
}

/** Real runs are worked out here, which takes longer while other tests run beside them. */
const PATIENCE = 60_000;
const see = (what: () => HTMLElement) =>
  waitFor(() => expect(what()).toBeDefined(), { timeout: PATIENCE });

const openWatch = (simulator: Simulator, address = '/country/USA/watch') =>
  render(
    <SimulatorContext value={simulator}>
      <MemoryRouter initialEntries={[address]}>
        <Link to="/country/DEU/watch" state={SAME_MONTH}>
          Germany beside it
        </Link>
        <Link to="/country/DEU/watch">Germany</Link>
        <Link to="/country/USA/shape">Shape</Link>
        <Routes>
          <Route path="/country/:iso3/watch" element={<WatchRoute />} />
          <Route path="/country/:iso3/shape" element={<p>curves</p>} />
        </Routes>
      </MemoryRouter>
    </SimulatorContext>,
  );

test(
  'another country goes on at the same month and stays paused, a new visit begins at the start',
  async () => {
    openWatch(simulatorWith(Promise.resolve()));
    await see(() => screen.getByText('USA from month 0'));
    fireEvent.click(screen.getByRole('button', { name: 'Pause in month 37' }));
    expect(useArrival.getState().kept).toMatchObject({ month: 37, playing: false });
    fireEvent.click(screen.getByRole('link', { name: 'Germany beside it' }));
    await see(() => screen.getByText('DEU from month 37, paused'));
    fireEvent.click(screen.getByRole('link', { name: 'Shape' }));
    await see(() => screen.getByText('curves'));
    fireEvent.click(screen.getByRole('link', { name: 'Germany' }));
    await see(() => screen.getByText('DEU from month 0'));
  },
  3 * PATIENCE,
);

test(
  'when an answer is chosen, the same screen stays while its run is worked out',
  async () => {
    const hold: { end?: () => void } = {};
    const held = new Promise<void>(resolve => {
      hold.end = resolve;
    });
    const [desk] = STORIES;
    const [answer] = POLICY_IDS;
    useScenario.getState().open({ draft: desk!.draft, outputKept: 0.8, benefits: 1 });
    openWatch(simulatorWith(held));
    await see(() => screen.getByText('screen 1 policy none'));
    act(() => useScenario.getState().choosePolicy(answer!));
    await act(() => new Promise(resolve => setTimeout(resolve, 50)));
    expect(screen.getByText('screen 1 policy none')).toBeDefined();
    hold.end?.();
    await see(() => screen.getByText(`screen 1 policy ${answer!}`));
  },
  3 * PATIENCE,
);

/** A world whose months are handed on when the test says so. */
function worldInParts() {
  const host = exampleHost();
  const parts: WorldRun[] = [];
  let hand: ((part: WorldRun) => void) | undefined;
  let end: (() => void) | undefined;
  const ended = new Promise<void>(resolve => (end = resolve));
  const simulator: Simulator = {
    ...simulatorWith(Promise.resolve()),
    world: async (scenario, _, onPart) => {
      hand = onPart;
      const all = await host.world(scenario, undefined, part => parts.push(part));
      await ended;
      return all;
    },
  };
  return {
    simulator,
    give: (index: number) => act(() => hand?.(parts[index]!)),
    ready: () => waitFor(() => expect(parts.length).toBeGreaterThan(1), { timeout: PATIENCE }),
    end: () => end?.(),
  };
}

test(
  'the world plays its first months, and stays on the same screen when the others come',
  async () => {
    useScenario.getState().open({ draft: STORIES[0]!.draft, outputKept: 0.8, benefits: 1 });
    const world = worldInParts();
    openWatch(world.simulator, '/country/WLD/watch');
    await world.ready();
    expect(screen.queryByText(/screen 1/)).toBeNull();
    world.give(0);
    await see(() => screen.getByText('screen 1 has 12 months'));
    world.give(1);
    await see(() => screen.getByText('screen 1 has 36 months'));
    world.end();
    await see(() => screen.getByText('screen 1 has 228 months'));
  },
  3 * PATIENCE,
);

test(
  'a link to a later month waits until that month is there',
  async () => {
    useScenario.getState().open({ draft: STORIES[0]!.draft, outputKept: 0.8, benefits: 1 });
    const world = worldInParts();
    openWatch(world.simulator, '/country/WLD/watch?month=30');
    await world.ready();
    world.give(0);
    await act(() => new Promise(resolve => setTimeout(resolve, 50)));
    expect(screen.queryByText(/screen 1/)).toBeNull();
    world.give(1);
    await see(() => screen.getByText('screen 1 has 36 months'));
  },
  3 * PATIENCE,
);

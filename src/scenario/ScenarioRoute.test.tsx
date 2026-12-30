import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { SimulatorContext } from '../app/simulator';
import type { Scenario, Simulator } from '../contract';
import { nameOf } from '../curves/names';
import { totalOf } from '../curves/shape';
import { useScenario } from '../curves/useScenario';
import { exampleCountry, exampleHost } from '../engine/example';
import { TAXONOMY } from '../engine/taxonomy';
import { SheetHost } from '../provenance/SheetHost';
import { ScenarioRoute } from './ScenarioRoute';
import { answersOf, useBuilder } from './useBuilder';

const [settings, builder] = [useScenario.getState(), useBuilder.getState()];
beforeEach(() => {
  useScenario.setState(settings, true);
  useBuilder.setState(builder, true);
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = () => undefined;
      disconnect = () => undefined;
    },
  );
  vi.stubGlobal('matchMedia', () => ({
    matches: true,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
  }));
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

/** What today's AI can do of each occupation's tasks. */
const SCORES = Object.fromEntries(
  TAXONOMY.occupations.map(({ id, group }) => [
    `automation_exposure:${id}`,
    group === 'office' ? 0.6 : 0.1,
  ]),
);

const never = () => Promise.reject(new Error('not used here'));

function open(iso3 = 'USA') {
  const host = exampleHost();
  const simulator: Simulator = {
    taxonomy: () => Promise.resolve(TAXONOMY),
    countries: () => Promise.resolve([exampleCountry('USA')]),
    country: iso3 => Promise.resolve(exampleCountry(iso3, SCORES)),
    run: (scenario: Scenario) => Promise.resolve(host.run(scenario)),
    range: () => Promise.resolve(undefined),
    // The world takes seconds. Here it never comes.
    world: () => new Promise(() => undefined),
    runInWorld: never,
    explain: never,
    effects: never,
    rangeOfDifference: never,
    comparison: never,
    priceCrises: never,
    contrast: never,
    cancel: () => undefined,
    dispose: () => undefined,
  };
  render(
    <SimulatorContext value={simulator}>
      <MemoryRouter initialEntries={[`/country/${iso3}/scenario`]}>
        <SheetHost>
          <Routes>
            <Route path="/country/:iso3/scenario" element={<ScenarioRoute />} />
            <Route path="/country/:iso3/watch" element={<p>the run</p>} />
          </Routes>
        </SheetHost>
      </MemoryRouter>
    </SimulatorContext>,
  );
}

const draft = () => useScenario.getState().curves.draft;
const officeLost = () => totalOf(draft().groups.office.lost.values);

test('Watch works from the first step, with the ready-made answer', async () => {
  open();
  await screen.findByRole('heading', { name: 'How good does AI get?' });
  expect(nameOf(draft())).toBe('AI stops improving in 2027');
  expect(useScenario.getState().outputKept).toBe(1);
  fireEvent.click(screen.getByRole('button', { name: 'Watch what happens' }));
  await waitFor(() => expect(screen.getByText('the run')).toBeDefined());
});

test('every answer changes the curves at once, and the next question keeps it', async () => {
  open();
  fireEvent.click(await screen.findByRole('radio', { name: /Slow, then a leap/ }));
  expect(nameOf(draft())).toBe('Slow, then a leap');
  fireEvent.click(screen.getByRole('button', { name: 'Next: Companies' }));
  expect(screen.getByRole('heading', { name: 'How fast do companies use it?' })).toBe(
    document.activeElement,
  );
  const before = officeLost();
  fireEvent.change(screen.getByRole('slider', { name: /Half of it is in use after/ }), {
    target: { value: '2' },
  });
  expect(officeLost()).toBeGreaterThan(before);
  expect(answersOf(draft())).toMatchObject({ useYears: 2, leap: { year: 2030, times: 3 } });
  expect(nameOf(draft())).toBe('Your scenario');
});

test('curves that a hand has drawn come back with undo', async () => {
  const drawn = { ...draft(), to: draft().to - 1 };
  useScenario.setState({ curves: { draft: drawn, past: [], future: [] } });
  open();
  fireEvent.click(await screen.findByRole('radio', { name: /Robots join in/ }));
  useScenario.getState().dispatch({ type: 'undo' });
  expect(draft()).toBe(drawn);
});

test('Watch for the world opens at once, because it shows itself how far the world is', async () => {
  open('WLD');
  fireEvent.click(await screen.findByRole('button', { name: /Watch what happens/ }));
  expect(await screen.findByText('the run')).toBeDefined();
});

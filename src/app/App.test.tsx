import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { expect, test } from 'vitest';
import type { Simulator } from '../contract';
import { exampleCountry } from '../engine/example';
import { App } from './App';
import { SimulatorContext } from './simulator';
import { NAME } from './name';

const never = () => Promise.reject(new Error('not used here'));
const simulator: Simulator = {
  taxonomy: never,
  countries: () => Promise.resolve(['PRT', 'WLD'].map(iso3 => exampleCountry(iso3))),
  country: iso3 => Promise.resolve(exampleCountry(iso3)),
  run: never,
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

test('an unknown address says so and keeps the way back', async () => {
  render(
    <SimulatorContext value={simulator}>
      <MemoryRouter initialEntries={['/nowhere']}>
        <App />
      </MemoryRouter>
    </SimulatorContext>,
  );
  expect(await screen.findByRole('heading', { name: 'This page does not exist' })).toBeDefined();
  expect(screen.getByRole('link', { name: 'Go to the world map' }).getAttribute('href')).toMatch(
    /\/$/,
  );
  expect(screen.getByRole('link', { name: NAME }).getAttribute('href')).toBe('/');
});

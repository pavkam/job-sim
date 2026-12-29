import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { afterEach, expect, test } from 'vitest';
import { SimulatorContext } from '../app/simulator';
import type { Country, Simulator, WorldRun } from '../contract';
import { StageClock } from '../stage/clock';
import { ShockFromContext, WorldRunContext } from '../world/context';
import { OneCountry } from './OneCountry';

afterEach(cleanup);

const simulator = {
  countries: () =>
    Promise.resolve([
      { iso3: 'WLD', name: 'The whole world' },
      { iso3: 'ITA', name: 'Italy' },
      { iso3: 'CHL', name: 'Chile' },
      { iso3: 'ATA', name: 'Not in the run' },
    ] as unknown as Country[]),
} as unknown as Simulator;
const world = { countries: ['ITA', 'CHL'] } as unknown as WorldRun;
const Where = () => {
  const { pathname, search } = useLocation();
  return <output>{pathname + search}</output>;
};

const show = (one: WorldRun | null, shock: string | null = null) => {
  const clock = new StageClock(228, { calm: true });
  clock.seek(100);
  render(
    <MemoryRouter>
      <SimulatorContext value={simulator}>
        <WorldRunContext value={one}>
          <ShockFromContext value={shock}>
            <OneCountry clock={clock} />
            <Where />
          </ShockFromContext>
        </WorldRunContext>
      </SimulatorContext>
    </MemoryRouter>,
  );
};

test('a run of the whole world says that the answers are for one country, and leads to one at the same month', async () => {
  show(world);
  expect(screen.getByText(/one country at a time/)).toBeTruthy();
  await screen.findByRole('option', { name: 'Italy' });
  expect(screen.getAllByRole('option').map(({ textContent }) => textContent)).toEqual([
    'Choose a country',
    'Chile',
    'Italy',
  ]);
  await userEvent.selectOptions(screen.getByRole('combobox'), 'ITA');
  expect(screen.getByRole('status').textContent).toBe('/country/ITA/watch?month=100');
});

test('one country alone, or the map of a shock in one country, has no such line', () => {
  show(null);
  show(world, 'USA');
  expect(screen.queryByText(/one country at a time/)).toBeNull();
});

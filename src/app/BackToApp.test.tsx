import { act, cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter, Link } from 'react-router';
import { afterEach, expect, test } from 'vitest';
import type { Simulator } from '../contract';
import { exampleCountry } from '../engine/example';
import { useArrival } from '../share/arrival';
import { BackToApp } from './BackToApp';
import { SimulatorContext } from './simulator';

const simulator = {
  countries: () => Promise.resolve(['PRT', 'WLD'].map(iso3 => exampleCountry(iso3))),
} as Partial<Simulator> as Simulator;

afterEach(cleanup);

function open(start: string) {
  render(
    <SimulatorContext value={simulator}>
      <MemoryRouter initialEntries={[start]}>
        <BackToApp />
        <Link to="/tables">Tables</Link>
        <Link to="/questions/desk">A question</Link>
      </MemoryRouter>
    </SimulatorContext>,
  );
}
const follow = (name: string) => act(() => screen.getByRole('link', { name }).click());
const back = () => screen.findByRole('link', { name: /^Back to/ });

test('someone who came from outside goes back to the map', async () => {
  open('/how-it-works');
  expect((await back()).getAttribute('href')).toBe('/');
});

test('a run comes back at the month where it was left, also after a second page', async () => {
  open('/country/PRT/watch');
  expect(screen.queryByRole('link', { name: /^Back to/ })).toBeNull();
  act(() => useArrival.getState().setMonth(53));
  follow('Tables');
  follow('A question');
  const link = await screen.findByRole('link', { name: 'Back to Portugal' });
  expect(link.getAttribute('href')).toMatch(/^\/country\/PRT\/watch\?s=.*&at=2031-06$/);
});

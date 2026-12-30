import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { afterEach, expect, test, vi } from 'vitest';
import { SimulatorContext } from '../app/simulator';
import type { Simulator } from '../contract';
import { STORIES } from '../curves/stories';
import { exampleCountry, exampleHost } from '../engine/example';
import { toSearch } from './address';
import { SharedLink } from './SharedLink';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const example = exampleHost();
const host = {
  countries: () => Promise.resolve([exampleCountry('USA')]),
  country: (iso3: string) => Promise.resolve(exampleCountry(iso3)),
  taxonomy: () => Promise.resolve(example.taxonomy()),
} as unknown as Simulator;

const [story] = STORIES;
const run = toSearch({ draft: story!.draft, outputKept: 0.8, benefits: 1 }, 12);

const open = async (search: string) => {
  render(
    <SimulatorContext value={host}>
      <MemoryRouter initialEntries={[`/country/USA/watch${search}`]}>
        <Routes>
          <Route element={<SharedLink />}>
            <Route path="*" element={<p>The run</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </SimulatorContext>,
  );
  await screen.findByText('The run');
};

test('whoever begins a visit with a link reads which scenario it shows, until they close it', async () => {
  await open(run);
  const line = screen.getByRole('status');
  expect(line.textContent).toContain(`This link shows “${story!.name}”. ${story!.text}`);
  await userEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('status')).toBeNull();
});

test('after a reload it is one’s own run, and no line stands there', async () => {
  vi.spyOn(performance, 'getEntriesByType').mockReturnValue([
    { type: 'reload' } as unknown as PerformanceEntry,
  ]);
  await open(run);
  expect(screen.queryByRole('status')).toBeNull();
});

test('an older link says both', async () => {
  await open(run.replace(/&v=[^&]*/, '&v=old'));
  expect(screen.getByRole('status').textContent).toMatch(
    /This link shows.*some numbers may differ/,
  );
});

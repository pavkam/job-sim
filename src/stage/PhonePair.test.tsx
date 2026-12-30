import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeAll, expect, test, vi } from 'vitest';
import type { Run, Simulator } from '../contract';
import { SimulatorContext } from '../app/simulator';
import { STORIES } from '../curves/stories';
import { scenarioFor, useScenario } from '../curves/useScenario';
import { exampleCountry, exampleHost } from '../engine/example';
import { usePanel } from '../policies/panel';
import { SheetContext } from '../provenance/openSheet';
import { scaledTo } from '../world/twoCountries';
import { StageClock } from './clock';
import type { OtherFuture } from './other';
import { PhonePair } from './PhonePair';
import { PlaceContext } from './place';

const example = exampleHost();
const never = () => new Promise<never>(() => undefined);
const host = {
  countries: () => Promise.resolve([exampleCountry('USA'), exampleCountry('DEU')]),
  country: (iso3: string) => Promise.resolve(exampleCountry(iso3)),
  contrast: never,
  explain: never,
  range: never,
} as unknown as Simulator;
let run: Run;
let inTime: Run;
let germany: Run;

beforeAll(async () => {
  const [desk, other] = STORIES.map(({ draft }) => ({ draft, outputKept: 0.8, benefits: 1 }));
  run = await example.run(scenarioFor('USA', desk!));
  inTime = await example.run(scenarioFor('USA', other!));
  germany = await example.run(scenarioFor('DEU', desk!));
});
afterEach(() => {
  cleanup();
  usePanel.getState().closeGroup();
});

const show = (other: OtherFuture, open = vi.fn()) => {
  const clock = new StageClock(run.months, { calm: true });
  clock.seek(150);
  render(
    <MemoryRouter>
      <SimulatorContext value={host}>
        <SheetContext value={open}>
          <PlaceContext value="United States">
            <PhonePair run={run} other={other} clock={clock} height={400} />
          </PlaceContext>
        </SheetContext>
      </SimulatorContext>
    </MemoryRouter>,
  );
  const rows = within(screen.getByRole('list', { name: `Compared with ${other.name}` }));
  return { open, row: (name: RegExp) => rows.getByRole('button', { name }) };
};

test('two scenarios stand in two columns, with the people of both', () => {
  const { row } = show({ name: 'New jobs come in time', run: inTime });
  expect(screen.getByText('This run')).toBeTruthy();
  expect(row(/^Working people/).textContent).toMatch(/\d%New jobs come in time: \d+%$/);
  expect(row(/^Out of work, with support/).textContent).toMatch(
    /[\d.]+(m|,\d{3})New jobs come in time: [\d.]+(m|,\d{3})$/,
  );
  expect(row(/^Office and clerical/).textContent).toMatch(/\d+% fewer.*: /);
});

test('two countries are compared by shares only, never by how many people', () => {
  const { row } = show({ name: 'Germany', run: scaledTo(run, germany), iso3: 'DEU' });
  expect(screen.getByText('United States')).toBeTruthy();
  expect(row(/^Jobs gone/).textContent).toMatch(
    /^Jobs gonejobs lost, minus new jobs\d+%in Germany: \d+%$/,
  );
  expect(row(/^Out of work, with support/).textContent).toMatch(/[\d.]+%in Germany: [\d.]+%$/);
  expect(row(/^Died early/).textContent).toContain('of 100,000 workers');
});

test('a row says where its number comes from, a kind of work opens its occupations, and one button ends it', async () => {
  const { row, open } = show({ name: 'New jobs come in time', run: inTime });
  await userEvent.click(row(/^Out of work, no income/));
  expect(open.mock.calls[0]?.[0]).toMatchObject({
    question: { month: 150, figure: { of: 'people', id: 'noIncome' } },
  });
  await userEvent.click(row(/^Office and clerical/));
  expect(usePanel.getState().group).toBe('office');
  useScenario.getState().standBeside('DEU');
  await userEvent.click(screen.getByRole('button', { name: 'Stop comparing' }));
  expect(useScenario.getState().beside).toBeNull();
});

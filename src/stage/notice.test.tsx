import { act, cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeAll, expect, test } from 'vitest';
import { SimulatorContext } from '../app/simulator';
import { emptyScenario, type BeyondLimit, type Run, type Simulator } from '../contract';
import { toShocks } from '../curves/shape';
import { STORIES } from '../curves/stories';
import { exampleHost } from '../engine/example';
import { MISSING_LIMITS } from '../engine/model/limits';
import { Chance } from '../design/values';
import { isLateLoss, NO_LIMIT_YET, NOT_LIKELY, outsideAt, reasonsAt, studiesAt } from './beyond';
import { StageClock } from './clock';
import { NotAForecast } from './NotAForecast';
import { dateWords } from './words';

let calm: Run;
beforeAll(async () => {
  const { draft } = STORIES[0]!;
  calm = await exampleHost().run({
    ...emptyScenario('USA', draft.from, draft.to),
    groups: toShocks(draft),
  });
});
afterEach(cleanup);

const limit = (from: number, changes: Partial<BeyondLimit> = {}): BeyondLimit => ({
  from,
  why: 'jobs',
  measure: 'fall',
  value: 0.31,
  limit: 0.3,
  measuredIn: 'Somewhere, 2008 to 2013',
  iso3: 'ABC',
  years: [2008, 2013],
  ...changes,
});
const simulator = { countries: () => Promise.resolve([]) } as unknown as Simulator;

test('the same line warns from the month on in which the run leaves what the model was built on', async () => {
  const run: Run = { ...calm, beyondAll: [limit(100)] };
  const clock = new StageClock(run.months, { calm: true, playing: false });
  await act(() => {
    render(
      <SimulatorContext value={simulator}>
        <MemoryRouter>
          <NotAForecast run={run} clock={clock} />
        </MemoryRouter>
      </SimulatorContext>,
    );
    return Promise.resolve();
  });
  // Before the tenth year, so that nothing but the limit changes the line.
  act(() => clock.seek(99));
  expect(screen.getByRole('button', { name: 'Simulation, not a forecast' })).toBeDefined();
  act(() => clock.seek(100));
  expect(screen.getByRole('button', { name: 'Too extreme for this model' })).toBeDefined();
});

test('from the tenth year on the line says that the loss is probably too large, while jobs are missing', async () => {
  const run: Run = { ...calm, beyondAll: [] };
  expect(run.months).toBeGreaterThan(108);
  const clock = new StageClock(run.months, { calm: true, playing: false });
  await act(() => {
    render(
      <SimulatorContext value={simulator}>
        <MemoryRouter>
          <NotAForecast run={run} clock={clock} />
        </MemoryRouter>
      </SimulatorContext>,
    );
    return Promise.resolve();
  });
  act(() => clock.seek(107));
  expect(screen.getByRole('button', { name: 'Simulation, not a forecast' })).toBeDefined();
  act(() => clock.seek(108));
  expect(screen.getByRole('button', { name: 'The loss is probably too large' })).toBeDefined();
  expect(screen.getByText('Many years on, the loss is probably too large.')).toBeDefined();
  const { employed } = run.metrics;
  const back = { ...employed, values: employed.values.map(() => employed.baseline) };
  expect(isLateLoss({ ...run, metrics: { ...run.metrics, employed: back } }, 108)).toBe(false);
});

test('every figure outside is named from its own month on, with what it was in the real crisis', () => {
  const debt = limit(20, { why: 'publicDebt', measure: 'rise', limit: 0.7 });
  const run: Run = { ...calm, beyondAll: [limit(10), debt] };
  expect(reasonsAt(run, 9)).toEqual([]);
  const { month, year } = dateWords(run, 10);
  expect(reasonsAt(run, 10)).toEqual([
    {
      name: 'Missing jobs',
      when: `from ${month} ${year}`,
      real: 'In Somewhere from 2008 to 2013 they were 30% of all who worked or looked for work.',
    },
  ]);
  expect(reasonsAt(run, 20)[1]?.real).toBe('There it grew by 70% of GDP.');
  const elsewhere = { ...debt, measuredIn: 'Elsewhere, 1997 to 1999' };
  expect(reasonsAt({ ...run, beyondAll: [limit(10), elsewhere] }, 20)[1]?.real).toBe(
    'In Elsewhere from 1997 to 1999 it grew by 70% of GDP.',
  );
});

test('a figure that builds up says within how many years it rose in the real crisis', () => {
  const debt = limit(20, {
    why: 'publicDebt',
    measure: 'rise',
    limit: 0.7,
    within: 60,
    measuredIn: 'Somewhere, 2008 to 2013, a rise within 5 years',
  });
  const run: Run = { ...calm, beyondAll: [limit(10), debt] };
  expect(reasonsAt(run, 20)[1]?.real).toBe('There it grew by 70% of GDP within 5 years.');
  expect(reasonsAt({ ...run, beyondAll: [debt] }, 20)[0]?.real).toBe(
    'In Somewhere from 2008 to 2013 it grew by 70% of GDP within 5 years.',
  );
});

test('effects used further than their studies looked are counted once each, and alone they are no alarm', () => {
  const study = (effect: string, from: number) => ({
    from,
    effect,
    input: 'unemployment_rate',
    high: 0.1,
    value: 0.11,
    limit: 0.1,
    measuredIn: 'Somewhere',
  });
  const run: Run = {
    ...calm,
    beyondAll: [],
    beyondStudies: [study('one', 10), study('two', 20), study('one', 30)],
  };
  const { month, year } = dateWords(run, 10);
  expect(studiesAt(run, 9)).toBeUndefined();
  expect(studiesAt(run, 10)).toEqual({ effects: 1, since: `${month} ${year}` });
  expect(studiesAt(run, 40)?.effects).toBe(2);
  expect(reasonsAt(run, 40)).toEqual([]);
});

test('the notice names exactly the figures for which the engine has no limit', () => {
  expect([...NO_LIMIT_YET].sort()).toEqual(MISSING_LIMITS.map(({ why }) => why).sort());
});

test('a world run names the countries that are outside', () => {
  const world = {
    countries: ['USA', 'DEU'],
    beyond: [undefined, { from: 5, why: 'jobs' }],
  } as never;
  expect(outsideAt(world, 4).countries).toEqual([]);
  expect(outsideAt(world, 5)).toEqual({ countries: ['DEU'], of: 2 });
});

test('beyond the model the chance of unrest is not to be read as likely, instead of a range that looks like knowledge', () => {
  const { rerender } = render(<Chance chance={0.51} low={0.01} high={0.995} />);
  expect(document.body.textContent).toBe('51%, between 1% and over 99%');
  rerender(<Chance chance={0.51} low={0.01} high={0.995} caution={NOT_LIKELY} />);
  expect(document.body.textContent).toBe('51%, not to be read as likely');
});

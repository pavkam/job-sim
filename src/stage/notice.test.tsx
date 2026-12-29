import { act, cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeAll, expect, test } from 'vitest';
import { SimulatorContext } from '../app/simulator';
import { emptyScenario, type Beyond, type Run, type Simulator } from '../contract';
import { toShocks } from '../curves/shape';
import { STORIES } from '../curves/stories';
import { exampleHost } from '../engine/example';
import { outsideAt, reasonsAt } from './beyond';
import { StageClock } from './clock';
import { NotAForecast } from './NotAForecast';

let calm: Run;
beforeAll(async () => {
  const { draft } = STORIES[0]!;
  calm = await exampleHost().run({
    ...emptyScenario('USA', draft.from, draft.to),
    groups: toShocks(draft),
  });
});
afterEach(cleanup);

const jobs = (from: number): Beyond => ({ from, why: 'jobs' });
const simulator = { countries: () => Promise.resolve([]) } as unknown as Simulator;

test('the same line warns from the month on in which the run leaves what the model was built on', async () => {
  const run: Run = { ...calm, beyond: jobs(100) };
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
  act(() => clock.seek(99));
  expect(screen.getByRole('button', { name: 'Simulation, not a forecast' })).toBeDefined();
  act(() => clock.seek(100));
  expect(screen.getByRole('button', { name: 'Too extreme for this model' })).toBeDefined();
});

test('every figure outside gives its reason, from its own month on', () => {
  const both = { ...calm, beyond: [jobs(10), jobs(20)] } as unknown as Run;
  expect([9, 10, 20].map(entry => reasonsAt(both, entry).length)).toEqual([0, 1, 2]);
  expect(reasonsAt({ ...calm, beyond: jobs(0) }, 0)[0]).toMatch(/^Jobs are missing for 0%/);
});

test('a world run names the countries that are outside', () => {
  const world = { countries: ['USA', 'DEU'], beyond: [undefined, jobs(5)] } as never;
  expect(outsideAt(world, 4).countries).toEqual([]);
  expect(outsideAt(world, 5)).toEqual({ countries: ['DEU'], of: 2 });
});

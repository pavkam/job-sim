import { expect, it } from 'vitest';
import crises from '../../../data/episodes/labour_crises.csv?raw';
import labour from '../../../data/episodes/labour.csv?raw';
import { emptyScenario, GROUP_IDS } from '../../contract';
import { CRISES } from '../compare';
import { exampleCountry, exampleRun } from '../example';
import { WORST_REAL_LOSS } from './beyond';

const episodes = `${labour}\n${crises}`;

const people = (iso3: string, indicator: string, year: number): number => {
  const row = episodes
    .split('\n')
    .map(line => line.split(','))
    .find(([country, id, , , , y]) => country === iso3 && id === indicator && y === String(year));
  return Number(row?.[3]);
};

it('knows the largest fall in jobs among the crises on record', () => {
  const losses = CRISES.map(
    ({ iso3, from, to }) =>
      (people(iso3, 'employment', from) - people(iso3, 'employment', to)) /
      people(iso3, 'workforce', from),
  );
  expect(Math.max(...losses)).toBeCloseTo(WORST_REAL_LOSS, 3);
});

const run = (lost: number, informal_share = 0.1) => {
  const quiet = emptyScenario('USA', 2027, 2030);
  const shock = { lost: [lost, 0, 0, 0], created: [0, 0, 0, 0], pay: [1, 1, 1, 1] };
  return exampleRun(exampleCountry('USA', { informal_share }), {
    ...quiet,
    groups: { ...quiet.groups, ...Object.fromEntries(GROUP_IDS.map(id => [id, shock])) },
  });
};

it('says from when on a run is outside the range of the model, and stays silent inside it', () => {
  expect(run(0)).not.toHaveProperty('beyond');
  expect(run(0.1)).not.toHaveProperty('beyond');
  const { beyond, metrics, total } = run(0.9);
  const { values, baseline } = metrics.employed;
  expect(beyond?.why).toBe('jobs');
  expect(baseline - values[beyond!.from]!).toBeGreaterThan(WORST_REAL_LOSS * total);
  expect(baseline - values[beyond!.from - 1]!).toBeLessThanOrEqual(WORST_REAL_LOSS * total);
});

it('is not calmed by informal work, which many fall back on where most work is informal', () => {
  const { beyond, metrics, total, informal } = run(0.4, 0.9);
  const { values, baseline } = metrics.employed;
  expect(informal.at(-1)!).toBeGreaterThan(0.1 * total);
  expect(baseline - values.at(-1)!).toBeLessThan(WORST_REAL_LOSS * total);
  expect(beyond?.why).toBe('jobs');
});

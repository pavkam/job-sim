import { expect, test, vi } from 'vitest';
import { WORLD, type Run, type Scenario, type Simulator, type WorldRun } from '../contract';
import { scenarioFor, useScenario } from '../curves/useScenario';
import { goOn, stop } from './stopped';
import { abroadOf, firstOf, isLeft, leave, secondOf, worldOf, type Watched } from './watched';

vi.mock('../map/countryShape', () => ({ countryShape: () => Promise.resolve(null) }));

const { draft } = useScenario.getState().curves;
const watched = (change: Partial<Watched>): Watched => ({
  iso3: 'USA',
  within: null,
  setup: { draft, outputKept: 1, benefits: 1 },
  other: null,
  policy: null,
  beside: null,
  ...change,
});

/** Nothing is answered but what is cancelled. */
function simulator() {
  const asked: string[] = [];
  const open: { key: string; resolve: (value: undefined) => void }[] = [];
  const ask = (kind: string) => (scenario: Scenario) =>
    new Promise<undefined>(resolve => {
      asked.push(`${kind} ${scenario.where}`);
      open.push({ key: JSON.stringify(scenario), resolve });
    });
  const cancel = (scenario: Scenario) =>
    open
      .filter(({ key }) => key === JSON.stringify(scenario))
      .forEach(one => one.resolve(undefined));
  const all = { run: ask('run'), world: ask('world'), runInWorld: ask('inside'), cancel };
  return { asked, simulator: all as unknown as Simulator };
}

test('the second future isn’t begun when someone leaves during the first', async () => {
  const { asked, simulator: one } = simulator();
  const pair = watched({ beside: 'DEU' });
  const [first, second] = [firstOf(one, pair), secondOf(one, pair)];
  leave(one, pair);
  expect(await Promise.all([first, second])).toEqual([undefined, undefined]);
  // The screen before may still wait for the first and then ask for the second (src/app/ahead.ts).
  await secondOf(one, pair);
  expect(asked).toEqual(['run USA']);
});

test('the world is stopped once for the map and its sum, and can be asked for again', async () => {
  const { asked, simulator: one } = simulator();
  const world = watched({ iso3: WORLD });
  const waits: Promise<Run | WorldRun | undefined>[] = [
    firstOf(one, world),
    worldOf(one, world).promise,
  ];
  leave(one, world);
  expect(await Promise.all(waits)).toEqual([undefined, undefined]);
  await firstOf(one, world);
  await worldOf(one, world).promise;
  expect(asked).toEqual(['world WLD']);
  goOn(one);
  void firstOf(one, world);
  expect(asked).toEqual(['world WLD', 'world WLD']);
});

test('the way back from inside a world leads to that world, so nothing stops', () => {
  const { simulator: one } = simulator();
  const inside = watched({ within: 'DEU' });
  const cancel = vi.spyOn(one, 'cancel');
  void firstOf(one, inside);
  leave(one, inside);
  expect(cancel).not.toHaveBeenCalled();
  expect(isLeft(one, inside)).toBe(false);
});

test('stopping what a country does to others leaves its own run to be asked for', () => {
  const { asked, simulator: one } = simulator();
  const usa = watched({});
  // The two have the same scenario.
  const scenario = scenarioFor('USA', usa.setup);
  void abroadOf(one, scenario);
  stop(one, [{ kind: 'world', scenario }]);
  void abroadOf(one, scenario);
  expect(isLeft(one, usa)).toBe(false);
  void firstOf(one, usa);
  expect(asked).toEqual(['world USA', 'run USA']);
});

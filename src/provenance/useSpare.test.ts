import { expect, test } from 'vitest';
import { emptyScenario, type Scenario, type Simulator } from '../contract';
import { hasSpare } from './useSpare';

/**
 * A simulator whose GDP falls from 100. The rule is tested here on results made for it, since which real country has spare room
 * in which month changes with every better number in the data.
 */
interface Made {
  /** The GDP of the month, by how much of the output is kept. */
  readonly gdp?: (kept: number) => number;
  /** What companies could make. */
  readonly capacity?: number;
  /** How far two causes move with the output kept, one up and the other down. */
  readonly moves?: number;
}
const made = ({ gdp = () => 90, capacity = 99, moves = 0 }: Made) =>
  ({
    explain: ({ scenario, figure }: { scenario: Scenario; figure: { id: string } }) => {
      const value = gdp(scenario.outputKept);
      const shift = (scenario.outputKept - 1) * moves;
      return Promise.resolve({
        value: figure.id === 'capacity' ? capacity : value,
        steps: [{ text: '', value: 100 }],
        causes: [
          { cause: { id: 'made' }, amount: value - 95 + shift },
          { cause: { id: 'homes' }, amount: -5 - shift },
        ],
      });
    },
  }) as unknown as Simulator;
const spare = (simulator: Made) =>
  hasSpare(made(simulator), { ...emptyScenario('USA', 2027, 2036), outputKept: 1 }, 60);

test('the output kept hardly matters only where a little more or less changes nothing', async () => {
  expect(await spare({})).toBe(true);
  // A tiny difference is still none that anyone would feel.
  expect(await spare({ gdp: kept => 90 + (kept - 1) })).toBe(true);
  // More or less kept is felt.
  expect(await spare({ gdp: kept => 90 + (kept - 1) * 10 })).toBe(false);
  // Companies could make more today, but with a little less they couldn't any more.
  expect(await spare({ gdp: kept => (kept < 1 ? 85 : 90) })).toBe(false);
});

test('there is no spare room where companies make all they can, or where nothing has changed', async () => {
  expect(await spare({ capacity: 90 })).toBe(false);
  expect(await spare({ gdp: () => 100, capacity: 110 })).toBe(false);
});

test('two causes that make up for each other are no spare room', async () => {
  expect(await spare({ moves: 10 })).toBe(false);
});

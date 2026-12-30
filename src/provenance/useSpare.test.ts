import { readFile } from 'node:fs/promises';
import { expect, test } from 'vitest';
import { emptyScenario, GROUP_IDS, type Scenario, type Simulator } from '../contract';
import { createHost } from '../engine/host';
import { hasSpare } from './useSpare';

/** `npm test` writes the data first. */
const host = createHost(
  async path => JSON.parse(await readFile(`public/data/${path}`, 'utf8')) as unknown,
);

/** The same share of every kind of work goes in the first year. */
function lostAtOnce(where: string, share: number, outputKept: number): Scenario {
  const empty = emptyScenario(where, 2027, 2036);
  const groups = Object.fromEntries(
    GROUP_IDS.map(id => [
      id,
      {
        ...empty.groups[id],
        lost: empty.groups[id].lost.map((_, year) => (year === 0 ? share : 0)),
      },
    ]),
  ) as unknown as Scenario['groups'];
  return { ...empty, groups, outputKept };
}

test('the output kept hardly matters only where a little more or less changes nothing', async () => {
  // Where prices and the rate stand still, as in Nigeria, only what companies can make decides: a little more or less changes
  // nothing.
  expect(await hasSpare(host, lostAtOnce('NGA', 0.1, 1), 60)).toBe(true);
  // Where the central bank sets its own rate, less kept means less that could be made, and it cuts less: then it matters.
  const usa = lostAtOnce('USA', 0.1, 1);
  expect(await hasSpare(host, usa, 60)).toBe(false);
  // In the first year every step counts.
  expect(await hasSpare(host, usa, 6)).toBe(false);
  // With less kept, health and care can't make what people still buy from them: then a little less is felt.
  expect(await hasSpare(host, lostAtOnce('USA', 0.1, 0.8), 60)).toBe(false);
  // Companies could still make more, but with a little less they couldn't.
  expect(await hasSpare(host, lostAtOnce('DEU', 0.3, 0.8), 60)).toBe(false);
  expect(await hasSpare(host, lostAtOnce('USA', 0.1, 0), 60)).toBe(false);
  expect(await hasSpare(host, lostAtOnce('USA', 0, 0.8), 60)).toBe(false);
}, 60_000);

test('two causes that make up for each other are no spare room', async () => {
  /** The GDP falls from 100 to 90 whatever is kept. `moves` is how far each cause moves with it, one up and one down. */
  const simulator = (moves: number) =>
    ({
      explain: ({ scenario, figure }: { scenario: Scenario; figure: { id: string } }) => {
        const shift = (scenario.outputKept - 1) * moves;
        return Promise.resolve({
          value: figure.id === 'capacity' ? 99 : 90,
          steps: [{ text: '', value: 100 }],
          causes: [
            { cause: { id: 'made' }, amount: -5 + shift },
            { cause: { id: 'homes' }, amount: -5 - shift },
          ],
        });
      },
    }) as unknown as Simulator;
  const scenario = { ...emptyScenario('USA', 2027, 2036), outputKept: 1 };
  expect(await hasSpare(simulator(0), scenario, 60)).toBe(true);
  expect(await hasSpare(simulator(10), scenario, 60)).toBe(false);
});

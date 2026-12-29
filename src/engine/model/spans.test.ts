import { describe, expect, it } from 'vitest';
import { emptyScenario, GROUP_IDS } from '../../contract';
import { exampleCountry, exampleRun } from '../example';
import { beyondSpans, INPUTS, NOT_READ, SPAN_FILES, SPANS, spansOf } from './spans';

const onDisk = Object.keys(
  import.meta.glob<string>('../../../data/spans/*.csv', {
    query: '?raw',
    import: 'default',
    eager: true,
  }),
).map(path => path.split('/').at(-1)!);

describe('the spans of the studies', () => {
  it('are read from every file in data/spans', () => {
    expect(Object.keys(SPAN_FILES).sort()).toEqual([...onDisk].sort());
  });

  it('leave out rows that state no span, and keep each end that is stated', () => {
    expect(SPANS.every(({ low, high }) => low !== undefined || high !== undefined)).toBe(true);
    expect(
      spansOf([
        'effect_id,input,low,high,unit,source_ids,locator,note\nx,unemployment_rate,,0.1,share,s,l,n',
      ]),
    ).toEqual([{ effect: 'x', input: 'unemployment_rate', high: 0.1, note: 'n' }]);
  });

  it('are each checked against the run, or say why not', () => {
    for (const { input } of SPANS) {
      expect(input in INPUTS || input in NOT_READ, input).toBe(true);
    }
  });
});

const run = (lost: number, unemployment_rate?: number) => {
  const quiet = emptyScenario('USA', 2027, 2030);
  const shock = { lost: [lost, 0, 0, 0], created: [0, 0, 0, 0], pay: [1, 1, 1, 1] };
  return exampleRun(
    exampleCountry('USA', unemployment_rate === undefined ? {} : { unemployment_rate }),
    {
      ...quiet,
      groups: { ...quiet.groups, ...Object.fromEntries(GROUP_IDS.map(id => [id, shock])) },
    },
  );
};
const span = { effect: 'e', input: 'unemployment_rate', low: 0.034, high: 0.108, note: 'n' };

it('says from when an input leaves what its study saw, and is silent without a shock', () => {
  expect(run(0)).not.toHaveProperty('beyondStudies');
  const shocked = run(0.2, 0.04);
  const [found] = beyondSpans(shocked, [span]);
  const { values } = shocked.metrics.unemploymentRate;
  expect(found).toMatchObject({
    effect: 'e',
    input: 'unemployment_rate',
    limit: 0.108,
    low: 0.034,
    high: 0.108,
  });
  expect(values[found!.from]!).toBeGreaterThan(0.108);
  expect(values[found!.from - 1]!).toBeLessThanOrEqual(0.108);
});

it('does not hold the level a country starts from against it, only a move further out', () => {
  const high = run(0, 0.3);
  expect(beyondSpans(high, [span])).toEqual([]);
  const worse = run(0.1, 0.3);
  expect(beyondSpans(worse, [span])[0]?.value).toBeGreaterThan(
    worse.metrics.unemploymentRate.values[0]!,
  );
});

it('lists them earliest first in the run', () => {
  const all = run(0.5, 0.04).beyondStudies!;
  expect(all.length).toBeGreaterThan(0);
  expect(all.map(({ from }) => from)).toEqual(
    [...all.map(({ from }) => from)].sort((a, b) => a - b),
  );
});

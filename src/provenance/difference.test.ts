import { readFile } from 'node:fs/promises';
import { expect, test } from 'vitest';
import {
  emptyScenario,
  GROUP_IDS,
  yearCount,
  type Cause,
  type Explanation,
  type MetricId,
  type PolicyId,
  type Scenario,
} from '../contract';
import { createHost } from '../engine/host';
import type { Simulated } from './chain';
import {
  differs,
  followDifference,
  rowWords,
  whatChanges,
  whyOf,
  type Explain,
} from './difference';

/** `npm test` writes the data first. */
const host = createHost(
  async path => JSON.parse(await readFile(`public/data/${path}`, 'utf8')) as unknown,
);

function asking(where: string, policy: PolicyId, id: MetricId): Simulated {
  const empty = emptyScenario(where, 2027, 2036);
  const lost = Array<number>(yearCount(empty)).fill(0.02);
  const groups = Object.fromEntries(
    GROUP_IDS.map(group => [group, { ...empty.groups[group], lost }]),
  ) as unknown as Scenario['groups'];
  return {
    kind: 'simulated',
    scenario: { ...empty, groups, policy },
    month: 100,
    figure: { of: 'metric', id },
  };
}

test('an answer is explained by the causes that differ, not by the losses that are the same in both runs', async () => {
  const [work, ...behind] = await followDifference(
    host.explain,
    asking('IND', 'benefits', 'employed'),
  );
  expect(work!.own).toBeLessThan(work!.other);
  expect(work!.rows.map(({ name }) => name)).not.toContain('Jobs lost to the shock');
  const [first] = work!.rows;
  const sum = work!.rows.reduce((all, { own, other }) => all + own - other, 0);
  expect(sum / (work!.own - work!.other)).toBeCloseTo(1, 1);
  expect(Math.sign(first!.own - first!.other)).toBe(-1);
  expect(work!.same?.name).toBe('Jobs lost to the shock');
  expect(whyOf('benefits', work!)).toMatch(/fall back on it/);
  expect(whyOf('training', { ...work!, figure: { of: 'metric', id: 'badLoans' } })).toBeUndefined();
  for (const { own, other } of behind) {
    expect(own).not.toBe(other);
  }
}, 60_000);

test('the cost of an answer says what the money changes', async () => {
  const { cost, numbers } = await whatChanges(
    host.explain,
    asking('DEU', 'benefits', 'policyCost'),
  );
  expect(cost).toBeGreaterThan(1e9);
  const without = numbers.find(({ figure }) => figure.id === 'noIncome')!;
  expect(without.own).toBeLessThan(without.other);
}, 60_000);

test('a row says in words which way it goes', () => {
  const words = (own: number, other: number) => rowWords({ name: '', own, other }, String);
  expect(words(-103, -119)).toBe('takes away 103 instead of 119');
  expect(words(31, 34)).toBe('adds 31 instead of 34');
  expect(words(107, -16)).toBe('adds 107 instead of taking away 16');
  expect(words(-16, 107)).toBe('takes away 16 instead of adding 107');
  expect(words(0, -5)).toBe('takes away nothing instead of 5');
  expect(words(5, 0)).toBe('adds 5 instead of nothing');
});

test('a gap that nobody can see is no difference, and has no empty line', async () => {
  const [gap, ...behind] = await followDifference(host.explain, {
    ...asking('DEU', 'training', 'gdp'),
    figure: { of: 'gap', id: 'fifths' },
  });
  expect(gap!.rows).toEqual([]);
  expect(differs(gap!)).toBe(false);
  expect(behind).toEqual([]);
}, 60_000);

/** A number that stood at 100, with one cause. */
const told = (value: number, amount: number, cause: Pick<Cause, 'from' | 'moves'>) =>
  ({
    title: '',
    unit: 'people',
    value,
    steps: [{ value: 100 }],
    causes: [{ cause: { id: 'a', ...cause }, name: 'A cause', amount, share: 1 }],
  }) as unknown as Explanation;

test('a number that hardly differs is not named as the reason for a large difference', async () => {
  const follow = (gdpWith: number) => {
    const explain = (({ scenario, figure }: Simulated) => {
      const has = scenario.policy !== undefined;
      return Promise.resolve(
        figure.id === 'consumption'
          ? told(has ? 90 : 60, has ? -10 : -40, { from: 'gdp', moves: 'same' })
          : told(has ? gdpWith : 60, has ? gdpWith - 100 : -40, {}),
      );
    }) as Explain;
    return followDifference(explain, asking('DEU', 'benefits', 'consumption'));
  };
  expect(await follow(61)).toHaveLength(1);
  expect(await follow(85)).toHaveLength(2);
  expect(await follow(50)).toHaveLength(1);
});

import { describe, expect, it } from 'vitest';
import {
  emptyScenario,
  GROUP_IDS,
  nodeIndex,
  presetYears,
  yearCount,
  type Run,
} from '../../contract';
import { EXAMPLE_EFFECTS, exampleCountry } from '../example';
import { TAXONOMY } from '../taxonomy';
import { simulate } from './run';

function runOf(
  lost: number,
  facts: Readonly<Record<string, number>> = {},
  effects = EXAMPLE_EFFECTS,
): Run {
  const quiet = emptyScenario('USA', 2027, 2036);
  const shock = {
    lost: presetYears('steady', quiet, 2027, 2031, lost),
    created: presetYears('steady', quiet, 2027, 2036, 0),
    pay: Array<number>(yearCount(quiet)).fill(0.6),
  };
  const scenario = {
    ...quiet,
    outputKept: 0.7,
    groups: { ...quiet.groups, ...Object.fromEntries(GROUP_IDS.map(id => [id, shock])) },
  };
  return simulate(exampleCountry('USA', facts), scenario, effects, TAXONOMY);
}

const cause = (run: Run, id: string): Float64Array =>
  run.metrics.welfareCost.causes.find(one => one.id === id)!.values;
/** Everyone who came to be too ill to work, over the whole run. */
const becameIll = (run: Run): number => {
  const ill = nodeIndex('ill');
  return run.flows
    .filter(({ to, from }) => to === ill && from !== ill)
    .reduce((sum, { people }) => sum + people.reduce((a, b) => a + b, 0), 0);
};

describe('who leaves work for good after a layoff', () => {
  it('gets a pension or a disability benefit only after a shock', () => {
    const quiet = runOf(0);
    expect(cause(quiet, 'pensions').every(value => value === 0)).toBe(true);
    expect(cause(quiet, 'disability').every(value => value === 0)).toBe(true);
    const shocked = runOf(0.03);
    expect(cause(shocked, 'pensions').at(-1)).toBeGreaterThan(0);
    expect(cause(shocked, 'disability').at(-1)).toBeGreaterThan(0);
  });

  it('pays the disabled nothing at the low end of our assumption', () => {
    const none = EXAMPLE_EFFECTS.map(one =>
      one.id === 'disability_pay_share' ? { ...one, default: 0 } : one,
    );
    expect(cause(runOf(0.03, {}, none), 'disability').every(value => value === 0)).toBe(true);
  });

  it('pays no pension where nobody above the pension age gets one', () => {
    const run = runOf(0.03, { pension_coverage: 0 });
    expect(cause(run, 'pensions').every(value => value === 0)).toBe(true);
  });

  it('counts nobody as too ill twice: those who leave as disabled come out of the illness due', () => {
    // A small share, so that the illness that losing a job brings is more than it in the end.
    const without = becameIll(runOf(0.03, { early_exit_disabled_share: 0 }));
    const some = becameIll(runOf(0.03, { early_exit_disabled_share: 0.002 }));
    expect(without).toBeGreaterThan(0);
    expect(Math.abs(some - without) / without).toBeLessThan(0.01);
  });

  it('stops the extra pension at the usual pension age, and someone looks for work in the place', () => {
    const soon = runOf(0.03, { early_exit_retire_years: 1 });
    const late = runOf(0.03, { early_exit_retire_years: 30 });
    const pensions = (run: Run) => cause(run, 'pensions');
    // The layoffs end after five years; a year later most of those who retired early have reached the pension age.
    expect(pensions(soon).at(-1)!).toBeLessThan(0.05 * Math.max(...pensions(soon)));
    expect(pensions(late).at(-1)!).toBeGreaterThan(0.5 * Math.max(...pensions(late)));
    const left = (run: Run) => run.people[nodeIndex('leftWorkforce')]!.at(-1)!;
    expect(left(soon)).toBeLessThan(left(late));
  });

  it('keeps those who left as disabled out of work, while others get well again', () => {
    const run = runOf(0.03, { early_exit_disabled_share: 0.2 });
    const ill = run.people[nodeIndex('ill')]!;
    // Every month at least as many as left as disabled are still there.
    const most = Math.max(...ill);
    expect(ill.at(-1)).toBeGreaterThan(0.5 * most);
  });
});

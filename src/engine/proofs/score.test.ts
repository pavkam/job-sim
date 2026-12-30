/** The score itself, on made-up crises whose answer is known. The rules: docs/model/bench/score.md. */
import { describe, expect, it } from 'vitest';
import { against, AS_JOBS, directionsOf, heldOf, missOf, NOTHING, type Scored } from './score';

/** Seven crises with two figures each. The model says `part` of what really happened. */
const made = (part: number): Scored[] =>
  Array.from({ length: 7 }, (_, k) => k + 1).flatMap(k =>
    (['gdp', 'gini'] as const).map((id): Scored => ({
      crisis: `c${k}`,
      id,
      fitted: false,
      real: id === 'gdp' ? -0.01 * k : 0.002 * k,
      model: part * (id === 'gdp' ? -0.01 * k : 0.002 * k),
      kept: 0,
      asJobs: id === 'gdp' ? -0.005 * k : 0,
      apart: 0.001,
    })),
  );
const model = (row: Scored): number => row.model;

describe('the score of the crises', () => {
  it('gives a perfect model no miss, and nothing changes a miss of 1', () => {
    expect(missOf(made(1), model)).toBe(0);
    expect(missOf(made(1), NOTHING)).toBeCloseTo(1, 12);
    expect(directionsOf(made(1), model)).toEqual({ right: 14, of: 14 });
    expect(against(made(1), NOTHING).better).toBe(true);
    expect(against(made(1), AS_JOBS).better).toBe(true);
  });

  it('weighs a small kind of figure as a large one', () => {
    // Half of GDP and none of inequality is a quarter of the way to nothing at all, whatever their units.
    expect(missOf(made(1), AS_JOBS)).toBeCloseTo(0.75, 12);
  });

  it('gives no credit for the wrong direction, for standing still or for twice too much', () => {
    expect(directionsOf(made(-1), model).right).toBe(0);
    expect(directionsOf(made(0.001), model).right).toBe(0);
    expect(against(made(-0.1), NOTHING).better).toBe(false);
    expect(against(made(2), NOTHING).better).toBe(false);
  });

  it('leaves out directions that the sources themselves do not know', () => {
    const unsure = made(1).map(row => ({ ...row, apart: 0.0045 }));
    // Inequality moved by 0.002 to 0.014: the first two are smaller than the difference between the sources.
    expect(directionsOf(unsure, model).of).toBe(12);
  });

  it('calls nothing better that one crisis carries', () => {
    const one = made(0).map(row => (row.crisis === 'c7' ? { ...row, model: row.real } : row));
    const { difference, better } = against(one, NOTHING);
    expect(difference).toBeLessThan(0);
    expect(better).toBe(false);
  });

  it('holds a range to its word, and a wide one gains nothing', () => {
    const rows = made(1);
    const around = (wide: number) => (row: Scored) =>
      Array.from({ length: 200 }, (_, k) => row.real + wide * (k / 199 - 0.5));
    const [narrow, wide] = [heldOf(rows, around(0.001)), heldOf(rows, around(1))];
    expect([narrow.held, wide.held]).toEqual([14, 14]);
    expect(wide.score).toBeGreaterThan(narrow.score);
    const off = heldOf(rows, row => around(0.001)(row).map(value => value + 0.05));
    expect(off.held).toBe(0);
    expect(off.score).toBeGreaterThan(wide.score);
  });
});

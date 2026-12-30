/**
 * Ties between effects in the ranges: each effect keeps its own spread, the group moves together as much as its loadings say,
 * and nothing changes for an effect in no group. Equations and their marks: docs/model/equations.md, section "Ranges".
 */
import { describe, expect, it } from 'vitest';
import { positionsOf, strengthAt } from '../range';
import { normalCdf, normalQuantile, tiePositions, type Tie } from '../ties';

const COUNT = 2000;
const own = (effects: readonly string[]) =>
  new Map(effects.map(id => [id, positionsOf('USA', id, COUNT)]));
const TIE: Tie = {
  id: 'crisis',
  members: [
    { effect: 'a', direction: 1, loading: 0.8 },
    { effect: 'b', direction: 1, loading: 0.6 },
    { effect: 'c', direction: -1, loading: 0.5 },
  ],
};

/** Pearson correlation of the normal scores, the copula's own measure. */
function correlation(x: Float64Array, y: Float64Array): number {
  const [a, b] = [x.map(normalQuantile), y.map(normalQuantile)];
  const mean = (v: Float64Array) => v.reduce((s, z) => s + z, 0) / v.length;
  const [ma, mb] = [mean(a), mean(b)];
  let [sab, saa, sbb] = [0, 0, 0];
  for (let k = 0; k < a.length; k++) {
    sab += (a[k]! - ma) * (b[k]! - mb);
    saa += (a[k]! - ma) ** 2;
    sbb += (b[k]! - mb) ** 2;
  }
  return sab / Math.sqrt(saa * sbb);
}

/** Kolmogorov-Smirnov distance of positions from the uniform distribution. */
function fromUniform(values: Float64Array): number {
  const sorted = Float64Array.from(values).sort();
  return sorted.reduce(
    (worst, value, k) =>
      Math.max(
        worst,
        Math.abs(value - k / sorted.length),
        Math.abs(value - (k + 1) / sorted.length),
      ),
    0,
  );
}

describe('ties between effects', () => {
  // The normal distribution and its inverse agree, so a loading of 0 or no tie leaves a position where it was.
  it('T0 the normal quantile inverts the normal distribution', () => {
    for (const p of [1e-9, 0.001, 0.02425, 0.3, 0.5, 0.77, 0.97575, 0.999999]) {
      expect(Math.abs(normalCdf(normalQuantile(p)) - p)).toBeLessThanOrEqual(1e-14 + 1e-12 * p);
    }
  });

  // Theory: an effect in no group draws as before, to the bit (T1).
  it('T1 an effect in no group, or with loading 0, draws as without ties', () => {
    const positions = own(['a', 'b', 'c', 'free']);
    const tied = tiePositions(
      'USA',
      positions,
      [{ ...TIE, members: [...TIE.members, { effect: 'zero', direction: 1, loading: 0 }] }],
      COUNT,
    );
    expect(tied.get('free')).toBe(positions.get('free'));
    expect(tiePositions('USA', positions, [], COUNT)).toEqual(positions);
  });

  // Theory: in a one-factor Gaussian copula each latent d l z + sqrt(1 - l^2) e is standard normal, so its position is uniform
  // and the effect keeps its own low, best guess and high: the same distribution of strengths as alone (T2).
  it('T2 each tied effect keeps its own spread', () => {
    const tied = tiePositions('USA', own(['a', 'b', 'c']), [TIE], COUNT);
    const range = { low: -0.2, default: -0.1, high: -0.07 };
    for (const id of ['a', 'b', 'c']) {
      const positions = tied.get(id)!;
      expect(fromUniform(positions), id).toBeLessThanOrEqual(1.63 / Math.sqrt(COUNT));
      const strengths = [...positions].map(p => strengthAt(range, p));
      const alone = [...positionsOf('USA', id, COUNT)].map(p => strengthAt(range, p));
      const mean = (v: number[]) => v.reduce((s, z) => s + z, 0) / v.length;
      expect(Math.abs(mean(strengths) - mean(alone)), id).toBeLessThanOrEqual(0.003);
      expect(Math.min(...strengths)).toBeGreaterThanOrEqual(range.low);
      expect(Math.max(...strengths)).toBeLessThanOrEqual(range.high);
    }
  });

  // Theory: two members correlate by l_i l_j d_i d_j in their normal scores, and an effect is untouched by another group (T3).
  it('T3 members move together as their loadings say, and with nothing else', () => {
    const tied = tiePositions('USA', own(['a', 'b', 'c', 'free']), [TIE], COUNT);
    const pairs: [string, string, number][] = [
      ['a', 'b', 0.8 * 0.6],
      ['a', 'c', -0.8 * 0.5],
      ['b', 'c', -0.6 * 0.5],
      ['a', 'free', 0],
    ];
    for (const [x, y, expected] of pairs) {
      expect(
        Math.abs(correlation(tied.get(x)!, tied.get(y)!) - expected),
        `${x} ${y}`,
      ).toBeLessThanOrEqual(3 / Math.sqrt(COUNT));
    }
  });

  // Theory: the draws come from seeds of the country and the names, so the same input gives the same draws (T4).
  it('T4 the same country and ties give the same draws, another country others', () => {
    const first = tiePositions('USA', own(['a', 'b', 'c']), [TIE], COUNT);
    expect(tiePositions('USA', own(['a', 'b', 'c']), [TIE], COUNT)).toEqual(first);
    const elsewhere = tiePositions(
      'DEU',
      new Map(['a', 'b', 'c'].map(id => [id, positionsOf('DEU', id, COUNT)])),
      [TIE],
      COUNT,
    );
    expect(elsewhere.get('a')).not.toEqual(first.get('a'));
  });

  it('T5 refuses an effect in two groups and a loading outside 0 to 1', () => {
    const positions = own(['a', 'b']);
    expect(() =>
      tiePositions(
        'USA',
        positions,
        [TIE, { id: 'other', members: [{ effect: 'a', direction: 1, loading: 0.3 }] }],
        COUNT,
      ),
    ).toThrow();
    expect(() =>
      tiePositions(
        'USA',
        positions,
        [{ id: 'x', members: [{ effect: 'a', direction: 1, loading: 1.2 }] }],
        COUNT,
      ),
    ).toThrow();
  });
});

/**
 * Effects that are likely wrong together, because they were measured in the same crises or work through the same channel,
 * are drawn together in a range: a one-factor Gaussian copula. Each effect keeps its own spread over its own low, best guess
 * and high; only which draws are high together changes. How strongly they move together is a judgement, see model/effects.
 */
import { hash, random } from './random';

/** A group of effects that share part of their uncertainty. */
export interface Tie {
  readonly id: string;
  /**
   * direction: +1 where the effect moves towards its high when the group's common cause is up, -1 towards its low. loading: how
   * much of it follows the common cause, 0 to 1, so that two members correlate by loading_i loading_j direction_i direction_j.
   */
  readonly members: readonly {
    readonly effect: string;
    readonly direction: 1 | -1;
    readonly loading: number;
  }[];
}

/** The standard normal distribution function, to about 1e-15 (by the complementary error function, W. J. Cody's form). */
export function normalCdf(x: number): number {
  return 0.5 * erfc(-x / Math.SQRT2);
}

function erfc(x: number): number {
  // Continued fraction for large |x| and series for small, both to double precision.
  const z = Math.abs(x);
  let result: number;
  if (z < 2) {
    // erf by its Taylor series.
    let term = z;
    let sum = z;
    for (let n = 1; n < 60; n++) {
      term *= (-z * z) / n;
      sum += term / (2 * n + 1);
    }
    result = 1 - (2 / Math.sqrt(Math.PI)) * sum;
  } else {
    // Lentz's continued fraction for erfc.
    let f = z;
    let c = z;
    let d = 0;
    for (let n = 1; n < 200; n++) {
      const a = n / 2;
      d = z + a * d;
      d = d === 0 ? 1e-300 : 1 / d;
      c = z + a / c;
      const delta = c * d;
      f *= delta;
      if (Math.abs(delta - 1) < 1e-16) {
        break;
      }
    }
    result = Math.exp(-z * z) / (f * Math.sqrt(Math.PI));
  }
  return x < 0 ? 2 - result : result;
}

/** The inverse of normalCdf, for 0 < p < 1: Acklam's rational start, then two Newton steps on normalCdf. */
export function normalQuantile(p: number): number {
  const a = [
    -39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716,
    2.506628277459239,
  ];
  const b = [
    -54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972,
    -13.28068155288572,
  ];
  const c = [
    -0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734,
    4.374664141464968, 2.938163982698783,
  ];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const low = 0.02425;
  let x: number;
  if (p < low) {
    const q = Math.sqrt(-2 * Math.log(p));
    x =
      (((((c[0]! * q + c[1]!) * q + c[2]!) * q + c[3]!) * q + c[4]!) * q + c[5]!) /
      ((((d[0]! * q + d[1]!) * q + d[2]!) * q + d[3]!) * q + 1);
  } else if (p <= 1 - low) {
    const q = p - 0.5;
    const r = q * q;
    x =
      ((((((a[0]! * r + a[1]!) * r + a[2]!) * r + a[3]!) * r + a[4]!) * r + a[5]!) * q) /
      (((((b[0]! * r + b[1]!) * r + b[2]!) * r + b[3]!) * r + b[4]!) * r + 1);
  } else {
    const q = Math.sqrt(-2 * Math.log(1 - p));
    x =
      -(((((c[0]! * q + c[1]!) * q + c[2]!) * q + c[3]!) * q + c[4]!) * q + c[5]!) /
      ((((d[0]! * q + d[1]!) * q + d[2]!) * q + d[3]!) * q + 1);
  }
  for (let step = 0; step < 2; step++) {
    const density = Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI);
    x -= (normalCdf(x) - p) / density;
  }
  return x;
}

/** The shared draws of a group: evenly spread over 0 to 1 in a seeded order, as each effect's own. */
export function factorOf(iso3: string, tie: string, count: number): Float64Array {
  const next = random(hash(`${iso3} tie ${tie}`));
  const positions = Float64Array.from({ length: count }, (_, k) => (k + next()) / count);
  for (let k = count - 1; k > 0; k--) {
    const other = Math.floor(next() * (k + 1));
    [positions[k], positions[other]] = [positions[other]!, positions[k]!];
  }
  return positions;
}

/**
 * The positions of the tied effects, from their own (untied) positions and their group's:
 * p = Phi(d l z + sqrt(1 - l^2) e), with z and e the normal quantiles of the group's and the effect's own position, d its
 * direction and l its loading. Effects in no group keep their positions as they are, to the bit. An effect in two groups is an
 * error.
 */
export function tiePositions(
  iso3: string,
  own: ReadonlyMap<string, Float64Array>,
  ties: readonly Tie[],
  count: number,
): Map<string, Float64Array> {
  const tied = new Map(own);
  const seen = new Set<string>();
  for (const { id, members } of ties) {
    const factor = factorOf(iso3, id, count).map(normalQuantile);
    for (const { effect, direction, loading } of members) {
      if (!(loading >= 0 && loading <= 1)) {
        throw new Error(
          `The effect ${effect} in the tie ${id} needs a loading between 0 and 1, not ${loading}`,
        );
      }
      if (seen.has(effect)) {
        throw new Error(`The effect ${effect} is in two ties`);
      }
      seen.add(effect);
      const positions = own.get(effect);
      if (positions === undefined || loading === 0) {
        continue;
      }
      tied.set(
        effect,
        positions.map((position, k) => {
          const mixed =
            direction * loading * factor[k]! +
            Math.sqrt(1 - loading * loading) * normalQuantile(position);
          return Math.min(1 - 1e-12, Math.max(1e-12, normalCdf(mixed)));
        }),
      );
    }
  }
  return tied;
}

/** One row of model/effects/ties.ts: an effect's place in a group, with the reason the two are likely wrong together. */
export interface PackedTie {
  readonly tie: string;
  readonly effect: string;
  readonly direction: 1 | -1;
  readonly loading: number;
  readonly low: number;
  readonly high: number;
  readonly basis: string;
  readonly reason: string;
  readonly sources: readonly string[];
}

/** The groups of the rows, one member for each effect. Rows of one effect for several income bands must agree. */
export function tiesFrom(rows: readonly PackedTie[]): Tie[] {
  const groups = new Map<string, Map<string, Tie['members'][number]>>();
  const where = new Map<string, string>();
  for (const { tie, effect, direction, loading } of rows) {
    const other = where.get(effect);
    if (other !== undefined && other !== tie) {
      throw new Error(`The effect ${effect} is in the ties ${other} and ${tie}`);
    }
    where.set(effect, tie);
    const members = groups.get(tie) ?? new Map<string, Tie['members'][number]>();
    groups.set(tie, members);
    const before = members.get(effect);
    if (before !== undefined && (before.direction !== direction || before.loading !== loading)) {
      throw new Error(`The rows of ${effect} in the tie ${tie} differ`);
    }
    members.set(effect, { effect, direction, loading });
  }
  return [...groups].map(([id, members]) => ({ id, members: [...members.values()] }));
}

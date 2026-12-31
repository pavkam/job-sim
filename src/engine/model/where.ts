/**
 * Where a falling `of` is `aim`, between `low` and `high`: along a line through both ends, and where the same end stays put twice it counts
 * half (the Illinois rule). In a dozen steps instead of sixty. `near`: how close is close enough, a part of the answer.
 */
export function where(
  of: (x: number) => number,
  aim: number,
  low: number,
  high: number,
  near = 1e-14,
): number {
  let [atLow, atHigh] = [of(low) - aim, of(high) - aim];
  let stayedPut = 0;
  for (let i = 0; i < 100 && high - low > near * high && atLow > atHigh; i++) {
    const x = Number.isFinite(atLow)
      ? (low * atHigh - high * atLow) / (atHigh - atLow)
      : (low + high) / 2;
    if (x <= low || x >= high) {
      return x <= low ? low : high;
    }
    const at = of(x) - aim;
    if (at === 0) {
      return x;
    }
    if (at > 0) {
      [low, atLow, atHigh] = [x, at, stayedPut > 0 ? atHigh / 2 : atHigh];
      stayedPut = 1;
    } else {
      [high, atHigh, atLow] = [x, at, stayedPut < 0 ? atLow / 2 : atLow];
      stayedPut = -1;
    }
  }
  return high;
}

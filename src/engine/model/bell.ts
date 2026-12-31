/**
 * The bell curve of width 1: which part of all lies below a line. Exact, and from a table for what is asked for thousands of times in a run.
 */

/** Points of the table for each width, and how many widths it reaches. Beyond them nobody is left. */
const FINE = 128;
const WIDE = 8;

/** The part of a bell curve of width 1 that lies below x. */
export function bellBelow(x: number): number {
  if (Math.abs(x) > WIDE) {
    return x > 0 ? 1 : 0;
  }
  let [term, area] = [x, x];
  for (let n = 1; Math.abs(term) > 1e-17 * Math.abs(area); n++) {
    term *= (x * x) / (2 * n + 1);
    area += term;
  }
  return 0.5 + (area * Math.exp((-x * x) / 2)) / Math.sqrt(2 * Math.PI);
}
const BELOW_AT = Float64Array.from({ length: 2 * WIDE * FINE + 1 }, (_, i) =>
  bellBelow(i / FINE - WIDE),
);
const HEIGHT_AT = BELOW_AT.map(
  (_, i) => Math.exp(-((i / FINE - WIDE) ** 2) / 2) / Math.sqrt(2 * Math.PI),
);
/** The area under `bellBelow` up to each point: x times it, and the height of the bell. */
const AREA_AT = BELOW_AT.map((below, i) => {
  const x = i / FINE - WIDE;
  return x * below + Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI);
});
/** `bellBelow` from the table, by the curve that has the right height and slope at two points. Right to eleven digits. */
export function belowAt(x: number): number {
  if (!(x > -WIDE) || x >= WIDE) {
    return x > 0 ? 1 : 0;
  }
  const at = (x + WIDE) * FINE;
  const i = Math.min(Math.floor(at), 2 * WIDE * FINE - 1);
  const t = at - i;
  const s = 1 - t;
  return (
    s * s * (1 + 2 * t) * BELOW_AT[i]! +
    t * t * (1 + 2 * s) * BELOW_AT[i + 1]! +
    (s * t * (s * HEIGHT_AT[i]! - t * HEIGHT_AT[i + 1]!)) / FINE
  );
}
/** The same, straight between two points. Only for steps towards an answer, never for the answer. */
export function belowNear(x: number): number {
  if (!(x > -WIDE)) {
    return 0;
  }
  if (x >= WIDE) {
    return 1;
  }
  const at = (x + WIDE) * FINE;
  const i = Math.min(Math.floor(at), 2 * WIDE * FINE - 1);
  return BELOW_AT[i]! + (at - i) * (BELOW_AT[i + 1]! - BELOW_AT[i]!);
}
/** The area under `bellBelow` up to x, between two points by the curve that has the right height and slope at both. */
export function areaBelow(x: number): number {
  if (!(x > -WIDE)) {
    return 0;
  }
  if (x >= WIDE) {
    return x;
  }
  const at = (x + WIDE) * FINE;
  const i = Math.min(Math.floor(at), 2 * WIDE * FINE - 1);
  const t = at - i;
  const s = 1 - t;
  return (
    s * s * (1 + 2 * t) * AREA_AT[i]! +
    t * t * (1 + 2 * s) * AREA_AT[i + 1]! +
    (s * t * (s * BELOW_AT[i]! - t * BELOW_AT[i + 1]!)) / FINE
  );
}

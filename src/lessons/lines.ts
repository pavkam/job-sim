/** Where things stand in the chart of a question. Pure arithmetic. */
import { MONTHS } from './questions';

export interface Frame {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
  /** The highest value. The lowest is as far below zero. */
  readonly scale: number;
}

export const xOf = ({ left, right }: Frame, month: number) =>
  left + ((right - left) * month) / MONTHS;

export const yOf = ({ top, bottom, scale }: Frame, value: number) =>
  (top + bottom) / 2 - (value / scale) * ((bottom - top) / 2);

/** The moment, in months, and the value under a point, never outside the chart. */
export function pointAt(frame: Frame, x: number, y: number) {
  const { left, right, top, bottom, scale } = frame;
  const month = ((x - left) / (right - left)) * MONTHS;
  const value = (((top + bottom) / 2 - y) / ((bottom - top) / 2)) * scale;
  return {
    month: Math.min(MONTHS, Math.max(0, month)),
    value: Math.min(scale, Math.max(-scale, value)),
  };
}

/** A line up to a month, which may lie between two. */
export function pathOf(frame: Frame, values: readonly number[], until: number = MONTHS): string {
  const whole = Math.floor(until);
  const points = values
    .slice(0, whole + 1)
    .map((value, month) => `${xOf(frame, month).toFixed(1)} ${yOf(frame, value).toFixed(1)}`);
  if (until > whole) {
    points.push(`${xOf(frame, until).toFixed(1)} ${yOf(frame, valueAt(values, until)).toFixed(1)}`);
  }
  return `M${points.join('L')}`;
}

/** The value at a moment between two months. */
export function valueAt(values: readonly number[], time: number): number {
  const month = Math.floor(time);
  const now = values[month]!;
  return now + ((values[month + 1] ?? now) - now) * (time - month);
}

/** The space between two lines. */
export function bandOf(frame: Frame, low: readonly number[], high: readonly number[]): string {
  const back = low.map((value, month) => `${xOf(frame, month)} ${yOf(frame, value)}`).toReversed();
  return `${pathOf(frame, high)}L${back.join('L')}Z`;
}

/** Heights of labels, at least `gap` apart and between two limits, as near to their own places as that allows. */
export function apart(
  places: readonly number[],
  gap: number,
  [least, most]: readonly [number, number],
): number[] {
  const order = places.map((_, k) => k).toSorted((a, b) => places[a]! - places[b]!);
  const found = [...places];
  let next = least;
  for (const k of order) {
    found[k] = Math.max(places[k]!, next);
    next = found[k] + gap;
  }
  let last = most;
  for (const k of order.toReversed()) {
    found[k] = Math.min(found[k]!, last);
    last = found[k] - gap;
  }
  return found;
}

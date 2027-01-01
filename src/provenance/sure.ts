/** How sure a number of a run is. It is about our assumptions, so it is never called a probability. */
import type { Ranges, SeriesRange, SimulatedFigure, Unit } from '../contract';
import { formatValue } from '../app/format';

/**
 * sure: always the same direction. narrow: weak and strong effects read the same. hardly: some runs hardly move.
 * open: not even the direction is sure. still: nothing has moved far in any run.
 */
export type Verdict = 'sure' | 'narrow' | 'hardly' | 'open' | 'still';

export interface Sure {
  readonly verdict: Verdict;
  readonly falls: boolean;
  /** "2% to 9% lower" */
  readonly words: string;
  /** The end nearer to no change, or the lower one if no change lies between them. Its direction is said only if it isn't that of the other. */
  readonly near: string;
  readonly far: string;
  readonly best: string;
  /** Places on the bar, from 0 to 1. No change is at the left, unless it lies between the ends. */
  readonly bar: { readonly none: number; readonly near: number; readonly best: number };
  /** What moves it most in this month, and how far it goes at the weak and at the strong end. */
  readonly drivers: readonly { readonly effect: string; readonly words: string }[];
}

export interface Place {
  readonly value: number;
  /** Without the shock. */
  readonly baseline: number;
  readonly unit: Unit;
  /** Said in points of 100, though it isn't a share. */
  readonly inPoints?: boolean;
  /** The entry of the series. */
  readonly month: number;
}

const bySize = (a: number, b: number) => Math.abs(a) - Math.abs(b);

/** The range of a number, where the engine works one out. The chance of unrest is a range already. */
export function rangeIn(ranges: Ranges, figure: SimulatedFigure): SeriesRange | undefined {
  switch (figure.of) {
    case 'metric':
      return figure.id === 'unrestChance' ? undefined : ranges.metrics[figure.id];
    case 'pay':
      return ranges.pay[figure.id];
    case 'earn':
      return figure.id === 'povertyLine' ? undefined : ranges.details?.[figure.id];
    case 'money':
      return ranges.details?.[figure.id];
    case 'gap':
      return ranges.fifthsRatio;
    default:
      return undefined;
  }
}

/** Whether `rangeIn` has one, before the ranges are there. */
export const hasRange = ({ of, id }: SimulatedFigure) =>
  (of === 'metric' && id !== 'unrestChance') ||
  of === 'pay' ||
  of === 'gap' ||
  of === 'money' ||
  (of === 'earn' && id !== 'povertyLine');

/** Changes against the line without the shock, in the measure that the headline of the sheet uses. */
function measureFor({ baseline, unit, inPoints = false }: Place) {
  const isShare = inPoints || unit === 'share' || unit === 'share_of_gdp';
  const isAmount = baseline === 0 && !isShare;
  const least = isAmount ? 0.5 : 0.05;
  const digits = (size: number) =>
    size.toLocaleString('en-US', { maximumFractionDigits: size < 10 ? 1 : 0 });
  const number = (change: number) => {
    const size = Math.abs(change);
    return isAmount ? formatValue(size, unit) : `${digits(size)}${isShare ? '' : '%'}`;
  };
  const way = (change: number, text: string) => {
    const points = isShare
      ? ` ${inPoints ? '' : 'percentage '}point${text === '1' ? '' : 's'}`
      : '';
    const [up, down] = isAmount ? ['more', 'less'] : ['higher', 'lower'];
    return `${text}${points} ${change > 0 ? up : down}`;
  };
  const signOf = (change: number) => (Math.abs(change) < least ? 0 : Math.sign(change));
  const say = (change: number) =>
    signOf(change) === 0 ? 'almost no change' : way(change, number(change));

  return {
    changeOf: (value: number) =>
      isAmount ? value : ((value - baseline) / (isShare ? 1 : Math.abs(baseline))) * 100,
    signOf,
    number,
    say,
    between: (one: number, other: number): { words: string; verdict: Verdict } => {
      const [near, far] = bySize(one, other) <= 0 ? [one, other] : [other, one];
      if (signOf(far) === 0) {
        return { words: 'almost the same', verdict: 'still' };
      }
      if (signOf(near) === 0) {
        return { words: `up to ${say(far)}`, verdict: 'hardly' };
      }
      if (signOf(near) !== signOf(far)) {
        const [low, high] = [Math.min(one, other), Math.max(one, other)];
        return { words: `anything from ${say(low)} to ${say(high)}`, verdict: 'open' };
      }
      return number(near) === number(far)
        ? { words: `about ${say(far)}`, verdict: 'narrow' }
        : { words: `${number(near)} to ${say(far)}`, verdict: 'sure' };
    },
  };
}

export function sureOf(range: SeriesRange, place: Place): Sure {
  const { changeOf, number, say, between } = measureFor(place);
  const at = (series: Float32Array) => changeOf(series[place.month]!);
  const [low, high, best] = [at(range.low), at(range.high), changeOf(place.value)];
  const { words, verdict } = between(low, high);
  const isOpen = verdict === 'open';
  const [near, far] = isOpen || bySize(low, high) <= 0 ? [low, high] : [high, low];
  const start = isOpen ? low : 0;
  const placeOf = (change: number) =>
    far === start ? 0 : Math.min(1, Math.max(0, (change - start) / (far - start)));
  const drivers = range.drivers
    .map(({ effect, atLow, atHigh }) => {
      const [weak, strong] = [at(atLow), at(atHigh)];
      return { effect, spread: Math.abs(strong - weak), ...between(weak, strong) };
    })
    .filter(driver => driver.verdict !== 'still' && driver.verdict !== 'narrow')
    .sort((a, b) => b.spread - a.spread);
  return {
    verdict,
    falls: best < 0,
    words,
    // Both ends share their last words: "from 2%", "to 9% lower".
    near: verdict === 'sure' ? number(near) : say(near),
    far: say(far),
    best: say(best),
    bar: { none: placeOf(0), near: placeOf(near), best: placeOf(best) },
    drivers: drivers.map(driver => ({ effect: driver.effect, words: driver.words })),
  };
}

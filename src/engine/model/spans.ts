/**
 * What the studies behind single effects saw of their inputs, from model/effects/spans.ts: unemployment between 3.4% and
 * 10.8%, say. A run that takes an input further outside than it was at the start leaves what the study measured.
 */
import { spans as FOUND } from '../../../model/effects/spans';
import type { StudySpan } from '../../../model/kit/effect';
import type { BeyondStudy, Run } from '../../contract';

export type Span = Pick<StudySpan, 'effect' | 'input' | 'low' | 'high' | 'note'>;

type Pieces = Pick<Run, 'metrics'>;

const yearly =
  ({ values }: { readonly values: Float64Array }) =>
  (m: number) => {
    const before = values[Math.max(0, m - 12)]!;
    return before !== 0 ? values[m]! / before - 1 : 0;
  };

/** The inputs a run has a series for, by month. Others are not checked, and docs/MODEL.md says which. */
export const INPUTS: Readonly<Record<string, (run: Pieces) => (m: number) => number>> = {
  unemployment_rate:
    ({ metrics }) =>
    m =>
      metrics.unemploymentRate.values[m]!,
  unemployment_change_12m:
    ({ metrics }) =>
    m => {
      const { values } = metrics.unemploymentRate;
      return values[m]! - values[Math.max(0, m - 12)]!;
    },
  unemployment_rise:
    ({ metrics }) =>
    m =>
      metrics.unemploymentRate.values[m]! - metrics.unemploymentRate.baseline,
  unemployment_worry:
    ({ metrics }) =>
    m =>
      metrics.worry.values[m]!,
  profit_change: ({ metrics }) => yearly(metrics.profits),
  gdp_change: ({ metrics }) => yearly(metrics.gdp),
};

/** Inputs with a span that no run has a series for yet, and why. */
export const NOT_READ: Readonly<Record<string, string>> = {
  output_change:
    'The rows do not say over how long: one year for jobs_per_output_first_year, five for the others. Named output_change_12m and output_change_60m, they can be read by kind of business.',
  inflation:
    "A run's prices are against the same country without the shock, not the yearly inflation that the study saw.",
  benefit_replacement: 'No span is stated.',
};

/** Those whose study says how far its input went. */
export const SPANS: readonly Span[] = FOUND.filter(
  ({ low, high }) => low !== undefined || high !== undefined,
);

/** How far a value lies outside a span, 0 inside it. */
const outside = ({ low, high }: Span, value: number): number =>
  Math.max(0, low === undefined ? 0 : low - value, high === undefined ? 0 : value - high);

/** Each effect whose input the run takes further outside its span than at the start, from the first month it does. */
export function beyondSpans(run: Pieces, spans: readonly Span[] = SPANS): BeyondStudy[] {
  const entries = run.metrics.employed.values.length;
  return spans
    .flatMap(span => {
      const series = INPUTS[span.input]?.(run);
      if (series === undefined) {
        return [];
      }
      const atStart = outside(span, series(0));
      for (let m = 1; m < entries; m++) {
        const value = series(m);
        // A hair past the start is rounding, not a move.
        if (outside(span, value) > atStart + 1e-9) {
          const limit = span.low !== undefined && value < span.low ? span.low : span.high!;
          return [
            {
              from: m,
              value,
              limit,
              measuredIn: span.note,
              effect: span.effect,
              input: span.input,
              ...(span.low !== undefined && { low: span.low }),
              ...(span.high !== undefined && { high: span.high }),
            },
          ];
        }
      }
      return [];
    })
    .sort((a, b) => a.from - b.from);
}

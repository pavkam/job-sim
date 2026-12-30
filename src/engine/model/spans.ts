/**
 * What the studies behind single effects saw of their inputs, read from data/spans when the engine is built: unemployment between
 * 3.4% and 10.8%, say. A run that takes an input further outside than it was at the start leaves what the study measured.
 */
import labourSpendingCsv from '../../../data/spans/labour_spending.csv?raw';
import labourWorryCsv from '../../../data/spans/labour_worry.csv?raw';
import literatureCsv from '../../../data/spans/literature.csv?raw';
import type { BeyondStudy, Run } from '../../contract';
import { parseCsv } from '../csv';

/** Every file in data/spans, by name. A test holds that none is left out. */
export const SPAN_FILES: Readonly<Record<string, string>> = {
  'labour_spending.csv': labourSpendingCsv,
  'labour_worry.csv': labourWorryCsv,
  'literature.csv': literatureCsv,
};

export interface Span {
  readonly effect: string;
  readonly input: string;
  readonly low?: number;
  readonly high?: number;
  /** Where the study saw it, in the words of data/spans. */
  readonly note: string;
}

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

export function spansOf(files: readonly string[]): Span[] {
  return files.flatMap(text =>
    parseCsv(text).flatMap(({ effect_id = '', input = '', low = '', high = '', note = '' }) =>
      low === '' && high === ''
        ? []
        : [
            {
              effect: effect_id,
              input,
              ...(low !== '' && { low: Number(low) }),
              ...(high !== '' && { high: Number(high) }),
              note,
            },
          ],
    ),
  );
}

export const SPANS: readonly Span[] = spansOf(Object.values(SPAN_FILES));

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

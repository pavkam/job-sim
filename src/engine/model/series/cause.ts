import type { IndicatorId, MetricId } from '../../../contract';

export interface CauseInfo {
  readonly id: string;
  /** What happens when it pushes the series up, and when it pushes it down. */
  readonly up: string;
  readonly down: string;
  /** It only ever pushes one way, so both are the same words. */
  readonly only?: true;
  readonly from?: MetricId;
  /** Whether it pushes the same way as the series it comes from has moved. Absent where that may differ. */
  readonly moves?: 'same' | 'opposite';
  readonly effects?: readonly string[];
}

export type Causes = Readonly<Partial<Record<MetricId, readonly CauseInfo[]>>>;
/** The facts that a series starts from. */
export type Facts = Readonly<Partial<Record<MetricId, readonly IndicatorId[]>>>;

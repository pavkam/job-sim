/** Numbers beyond all experience. The model still counts them, but nobody ever measured such a run, so they are said roughly. */
import { formatMoney } from '../app/format';
import type { MetricId, Run } from '../contract';
import { beyondJobsFrom } from './beyond';

/**
 * Since which month this number is only a rough one, or undefined while it isn't. Benefits end after a while, so with more jobs
 * missing than in any real crisis the rule of the model says less and less about what a state would pay.
 */
export function roughFrom(run: Run, id: MetricId, entry: number): number | undefined {
  const from = id === 'welfareCost' ? beyondJobsFrom(run) : undefined;
  return from !== undefined && entry >= from ? from : undefined;
}

/** "about $2.4 trillion": two digits. */
export const roughMoney = (value: number): string =>
  `about ${formatMoney(Number(value.toPrecision(2)))}`;

/** "about 20% higher": one digit below 10%, then in steps of 5. From twice as much on "about 2.2 times as much". */
export function roughChange(value: number, baseline: number): string {
  const ratio = value / baseline;
  const percent = Math.abs(ratio - 1) * 100;
  if (!Number.isFinite(ratio) || percent < 0.5) {
    return 'about as before';
  }
  if (ratio >= 1.975) {
    return `about ${Number(ratio.toPrecision(2))} times as much`;
  }
  // What is almost all gone isn't all gone.
  const step = percent < 9.5 || (ratio < 1 && percent > 95) ? 1 : 5;
  return `about ${Math.round(percent / step) * step}% ${ratio < 1 ? 'lower' : 'higher'}`;
}

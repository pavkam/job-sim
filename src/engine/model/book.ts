import { METRIC_IDS, type Cause, type MetricId, type Series } from '../../contract';
import { CAUSES, type Amounts, type CauseInfo } from './causes';

/** Keeps every series with its causes. Whatever is written, the causes add up to the change. */
export class Book {
  readonly series: Readonly<Record<MetricId, Series>>;
  private readonly base: Readonly<Record<MetricId, number>>;

  constructor(base: Readonly<Record<MetricId, number>>, months: number) {
    this.base = base;
    this.series = Object.fromEntries(
      METRIC_IDS.map(id => [
        id,
        {
          values: new Float64Array(months + 1).fill(base[id]),
          baseline: base[id],
          causes: (CAUSES[id] as readonly CauseInfo[]).map(
            ({ id: cause, up, down, from, moves, effects }): Cause => {
              const values = new Float64Array(months + 1);
              return {
                id: cause,
                up,
                down,
                effects: effects ?? [],
                values,
                ...(from && { from }),
                ...(moves && { moves }),
              };
            },
          ),
        } satisfies Series,
      ]),
    ) as unknown as Record<MetricId, Series>;
  }

  /** Change since the start. */
  change(id: MetricId, month: number): number {
    return this.series[id].values[month]! - this.base[id];
  }

  /** What one cause makes of the change since the start. */
  part<M extends MetricId>(id: M, cause: keyof Amounts<M> & string, month: number): number {
    return this.series[id].causes.find(one => one.id === cause)?.values[month] ?? 0;
  }

  /** Start plus the amounts. */
  add<M extends MetricId>(id: M, month: number, amounts: Amounts<M>): void {
    const { values, causes } = this.series[id];
    let sum = 0;
    for (const cause of causes) {
      const amount = amountOf(amounts, cause);
      cause.values[month] = amount;
      sum += amount;
    }
    values[month] = this.base[id] + sum;
  }

  /** A value that isn't a plain sum. The change is shared out in proportion to the pushes. */
  set<M extends MetricId>(id: M, month: number, value: number, pushes: Amounts<M>): void {
    const { values, causes } = this.series[id];
    const change = value - this.base[id];
    const sum = causes.reduce((all, cause) => all + amountOf(pushes, cause), 0);
    values[month] = value;
    causes.forEach((cause, k) => {
      cause.values[month] =
        Math.abs(sum) > 1e-15 ? (change * amountOf(pushes, cause)) / sum : k === 0 ? change : 0;
    });
  }
}

const amountOf = (amounts: Readonly<Record<string, number>>, { id }: Cause): number => amounts[id]!;

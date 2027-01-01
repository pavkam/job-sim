import { METRIC_IDS, type Cause, type MetricId, type Series } from '../../contract';
import { CAUSES, type Amounts, type CauseInfo } from './causes';

/** A series that hasn't moved yet, with the reasons it can move for. */
export function seriesOf(baseline: number, causes: readonly CauseInfo[], months: number): Series {
  return {
    values: new Float64Array(months + 1).fill(baseline),
    baseline,
    causes: causes.map(({ id, up, down, from, moves, effects }): Cause => ({
      id,
      up,
      down,
      effects: effects ?? [],
      values: new Float64Array(months + 1),
      ...(from && { from }),
      ...(moves && { moves }),
    })),
  };
}

/** Sets a value that isn't a plain sum. The change is shared out in proportion to the pushes, so the causes add up to it. */
export function setSeries(
  { values, causes, baseline }: Series,
  month: number,
  value: number,
  pushes: Readonly<Record<string, number>>,
): void {
  const change = value - baseline;
  const sum = causes.reduce((all, cause) => all + amountOf(pushes, cause), 0);
  values[month] = value;
  causes.forEach((cause, k) => {
    cause.values[month] =
      Math.abs(sum) > 1e-15 ? (change * amountOf(pushes, cause)) / sum : k === 0 ? change : 0;
  });
}

/** Keeps every series with its causes. Whatever is written, the causes add up to the change. */
export class Book {
  readonly series: Readonly<Record<MetricId, Series>>;
  private readonly base: Readonly<Record<MetricId, number>>;

  private readonly place: string;
  constructor(
    base: Readonly<Record<MetricId, number>>,
    months: number,
    markets = false,
    place = 'Run',
  ) {
    this.place = place;
    this.base = base;
    this.series = Object.fromEntries(
      METRIC_IDS.map(id => [
        id,
        seriesOf(
          base[id],
          markets ? CAUSES[id] : CAUSES[id].filter(c => c.id !== 'market'),
          months,
        ),
      ]),
    ) as unknown as Record<MetricId, Series>;
  }

  /** A path that overflows must stop before an invalid account goes to other
   * countries in the next month. Keep the first affected country and account. */
  private checked(id: MetricId, month: number, value: number): number {
    if (!Number.isFinite(value)) {
      throw new RangeError(
        this.place +
          ' cannot calculate ' +
          id +
          ' in month ' +
          String(month) +
          '. The simulated path went outside the range of finite numbers.',
      );
    }
    return value;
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
    values[month] = this.checked(id, month, this.base[id] + sum);
  }

  /** A payment known only after the goods have changed hands, on a line already closed this month. */
  creditSale(id: 'labourIncome' | 'averagePay', month: number, amount: number): void {
    if (amount === 0) {
      return;
    }
    const { causes, values } = this.series[id];
    const reason = causes.find(c => c.id === 'market');
    if (!reason) {
      throw new Error('A price payment needs a market');
    }
    reason.values[month]! += amount;
    values[month] = this.checked(id, month, values[month]! + amount);
  }

  /** A value that isn't a plain sum. The change is shared out in proportion to the pushes. */
  set<M extends MetricId>(id: M, month: number, value: number, pushes: Amounts<M>): void {
    setSeries(this.series[id], month, this.checked(id, month, value), pushes);
  }
}

const amountOf = (amounts: Readonly<Record<string, number>>, { id }: Cause): number => amounts[id]!;

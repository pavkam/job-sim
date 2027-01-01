/** What a state owes, in dollars at the prices of the start, and the same against the GDP of its month. */
import { equation } from './named';
import type { MetricId, Series } from '../../contract';

interface Parts {
  readonly balance: number;
  readonly prices: number;
  readonly moneys: number;
  /** What prices take from added debt as they rise as expected. */
  readonly inflation: number;
  readonly rescue: number;
}

/**
 * The parts of the debt as shares of the GDP at the start, and apart from them what GDP does: the same debt weighs more
 * against a smaller one. They add up to owed / gdp - owed at the start / gdp0.
 */
export const againstGdp = (
  { balance, prices, moneys, inflation, rescue }: Parts,
  owed: number,
  gdp0: number,
  gdp: number,
): Parts & { readonly gdp: number } => ({
  balance: balance / gdp0,
  prices: prices / gdp0,
  moneys: moneys / gdp0,
  inflation: inflation / gdp0,
  rescue: rescue / gdp0,
  gdp: equation('debtShare', equation('totalDebt', owed) / equation('output', gdp)) - owed / gdp0,
});

/** For many countries together: all they owe against all their GDP. An average of their shares would be another number. */
export function debtOfAll({
  debtOwed,
  gdp,
  publicDebt,
}: Readonly<Record<Extract<MetricId, 'debtOwed' | 'gdp' | 'publicDebt'>, Series>>): Series {
  const baseline = debtOwed.baseline / gdp.baseline;
  const values = debtOwed.values.map((owed, m) => owed / gdp.values[m]!);
  const causes = publicDebt.causes.map(cause => {
    const part = debtOwed.causes.find(({ id }) => id === cause.id)?.values;
    return {
      ...cause,
      values: debtOwed.values.map((owed, m) =>
        part ? part[m]! / gdp.baseline : owed / gdp.values[m]! - owed / gdp.baseline,
      ),
    };
  });
  return { ...publicDebt, baseline, values, causes };
}

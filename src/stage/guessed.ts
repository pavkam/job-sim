/** Which numbers on Watch begin with an estimate of ours. They carry the ≈ where they stand, like every estimate in the app. */
import type { Country, IndicatorId, MetricId, SimulatedFigure } from '../contract';

export type EarnId = Extract<SimulatedFigure, { of: 'earn' }>['id'];

/** The records that a number starts from: before the first job is lost it is these, multiplied. */
export const STARTS_FROM: Partial<Readonly<Record<MetricId | EarnId, readonly IndicatorId[]>>> = {
  employed: ['workforce', 'unemployment_rate'],
  gdp: ['gdp'],
  consumption: ['gdp', 'household_consumption'],
  taxRevenue: ['gdp', 'tax_revenue'],
  welfareCost: ['gdp', 'welfare_spending'],
  publicDebt: ['public_debt'],
  debtOwed: ['gdp', 'public_debt'],
  averagePay: ['average_pay'],
  informalIncome: ['pay_by_group', 'informal_share'],
  gini: ['income_share_by_band'],
  medianPay: ['average_pay', 'pay_spread_within'],
  topTenthPay: ['average_pay', 'pay_spread_within'],
  povertyLine: ['poverty_line'],
  belowPovertyLine: ['below_poverty_line'],
};

export function isGuessed({ facts }: Pick<Country, 'facts'>, id: MetricId | EarnId): boolean {
  const from = STARTS_FROM[id] ?? [];
  return Object.entries(facts).some(
    ([key, fact]) =>
      fact?.quality === 'estimated' && from.some(one => key === one || key.startsWith(`${one}:`)),
  );
}

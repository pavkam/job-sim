/** Which numbers on Watch begin with an estimate of ours. They carry the ≈ where they stand, like every estimate in the app. */
import {
  hasTaxLaw,
  type Country,
  type FactKey,
  type MetricId,
  type SimulatedFigure,
} from '../contract';

export type EarnId = Extract<SimulatedFigure, { of: 'earn' }>['id'];

/** The records that a number starts from: before the first job is lost it is these, multiplied. */
export const STARTS_FROM: Partial<Readonly<Record<MetricId | EarnId, readonly FactKey[]>>> = {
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
  // As src/engine/traced.ts works it out. Its (i) lists the same records.
  povertyLine: [
    'poverty_line',
    'population',
    'population_by_age:65_plus',
    'pension_coverage',
    'gdp',
    'labour_share',
    'tax_by_type:income',
    'tax_by_type:social',
    'average_pay',
  ],
  belowPovertyLine: ['below_poverty_line'],
};

export function isGuessed({ facts }: Pick<Country, 'facts'>, id: MetricId | EarnId): boolean {
  // What the law takes from so low a pay is worked out by us.
  // Counting everyone as living from pay because pension data are missing is also ours.
  if (
    id === 'povertyLine' &&
    (hasTaxLaw({ facts }) ||
      (facts.poverty_line !== undefined &&
        (facts['population_by_age:65_plus'] === undefined || facts.pension_coverage === undefined)))
  ) {
    return true;
  }
  const from = STARTS_FROM[id] ?? [];
  return Object.entries(facts).some(
    ([key, fact]) =>
      fact?.quality === 'estimated' && from.some(one => key === one || key.startsWith(`${one}:`)),
  );
}

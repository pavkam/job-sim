/** Facts that several series start from, so that the (i) names the same ones everywhere. */
import type { IndicatorId } from '../../../contract';

export const JOBS: readonly IndicatorId[] = [
  'workforce',
  'unemployment_rate',
  'employment_by_group',
];
/** What someone lives on when unemployment benefits have ended. */
export const SUPPORT: readonly IndicatorId[] = ['assistance_replacement', 'assistance_coverage'];
/** Who leaves work for good after a layoff, and what the state pays them. */
export const LEFT_FOR_GOOD: readonly IndicatorId[] = [
  'early_exit_retire_share',
  'early_exit_disabled_share',
  'early_exit_retire_years',
  'early_exit_disabled_years',
  'pension_coverage',
  'pension_replacement',
  'disability_coverage',
];
export const WHO_SAVES: readonly IndicatorId[] = [
  'benefit_replacement',
  'benefit_months',
  ...SUPPORT,
  'savings_months',
  'saving_rate_by_band',
];
/** How fast people find informal work, and what they compare it with: what they have without it. */
export const WHO_TAKES_INFORMAL: readonly IndicatorId[] = [
  'informal_share',
  'informal_share_nonfarm',
  'job_finding_rate',
  'benefit_right_after_job_loss',
  'benefit_replacement',
  'benefit_months',
  ...SUPPORT,
];
/** Who buys at cheap and at expensive places: what people of each income spend, and where they eat out. */
export const WHO_BUYS: readonly IndicatorId[] = [
  'spending_share_by_band',
  'eating_out_cheap_share_by_band',
  'income_share_by_band',
];
/** What people spend their money on, and how much of it is made abroad. */
export const WHAT_PEOPLE_BUY: readonly IndicatorId[] = [
  'spending_share_by_band',
  'consumption_share_by_band',
  'consumption_import_share',
];
/** What people at work pay out of their pay: from which pay on, and how much of it. Only where somebody read the law. */
export const TAX_STEPS = [
  ['income_tax_from', 'income_tax_rate'],
  ['worker_contribution_from', 'worker_contribution_rate'],
  ['company_contribution_from', 'company_contribution_rate'],
] as const satisfies readonly (readonly [IndicatorId, IndicatorId])[];
export const TAX_LAW: readonly IndicatorId[] = ['tax_average_pay', ...TAX_STEPS.flat()];
/** Who pays rent, how much of their budget it is, and how fast it follows what people can pay. */
export const WHO_RENTS: readonly IndicatorId[] = [
  'consumption_share_by_band',
  'actual_rent_share',
  'actual_rent_share_by_income',
  'home_tenure_by_income',
  'tenants_moved_share',
  'rent_running_rule',
  'rent_contract_months',
  'rent_level_months',
  'rent_rise_cap_3y',
];
/** Who buys what from whom, the largest tables last. */
export const TRADE: readonly IndicatorId[] = [
  'sector_value_added',
  'sector_pay_share',
  'sector_self_employed_share',
  // What the machines and buildings of each kind cost a year, which has to be left when work is paid.
  'capital_per_value_added',
  'business_capital_to_gdp',
  'safe_return',
  'owners_ask_for_risk',
  'lenders_ask_for_risk',
  'company_capital_borrowed',
  'sector_household_share',
  'sector_export_share',
  'sector_inputs',
];
/** What a country's money is worth against others, which decides how much it sells abroad and what it owes there. */
export const WORTH: readonly IndicatorId[] = [
  'policy_rate_abroad',
  'foreign_assets_share_gdp',
  'foreign_liabilities_share_gdp',
  'foreign_owned_in_currency',
  'foreign_owed_in_currency',
  'investment_income_received_share_gdp',
  'investment_income_paid_share_gdp',
  'trend_growth_real',
  'trend_growth_prices',
  'money_held_down',
  'money_held_down_bought',
];
/** What the state owes, for how long and to whom. */
export const STATE_DEBT = [
  'gdp',
  'public_debt',
  'interest_rate_debt',
  'inflation_expected',
  'debt_maturity',
  'public_debt_held_by',
] as const satisfies readonly IndicatorId[];

/** How fast prices rise without the shock. */
export const USUAL_PRICES: readonly IndicatorId[] = [
  'inflation_expected',
  'inflation_expected_by_year',
  'inflation_target',
  'inflation',
];

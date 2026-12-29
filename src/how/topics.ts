/** What each effect is about, for the folded lists of "Every effect", and whether the simulation reads it at all. */
import { MEASURED } from '../scenario/judgements';

export const TOPICS = [
  { id: 'jobs', name: 'How many jobs there are' },
  { id: 'again', name: 'Finding work again, or stopping' },
  { id: 'informal', name: 'Informal work' },
  { id: 'pay', name: 'Pay' },
  { id: 'spending', name: 'What people spend' },
  { id: 'kinds', name: 'What people cut first' },
  { id: 'companies', name: 'Profits, shares and investment' },
  { id: 'prices', name: 'Prices and the central bank' },
  { id: 'homes', name: 'Homes and banks' },
  { id: 'state', name: 'The state’s money' },
  { id: 'health', name: 'Health, births and deaths' },
  { id: 'crime', name: 'Crime' },
  { id: 'unrest', name: 'Inequality, resentment and unrest' },
  { id: 'technology', name: 'How fast new technology spreads' },
  { id: 'abroad', name: 'Other countries' },
  { id: 'answers', name: 'What could be done' },
] as const;

export type TopicId = (typeof TOPICS)[number]['id'];

/** The first that fits an ID counts, so what belongs to an answer stands before what it moves. */
const RULES: readonly (readonly [RegExp, TopicId])[] = [
  [
    /^(policy_|almp_|public_jobs_|stw_|hiring_credit_|profit_tax_|benefit_(duration|level)_search|cash_transfer)/,
    'answers',
  ],
  [/^(tourism_|remittance_|capital_retrenchment|trait_|profit_abroad)/, 'abroad'],
  [/^(ai_|use_|robots_)/, 'technology'],
  [/^spending_elasticity_/, 'kinds'],
  [/^informal_/, 'informal'],
  [
    /^(suicide|alcohol|overdose|mental|mortality|illness_(?!cost)|fertility)|disabled|recovery_from_illness/,
    'health',
  ],
  [/^(crime_|prison_)/, 'crime'],
  [/^(resentment_|unrest_|profits_in_inequality|household_sharing|owners_share)/, 'unrest'],
  [/^(phillips_|inflation_|rate_|qe_|cost_|shortage_|safe_haven|sovereign_bond)/, 'prices'],
  [
    /^(mortgage_|house_price|price_fall|loan_|office_|bank_|company_default|credit_|household_(lending|credit|writeoff|net_repayment)|borrow_)/,
    'homes',
  ],
  [/^(tax_|fiscal_|state_spending|illness_cost|violence_in|mining_state)/, 'state'],
  [/^(profit_|investment_|equity_|forced_selling)/, 'companies'],
  [/^(wage_|pay_|lasting_pay|unemployment_floor|labour_demand)|lasting_pay_loss/, 'pay'],
  [
    /^(consumption_|mpc_|precautionary_|unemployed_spending|trading_down|tier_basic|wealth_effect|support_counts|worry_per|expected_unemployment|large_purchases)/,
    'spending',
  ],
  [/^(job_multiplier|jobs_|tier_jobs|worry_output|mining_|small_mining|mine_)/, 'jobs'],
  [
    /^(cohort_|reemployment_|downgrade_|upward_|early_retirement|exit_workforce|return_to_workforce)/,
    'again',
  ],
];

export const topicOf = (id: string): TopicId | undefined =>
  RULES.find(([pattern]) => pattern.test(id))?.[1];

/**
 * Looked up by the team, but no run reads them: some are kept to compare a result with, others wait for a rule. A test compares
 * this list with what the engine reads, so that the page never says "not used" of an effect that moves the numbers.
 */
export const NOT_READ: ReadonlySet<string> = new Set([
  'ai_ability_growth',
  'ai_start_per_preparedness',
  'ai_use_firms_start',
  'alcohol_deaths_after_job_loss',
  'bank_rescue_cost_per_bad_loans',
  'bank_rescue_threshold',
  'borrow_after_job_loss_constrained',
  'borrow_after_job_loss_unconstrained',
  'capital_retrenchment',
  'cash_transfer_employment',
  'cohort_benefit_coverage',
  'cohort_disabled_after_job_loss',
  'cohort_downgrade_share',
  'cohort_early_retirement',
  'cohort_exit_workforce',
  'cohort_job_finding_rate',
  'cohort_lasting_pay_loss',
  'cohort_layoff_risk',
  'cohort_moved_for_work',
  'cohort_self_employment_after_job_loss',
  'company_default_output',
  'consumption_drop_benefits',
  'consumption_drop_benefits_end',
  'consumption_drop_high_earners',
  'consumption_drop_job_loss',
  'cost_disease_relative_price',
  'cost_pass_through',
  'cost_price_pass_through',
  'equity_flow_multiplier',
  'expected_unemployment_per_worry',
  'fertility_after_job_loss',
  'fiscal_balance_persistence',
  'fiscal_debt_response',
  'fiscal_multiplier',
  'fiscal_multiplier_by_exchange_rate',
  'fiscal_multiplier_high_debt',
  'fiscal_multiplier_low_debt',
  'fiscal_tax_share',
  'forced_selling',
  'hiring_credit_after',
  'hiring_credit_anyway',
  'household_credit_supply',
  'household_lending_tightening',
  'household_net_repayment_slump',
  'household_writeoff_rate_slump',
  'informal_work_cyclicality',
  'informal_work_entry',
  'informal_work_from',
  'job_multiplier',
  'jobs_per_sales',
  'jobs_per_time_saved',
  'large_purchases_per_worry',
  'lasting_pay_loss_high_unemployment',
  'loan_spread_bad_loans',
  'mental_illness_unemployment',
  'mine_opening_local_work',
  'mining_local_job_multiplier',
  'mining_state_take',
  'mining_workers_per_output_small',
  'mortgage_default_unemployment_recourse',
  'overdose_unemployment',
  'precautionary_saving',
  'precautionary_saving_ceiling',
  'profit_abroad_payout_share',
  'public_jobs_after',
  'public_jobs_cost_per_place',
  'rate_cut_bank_strain',
  'reemployment_duration_decay',
  'remittance_host_income',
  'robots_half_years',
  'safe_haven_flight',
  'shortage_inflation',
  'small_mining_entry_farm_shock',
  'small_mining_entry_price',
  'sovereign_bond_flow_price',
  'state_spending_cyclicality',
  'state_spending_elasticity_developing',
  'state_spending_elasticity_rich',
  'suicide_unemployment',
  'suicide_unemployment_population',
  'tier_basic_share_food_service',
  'tier_basic_share_retail',
  'tier_jobs_ratio_food_service',
  'tier_jobs_ratio_retail',
  'tourism_income_elasticity',
  'trading_down_food_service',
  'trading_down_retail',
  'trait_commodity_dependent',
  'trait_deep_finance',
  'trait_high_public_debt',
  'trait_tourism_dependent',
  'unemployed_spending_ratio_arts_sport',
  'unemployed_spending_ratio_food_service',
  'unemployed_spending_ratio_hotels',
  'use_half_years',
  'use_lag_years_low',
  'use_lag_years_lower_middle',
  'use_lag_years_rich',
  'use_lag_years_upper_middle',
  'wealth_effect_housing',
  'wealth_effect_stocks',
  'worry_output',
  'worry_per_unemployment_level',
  'worry_per_unemployment_rise',
]);

/** Where an effect counts: in every run, only with an answer from "What could be done?", in the curves of a new scenario, or nowhere. */
export type Where = 'run' | 'answers' | 'scenario' | 'none';

export function countsIn(id: string): Where {
  if (NOT_READ.has(id)) {
    return MEASURED.includes(id) ? 'scenario' : 'none';
  }
  return topicOf(id) === 'answers' ? 'answers' : 'run';
}

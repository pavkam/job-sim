/** What each effect is about, for the folded lists of "Every effect", and whether the simulation reads it at all. */
import type { EffectsRead } from '../../scripts/build-data/effectsRead';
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
  { id: 'abroad', name: 'Trade and other countries' },
  { id: 'answers', name: 'What could be done' },
  { id: 'other', name: 'Everything else' },
] as const;

export type TopicId = (typeof TOPICS)[number]['id'];

/** The first that fits an ID counts, so what belongs to an answer stands before what it moves. */
const RULES: readonly (readonly [RegExp, TopicId])[] = [
  [
    /^(policy_|almp_|public_jobs_|stw_|hiring_credit_|profit_tax_|benefit_(duration|level)_search|cash_transfer)/,
    'answers',
  ],
  [
    /^(tourism_|remittance_|capital_retrenchment|trait_|profit_abroad|resource_revenue)|_world_demand$/,
    'abroad',
  ],
  [/^(ai_|use_|robots_)/, 'technology'],
  [/^(spending_(elasticity|cut)|construction_cut)_/, 'kinds'],
  [/^(informal_|nonwork_time)/, 'informal'],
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
  [/^(profit_|investment_|capital_gap|sales_expected|equity_|forced_selling)/, 'companies'],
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

/** A new effect that no rule knows yet stands under "Everything else", so nobody who adds one has to come here first. */
export const topicOf = (id: string): TopicId =>
  RULES.find(([pattern]) => pattern.test(id))?.[1] ?? 'other';

/** Set by vite.config.ts from the code of the engine. */
declare const __EFFECTS_READ__: EffectsRead;

const isRead = (id: string): boolean =>
  __EFFECTS_READ__.ids.includes(id) || __EFFECTS_READ__.starts.some(start => id.startsWith(start));

/** Where an effect counts: in every run, only with an answer from "What could be done?", in the curves of a new scenario, or nowhere. */
export type Where = 'run' | 'answers' | 'scenario' | 'none';

export function countsIn(id: string): Where {
  if (!isRead(id)) {
    return MEASURED.includes(id) ? 'scenario' : 'none';
  }
  return topicOf(id) === 'answers' ? 'answers' : 'run';
}

/** The effects that the month reads, read once for a country. Each block takes its part of them. */
import type { Effects } from './effects';
import { clamp } from './numbers';

export function readRules(effects: Effects) {
  return {
    jobsFirst: effects.of('jobs_per_output_first_year'),
    jobsLater: effects.of('jobs_per_output_years'),
    jobsLaterIndustry: effects.of('jobs_per_output_years_industry'),
    jobsLaterBuilding: effects.of('jobs_per_output_years_building'),
    jobsMonths: effects.of('jobs_adjust_months'),
    payMonths: effects.of('pay_adjust_months'),
    /** The share of all cuts of pay in money terms that never come. */
    neverCut: clamp(effects.of('pay_never_cut'), 0, 1),
    homeMonths: effects.of('house_price_adjust_months'),
    floor: effects.of('unemployment_floor'),
    wageCurve: effects.of('wage_curve'),
    hiring: effects.of('labour_demand_elasticity'),
    payLoss: effects.of('lasting_pay_loss'),
    longRatio: effects.of('reemployment_long_ratio'),
    disabilityPay: clamp(effects.of('disability_pay_share'), 0, 1),
    exit: effects.of('exit_workforce'),
    /** What time without work is worth to people, as a share of their pay. */
    ownTime: Math.max(0, effects.of('nonwork_time_value')),
    informalCrowding: Math.min(0, effects.of('informal_pay_crowding')),
    /** Mean months over which crowding fades as customers adjust: after three times as long about a twentieth is left. 0: never. */
    informalGap: clamp(effects.of('informal_pay_gap'), 0, 0.99),
    informalLooking: effects.of('informal_still_looking'),
    comeBack: effects.of('return_to_workforce'),
    illness: effects.of('illness_normal_entry') * (effects.of('illness_after_job_loss') - 1),
    recovery: effects.of('recovery_from_illness'),
    deaths: effects.of('mortality_after_job_loss') - 1,
    deathsLater: effects.of('mortality_after_job_loss_long') - 1,
    crime: effects.of('crime_involvement') * (effects.of('crime_entry') - 1),
    crimeMonths: effects.of('prison_stay_months'),
    crimeLasts: Math.max(1, Math.round(effects.of('crime_entry_duration'))),
    crimeOnPay: effects.of('crime_benefit_offset'),
    supportFrom: effects.of('support_counts_from'),
    dropNoIncome: effects.of('consumption_drop_no_income'),
    dropPerPay: effects.of('consumption_drop_per_replacement'),
    payout: effects.of('profit_payout'),
    dividends: effects.of('profit_payout_households'),
    dividendsSpent: effects.of('mpc_dividends'),
    paidAbroad: effects.of('profit_abroad_payout_share'),
    /**
     * What owners get was measured per dollar of all profits, where a part of them (profit_abroad_reference) belonged to owners
     * abroad. Per dollar that belongs to owners at home it is this much more.
     */
    perOwnedHere: 1 / (1 - clamp(effects.of('profit_abroad_reference'), 0, 0.99)),
    payoutMonths: Math.max(1, effects.of('profit_payout_months')),
    // Off until the data has housing wealth as a share of GDP: wealth_effect_housing is per dollar of it.
    wealth: 0,
    fisher: effects.of('fisher_consumption_elasticity'),
    /** How far buyers move between goods from here and from abroad per 1% that their prices move apart: soon, and in the end. */
    tradeSoon: Math.min(effects.of('trade_price_first_year'), effects.of('trade_price_years')),
    tradeInTheEnd: effects.of('trade_price_years'),
    // A slow average that takes in 1/n a month has made 95% of its way after three times n months.
    tradeMonths: Math.max(1, effects.lag('trade_price_years') / 3),
    salesExpectedMonths: Math.max(1, effects.of('sales_expected_months')),
    capitalGapMonths: Math.max(1, effects.of('capital_gap_months')),
    /** How much less builders build for households, per log point less that households earn, and how many months that takes. */
    homesNew: effects.of('construction_cut_homes_new'),
    homesRepair: effects.of('construction_cut_homes_renovation'),
    homesMonths: Math.max(1, effects.lag('construction_cut_homes_new')),
    /** And the part that waits: over and above, against the slow average of what they earn, which follows in this many months. */
    homesWait: effects.of('construction_cut_homes_new_wait'),
    homesWaitMonths: Math.max(1, effects.of('construction_homes_wait_months')),
    credit: effects.of('credit_tightening'),
    creditFrom: effects.of('credit_threshold') / 100,
    incomeTax: effects.of('tax_elasticity'),
    arrears: effects.of('mortgage_arrears_without_work'),
    equity: effects.of('mortgage_default_unemployment'),
    policyBudget: effects.of('policy_budget'),
    profitShare: effects.of('policy_profit_share'),
    benefitFloor: effects.of('policy_benefit_floor'),
    publicPay: effects.of('policy_public_pay'),
    publicMonths: Math.max(1, effects.of('policy_public_months')),
    pushesOut: effects.of('public_jobs_crowding_out'),
    placeCost: effects.of('almp_cost_per_place'),
    hireCredit: effects.of('policy_hiring_credit'),
    hireJobs: effects.of('hiring_credit_jobs'),
    hireSlump: Math.max(1, effects.of('hiring_credit_slump')),
    hireLasting: effects.of('hiring_credit_lasting'),
    displaced: effects.of('almp_displacement'),
    displacedAt: effects.of('almp_displacement_rate'),
    displacedOver:
      effects.range('almp_displacement_rate').high - effects.range('almp_displacement_rate').low,
    /** Extra chance of having work in the first, the second and the third year after training. */
    trained: [
      effects.of('almp_employment_short'),
      effects.of('almp_employment_medium'),
      effects.of('almp_employment_long'),
    ] as const,
    hoursCost: effects.of('stw_cost_per_place'),
    hoursSave: clamp(effects.of('stw_jobs_saved'), 0.01, 1),
    hoursMonths: Math.max(
      1,
      Math.round(effects.of('policy_short_time_months') + effects.of('stw_after_end')),
    ),
    searchPerMonth: effects.of('benefit_duration_search'),
    searchPerPay: effects.of('benefit_level_search'),
    taxCollected: effects.of('profit_tax_collected'),
    taxOnInvesting: effects.of('profit_tax_investment'),
    walkAway: effects.of('price_fall_alone'),
    loans: effects.of('loan_default_unemployment'),
    homes: effects.of('house_price_unemployment') * 100,
    offices: effects.of('office_vacancy_jobs'),
    officeLoans: effects.of('office_loan_default_vacancy'),
    bankLoss: effects.of('bank_loss_given_default'),
    theft: effects.of('crime_property_unemployment') * 100,
    violence: effects.of('crime_violent_unemployment') * 100,
    violenceWeight: effects.of('violence_in_policing'),
    illCost: effects.of('illness_cost'),
    angerWork: effects.of('resentment_without_work'),
    angerGap: effects.of('resentment_inequality'),
    angerPay: effects.of('resentment_pay'),
    unrestDamage: Math.abs(effects.of('unrest_output')),
  };
}

export type Rules = ReturnType<typeof readRules>;

/** Kinds of business that count as industry (mining, factories, energy and water: ISIC B to E) and as building (F). */
const INDUSTRY = /^(mining|mfg_.*|utilities)$/;
const BUILDING = 'construction';
/** Firms keep their people at first and cut later: the first year's strength, the strength after five years, and straight between. */
const FIRST_YEAR = 12;
const LATER = 60;

/**
 * How many jobs a kind of business has fewer, in %, per 1% that its sales are below the start, after its sales have been down for
 * `monthsDown` months.
 */
export function jobsPerSalesOf(
  e: Rules,
  sectorIds: readonly string[],
): (sector: number, monthsDown: number) => number {
  const later = sectorIds.map(id =>
    INDUSTRY.test(id) ? e.jobsLaterIndustry : id === BUILDING ? e.jobsLaterBuilding : e.jobsLater,
  );
  return (sector, monthsDown) => {
    const share = clamp((monthsDown - FIRST_YEAR) / (LATER - FIRST_YEAR), 0, 1);
    return e.jobsFirst + share * (later[sector]! - e.jobsFirst);
  };
}

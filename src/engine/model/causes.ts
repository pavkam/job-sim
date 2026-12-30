import type { MetricId, PlaceId } from '../../contract';
import { SPENDING_KINDS } from '../spendingKinds';

/** What households cut first, for each kind of spending, in the lower and the upper half of incomes. */
const SPENDING_CUTS = [...SPENDING_KINDS.keys()].flatMap(kind => [
  `spending_cut_${kind}_lower`,
  `spending_cut_${kind}_upper`,
]);

export interface CauseInfo {
  readonly id: string;
  /** What happens when it pushes the series up, and when it pushes it down. */
  readonly up: string;
  readonly down: string;
  /** It only ever pushes one way, so both are the same words. */
  readonly only?: true;
  readonly from?: MetricId;
  /** Whether it pushes the same way as the series it comes from has moved. Absent where that may differ. */
  readonly moves?: 'same' | 'opposite';
  readonly effects?: readonly string[];
}

/** What decides how many of those out of work end up in each place. */
export const PLACE_EFFECTS = {
  benefits: ['reemployment_long_ratio', 'downgrade_share', 'upward_moves', 'support_counts_from'],
  noIncome: [
    'reemployment_long_ratio',
    'downgrade_share',
    'upward_moves',
    'informal_absorption_share',
    'support_counts_from',
  ],
  leftWorkforce: ['exit_workforce', 'return_to_workforce', 'early_retirement'],
  ill: ['illness_after_job_loss', 'illness_normal_entry', 'recovery_from_illness'],
  crime: [
    'crime_entry',
    'crime_entry_duration',
    'crime_benefit_offset',
    'crime_involvement',
    'prison_stay_months',
  ],
  diedEarly: ['mortality_after_job_loss', 'mortality_after_job_loss_long'],
} as const satisfies Readonly<Record<PlaceId, readonly string[]>>;

/** What moves each series. The month loop gives every amount by the ID of its cause. */
export const CAUSES = {
  jobsLostShock: [
    {
      id: 'drawn',
      up: 'The job losses in the curves',
      down: 'The job losses in the curves',
      only: true,
    },
  ],
  jobsCreated: [
    {
      id: 'drawn',
      up: 'The new jobs in the curves',
      down: 'The new jobs in the curves',
      only: true,
      effects: ['reemployment_long_ratio', 'downgrade_share', 'upward_moves'],
    },
  ],
  jobsLostKnockOn: [
    {
      id: 'sales',
      up: 'Customers buy less',
      down: 'Customers buy more',
      moves: 'opposite',
      from: 'gdp',
      effects: [
        'jobs_per_output_first_year',
        'jobs_per_output_years',
        'jobs_per_output_years_industry',
        'jobs_per_output_years_building',
        'jobs_adjust_months',
        ...SPENDING_CUTS,
      ],
    },
    {
      id: 'policy',
      up: 'Companies have fewer people because the state hires',
      down: 'Companies have fewer people because the state hires',
      only: true,
      effects: ['public_jobs_crowding_out'],
    },
  ],
  employed: [
    {
      id: 'shock',
      up: 'Jobs lost to the shock',
      down: 'Jobs lost to the shock',
      only: true,
      from: 'jobsLostShock',
    },
    {
      id: 'knockOn',
      up: 'Jobs gained as a result',
      down: 'Jobs lost as a result',
      moves: 'opposite',
      from: 'jobsLostKnockOn',
    },
    { id: 'created', up: 'New jobs', down: 'New jobs', only: true, from: 'jobsCreated' },
    {
      id: 'cheaper',
      up: 'Companies hire more where pay fell',
      down: 'Companies hire fewer where pay rose',
      moves: 'opposite',
      from: 'averagePay',
      effects: ['labour_demand_elasticity'],
    },
    {
      id: 'policy',
      up: 'The state hires people',
      down: 'The state hires people',
      only: true,
      effects: ['policy_public_pay', 'policy_public_months', 'policy_budget'],
    },
    {
      id: 'trained',
      up: 'People find work thanks to training',
      down: 'People find work thanks to training',
      only: true,
      effects: [
        'almp_employment_short',
        'almp_employment_medium',
        'almp_employment_long',
        'almp_displacement',
        'almp_displacement_rate',
      ],
    },
    {
      id: 'informal',
      up: 'People without income take informal work',
      down: 'People without income take informal work',
      only: true,
      effects: ['informal_absorption_share', 'informal_pay_crowding'],
    },
    {
      id: 'hiring',
      up: 'Companies hire people they wouldn’t have hired without the money',
      down: 'Companies hire people they wouldn’t have hired without the money',
      only: true,
      effects: [
        'policy_hiring_credit',
        'hiring_credit_jobs',
        'hiring_credit_lasting',
        'hiring_credit_slump',
      ],
    },
  ],
  unemploymentRate: [
    {
      id: 'jobs',
      up: 'Fewer people have work',
      down: 'More people have work',
      moves: 'opposite',
      from: 'employed',
    },
    {
      id: 'gone',
      up: 'More people look for work again',
      down: 'Some stopped looking, fell ill, turned to crime or died',
      effects: Object.values(PLACE_EFFECTS).flat(),
    },
  ],
  averagePay: [
    {
      id: 'crowding',
      up: 'Fewer people compete for the same jobs',
      down: 'More people compete for the same jobs',
      moves: 'opposite',
      from: 'unemploymentRate',
      effects: ['wage_curve', 'informal_still_looking', 'unemployment_floor', 'pay_adjust_months'],
    },
    {
      id: 'newJobs',
      up: 'New jobs pay more than the old ones',
      down: 'New and informal jobs pay less than the old ones',
      from: 'jobsCreated',
      effects: [
        'lasting_pay_loss',
        'informal_pay_gap',
        'informal_pay_crowding',
        'informal_absorption_share',
      ],
    },
    {
      id: 'mix',
      up: 'More of the jobs that remain are well paid',
      down: 'More of the jobs that remain are low-paid',
      from: 'employed',
    },
    {
      id: 'where',
      up: 'Few of those out of work look for well-paid work, many for low-paid work',
      down: 'Many of those out of work look for well-paid work',
      effects: ['wage_curve', 'pay_adjust_months'],
    },
  ],
  labourIncome: [
    {
      id: 'jobs',
      up: 'More people have work',
      down: 'Fewer people have work',
      moves: 'same',
      from: 'employed',
    },
    {
      id: 'pay',
      up: 'Those who work earn more',
      down: 'Those who work earn less',
      moves: 'same',
      from: 'averagePay',
    },
  ],
  consumption: [
    {
      id: 'jobless',
      up: 'People who found work spend more',
      down: 'People without work spend less',
      moves: 'same',
      from: 'employed',
      effects: ['consumption_drop_no_income', 'consumption_drop_per_replacement', 'mpc_by_band'],
    },
    {
      id: 'pay',
      up: 'People who earn more spend more',
      down: 'People who earn less spend less',
      moves: 'same',
      from: 'averagePay',
      effects: ['mpc_by_band'],
    },
    {
      id: 'owners',
      up: 'Owners spend part of the higher profits',
      down: 'Owners get less from profits and spend less',
      moves: 'same',
      from: 'profits',
      effects: ['profit_payout_households', 'mpc_dividends', 'profit_payout_months'],
    },
    {
      id: 'ownersAbroad',
      up: 'Owners abroad bear a part of the lost profits',
      down: 'A part of the higher profits goes to owners abroad',
      moves: 'opposite',
      from: 'profits',
      effects: ['profit_abroad_reference', 'profit_payout_households', 'mpc_dividends'],
    },
    {
      id: 'profitsAbroad',
      up: 'Owners here get more from companies abroad',
      down: 'Owners here get less from companies abroad',
      effects: ['profit_abroad_payout_share', 'profit_payout_households', 'mpc_dividends'],
    },
    {
      id: 'homes',
      up: 'Homes are worth more, so their owners spend more',
      down: 'Homes are worth less, so their owners spend less',
      moves: 'same',
      from: 'housePrices',
      effects: ['housing_wealth_effect'],
    },
    {
      id: 'worry',
      up: 'People who have work save more, because they fear for their jobs',
      down: 'People who have work save more, because they fear for their jobs',
      only: true,
      from: 'unemploymentRate',
      effects: [
        'precautionary_saving_rise',
        'precautionary_saving_rise_later',
        'precautionary_saving_ceiling',
      ],
    },
    {
      id: 'shortage',
      up: 'Shops can’t get all that people want to buy',
      down: 'Shops can’t get all that people want to buy',
      only: true,
      from: 'capacity',
    },
    {
      id: 'unrest',
      up: 'Less damage from unrest',
      down: 'Damage from unrest',
      moves: 'opposite',
      from: 'unrestCost',
    },
    {
      id: 'rate',
      up: 'Borrowing is cheaper, so people buy more',
      down: 'Borrowing costs more after inflation, so people buy less',
      effects: [
        'rate_on_gdp',
        'rate_on_gdp_slump',
        'phillips_slope',
        'phillips_kink',
        'inflation_anchoring',
        'rate_rule_inflation',
        'rate_rule_output_gap',
        'rate_unemployment_fade',
        'rate_smoothing',
        'rate_floor',
        'qe_points',
      ],
    },
    {
      id: 'policy',
      up: 'Everyone gets the same payment',
      down: 'Everyone gets the same payment',
      only: true,
      from: 'policyCost',
      effects: ['policy_budget', 'mpc_by_band'],
    },
  ],
  investment: [
    {
      id: 'sales',
      up: 'Companies expect more customers',
      down: 'Companies expect fewer customers',
      moves: 'same',
      from: 'gdp',
      effects: ['investment_response'],
    },
    {
      id: 'homes',
      up: 'Households earn more, so they build and repair more homes',
      down: 'Households earn less, so they build and repair fewer homes',
      moves: 'same',
      from: 'labourIncome',
      effects: [
        'construction_cut_homes_new',
        'construction_cut_homes_new_wait',
        'construction_homes_wait_months',
        'construction_cut_homes_renovation',
      ],
    },
    {
      id: 'credit',
      up: 'Banks lend more',
      down: 'Banks lend less',
      moves: 'opposite',
      from: 'badLoans',
      effects: ['credit_tightening', 'credit_threshold'],
    },
    {
      id: 'shortage',
      up: 'Companies can’t get all the machines and buildings they want',
      down: 'Companies can’t get all the machines and buildings they want',
      only: true,
      from: 'capacity',
    },
    {
      id: 'unrest',
      up: 'Less damage from unrest',
      down: 'Damage from unrest',
      moves: 'opposite',
      from: 'unrestCost',
    },
    {
      id: 'rate',
      up: 'Borrowing is cheaper, so companies invest more',
      down: 'Borrowing costs more after inflation, so companies invest less',
      effects: [
        'rate_on_gdp',
        'rate_on_gdp_slump',
        'phillips_slope',
        'phillips_kink',
        'inflation_anchoring',
        'rate_rule_inflation',
        'rate_rule_output_gap',
        'rate_unemployment_fade',
        'rate_smoothing',
        'rate_floor',
        'qe_points',
      ],
    },
    {
      id: 'policy',
      up: 'Companies pay more tax on profits',
      down: 'Companies pay more tax on profits',
      only: true,
      effects: ['profit_tax_investment', 'profit_tax_collected'],
    },
  ],
  capacity: [
    {
      id: 'lost',
      up: 'Companies make more without the lost workers than with them',
      down: 'Companies have fewer hands',
      from: 'jobsLostShock',
    },
    {
      id: 'created',
      up: 'New jobs add output',
      down: 'New jobs add output',
      only: true,
      from: 'jobsCreated',
    },
    {
      id: 'grown',
      up: 'Companies hire more because they sell more',
      down: 'Companies hire fewer because they sell less',
      moves: 'same',
      from: 'gdp',
    },
    {
      id: 'worry',
      up: 'People who fear for their jobs get a little less done',
      down: 'People who fear for their jobs get a little less done',
      only: true,
      from: 'worry',
      effects: ['worry_output'],
    },
  ],
  gdp: [
    {
      id: 'consumption',
      up: 'Households spend more',
      down: 'Households spend less',
      moves: 'same',
      from: 'consumption',
    },
    {
      id: 'investment',
      up: 'Companies invest more',
      down: 'Companies invest less',
      moves: 'same',
      from: 'investment',
    },
    {
      id: 'imports',
      up: 'Less is bought from other countries',
      down: 'More is bought from other countries',
    },
    {
      id: 'missing',
      up: 'The state and buyers abroad get more of what they want',
      down: 'The state and buyers abroad can’t get all they want',
    },
    { id: 'abroad', up: 'Other countries buy more', down: 'Other countries buy less' },
    {
      id: 'policy',
      up: 'Work in jobs from the state',
      down: 'Work in jobs from the state',
      only: true,
      from: 'policyCost',
    },
  ],
  profits: [
    {
      id: 'sales',
      up: 'Companies sell more',
      down: 'Companies sell less',
      moves: 'same',
      from: 'gdp',
    },
    {
      id: 'pay',
      up: 'Companies pay less in wages',
      down: 'Companies pay more in wages',
      moves: 'opposite',
      from: 'labourIncome',
    },
    {
      id: 'policy',
      up: 'The state pays a part of new hires',
      down: 'The state pays a part of new hires',
      only: true,
      effects: ['policy_hiring_credit'],
    },
  ],
  taxOnPay: [
    {
      id: 'pay',
      up: 'People earn more',
      down: 'People earn less',
      moves: 'same',
      from: 'labourIncome',
      effects: ['tax_elasticity'],
    },
  ],
  taxOnSpending: [
    {
      id: 'spending',
      up: 'Households spend more',
      down: 'Households spend less',
      moves: 'same',
      from: 'consumption',
    },
    {
      id: 'investment',
      up: 'Companies import more to invest',
      down: 'Companies import less to invest',
      moves: 'same',
      from: 'investment',
    },
    {
      id: 'abroad',
      up: 'More parts are imported for exports',
      down: 'Fewer parts are imported for exports',
    },
  ],
  taxOnProfits: [
    {
      id: 'profits',
      up: 'Companies make more profit',
      down: 'Companies make less profit',
      moves: 'same',
      from: 'profits',
    },
    {
      id: 'policy',
      up: 'The rise in profits is taxed',
      down: 'The rise in profits is taxed',
      only: true,
      effects: ['policy_profit_share', 'profit_tax_collected', 'policy_budget'],
    },
  ],
  otherStateIncome: [
    {
      id: 'homes',
      up: 'Homes are worth more',
      down: 'Homes are worth less',
      moves: 'same',
      from: 'housePrices',
    },
  ],
  taxRevenue: [
    {
      id: 'pay',
      up: 'More tax comes from pay',
      down: 'Less tax comes from pay',
      moves: 'same',
      from: 'taxOnPay',
    },
    {
      id: 'spending',
      up: 'More tax comes from spending',
      down: 'Less tax comes from spending',
      moves: 'same',
      from: 'taxOnSpending',
    },
    {
      id: 'profits',
      up: 'More tax comes from companies',
      down: 'Less tax comes from companies',
      moves: 'same',
      from: 'taxOnProfits',
    },
    {
      id: 'property',
      up: 'More tax comes from property',
      down: 'Less tax comes from property',
      moves: 'same',
      from: 'otherStateIncome',
    },
  ],
  welfareCost: [
    {
      id: 'benefits',
      up: 'People who lost their jobs get benefits',
      down: 'People who lost their jobs get benefits',
      only: true,
      moves: 'same',
      from: 'unemploymentRate',
    },
    {
      id: 'support',
      up: 'People get basic income support once benefits end',
      down: 'People get basic income support once benefits end',
      only: true,
      moves: 'same',
      from: 'unemploymentRate',
      effects: ['support_counts_from'],
    },
    {
      id: 'before',
      up: 'People who were out of work before find new jobs',
      down: 'People who were out of work before find new jobs',
      only: true,
      from: 'jobsCreated',
    },
  ],
  healthCost: [
    {
      id: 'ill',
      up: 'More people are too ill to work',
      down: 'Fewer people are too ill to work',
      from: 'employed',
      effects: [...PLACE_EFFECTS.ill, 'illness_cost'],
    },
  ],
  policingCost: [
    {
      id: 'crime',
      up: 'More crime',
      down: 'Less crime',
      from: 'employed',
      effects: [
        'crime_property_unemployment',
        'crime_violent_unemployment',
        'violence_in_policing',
      ],
    },
  ],
  interestCost: [
    {
      id: 'debt',
      // Where prices are expected to rise faster than the interest, more debt costs less: so the direction isn't fixed.
      up: 'Interest on what the state has borrowed since the start',
      down: 'Less interest: the state owes less, or prices rise faster than the interest',
      from: 'publicDebt',
    },
  ],
  otherStateSpending: [],
  policyCost: [
    {
      id: 'policy',
      up: 'What the state does about the job losses',
      down: 'What the state does about the job losses',
      only: true,
    },
  ],
  budgetBalance: [
    {
      id: 'tax',
      up: 'The state takes in more tax',
      down: 'The state takes in less tax',
      moves: 'same',
      from: 'taxRevenue',
    },
    {
      id: 'welfare',
      up: 'Benefits cost less',
      down: 'Benefits cost more',
      moves: 'opposite',
      from: 'welfareCost',
    },
    {
      id: 'health',
      up: 'Health costs less',
      down: 'Health costs more',
      moves: 'opposite',
      from: 'healthCost',
    },
    {
      id: 'policing',
      up: 'Police and prisons cost less',
      down: 'Police and prisons cost more',
      moves: 'opposite',
      from: 'policingCost',
    },
    {
      id: 'interest',
      up: 'Interest costs less',
      down: 'Interest costs more',
      moves: 'opposite',
      from: 'interestCost',
    },
    {
      id: 'policy',
      up: 'What the state does about the job losses',
      down: 'What the state does about the job losses',
      only: true,
      moves: 'opposite',
      from: 'policyCost',
    },
  ],
  publicDebt: [
    {
      id: 'balance',
      up: 'The state borrows more',
      down: 'The state borrows less',
      moves: 'opposite',
      from: 'budgetBalance',
    },
  ],
  crimeCost: [
    {
      id: 'crime',
      up: 'More theft',
      down: 'Less theft',
      from: 'employed',
      effects: ['crime_property_unemployment'],
    },
  ],
  insuranceLosses: [
    {
      id: 'crime',
      up: 'More theft',
      down: 'Less theft',
      from: 'employed',
      effects: ['crime_property_unemployment'],
    },
  ],
  officeVacancy: [
    {
      id: 'desks',
      up: 'Fewer people work in offices',
      down: 'More people work in offices',
      from: 'employed',
      effects: ['office_vacancy_jobs'],
    },
  ],
  mortgageDefaults: [
    {
      id: 'jobless',
      up: 'People without work miss payments',
      down: 'More people have work and can pay',
      moves: 'opposite',
      from: 'employed',
      effects: ['mortgage_arrears_without_work', 'mortgage_default_unemployment'],
    },
    {
      id: 'homes',
      up: 'Homes are worth less, so more people stop paying',
      down: 'Homes are worth more, so fewer people stop paying',
      moves: 'opposite',
      from: 'housePrices',
      effects: [
        'mortgage_default_unemployment',
        'price_fall_alone',
        'mortgage_arrears_without_work',
      ],
    },
  ],
  badLoans: [
    {
      id: 'homes',
      up: 'More home loans fail',
      down: 'Fewer home loans fail',
      moves: 'same',
      from: 'mortgageDefaults',
    },
    {
      id: 'other',
      up: 'More other loans fail',
      down: 'Fewer other loans fail',
      moves: 'opposite',
      from: 'employed',
      effects: ['loan_default_unemployment'],
    },
    {
      id: 'offices',
      up: 'More loans on empty offices fail',
      down: 'Fewer loans on empty offices fail',
      moves: 'same',
      from: 'officeVacancy',
      effects: ['office_loan_default_vacancy'],
    },
  ],
  bankLosses: [
    {
      id: 'loans',
      up: 'More loans fail',
      down: 'Fewer loans fail',
      moves: 'same',
      from: 'badLoans',
      effects: ['bank_loss_given_default'],
    },
  ],
  housePrices: [
    {
      id: 'jobless',
      up: 'More people can buy',
      down: 'Fewer people can buy',
      moves: 'same',
      from: 'employed',
      effects: ['house_price_unemployment', 'house_price_adjust_months'],
    },
  ],
  gini: [
    {
      id: 'jobless',
      up: 'More people are without pay',
      down: 'Fewer people are without pay',
      moves: 'opposite',
      from: 'employed',
      effects: ['household_sharing'],
    },
    {
      id: 'pay',
      up: 'Pay differs more',
      down: 'Pay differs less',
      from: 'averagePay',
      effects: ['household_sharing'],
    },
    {
      id: 'owners',
      up: 'Owners get more from profits',
      down: 'Owners get less from profits',
      moves: 'same',
      from: 'profits',
      effects: [
        'profit_payout',
        'profit_payout_months',
        'profit_abroad_reference',
        'profits_in_inequality',
        'owners_share',
      ],
    },
    {
      id: 'policy',
      up: 'Everyone gets the same payment',
      down: 'Everyone gets the same payment',
      only: true,
      from: 'policyCost',
    },
  ],
  worry: [
    {
      id: 'speed',
      up: 'Unemployment has risen within a year',
      down: 'Unemployment has fallen within a year',
      effects: ['worry_per_unemployment_rise'],
    },
    {
      id: 'level',
      up: 'More people are out of work',
      down: 'Fewer people are out of work',
      moves: 'same',
      from: 'unemploymentRate',
      effects: ['worry_per_unemployment_level'],
    },
  ],
  resentment: [
    {
      id: 'jobless',
      up: 'More people are without work',
      down: 'Fewer people are without work',
      moves: 'opposite',
      from: 'employed',
      effects: ['resentment_without_work'],
    },
    {
      id: 'inequality',
      up: 'The gap between rich and poor grows',
      down: 'The gap between rich and poor shrinks',
      moves: 'same',
      from: 'gini',
      effects: ['resentment_inequality'],
    },
    {
      id: 'pay',
      up: 'Pay falls',
      down: 'Pay rises',
      moves: 'opposite',
      from: 'averagePay',
      effects: ['resentment_pay'],
    },
  ],
  unrestChance: [
    {
      id: 'jobless',
      up: 'More people are without work',
      down: 'Fewer people are without work',
      moves: 'opposite',
      from: 'employed',
      effects: ['unrest_unemployment', 'unrest_base'],
    },
    {
      id: 'inequality',
      up: 'The gap between rich and poor grows',
      down: 'The gap between rich and poor shrinks',
      moves: 'same',
      from: 'gini',
      effects: ['unrest_inequality'],
    },
  ],
  infantDeaths: [
    {
      id: 'girls',
      up: 'More baby girls die because incomes fall',
      down: 'Fewer baby girls die because incomes recover',
      moves: 'opposite',
      from: 'gdp',
      effects: [
        'infant_deaths_income_girls',
        'infant_deaths_sample_mortality_girls',
        'infant_deaths_plain_share',
        'infant_deaths_largest_fall',
      ],
    },
    {
      id: 'boys',
      up: 'More baby boys die because incomes fall',
      down: 'Fewer baby boys die because incomes recover',
      moves: 'opposite',
      from: 'gdp',
      effects: [
        'infant_deaths_income_boys',
        'infant_deaths_sample_mortality_boys',
        'infant_deaths_plain_share',
        'infant_deaths_largest_fall',
      ],
    },
  ],
  unrestCost: [
    {
      id: 'chance',
      up: 'Unrest is more likely',
      down: 'Unrest is less likely',
      moves: 'same',
      from: 'unrestChance',
      effects: ['unrest_output'],
    },
  ],
} as const satisfies Readonly<Record<MetricId, readonly CauseInfo[]>>;

/** One amount for each cause of a series. */
export type Amounts<M extends MetricId> = Readonly<
  Record<(typeof CAUSES)[M][number]['id'], number>
>;

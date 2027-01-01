/** Jobs, pay and those without work: what moves each series, which facts it starts from, and which studies it is only held against. */
import { SPENDING_CUTS } from './spending';
import { TIER_EFFECTS } from '../tiers';
import type { Causes, Facts } from './cause';
import { JOBS, WHO_TAKES_INFORMAL, TRADE } from './facts';
import { PLACE_EFFECTS } from './places';

export const WORK_CAUSES = {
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
        ...TIER_EFFECTS,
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
      effects: ['nonwork_time_value', 'informal_pay_crowding'],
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
      id: 'market',
      up: 'People working for themselves earn more on each sale',
      down: 'People working for themselves earn less on each sale',
      effects: ['spending_put_off'],
    },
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
        'nonwork_time_value',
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
    {
      id: 'prices',
      up: 'Things cost less to make than they would, so the same pay buys more',
      down: 'Things cost more to make than they would, so the same pay buys less',
      effects: ['cost_price_pass_through', 'wage_curve'],
    },
  ],
  labourIncome: [
    {
      id: 'market',
      up: 'People working for themselves receive higher prices',
      down: 'People working for themselves discount what they sell',
      effects: ['spending_put_off'],
    },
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
    {
      id: 'informal',
      up: 'People earn in informal work what buyers no longer spend at companies',
      down: 'Those in informal work earn less, as more people share the same customers',
      effects: ['nonwork_time_value', 'informal_pay_gap', 'informal_pay_crowding'],
    },
    {
      id: 'prices',
      up: 'Things cost less to make than they would, so the same pay buys more',
      down: 'Things cost more to make than they would, so the same pay buys less',
      effects: ['cost_price_pass_through', 'wage_curve'],
    },
  ],
  informalIncome: [
    {
      id: 'others',
      up: 'Buyers spend it here instead of with those who were in informal work before',
      down: 'Buyers spend it here instead of with those who were in informal work before',
      only: true,
      effects: [
        'nonwork_time_value',
        'informal_pay_gap',
        'lasting_pay_loss',
        'informal_pay_crowding',
      ],
    },
    {
      id: 'companies',
      up: 'Buyers spend it here instead of at companies',
      down: 'Cheaper informal work leaves buyers more to spend at companies',
      effects: [
        'nonwork_time_value',
        'informal_pay_gap',
        'lasting_pay_loss',
        'informal_pay_crowding',
      ],
    },
  ],
} as const satisfies Causes;

export const WORK_FACTS = {
  employed: [...JOBS, ...WHO_TAKES_INFORMAL],
  unemploymentRate: ['workforce', 'unemployment_rate', ...WHO_TAKES_INFORMAL],
  jobsLostShock: JOBS,
  jobsLostKnockOn: [
    ...JOBS,
    'employment_by_sector',
    'group_by_sector',
    'construction_share_by_buyer',
    ...TRADE,
  ],
  jobsCreated: [...JOBS, 'job_finding_rate'],
  averagePay: [
    'average_pay',
    'workforce',
    'gdp',
    'labour_share',
    'pay_by_group',
    'sector_value_added',
    'employment_by_sector',
    'unemployment_rate',
    ...WHO_TAKES_INFORMAL,
    'consumption_import_share',
  ],
  labourIncome: [
    'gdp',
    'labour_share',
    'pay_by_group',
    'sector_value_added',
    'employment_by_sector',
  ],
  // The poverty line stands beside it in words, no rule reads it.
  informalIncome: [
    'workforce',
    'pay_by_group',
    'average_pay',
    ...WHO_TAKES_INFORMAL,
    'poverty_line',
  ],
} as const satisfies Facts;

/** What studies found on questions that the model answers in another way. The reader sees them, no run changes with them. */
export const WORK_EVIDENCE: readonly string[] = [
  'job_multiplier',
  'lasting_pay_loss_high_unemployment',
  // Our old rule for jobs that follow sales, replaced by jobs_per_output_*. It leaves model/effects/model.ts.
  'jobs_per_sales',
  // How many who lost formal jobs work informally some years later, in Brazil. The run lets people choose what leaves them more
  // (src/engine/model/choice.ts), and this is what it is held against.
  'informal_absorption_share',
  // How much newcomers to informal work add, for a slump in Brazil. The run has its customers pay for it: what those who were there
  // before lose and what companies add less come to all that newcomers earn, so this would count it a second time.
  'informal_entry_added_output',
  // The rule of the team for who retires after a layoff, replaced by early_exit_retire_share. It leaves model/effects/model.ts.
  'early_retirement',
  // Shares by age at the layoff. The model reads them through early_exit_*, weighted by the age of each country's workers.
  ...['y15_44', 'y45_54', 'y55_59', 'y60_64', 'y65'].flatMap(band => [
    `early_retirement_${band}`,
    `disabled_after_job_loss_${band}`,
  ]),
];

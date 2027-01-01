/** Crime, worry, unrest and health: what moves each series, which facts it starts from, and which studies it is only held against. */
import type { Causes, Facts } from './cause';
import { WHO_TAKES_INFORMAL } from './facts';

export const SOCIETY_CAUSES = {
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
  worry: [
    {
      id: 'speed',
      up: 'Within a year more people have lost their job, those in informal work since among them',
      down: 'Within a year fewer people are without a job, those in informal work among them',
      effects: ['worry_per_unemployment_rise'],
    },
    {
      id: 'level',
      up: 'More people are without a job, or in informal work since they lost it',
      down: 'Fewer people are without a job',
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
    {
      id: 'orders',
      up: 'Less damage can only help fill orders still waiting',
      down: 'There is less output to lose',
    },
  ],
} as const satisfies Causes;

export const SOCIETY_FACTS = {
  crimeCost: ['gdp', 'business_crime_cost'],
  insuranceLosses: ['gdp', 'insured_theft_losses'],
  worry: ['unemployment_rate', ...WHO_TAKES_INFORMAL],
  resentment: ['trust_in_government', 'gini'],
  unrestChance: ['gini'],
  unrestCost: ['gdp'],
  infantDeaths: [
    'gdp',
    'population',
    'birth_rate',
    'sex_ratio_at_birth',
    'infant_mortality_girls',
    'infant_mortality_boys',
  ],
} as const satisfies Facts;

/** What studies found on questions that the model answers in another way. The reader sees them, no run changes with them. */
export const SOCIETY_EVIDENCE: readonly string[] = [
  'alcohol_deaths_after_job_loss',
  'fertility_after_job_loss',
  'mental_illness_unemployment',
  'overdose_unemployment',
  'suicide_unemployment',
  'suicide_unemployment_population',
];

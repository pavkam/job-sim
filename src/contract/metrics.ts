/** The main series of a run. Money is a yearly rate in US dollars of the data year, without inflation. */
import type { Unit } from './provenance';

export interface MetricInfo {
  readonly id: string;
  readonly unit: Unit;
  /** Whether more of it is good news. */
  readonly better: 'more' | 'less';
  /** How countries add up to the world: a sum, or an average weighted by starting workforce or starting GDP. */
  readonly combine: 'sum' | 'people' | 'gdp';
  readonly name: string;
  /** Plain words, shown in the app. */
  readonly what: string;
}

export const METRICS = [
  {
    id: 'employed',
    unit: 'people',
    better: 'more',
    combine: 'sum',
    name: 'People working',
    what: 'Everyone with a job, old or new',
  },
  {
    id: 'unemploymentRate',
    unit: 'share',
    better: 'less',
    combine: 'people',
    name: 'Unemployment',
    what: 'Out of work, as a share of everyone who works or looks for work',
  },
  {
    id: 'jobsLostShock',
    unit: 'people',
    better: 'less',
    combine: 'sum',
    name: 'Jobs lost to the shock',
    what: 'All jobs lost so far to the losses in your scenario',
  },
  {
    id: 'jobsLostKnockOn',
    unit: 'people',
    better: 'less',
    combine: 'sum',
    name: 'Jobs lost as a result',
    what: 'Further jobs lost because customers spend less. Below zero, jobs gained because they spend more',
  },
  {
    id: 'jobsCreated',
    unit: 'people',
    better: 'more',
    combine: 'sum',
    name: 'New jobs filled',
    what: 'People who took one of the new jobs in your scenario',
  },
  {
    id: 'averagePay',
    unit: 'usd_per_year',
    better: 'more',
    combine: 'people',
    name: 'Average pay',
    what: 'Yearly pay before tax of those who work',
  },
  {
    id: 'labourIncome',
    unit: 'usd_per_year',
    better: 'more',
    combine: 'sum',
    name: 'Earned income',
    what: 'What all workers earn together in a year',
  },
  {
    id: 'consumption',
    unit: 'usd_per_year',
    better: 'more',
    combine: 'sum',
    name: 'Household spending',
    what: 'What households spend in a year',
  },
  {
    id: 'investment',
    unit: 'usd_per_year',
    better: 'more',
    combine: 'sum',
    name: 'Investment',
    what: 'What is invested in buildings, machines and knowledge in a year',
  },
  {
    id: 'capacity',
    unit: 'usd_per_year',
    better: 'more',
    combine: 'sum',
    name: 'What companies can produce',
    what: 'Output in a year if everything found a buyer',
  },
  {
    id: 'gdp',
    unit: 'usd_per_year',
    better: 'more',
    combine: 'sum',
    name: 'GDP',
    what: 'Everything produced and sold in a year',
  },
  {
    id: 'profits',
    unit: 'usd_per_year',
    better: 'more',
    combine: 'sum',
    name: 'Company profits',
    what: 'What is left to companies in a year after pay and other costs',
  },
  {
    id: 'taxRevenue',
    unit: 'usd_per_year',
    better: 'more',
    combine: 'sum',
    name: 'Tax income',
    what: 'All taxes and social contributions in a year',
  },
  {
    id: 'taxOnPay',
    unit: 'usd_per_year',
    better: 'more',
    combine: 'sum',
    name: 'Tax on pay',
    what: 'Income tax and social contributions in a year',
  },
  {
    id: 'taxOnSpending',
    unit: 'usd_per_year',
    better: 'more',
    combine: 'sum',
    name: 'Tax on spending',
    what: 'Sales taxes, customs and the like in a year',
  },
  {
    id: 'taxOnProfits',
    unit: 'usd_per_year',
    better: 'more',
    combine: 'sum',
    name: 'Tax on companies',
    what: 'Tax on company profits in a year',
  },
  {
    id: 'otherStateIncome',
    unit: 'usd_per_year',
    better: 'more',
    combine: 'sum',
    name: 'Other income of the state',
    what: 'Tax on property, other taxes and everything else the state takes in within a year',
  },
  {
    id: 'welfareCost',
    unit: 'usd_per_year',
    better: 'less',
    combine: 'sum',
    name: 'Welfare costs',
    what: 'What the state pays in a year in benefits and other support',
  },
  {
    id: 'healthCost',
    unit: 'usd_per_year',
    better: 'less',
    combine: 'sum',
    name: 'Health costs',
    what: 'What the state spends on health in a year',
  },
  {
    id: 'policingCost',
    unit: 'usd_per_year',
    better: 'less',
    combine: 'sum',
    name: 'Police and prisons',
    what: 'What the state spends on police and prisons in a year',
  },
  {
    id: 'interestCost',
    unit: 'usd_per_year',
    better: 'less',
    combine: 'sum',
    name: 'Interest',
    what: 'What the state pays in a year on its debt',
  },
  {
    id: 'otherStateSpending',
    unit: 'usd_per_year',
    better: 'more',
    combine: 'sum',
    name: 'Everything else the state pays for',
    what: 'Schools, roads, defence and the rest. The model keeps it as it is',
  },
  {
    id: 'policyCost',
    unit: 'usd_per_year',
    better: 'less',
    combine: 'sum',
    name: 'Cost of what the state does about it',
    what: 'What the chosen answer to the job losses costs in a year. Zero without one',
  },
  {
    id: 'budgetBalance',
    unit: 'usd_per_year',
    better: 'more',
    combine: 'sum',
    name: 'State budget',
    what: 'Income minus spending of the state in a year. Below zero it borrows',
  },
  {
    id: 'publicDebt',
    unit: 'share_of_gdp',
    better: 'less',
    combine: 'gdp',
    name: 'State debt',
    what: 'Debt of the state compared with a year of GDP before the shock',
  },
  {
    id: 'crimeCost',
    unit: 'usd_per_year',
    better: 'less',
    combine: 'sum',
    name: 'Cost of crime to business',
    what: 'What theft and other crime costs companies in a year',
  },
  {
    id: 'insuranceLosses',
    unit: 'usd_per_year',
    better: 'less',
    combine: 'sum',
    name: "Insurers' theft losses",
    what: 'What insurers pay out for theft in a year',
  },
  {
    id: 'officeVacancy',
    unit: 'share',
    better: 'less',
    combine: 'gdp',
    name: 'Empty offices',
    what: 'Share of office space that stands empty',
  },
  {
    id: 'mortgageDefaults',
    unit: 'share',
    better: 'less',
    combine: 'gdp',
    name: 'Mortgages not repaid',
    what: 'Share of home loans in serious arrears',
  },
  {
    id: 'badLoans',
    unit: 'share',
    better: 'less',
    combine: 'gdp',
    name: 'Bad loans',
    what: 'Share of all bank loans that are not being repaid',
  },
  {
    id: 'bankLosses',
    unit: 'usd_per_year',
    better: 'less',
    combine: 'sum',
    name: 'Bank losses',
    what: 'What banks lose in a year on loans that fail',
  },
  {
    id: 'housePrices',
    unit: 'index',
    better: 'more',
    combine: 'gdp',
    name: 'House prices',
    what: 'Compared with the start, which is 100',
  },
  {
    id: 'gini',
    unit: 'share',
    better: 'less',
    combine: 'people',
    name: 'Inequality',
    what: 'Gini coefficient: 0 if everyone had the same income, 100 if one person had it all',
  },
  {
    id: 'resentment',
    unit: 'index',
    better: 'less',
    combine: 'people',
    name: 'Resentment',
    what: 'How bitter people are about their situation, 0 to 100. An index we made, not a survey result',
  },
  {
    id: 'unrestChance',
    unit: 'share',
    better: 'less',
    combine: 'people',
    name: 'Chance of unrest',
    what: 'Chance that serious unrest breaks out within a year',
  },
  {
    id: 'unrestCost',
    unit: 'usd_per_year',
    better: 'less',
    combine: 'sum',
    name: 'Damage from unrest',
    what: 'Expected damage to output in a year',
  },
] as const satisfies readonly MetricInfo[];

export type MetricId = (typeof METRICS)[number]['id'];
export const METRIC_IDS: readonly MetricId[] = METRICS.map(metric => metric.id);

export function metricInfo(id: MetricId): MetricInfo {
  return METRICS.find(metric => metric.id === id)!;
}

/** Series that exist for every country in a world run, for the colours of the map. */
export const WORLD_METRIC_IDS = [
  'employed',
  'unemploymentRate',
  'gdp',
  'averagePay',
  'taxRevenue',
  'budgetBalance',
  'housePrices',
  'gini',
  'resentment',
  'unrestChance',
] as const satisfies readonly MetricId[];
export type WorldMetricId = (typeof WORLD_METRIC_IDS)[number];

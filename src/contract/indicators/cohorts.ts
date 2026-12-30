/** People at risk, as a survey counted them. In data/facts/cohorts*.csv, the category is a cohort of data/taxonomy/cohorts.csv. */
import type { Indicator } from './indicator';

export const COHORTS = [
  {
    id: 'displaced_per_year',
    unit: 'ratio',
    by: 'cohort',
    topic: 'labour',
    need: 'app',
    what: 'How often people in this cohort lose their job in a mass layoff, compared with all workers',
  },
  {
    id: 'liquid_savings_months',
    unit: 'months',
    by: 'cohort',
    topic: 'labour',
    need: 'app',
    what: 'Months of income that people in this cohort have saved in money they can reach',
  },
  {
    id: 'homeowner_share',
    unit: 'share',
    by: 'cohort',
    topic: 'labour',
    need: 'app',
    what: 'Share of people in this cohort who own their home',
  },
  {
    id: 'mortgage_share',
    unit: 'share',
    by: 'cohort',
    topic: 'labour',
    need: 'app',
    what: 'Share of people in this cohort who pay off a home loan',
  },
  {
    id: 'equity_holding_share',
    unit: 'share',
    by: 'cohort',
    topic: 'labour',
    need: 'app',
    what: 'Share of people in this cohort who own shares, directly or through funds',
  },
  {
    id: 'degree_share',
    unit: 'share',
    by: 'cohort',
    topic: 'labour',
    need: 'app',
    what: 'Share of people in this cohort with a university degree',
  },
  {
    id: 'median_age',
    unit: 'years',
    by: 'cohort',
    topic: 'labour',
    need: 'app',
    what: 'Age of the middle person in this cohort',
  },
] as const satisfies readonly Indicator[];

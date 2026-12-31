import type { NodeId } from './ids';
import type { MetricId } from './metrics';

/** What a country could do about it. One at a time can be added to a scenario. The order says nothing about which is better. */
export interface Why {
  readonly more?: string;
  readonly less?: string;
}

export interface PolicyInfo {
  readonly id: string;
  readonly name: string;
  /** How much of it, in plain words. The same for every country. */
  readonly size: string;
  /** Where the money comes from, in plain words. */
  readonly paidBy: string;
  /** What economists argue about, both sides. */
  readonly argue: string;
  /**
   * Why a number is higher or lower than in the same run without the answer. Which way it goes differs between countries and
   * months, so take the sentence of the way it went. Where there is none, say nothing.
   */
  readonly why: Readonly<Partial<Record<MetricId | NodeId | 'fifths', Why>>>;
  /** Records in model/effects that set what it does. */
  readonly effects: readonly string[];
}

/** Draw the screen from this list: what the evidence can't carry is left out. */
export const POLICIES = [
  {
    id: 'benefits',
    name: 'Longer, higher benefits',
    size: '60% of former pay for as long as people look, up to 1% of GDP a year',
    paidBy: 'The state borrows it',
    argue:
      'It keeps up what people can spend. Some look for work for longer. How much longer is disputed.',
    why: {
      employed: {
        more: 'People spend more, so companies sell more and need more people.',
        less: 'People can look for longer. Where most work is informal, fewer have to fall back on it.',
      },
      unemploymentRate: {
        more: 'People can look for longer. Where most work is informal, fewer have to fall back on it.',
        less: 'People spend more, so companies sell more and need more people.',
      },
      noIncome: { less: 'The money goes first to those who get no unemployment benefits.' },
      gdp: {
        more: 'People without work spend more, so companies sell more.',
        less: 'Where most work is informal, fewer fall back on it. They make and sell less, and less is built.',
      },
      averagePay: { less: 'More people look for work, and that holds pay down.' },
      publicDebt: {
        more: 'The state borrows the money. Some of it comes back in taxes, but not all.',
      },
      fifths: {
        less: 'Many people without work are at the bottom, and they have more to live on.',
      },
      crime: {
        less: 'Fewer people have no money at all, and among them the rise in crime is strongest.',
      },
    },
    effects: [
      'policy_budget',
      'policy_benefit_floor',
      'benefit_duration_search',
      'benefit_level_search',
      'consumption_drop_per_replacement',
    ],
  },
  {
    id: 'training',
    name: 'Help into other work',
    size: 'Training and help with the search, up to 1% of GDP a year',
    paidBy: 'The state borrows it',
    argue:
      'It helps after a year or two. How many only take a job that others would have got is disputed.',
    why: {
      employed: {
        more: 'Some find jobs nobody else could fill, and schools take on teachers. Others take a job that someone else would have got.',
      },
      unemploymentRate: {
        less: 'Some find jobs nobody else could fill, and schools take on teachers. Others take a job that someone else would have got.',
      },
      gdp: { more: 'Schools teach more, more people work, and they spend what they earn.' },
      publicDebt: {
        more: 'The state borrows the money, and only a part of it comes back in taxes.',
      },
    },
    effects: [
      'policy_budget',
      'almp_cost_per_place',
      'almp_employment_short',
      'almp_employment_medium',
      'almp_employment_long',
      'almp_displacement',
      'almp_displacement_rate',
    ],
  },
  {
    id: 'shortTime',
    name: 'Share the work',
    size: 'Fewer hours, part of the pay from the state, up to 1% of GDP a year',
    paidBy: 'The state borrows it',
    argue: 'It saves jobs in a short slump. If the work is gone for good, it delays the move.',
    why: {
      employed: { more: 'Fewer people are laid off while the state pays for shorter hours.' },
      unemploymentRate: {
        less: 'Fewer people are laid off while the state pays for shorter hours.',
      },
      gdp: { more: 'Fewer people lose their income, so they spend more.' },
      publicDebt: {
        more: 'Most of the money goes to people whose job wasn’t in danger.',
        less: 'In our model more comes back than it costs. It is too hopeful here.',
      },
      crime: {
        more: 'Some people are laid off later than without it, so crime comes later too.',
        less: 'Fewer people are laid off, or not yet.',
      },
    },
    effects: [
      'policy_budget',
      'policy_short_time_months',
      'stw_cost_per_place',
      'stw_jobs_saved',
      'stw_after_end',
    ],
  },
  {
    id: 'publicJobs',
    name: 'The state hires people',
    size: 'Work in care or schools at half of average pay, up to 1% of GDP a year',
    paidBy: 'The state borrows it',
    argue:
      'It gives work at once. How many jobs companies then drop is disputed: none, or 3 for every 2.',
    why: {
      employed: {
        more: 'The state hires people who look for work. Companies may refill fewer places because of it.',
      },
      unemploymentRate: {
        less: 'The state hires people who look for work. Companies may refill fewer places because of it.',
      },
      noIncome: { less: 'The state hires those who get no unemployment benefits.' },
      gdp: { more: 'Their work counts as output, and they spend their pay.' },
      publicDebt: {
        more: 'The state borrows their pay. Some of it comes back in taxes and saved benefits, but not all.',
      },
      investment: { more: 'Companies sell more, so they invest more.' },
      crime: { less: 'Fewer people are without work.' },
    },
    effects: [
      'policy_budget',
      'policy_public_pay',
      'policy_public_months',
      'public_jobs_crowding_out',
    ],
  },
  {
    id: 'profitTax',
    name: 'Tax profits, pay everyone',
    size: 'Half of what profits have risen, up to 1% of GDP a year',
    paidBy: 'Companies, out of higher profits',
    argue:
      'It shares the gains. How much less companies invest, and what they move abroad, is disputed.',
    why: {
      fifths: {
        less: 'Everyone gets the same amount. That is a lot for those with little, and little for those with a lot.',
      },
      investment: { less: 'Companies keep less of their higher profits, so they invest less.' },
      consumption: { more: 'People with little spend most of what they get.' },
      gdp: {
        more: 'What people buy in addition weighs more than what companies invest less.',
        less: 'What companies invest less weighs more than what people buy in addition.',
      },
      publicDebt: {
        less: 'The tax pays for all of it, and people buy more, which brings in other taxes.',
      },
    },
    effects: [
      'policy_budget',
      'policy_profit_share',
      'profit_tax_collected',
      'profit_tax_investment',
      'mpc_by_band',
    ],
  },
  {
    id: 'cheaperHiring',
    name: 'Cheaper hiring',
    size: 'New hires at below average pay cost companies about 3% less for a year',
    paidBy: 'The state borrows it',
    argue:
      'For one year it brought jobs at a low price. If it stays, each job costs about four times more.',
    effects: [
      'policy_budget',
      'policy_hiring_credit',
      'hiring_credit_jobs',
      'hiring_credit_lasting',
      'hiring_credit_slump',
      'hiring_credit_anyway',
    ],
    why: {
      employed: { more: 'Companies hire some people they wouldn’t have hired without the money.' },
      unemploymentRate: {
        less: 'Companies hire some people they wouldn’t have hired without the money.',
      },
      gdp: { more: 'More people work, and they spend what they earn.' },
      publicDebt: {
        more: 'Most of the money goes to hires that would have come anyway.',
        less: 'In our model a little more comes back than it costs. That is too hopeful.',
      },
      profits: { more: 'The money goes to companies, and they sell more.' },
    },
  },
] as const satisfies readonly PolicyInfo[];

export type PolicyId = (typeof POLICIES)[number]['id'];
export const POLICY_IDS: readonly PolicyId[] = POLICIES.map(({ id }) => id);

import type { PlaceId } from '../../../contract';

/** What decides how many of those out of work end up in each place. */
export const PLACE_EFFECTS = {
  benefits: ['reemployment_long_ratio', 'downgrade_share', 'upward_moves', 'support_counts_from'],
  noIncome: [
    'reemployment_long_ratio',
    'downgrade_share',
    'upward_moves',
    'nonwork_time_value',
    'support_counts_from',
  ],
  leftWorkforce: ['exit_workforce', 'return_to_workforce'],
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

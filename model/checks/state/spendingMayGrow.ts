import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const spendingMayGrow: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The words of the source were compared with the number. No second source was read',
  )
    .own()
    .of({ BRA: every(3) }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Complementary Law 200 article 5. Real spending growth is bounded above and below. Missing the primary target lowers the revenue multiplier to half.',
    from.braLcp200,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    BRA: {
      highest: [0.025, 0, 2023, 0.025, 2023],
      lowest: [0.006, 0, 2023, 0.006, 2023],
      of_revenue_growth: [0.7, 0, 2023, 0.7, 2023],
    },
  }),
];

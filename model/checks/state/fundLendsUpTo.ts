import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const fundLendsUpTo: readonly Check[] = [
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'Another paper reports the same limit from the same decree.',
    from.kwtDecree2026B,
  )
    .own()
    .with(['value', 'off', 'year'], { KWT: [0.1, 0, 2026] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the amounts again and worked it out. All loans together over the fund',
    from.kwtDecree2026,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { KWT: [0.1, 0, 2026, 0.1, 2026] }),
];

import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const fundMayGive: readonly Check[] = [
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'The fund itself says the same.',
    from.ifswfSgp,
  )
    .own()
    .with(['value', 'off', 'year'], { SGP: [0.5, 0, 2025] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the amounts again and worked it out. The most that the state may spend of what is expected, not of what was earned',
    from.sgpNirc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { SGP: [0.5, 0, 2025, 0.5, 2025] }),
];

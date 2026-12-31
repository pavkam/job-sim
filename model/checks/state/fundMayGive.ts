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
];

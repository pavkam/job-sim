import { check, type Check } from '../../kit/check';

export const localRentsOver: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'The text of the law was read twice.',
  )
    .own()
    .of({ DEU: 'whole' }),
];

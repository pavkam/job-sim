import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const fundGivesPerIncome: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read once, by one person.',
  )
    .own()
    .of({ 'AZE GUY NOR': 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What happened in the first three months of 2026: 800 billion tenge out, 784 billion in. Ours is the plan for all of 2027.',
    from.kazTransfers,
  )
    .own()
    .with(['value', 'off', 'year'], { KAZ: [1.02, -12.3, 2026] }),
];

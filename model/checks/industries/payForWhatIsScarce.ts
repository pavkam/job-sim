import { check, every, type Check } from '../../kit/check';

export const payForWhatIsScarce: readonly Check[] = [
  check(
    'total',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Inputs, taxes on products and value added of these CPA codes add up to their output within 0.00%.',
  )
    .own()
    .of({ WLD: every(28) }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'No second table with the same split was read yet; WIOD and FIGARO could give one for other countries.',
  )
    .own()
    .of({ WLD: every(28) }),
];

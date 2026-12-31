import { check, every, type Check } from '../../kit/check';

export const nobodyElseEarns: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'The same guess comes to 34.6% in the United States, where the count gives 31.9%',
  )
    .own()
    .of({ 'BRA IND': every(4) }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Couples of which one or both work add up to all people in couples who work',
  )
    .own()
    .of({ DEU: every(4) }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Nobody else publishes this. The money at the bank in the same files comes to $10,500 for the middle home that has any, and to $10,080 in the table of the Census Bureau for 2023',
  )
    .own()
    .of({ USA: every(4) }),
];

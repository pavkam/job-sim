import { check, type Check } from '../../kit/check';

export const heldOnTo: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second source was read.',
  )
    .own()
    .of({
      BRN: 'SGD',
      'BTN NPL': 'INR',
      'KIR NRU TUV': 'AUD',
      LIE: 'CHF',
      'LSO NAM SWZ': 'ZAR',
      MAC: 'HKD',
    }),
];

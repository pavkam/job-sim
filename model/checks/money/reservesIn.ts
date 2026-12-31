import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const reservesIn: readonly Check[] = [
  check(
    'total',
    'agrees',
    'researcher-1',
    '2026-12-29',
    'The six shares of 2026-Q3 add up to 1; COFER publishes no second count of reserves by currency',
    from.imfCofer,
  )
    .own()
    .with(['value', 'off'], {
      WLD: { other: [1, 0], CNY: [1, 0], EUR: [1, 0], GBP: [1, 0], JPY: [1, 0], USD: [1, 0] },
    }),
];

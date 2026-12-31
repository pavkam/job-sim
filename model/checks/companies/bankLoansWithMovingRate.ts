import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const bankLoansWithMovingRate: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'It can’t be more than all that ends or gets a new rate within 12 months, {a}%. No other publisher has it for loans that are running',
  ).with(['a'], {
    AUT: [70.4],
    BEL: [46.9],
    CYP: [84.1],
    DEU: [42.9],
    ESP: [76.8],
    FRA: [49.8],
    LUX: [68.1],
    MLT: ['90.0'],
    NLD: [55.5],
  }),
  check(
    'total',
    'differs_open',
    'researcher-1',
    '2026-12-30',
    'All loans of companies that the part was taken from, in trillions of reais, against the monthly note of the central bank. The file has every lender that reports single loans, and its publisher says that it can differ from the note. How much of the gap comes from that is not published',
    from.bcbCreditNote202610,
  )
    .own()
    .with(['value', 'off', 'compared'], { BRA: [2.7, 10.5, 2.98] }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'People owe much on cards and overdrafts, so the part of companies alone may be lower. No other publisher has it',
  ).of({ TUR: 'whole' }),
];

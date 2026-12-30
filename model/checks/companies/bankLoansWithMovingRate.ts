import { check, type Check } from '../../kit/check';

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
];

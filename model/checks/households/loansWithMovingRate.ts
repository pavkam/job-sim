import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const loansWithMovingRate: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'It can’t be more than all that ends or gets a new rate within 12 months, {a}%. No other publisher has it for loans that are running',
  ).with(['a'], {
    AUT: ['41.0'],
    BEL: [9.1],
    CYP: [76.9],
    DEU: [10.8],
    ESP: [49.5],
    EST: [94.2],
    FIN: [94.5],
    FRA: ['5.0'],
    GRC: [69.1],
    IRL: [44.9],
    ITA: [34.1],
    LTU: [83.4],
    LUX: [44.7],
    LVA: [86.2],
    MLT: [82.1],
    NLD: [11.9],
    PRT: [65.6],
    SVN: ['20.0'],
  }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'It can’t be more than what ends or gets a new rate within 12 months, 98% (BSI.Q.BG.N.A.A20.KF and KKF, with loans made for up to a year, 4 quarters to 2026-Q3)',
  )
    .own()
    .of({ BGR: 'whole' }),
  check(
    'total',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'All loans of people that the part was taken from, in trillions of reais, against the monthly note of the central bank. The file has every lender that reports single loans, and its publisher says that it can differ from the note',
    from.bcbCreditNote202610,
  ).with(['value', 'off', 'compared'], { BRA: [4.7, 2.5, 4.82] }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The sum was tested on 19 countries, not on this one',
  )
    .own()
    .of({ 'CZE DNK HUN POL ROU': 'whole' }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'It can’t be more than what ends or gets a new rate within 12 months, 42% (BSI.Q.HR.N.A.A20.KF and KKF, with loans made for up to a year, 4 quarters to 2026-Q3)',
  )
    .own()
    .of({ HRV: 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'Until 2014 the office published the amounts too, credit lines among them: 93.1%. For the same year our sum gives 90.0%',
    from.ssbLoansByFixation,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { NOR: [0.931, -3.4, 2014, 0.9] }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'It can’t be more than what ends or gets a new rate within 12 months, 14% (BSI.Q.SK.N.A.A20.KF and KKF, with loans made for up to a year, 4 quarters to 2026-Q3)',
  )
    .own()
    .of({ SVK: 'whole' }),
  check(
    'total',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'The four groups by length add up to all loans. No other publisher has this part',
  )
    .own()
    .of({ SWE: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'The part of purchases by card that costs no interest isn’t published, so the part that really pays a moving rate is lower. No other publisher has it',
  ).of({ TUR: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'At most 12.8% if all home loans with a rate that can move did so. Balances paid in full each month cost no interest and are in it',
  ).of({ USA: 'whole' }),
];

import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const loansWithMovingRate: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'It can’t be more than all that ends or gets a new rate within 12 months, {a}%. No other publisher has it for loans that are running',
  )
    .own()
    .with(['a'], {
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
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Worked out again with each month counted by the money lent in it (MIR, new home loans, {a} months), where our sum counts all months the same. On 19 countries that publish the part this way is off by 8 points on average, like ours',
    from.ecbMir,
  ).with(['value', 'off', 'year', 'a'], {
    BGR: [0.985, 0.5, 2026, 237],
    CZE: [0.058, -3.9, 2026, 167],
    DNK: [0.333, -7.5, 2026, 135],
    SVK: [0.034, -43.3, 2026, 226],
  }),
  check(
    'total',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'All loans of people that the part was taken from, in trillions of reais, against the monthly note of the central bank. The file has every lender that reports single loans, and its publisher says that it can differ from the note',
    from.bcbCreditNote202610,
  )
    .own()
    .with(['value', 'off', 'compared'], { BRA: [4.7, 2.5, 4.82] }),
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
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'Worked out again with each month counted by the money lent in it (MIR, new home loans, {a} months), where our sum counts all months the same. On 19 countries that publish the part this way is off by 8 points on average, like ours',
    from.ecbMir,
  ).with(['value', 'off', 'year', 'a'], {
    HRV: [0.13, -40.8, 2026, 179],
    HUN: [0.125, -37.6, 2026, 173],
    POL: [0.535, -16.3, 2026, 189],
  }),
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
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-31',
    'Worked out again with each month counted by the money lent in it (MIR, new home loans, 195 months), where our sum counts all months the same. On 19 countries that publish the part this way is off by 8 points on average, like ours. Here the two are 20 points apart, more than the range of either',
    from.ecbMir,
  ).with(['value', 'off', 'year'], { ROU: [0.426, -32.4, 2026] }),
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
  )
    .own()
    .of({ TUR: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'At most 12.8% if all home loans with a rate that can move did so. Balances paid in full each month cost no interest and are in it',
  )
    .own()
    .of({ USA: 'whole' }),
];

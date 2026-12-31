import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const bankLoansWithMovingRate: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'It can’t be more than all that ends or gets a new rate within 12 months, {a}%. No other publisher has it for loans that are running',
  )
    .own()
    .with(['a'], {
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
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'The Bank of England writes that over 80% of ordinary loans to small and medium-sized companies float. The same sum for these companies gives 76.5%, with the loans of the pandemic that all had a fixed rate',
    from.boeOvergroundSmall2024,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { GBR: [0.8, -4.3, 2024, 0.765] }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'An older report of the same bank, chart IV-1-15, measured: the part of loans with a floating rate at the largest and the regional banks together, fiscal 2023',
    from.bojFsr202410,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: [0.563, 0.1, 2023] }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The same article gives 29.5% with a fixed rate, and both add up to 100%',
  )
    .own()
    .of({ KOR: 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'Until 2014 the office published the amounts too, credit lines among them: 96.5%. For the same year our sum gives 96.0%',
    from.ssbLoansByFixation,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { NOR: [0.965, -0.5, 2014, 0.96] }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'Only the central bank has this',
  )
    .own()
    .of({ RUS: 'whole' }),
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
    'People owe much on cards and overdrafts, so the part of companies alone may be lower. No other publisher has it',
  )
    .own()
    .of({ TUR: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'No second figure for companies alone. Of all loans of American banks but first loans on homes, 66.9% ended or got a new rate within a year in September 2026 (FDIC, sums of LNOT3LES and LNOT3T12 over the six groups). That counts loans on offices and cars too, which more often have a fixed rate',
  )
    .own()
    .of({ USA: 'whole' }),
];

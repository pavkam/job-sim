/** Share of bank loans that are not being repaid: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('measured', from.worldBank, 'FB.AST.NPER.ZS', {
    note: 'Bank nonperforming loans to gross loans',
  }).of({
    ESP: { 2015: 0.05091745957, 2014: 0.063826785, 2013: 0.07123736191, 2012: 0.05710263499 },
    GRC: {
      2015: 0.3570686888,
      2014: 0.2999453747,
      2013: 0.2781473906,
      2012: 0.1571822403,
      2011: 0.09199460876,
      2010: 0.05622955164,
      2009: 0.03773709448,
      2008: 0.02470196808,
    },
    USA: {
      2013: 0.02452391182,
      2012: 0.03317291624,
      2011: 0.03781504473,
      2010: 0.04387743094,
      2009: 0.04959904136,
    },
    BRA: {
      2013: 0.028573,
      2014: 0.022517,
      2015: 0.028465,
      2016: 0.030816,
      2017: 0.028789,
      2018: 0.025979,
    },
    NGA: { 2014: 0.029631, 2015: 0.048609, 2016: 0.128151, 2017: 0.148096, 2018: 0.116745 },
    SAU: { 2014: 0.010803, 2015: 0.01237, 2016: 0.013834, 2017: 0.016136, 2018: 0.019523 },
  }),
  ...past('measured', from.wbGfdd, 'GFDD.SI.02 (World Bank source 32)', {
    note: 'Bank nonperforming loans to gross loans; WDI has none for this year.',
  }).of({
    DEU: { 2007: 0.027, 2008: 0.029, 2009: 0.033, 2010: 0.032, 2011: 0.0303 },
    THA: { 1998: 0.429, 1999: 0.386, 2000: 0.177 },
  }),
  ...past(
    'measured',
    from.kawaiTakayasu2000,
    'p. 11 (PDF): end-{year}, B487 billion in NPLs on the books of commercial banks, 11.5% of gross loans',
    {
      note: 'Commercial banks only, as the study reports it; Thai rules then classified loans loosely, so this understates.',
    },
  ).of({ THA: { 1996: 0.115 } }),
];
export const checks: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-29',
    'No second source found for this year',
  )
    .own()
    .of({ DEU: '2007', THA: '2000' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-29',
    'ECB CBD2 I3614, all banks in Germany: {a}% against ours {b}%. Difference in percentage points. The ECB divides by all debt instruments, bonds included, not loans alone, so its share is lower; both move the same way.',
    from.ecbCbd2,
  )
    .own()
    .with(['value', 'off', 'a', 'b'], {
      DEU: {
        '2008': [0.018919, -1.01, 1.89, '2.90'],
        '2009': [0.027234, -0.58, 2.72, '3.30'],
        '2010': [0.023863, -0.81, 2.39, '3.20'],
        '2011': [0.016148, -1.42, 1.61, 3.03],
      },
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-29',
    'Neither WDI nor GFDD has Thailand before 1998',
  )
    .own()
    .of({ THA: '1996' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-29',
    'Kawai and Takayasu, p. 23 (PDF), commercial banks in January 1999, the first month of their table: 44.0%. A month later and still rising, so higher. Their text (p. 11) also says 49% of commercial bank loans at end-1998, measured on a three-month basis; that figure is not traced against ours.',
    from.kawaiTakayasu2000,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { '1998': [0.439888, 1.09, 1999] } }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-29',
    'Kawai and Takayasu, p. 23 (PDF), table of NPLs 1999, December, all financial institutions: 38.5%. Difference in percentage points; 1 or less counts as agreeing',
    from.kawaiTakayasu2000,
  )
    .own()
    .with(['value', 'off'], { THA: { '1999': [0.385421, -0.06] } }),
  check('range', 'agrees', 'researcher-1', '2026-12-29', 'Between 0 and 0.6')
    .own()
    .of({ 'DEU NGA SAU': every(5), BRA: every(6), THA: every(4) }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. First year, so nothing to compare it with.',
  ).of({ ESP: '2012', GRC: '2008', USA: '2009' }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. No jump since {a}.',
  ).with(['a'], {
    ESP: { '2013': [2012], '2014': [2013], '2015': [2014] },
    GRC: { '2014': [2013], '2015': [2014] },
    USA: { '2010': [2009], '2011': [2010], '2012': [2011] },
  }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. Rises by {a}% since {b}: large, but it goes with the crisis or with the time after it.',
  ).with(['a', 'b'], {
    GRC: {
      '2009': [53, 2008],
      '2010': [49, 2009],
      '2011': [64, 2010],
      '2012': [71, 2011],
      '2013': [77, 2012],
    },
  }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. Falls by 26% since 2012: large, but it goes with the crisis or with the time after it.',
  ).of({ USA: '2013' }),
  check(
    'second_source',
    'differs_open',
    'reviewer-2',
    '2026-12-29',
    'Speech of a deputy governor of the Bank of Greece: non-performing loans rose from 5.5% in 2008. A study with Bank of Greece data (GreeSE paper 101) gives a rise of 30.9 points to 35.6% at the end of 2015, so 4.7% at its start. The World Bank has about half of that. We found no reason for the gap. Difference in percentage points; 1 or less counts as agreeing.',
    from.bisSpeechMitrakos2017,
  ).with(['value', 'off'], { GRC: { '2008': [0.055, -3.03] } }),
  check(
    'second_source',
    'differs_open',
    'reviewer-2',
    '2026-12-29',
    'Ratio of the Bank of Greece for December 2013, read at a data service that republishes it, because the pages of the bank refused us. The gap is as large at the start, so the rise differs less: 25.3 points in our record, 26.4 with the figures of the bank. We found no reason for the gap. Difference in percentage points; 1 or less counts as agreeing.',
    from.ceicBankOfGreeceNpl,
  ).with(['value', 'off'], { GRC: { '2013': [0.319, -4.09] } }),
  check(
    'second_source',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'FDIC, loans no longer paid (NCLNLS) divided by all loans (LNLSGR), commercial banks and savings institutions. Not used in the comparison, because there is no record for 2007. Difference in percentage points; 1 or less counts as agreeing.',
    from.fdicBankfindSummary,
  ).with(['value', 'off'], { USA: { '2009': [0.05438496, -0.48] } }),
];

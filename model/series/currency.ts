/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown } from '../kit/number';
import { guesses, measures } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const rate = {
  imfMfsIrMonthly: measures(
    'share',
    from.imfMfsIrMonthly,
    'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, {year}-M09',
    { error: noneKnown },
  ),
  policyRates: measures(
    'share',
    from.policyRates,
    'BIS WS_CBPOL, monthly, end of period, {year}-11, euro area (XM), the rate of the euro area for a member',
    { error: noneKnown },
  ),
  bceaoRate2026: measures(
    'share',
    from.bceaoRate2026,
    'Press release of 2 December {year}, point 1',
    { error: noneKnown, note: note.policyRate },
  ),
  policyRatesPolicyRateAnchor: guesses(
    'share',
    from.policyRates,
    'BIS WS_CBPOL, monthly, end of period, {year}-11, US United States',
    { error: noneKnown, note: note.policyRate4, method: method.policyRateAnchor },
  ),
  imfMfsIrLoans: measures(
    'share',
    from.imfMfsIrLoans,
    'IMF MFS_IR, DISR_RT_PT_A_PT, monthly, {year}-M09',
    {
      error: noneKnown,
      note: 'The rate at which the central bank lends to banks (discount rate): the IMF has no other for this country',
    },
  ),
  financialAfrikBeac: measures(
    'share',
    from.financialAfrikBeac,
    'Article of 15 December {year}, title',
    { error: noneKnown, note: note.policyRate2 },
  ),
  policyRatesPolicyRateCurrency: measures(
    'share',
    from.policyRates,
    'BIS WS_CBPOL, monthly, end of period, {year}-11, US United States',
    { error: noneKnown, note: note.policyRate3, method: method.policyRateCurrency },
  ),
};
export const target = measures(
  'share',
  from.ecbPage,
  'European Central Bank strategy: 2% over the medium term, for a member of the euro area',
  { error: noneKnown, note: note.inflationTarget },
);

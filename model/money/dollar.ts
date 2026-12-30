import { measured, share } from '../kit/number';
import { monetaryRegime as preliminary } from '../notes';
import { federalReservePage, imfAr2026, policyRates } from '../sources';
import { floatingCurrency } from './currency';

export const dollar = floatingCurrency({
  name: 'US dollar',
  code: 'USD',
  seen: imfAr2026.at(
    'Appendix II.9, pp. 19-23: United States, row "Free floating", column "Other"',
    2026,
    preliminary,
  ),
  bank: {
    name: 'US Federal Reserve',
    rate: measured(
      share(0.03875),
      policyRates.at('BIS WS_CBPOL, monthly, end of period, 2026-11, US United States', 2026),
    ),
    target: measured(
      share(0.02),
      federalReservePage.at(
        'Central bank page: "inflation at the rate of 2 percent, as measured by the annual change in the price index for personal consumption expenditures"',
        2026,
        'PCE price index, longer run. Since January 2012, reaffirmed 27 January 2026. PDF.',
      ),
    ),
  },
});

import { measured, share } from '../kit/number';
import { monetaryRegime as preliminary } from '../notes';
import { federalReservePage, imfAr2026, policyRates } from '../sources';
import { floatingCurrency } from './currency';

export const dollar = floatingCurrency({
  name: 'US dollar',
  code: 'USD',
  seen: imfAr2026.at('Appendix II.9, United States: free floating', 2026, preliminary),
  bank: {
    name: 'US Federal Reserve',
    rate: measured(share(0.03875), policyRates.at('WS_CBPOL, end of November, US', 2026)),
    target: measured(
      share(0.02),
      federalReservePage.at(
        'Inflation at the rate of 2 percent',
        2026,
        'PCE price index, longer run. Since January 2012, reaffirmed 27 January 2026. PDF.',
      ),
    ),
  },
});

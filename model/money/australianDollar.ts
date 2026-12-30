import { measured, share } from '../kit/number';
import { monetaryRegime as preliminary } from '../notes';
import { imfAr2026, policyRates } from '../sources';
import { floatingCurrency } from './currency';

export const australianDollar = floatingCurrency({
  name: 'Australian dollar',
  code: 'AUD',

  seen: imfAr2026.at(
    'Appendix II.9, pp. 19-23: Australia, row "Free floating", column "Inflation-targeting framework"',
    2026,
    preliminary,
  ),
  bank: {
    name: 'Reserve Bank of Australia',
    rate: measured(
      share(0.0485),
      policyRates.at('BIS WS_CBPOL, monthly, end of period, 2026-11, AU Australia', 2026),
    ),
  },
});

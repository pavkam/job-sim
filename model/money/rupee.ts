import { measured, share } from '../kit/number';
import { monetaryRegime as preliminary } from '../notes';
import { cbTargetInd, imfAr2026, policyRates } from '../sources';
import { floatingCurrency } from './currency';

export const rupee = floatingCurrency({
  name: 'Indian rupee',
  code: 'INR',
  seen: imfAr2026.at(
    'Appendix II.9, pp. 19-23: India, row "Crawl-like arrangement", column "Inflation-targeting framework"',
    2026,
    preliminary,
  ),
  bank: {
    name: 'Reserve Bank of India',
    rate: measured(
      share(0.0525),
      policyRates.at('BIS WS_CBPOL, monthly, end of period, 2026-09, IN India', 2026),
    ),
    target: measured(
      share(0.04),
      cbTargetInd.at(
        'Speech of 5 May 2026 on inflation targeting in India. Government renewal of 25 March 2026.',
        2026,
        'From April 2026 through March 2031 the aim for annual consumer price inflation is 4%. The tolerance limits are 2% and 6%.',
      ),
    ),
  },
});

import { measured, share } from '../kit/number';
import { monetaryRegime as preliminary } from '../notes';
import { cbTargetInd, imfAr2026, policyRates } from '../sources';
import { floatingCurrency } from './currency';

export const rupee = floatingCurrency({
  name: 'Indian rupee',
  code: 'INR',
  seen: imfAr2026.at(
    'Appendix II.9, India: crawl-like, inflation-targeting framework',
    2026,
    preliminary,
  ),
  bank: {
    name: 'Reserve Bank of India',
    rate: measured(share(0.0525), policyRates.at('WS_CBPOL, end of September, IN', 2026)),
    target: measured(
      share(0.04),
      cbTargetInd.at(
        '4 per cent, for five more years',
        2026,
        'Band 2% to 6%. CPI. Government notification of 25 March 2026, valid to 31 March 2031. Speech page; https://www.rbi.org.in/Scripts/FS_Overview.aspx?fn=2752 gives the same target and the renewal.',
      ),
    ),
  },
});

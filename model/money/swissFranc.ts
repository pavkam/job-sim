import { measured, share } from '../kit/number';
import { targetMidpoint } from '../methods';
import { monetaryRegime as preliminary } from '../notes';
import { cbTargetChe, imfAr2026, policyRates } from '../sources';
import { floatingCurrency } from './currency';

export const swissFranc = floatingCurrency({
  name: 'Swiss franc',
  code: 'CHF',

  seen: imfAr2026.at(
    'Appendix II.9, pp. 19-23: Switzerland, row "Floating", column "Other"',
    2026,
    preliminary,
  ),
  bank: {
    name: 'Swiss National Bank',
    rate: measured(
      share(0),
      policyRates.at('BIS WS_CBPOL, monthly, end of period, 2026-11, CH Switzerland', 2026),
    ),
    target: measured(
      share(0.01),
      cbTargetChe.at(
        'Central bank page: "The SNB equates price stability with a rise in the Swiss consumer price index (CPI) of less than 2% per annum"',
        2026,
        'Range 0% to 2%. CPI. A definition of price stability, not a point target. The low of 0 is our reading: the page says deflation also breaches the objective; it does not print 0.',
      ),
      targetMidpoint,
    ),
  },
});

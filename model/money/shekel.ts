import { measured, share } from '../kit/number';
import { targetMidpoint } from '../methods';
import { monetaryRegime as preliminary } from '../notes';
import { cbTargetIsr, imfAr2026, policyRates } from '../sources';
import { floatingCurrency } from './currency';

export const shekel = floatingCurrency({
  name: 'Israeli new shekel',
  code: 'ILS',

  seen: imfAr2026.at(
    'Appendix II.9, pp. 19-23: Israel, row "Floating", column "Inflation-targeting framework"',
    2026,
    preliminary,
  ),
  bank: {
    name: 'Bank of Israel',
    rate: measured(
      share(0.0325),
      policyRates.at('BIS WS_CBPOL, monthly, end of period, 2026-11, IL Israel', 2026),
    ),
    target: measured(
      share(0.02),
      cbTargetIsr.at(
        'Central bank page: "The current target is between 1 percent and 3 percent a year"',
        2026,
        'Range 1% to 3%. CPI. In effect since 2003, set by the Government. No centre stated.',
      ),
      targetMidpoint,
    ),
  },
});

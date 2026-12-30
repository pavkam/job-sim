import { measured, share } from '../kit/number';
import { monetaryRegime as preliminary } from '../notes';
import { imfAr2026, policyRates } from '../sources';
import { peggedCurrency } from './currency';
import { dollar } from './dollar';

export const riyal = peggedCurrency({
  name: 'Saudi riyal',
  to: dollar,
  seen: imfAr2026.at(
    'Appendix II.9, Saudi Arabia: conventional peg to the US dollar',
    2026,
    preliminary,
  ),
  bank: {
    name: 'Saudi Central Bank',
    rate: measured(share(0.045), policyRates.at('WS_CBPOL, end of November, SA', 2026)),
  },
});

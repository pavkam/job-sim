import { measured, share } from '../kit/number';
import { monetaryRegime as preliminary } from '../notes';
import { imfAr2026, policyRates } from '../sources';
import { peggedCurrency } from './currency';
import { dollar } from './dollar';

export const hongKongDollar = peggedCurrency({
  name: 'Hong Kong dollar',
  code: 'HKD',
  to: dollar,
  seen: imfAr2026.at(
    'Appendix II.9, pp. 19-23: Hong Kong SAR, row "Currency board", column "Exchange rate anchor, US dollar"',
    2026,
    preliminary,
  ),
  bank: {
    name: 'Hong Kong Monetary Authority',
    rate: measured(
      share(0.0425),
      policyRates.at('BIS WS_CBPOL, monthly, end of period, 2026-11, HK Hong Kong SAR', 2026),
    ),
  },
});

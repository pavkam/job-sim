import { measured, share } from '../kit/number';
import { monetaryRegime as preliminary } from '../notes';
import { cbTargetZaf, imfAr2026, policyRates } from '../sources';
import { floatingCurrency } from './currency';

export const rand = floatingCurrency({
  name: 'South African rand',
  code: 'ZAR',

  seen: imfAr2026.at(
    'Appendix II.9, pp. 19-23: South Africa, row "Floating", column "Inflation-targeting framework"',
    2026,
    preliminary,
  ),
  bank: {
    name: 'South African Reserve Bank',
    rate: measured(
      share(0.0725),
      policyRates.at('BIS WS_CBPOL, monthly, end of period, 2026-11, ZA South Africa', 2026),
    ),
    target: measured(
      share(0.03),
      cbTargetZaf.at(
        'Central bank page: "The inflation target is 3% with a tolerance band of plus or minus 1 percentage point"',
        2026,
        'Band 2% to 4%. Headline CPI. Since 2025; before that a 3-6% range.',
      ),
    ),
  },
});

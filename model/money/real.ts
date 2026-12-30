import { measured, share } from '../kit/number';
import { monetaryRegime as preliminary } from '../notes';
import { bankOfBrazilPage, imfAr2026, policyRates } from '../sources';
import { floatingCurrency } from './currency';

/** Its price is set by the market. How far it falls against the dollar follows from what Brazil sells, owes and owns. */
export const real = floatingCurrency({
  name: 'Brazilian real',
  seen: imfAr2026.at(
    'Appendix II.9, Brazil: floating, inflation-targeting framework',
    2026,
    preliminary,
  ),
  bank: {
    name: 'Central Bank of Brazil',
    rate: measured(share(0.1375), policyRates.at('WS_CBPOL, end of November, BR', 2026)),
    target: measured(
      share(0.03),
      bankOfBrazilPage.at(
        '3.00%, by the Extended National Consumer Price Index (IPCA)',
        2026,
        'Band 1.5% to 4.5%. 12-month change in the IPCA, continuous target since January 2025, set by the National Monetary Council. PDF, June 2026 report.',
      ),
    ),
  },
});

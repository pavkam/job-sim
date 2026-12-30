/** Yearly interest the market asks on the state's 10-year bonds: what new long-term debt costs. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const rateOnNewDebt = {
  TUR: estimated(
    share(0.39),
    method.yieldTurNewBorrowing,
    from.trHmbFinanceProgramme2026.at(
      'Hazine ve Maliye Bakanlığı, 2026 Yılı Finansman Programı (October 2025), PDF p. 2: average cost of cash domestic borrowing, January to October 2025, 39.0%',
      2025,
      'Not a 10-year yield: the average cost of all new lira borrowing by the Treasury, whose average maturity was 33.9 months. Fixed-coupon lira borrowing cost 39.4%',
    ),
  ),
} satisfies ByCountry;

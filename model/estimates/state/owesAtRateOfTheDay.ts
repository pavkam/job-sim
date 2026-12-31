/** Share of the state's debt whose interest follows the rate of the day. Without debt tied to prices. No number means that none was found. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const owesAtRateOfTheDay = {
  BRA: estimated(
    share(0.585),
    method.stateDebtFloatingBrazil,
    from.bcbFiscal202611.at(
      'Press note of 30 November 2026, p. 3: one point less on the Selic rate for twelve months takes 0.49% of GDP off gross debt of 83.7% of GDP',
      2026,
      'Worked out, not published. With what the central bank borrows from banks for a few days, which is part of gross debt in Brazil',
    ),
  ),
} satisfies ByCountry;

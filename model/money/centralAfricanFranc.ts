import { estimated, measured, share } from '../kit/number';
import { unionGdpWeight } from '../methods';
import { monetaryRegime as preliminary } from '../notes';
import { financialAfrikBeac, imfAr2026, worldBank } from '../sources';
import { sharedPeggedCurrency } from './currency';
import { euro } from './euro';

export const centralAfricanFranc = sharedPeggedCurrency({
  name: 'Central African CFA franc',
  union: 'CEMAC',
  to: euro,
  seen: imfAr2026.at(
    {
      CAF: 'Appendix II.9, pp. 19-23: Central Afircan Rep., row "Conventional peg", column "Exchange rate anchor, euro", CEMAC',
      COG: 'Appendix II.9, pp. 19-23: Rep. of Congo, row "Conventional peg", column "Exchange rate anchor, euro", CEMAC',
      rest: 'Appendix II.9, pp. 19-23: {country}, row "Conventional peg", column "Exchange rate anchor, euro", CEMAC',
    },
    2026,
    preliminary,
  ),
  bank: {
    rate: measured(
      share(0.045),
      financialAfrikBeac.at(
        'Article of 15 December 2026, title',
        2026,
        'One central bank sets it for the six countries of the union. Read in the press, as the site of the bank could not be reached.',
      ),
    ),
  },
  members: estimated(
    share({
      CAF: 0.0347988,
      CMR: 0.428026,
      COG: 0.117818,
      GAB: 0.171614,
      GNQ: 0.09265,
      TCD: 0.155092,
    }),
    unionGdpWeight,
    worldBank.at(
      'NY.GDP.MKTP.CD of the 6 members of CEMAC with a GDP: CMR CAF TCD COG GNQ GAB',
      2025,
    ),
  ),
});

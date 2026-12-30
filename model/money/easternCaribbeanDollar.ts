import { estimated, measured, share } from '../kit/number';
import { unionGdpWeight } from '../methods';
import { monetaryRegime as preliminary } from '../notes';
import { imfAr2026, imfMfsIrMonthly, worldBank } from '../sources';
import { sharedPeggedCurrency } from './currency';
import { dollar } from './dollar';

export const easternCaribbeanDollar = sharedPeggedCurrency({
  name: 'Eastern Caribbean dollar',
  union: 'ECCU',
  to: dollar,
  seen: imfAr2026.at(
    {
      KNA: 'Appendix II.9, pp. 19-23: St. Kitts and Nevis, row "Currency board", column "Exchange rate anchor, US dollar", ECCU',
      LCA: 'Appendix II.9, pp. 19-23: St. Lucia, row "Currency board", column "Exchange rate anchor, US dollar", ECCU',
      VCT: 'Appendix II.9, pp. 19-23: St. Vincent and the Grenadines, row "Currency board", column "Exchange rate anchor, US dollar", ECCU',
      rest: 'Appendix II.9, pp. 19-23: {country}, row "Currency board", column "Exchange rate anchor, US dollar", ECCU',
    },
    2026,
    preliminary,
  ),
  bank: {
    rate: measured(
      share(0.03),
      imfMfsIrMonthly.at(
        'IMF MFS_IR, DISR_RT_PT_A_PT (discount rate), monthly, 2026-M09',
        2026,
        'The rate at which the central bank lends to banks. The IMF has no other rate of this bank.',
      ),
    ),
  },
  members: estimated(
    share({
      ATG: 0.237445,
      DMA: 0.077923,
      GRD: 0.154151,
      KNA: 0.123874,
      LCA: 0.28041,
      VCT: 0.126196,
    }),
    unionGdpWeight,
    worldBank.at(
      'NY.GDP.MKTP.CD of the 6 members of ECCU with a GDP: ATG DMA GRD KNA LCA VCT',
      2025,
    ),
  ),
});

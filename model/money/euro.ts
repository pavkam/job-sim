import { estimated, measured, share } from '../kit/number';
import { unionGdpWeight } from '../methods';
import { inflationTarget, monetaryRegime as preliminary } from '../notes';
import { ecbBulgariaEuro, ecbPage, imfAr2026, policyRates, worldBank } from '../sources';
import { sharedCurrency } from './currency';

/** One bank sets one rate for all of them, so a slump in a small country hardly moves it. */
export const euro = sharedCurrency({
  name: 'euro',
  code: 'EUR',
  union: 'EMU',
  seen: imfAr2026.at(
    {
      NLD: 'Appendix II.9, pp. 19-23: The Netherlands, row "Free floating", column "Other", EMU',
      SVK: 'Appendix II.9, pp. 19-23: Slovak Rep., row "Free floating", column "Other", EMU',
      rest: 'Appendix II.9, pp. 19-23: {country}, row "Free floating", column "Other", EMU',
    },
    2026,
    preliminary,
  ),
  seenElsewhere: {
    BGR: ecbBulgariaEuro.at(
      'ECB, "Bulgaria and the euro": "Bulgaria joined the euro area on 1 January 2026"',
      2026,
      "The IMF's table of April 2026 still has peg|EUR|EMU",
    ),
  },
  bank: {
    name: 'European Central Bank',
    rate: measured(
      share(0.025),
      policyRates.at(
        'BIS WS_CBPOL, monthly, end of period, 2026-11, euro area (XM), the rate of the euro area for a member',
        2026,
      ),
    ),
    target: measured(
      share(0.02),
      ecbPage.at(
        'European Central Bank strategy: 2% over the medium term, for a member of the euro area',
        2026,
        inflationTarget,
      ),
    ),
  },
  members: estimated(
    share({
      AUT: 0.0324094,
      BEL: 0.0401534,
      BGR: 0.00727139,
      CYP: 0.00239627,
      DEU: 0.2833,
      ESP: 0.105698,
      EST: 0.00261896,
      FIN: 0.0176235,
      FRA: 0.187069,
      GRC: 0.0155327,
      HRV: 0.00588065,
      IRL: 0.0376783,
      ITA: 0.141659,
      LTU: 0.00532315,
      LUX: 0.00559892,
      LVA: 0.00273023,
      MLT: 0.00154416,
      NLD: 0.0732112,
      PRT: 0.0192968,
      SVK: 0.00855299,
      SVN: 0.00445121,
    }),
    unionGdpWeight,
    worldBank.at(
      'NY.GDP.MKTP.CD of the 21 members of EMU with a GDP: BGR AUT BEL HRV CYP EST FIN FRA DEU GRC IRL ITA LVA LTU LUX MLT NLD PRT SVK SVN ESP',
      2025,
    ),
  ),
});

import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as by from '../series';

export const vatican = placeOnMap({
  name: 'Vatican',
  code: 'VAT',

  // Who lives there

  population: {
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(61.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(24.3, 2026, {
      note: 'At the age of 61.3, if people of each age go on dying as often as now',
    }),
  },

  // Trade, and what is owned abroad

  links: {
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 0 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart VAT, sum of 62 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BEL: 1_175_000,
          DOM: 100_000,
          GRC: 124_500,
          ITA: 488_800,
          LTU: 235_000,
          MNE: 98_470,
          SRB: 23_410,
          THA: 303_100,
        },
        2025,
        {
          note: words('VAT does not report, so this is what ', {
            BEL: 'BEL reports. Many companies there only pass the money on to other countries.',
            DOM: 'DOM reports.',
            GRC: 'GRC reports.',
            ITA: 'ITA reports.',
            LTU: 'LTU reports.',
            MNE: 'MNE reports.',
            SRB: 'SRB reports.',
            THA: 'THA reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  companies: {
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  // Households and homes

  households: {
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
  },
});

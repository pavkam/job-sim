import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as by from '../series';

export const pitcairnIslands = placeOnMap({
  name: 'Pitcairn Islands',
  code: 'PCN',

  // Who lives there

  population: {
    beliefs: by.population.beliefs.of({ christian: 1 }, 2026, {
      at: 'The World Factbook, edition of January 2026, australia-oceania/pc, People and Society: Religions',
      note: 'The Factbook lists: Seventh Day Adventist 100%. We add up the groups it names into seven. The Factbook gives no year for these shares; 2026 is the year of its last edition.',
    }),
  },

  // Trade, and what is owned abroad

  links: {
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 0 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart PCN, sum of 62 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { BGR: 2_703_000, CYP: 37_070, HRV: 518_600, THA: 61_670, USA: 33_000_000 },
        2025,
        {
          note: words('PCN does not report, so this is what ', {
            BGR: 'BGR reports.',
            CYP: 'CYP reports. Many companies there only pass the money on to other countries.',
            HRV: 'HRV reports.',
            THA: 'THA reports.',
            USA: 'USA reports.',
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

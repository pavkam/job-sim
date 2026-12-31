import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as by from '../series';

export const norfolkIsland = placeOnMap({
  name: 'Norfolk Island',
  code: 'NFK',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    beliefs: by.population.beliefs.of(
      { other: 0.109, christian: 0.623, unaffiliated: 0.267 },
      2016,
      {
        at: 'The World Factbook, edition of January 2026, australia-oceania/nf, People and Society: Religions',
        note: 'The Factbook lists: Protestant 46.8% (Anglican 29.2%, Uniting Church in Australia 9.8%, Presbyterian 2.9%, Seventh Day Adventist 2.7%, other 2.2%), Roman Catholic 12.6%, other Christian 2.9%, other 1.4%, none 26.7%, unspecified 9.5% (2016 est.). We add up the groups it names into seven.',
      },
    ),
  },

  // Trade, and what is owned abroad

  links: {
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 0 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart NFK, sum of 62 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { EST: 21_150, NLD: 1_175_000, THA: 35_600 },
        2025,
        {
          note: words('NFK does not report, so this is what ', {
            EST: 'EST reports.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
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

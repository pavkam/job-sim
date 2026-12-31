import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import * as method from '../methods';
import * as by from '../series';
import * as table from '../tables';

export const jersey = placeOnMap({
  name: 'Jersey',
  code: 'JEY',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(50.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31.2, 2026, {
      note: 'At the age of 50.8, if people of each age go on dying as often as now',
    }),
    beliefs: by.population.beliefs.of(
      {
        other: 0.003,
        christian: 0.852,
        hindu: 0.001,
        jewish: 0.001,
        muslim: 0.001,
        unaffiliated: 0.142,
      },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, europe/je, People and Society: Religions',
        note: "The Factbook lists: Christian 85.2%, Baha'i 0.3%, Hindu 0.1%, Jewish 0.1%, Muslim 0.1%, atheist 1.1%, agnostic 13.1% (2020 est.). We add up the groups it names into seven.",
      },
    ),
  },

  // Who loses a job, and who leaves work

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
  },

  // Money and banks

  banks: {
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(174_100_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty JE',
    }),
  },

  // Trade, and what is owned abroad

  links: {
    holdsBondsOf: table.links.holdsBondsOf.JEY,
    holdsSharesOf: table.links.holdsSharesOf.JEY,
    ownsCompaniesIn: table.links.ownsCompaniesIn.JEY,
    banksLendTo: table.links.banksLendTo.JEY,
  },

  // What the country makes

  companies: {
    pricePerProfit: by.companies.pricePerProfit.of(19.6, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 17 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0, 2025),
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

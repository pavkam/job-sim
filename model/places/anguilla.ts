import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';

export const anguilla = placeOnMap({
  name: 'Anguilla',
  code: 'AIA',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(46.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34.8, 2026, {
      note: 'At the age of 46.5, if people of each age go on dying as often as now',
    }),
    beliefs: by.population.beliefs.of(
      { other: 0.035, christian: 0.92, unaffiliated: 0.045 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/av, People and Society: Religions',
        note: "The Factbook lists: Protestant 73.2% (includes Anglican 22.7%, Methodist 19.4%, Pentecostal 10.5%, Seventh Day Adventist 8.3%, Baptist 7.1%, Church of God 4.9%, Presbyterian 0.2%, Brethren 0.1%), Roman Catholic 6.8%, Jehovah's Witness 1.1%, other Christian 10.9%, other 3.2%, unspecified 0.3%, none 4.5% (2011 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        CAN: 0.0101,
        DOM: 0.119,
        GBR: 0.076,
        GUY: 0.0694,
        JAM: 0.0845,
        KNA: 0.1648,
        MSR: 0.0519,
        USA: 0.0828,
        VIR: 0.0738,
      },
      2024,
    ),
  },

  // Work and pay

  work: {
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  // Who loses a job, and who leaves work

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.661, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.341, 2020),
  },

  // Money and banks

  money: {
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
  },

  // Trade, and what is owned abroad

  abroad: {
    agreements: by.abroad.agreements.wtoRta.of({ eu_oct: 1971 }, 2026, {
      at: 'Export of all agreements, sheet 1, RTA ID 148, columns Current signatories, Type and Entry into Force',
      note: note.inTradeAgreement83,
    }),
  },

  links: {
    ownsCompaniesIn: table.links.ownsCompaniesIn.AIA,
  },

  // What the country makes

  economy: {
    capitalPerGdp: by.economy.capitalPerGdp.of(12.1521, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0256, 2023),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.012413,
          mining: 0.0027085,
          utilities: 0.036031,
          construction: 0.072471,
          info_comms: 0.021024,
          real_estate: 0.062734,
          admin_support: 0.0039329,
          public_admin: 0.083139,
          education: 0.028604,
        },
        2023,
      ),
      estimatedBy(method.sectorAccounts),
    ),
  },

  companies: {
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  // Households and homes

  households: {
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.355 }, 2011),
  },
});

import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as by from '../series';

export const montserrat = placeOnMap({
  name: 'Montserrat',
  code: 'MSR',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(50.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(28.2, 2026, {
      note: 'At the age of 50.6, if people of each age go on dying as often as now',
    }),
    beliefs: by.population.beliefs.of(
      { other: 0.065, christian: 0.838, hindu: 0.012, muslim: 0.004, unaffiliated: 0.079 },
      2018,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/mh, People and Society: Religions',
        note: "The Factbook lists: Protestant 71.4% (includes Anglican 17.7%, Pentecostal/Full Gospel 16.1%, Seventh Day Adventist 15%, Methodist 13.9%, Church of God 6.7%, other Protestant 2%), Roman Catholic 11.4%, Rastafarian 1.4%, Hindu 1.2%, Jehovah's Witness 1%, Muslim 0.4%, other/not stated 5.1%, none 7.9% (2018 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        ATG: 0.0842,
        CAN: 0.0257,
        DMA: 0.2218,
        DOM: 0.0164,
        GBR: 0.0756,
        GUY: 0.1769,
        KNA: 0.0863,
        TTO: 0.0307,
        USA: 0.0877,
        VCT: 0.02,
      },
      2024,
    ),
  },

  // Work and pay

  work: {
    bornAbroad: by.work.bornAbroad.of(0.4829, 2020, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2020, survey BA:15746, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  // Who loses a job, and who leaves work

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // Money and banks

  money: {
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
  },

  // Trade, and what is owned abroad

  abroad: {
    agreements: by.abroad.agreements.wtoRta.of({ caricom: 1974, eu_oct: 1971 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { caricom: '141,', eu_oct: '148,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: {
        caricom: 'Caribbean Community and Common Market (CARICOM): a customs union.',
        eu_oct: 'EU - Overseas Countries and Territories (OCT): free trade in goods.',
      },
    }),
  },

  links: {
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 124_900 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart MSR, sum of 64 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ MUS: 44_000_000, NLD: 114_000_000 }, 2025, {
        note: 'MSR does not report, so this is what {cell} reports. Many companies there only pass the money on to other countries.',
      }),
    ),
  },

  // What the country makes

  economy: {
    capitalPerGdp: by.economy.capitalPerGdp.of(8.3043, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0246, 2023),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.0084205,
          mining: 0.021788,
          utilities: 0.027983,
          construction: 0.10163,
          info_comms: 0.027735,
          real_estate: 0.10404,
          admin_support: 0.0094973,
          public_admin: 0.22094,
          education: 0.03505,
        },
        2023,
      ),
      estimatedBy(method.sectorAccounts),
    ),
  },

  companies: {
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0708, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0.3, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.26682, 2025),
  },

  farms: {
    workers: estimatedBy(method.farmStatus),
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

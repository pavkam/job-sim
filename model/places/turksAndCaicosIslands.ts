import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';

export const turksAndCaicosIslands = placeOnMap({
  name: 'Turks and Caicos Islands',
  code: 'TCA',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(46_855, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1597498639, '15_64': 0.7234630612, '65_plus': 0.1167870749 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(78.181, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(46.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34.2, 2026, {
      note: 'At the age of 46.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of({ other: 0.14, christian: 0.86 }, 2006, {
      at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/tk, People and Society: Religions',
      note: "The Factbook lists: Protestant 72.8% (Baptist 35.8%, Church of God 11.7%, Anglican 10%, Methodist 9.3%, Seventh Day Adventist 6%), Roman Catholic 11.4%, Jehovah's Witness 1.8%, other 14% (2006 est.). We add up the groups it names into seven.",
    }),
    cameFrom: by.population.cameFrom.of(
      { BHS: 0.0119, CAN: 0.0202, DOM: 0.0772, GBR: 0.0183, HTI: 0.6131, USA: 0.0406 },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.02121, 2024),
  },

  // Work and pay

  work: {
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, { note: note.benefitCoverage3 }),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.355, 2019),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.091, 2020),
  },

  // The state

  state: {
    onUnemployment: estimatedBy(method.unemploymentSpending),
  },

  // Money and banks

  banks: {
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(649_300_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty TC',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    visitorsSpend: by.abroad.visitorsSpend.of(0.598974, 2018),
    travellersSpend: by.abroad.travellersSpend.of(0.00316397, 2018),
    sentHome: by.abroad.sentHome.of(0.00569258, 2018),
    sentAway: by.abroad.sentAway.of(0.0982444, 2018),
    agreements: by.abroad.agreements.wtoRta.of({ eu_oct: 1971 }, 2026, {
      at: 'Export of all agreements, sheet 1, RTA ID 148, columns Current signatories, Type and Entry into Force',
      note: note.inTradeAgreement83,
    }),
  },

  links: {
    ownsCompaniesIn: table.links.ownsCompaniesIn.TCA,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_839_400_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_898_326_017, 2025),
    growth: by.economy.growth.of(0.044, 2025),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.403199, 2024),
    investment: by.economy.investment.unSnaMainAggregates.of(0.163868, 2024),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.216329, 2024),
    exports: by.economy.exports.unSnaMainAggregates.of(0.778215, 2024),
    imports: by.economy.imports.unSnaMainAggregates.of(0.561612, 2024),
    capitalPerGdp: by.economy.capitalPerGdp.of(7.2751, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0285, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0, 2021),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.0039851, construction: 0.085112 }, 2024),
      estimatedBy(method.sectorUn),
    ),
  },

  companies: {
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.063, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0, 2025),
  },

  // Households and homes

  households: {
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    povertyLine: estimatedBy(method.povertyLineGdp),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2177, 2025, {
      note: note.belowPovertyLine10,
    }),
    electricity: by.households.electricity.of(1, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(76.34, 2022),
  },
});

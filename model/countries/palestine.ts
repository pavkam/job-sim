import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as by from '../series';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const palestine = countryModel({
  name: 'Palestine',
  code: 'PSE',
  region: 'Arab States',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(5_413_596, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.375908894, '15_64': 0.5855743759, '65_plus': 0.03851673002 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(69.213, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(34.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(44.3, 2026, {
      note: 'At the age of 34.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(0.65, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.005, christian: 0.0175, jewish: 0.13, muslim: 0.825 },
      2012,
      {
        at: 'The World Factbook, edition of January 2026, middle-east/we, People and Society: Religions',
        note: 'The Factbook lists: Muslim 80-85% (predominantly Sunni), Jewish 12-14%, Christian 1-2.5% (mainly Greek Orthodox), other, unaffiliated, unspecified <1% (2012 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.PSE,
    netMigration: by.population.netMigration.of(-0.00418, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(1_446_483, 2023),
    employed: by.work.employed.of(1_042_882, 2023),
    unemployed: by.work.unemployed.of(0.279022, 2023),
    outForAYear: by.work.outForAYear.of(0.399954, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:592',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.4339, 2023),
    forTheState: by.work.forTheState.workSurveys.of(0.19622, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:592',
    }),
    selfEmployed: by.work.selfEmployed.of(0.338158, 2023),
    informal: by.work.informal.of(0.48801, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:592',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.45447, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:592',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: estimatedBy(method.aiPreparednessFill),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7824, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:592',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    bornAbroad: by.work.bornAbroad.of(0.0523, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey BA:592, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0024, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey BA:592, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.06239, middle: 0.1761, small: 0.7616 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:592, making, building, mines and power, and market services, 2025',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.009498 }, 2018),
        by.jobs.workers.of({ primary_teach: 0.025048 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 16,722 primary teachers in 2024 and 9,400 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.PSE, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 48_193,
        '2': 184_908,
        '3': 53_015,
        '4': 19_675,
        '5': 204_758,
        '7': 206_598,
        '8': 115_646,
        '96': 210_087,
      },
      2023,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.106,
        '2': 0.2005,
        '3': 0.1676,
        '4': 0.4051,
        '5': 0.7124,
        '6': 0.8876,
        '7': 0.6737,
        '8': 0.5236,
        '9': 0.6853,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, PSE, BA:592, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.PSE,
    byIsic: table.jobs.byIsic.PSE,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: estimatedBy(method.fillMedian),
    benefitMonths: estimatedBy(method.fillMedian),
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2022),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, West Bank and Gaza, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.33 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, West Bank and Gaza, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.4365, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:592, 2025: 136.496 with an end date, 176.181 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.25, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.345, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: estimatedBy(method.fillMedian),
    spends: estimatedBy(method.fillMedian),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0444729948, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: estimatedBy(method.fillMedian),
    debt: estimatedBy(method.fillMedian),
    interestPaid: estimatedBy(method.fillMedian),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({ brings: estimatedBy(method.fillMedian) }),

  // Money and banks

  currency: stillCurrency({ name: 'Israeli new shekel', bank: {} }),

  banks: {
    capital: by.banks.capital.of(0.0851, 2023),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.03418726776, 2023),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(88_700_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty PS',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.02333, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    sentHome: by.abroad.sentHome.of(0.0403849, 2025),
    sentAway: by.abroad.sentAway.of(0.0000489508, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: estimatedBy(method.worldPriceShareFill),
    boughtAtWorldPrice: estimatedBy(method.worldPriceShareFill),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.1063 }, 2025),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    agreements: joined(
      by.abroad.agreements.wtoRta.of({ efta_palestine: 1999, turkey_palestine: 2005 }, 2026, {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { efta_palestine: '101,', turkey_palestine: '34,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: words(
          '',
          { efta_palestine: 'EFTA', turkey_palestine: 'Türkiye' },
          ' - Palestine: free trade in goods.',
        ),
      }),
      by.abroad.agreements.ecTradeAgreements.of({ eu_palestine: 1997 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_palestine: 2021 }, 2026),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(17_167_100_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(27_066_426_400, 2025),
    growth: by.economy.growth.of(0.04344440723, 2025),
    inflation: by.economy.inflation.of(0.09808401181, 2025),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.9060878075, 2025),
    investment: by.economy.investment.worldBank.of(0.2395978354, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1704947254, 2025),
    exports: by.economy.exports.worldBank.of(0.2122781367, 2025),
    imports: by.economy.imports.worldBank.of(0.5353262927, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.42667, 2022),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.6671, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0315, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.055204,
          mining: 0.0041831,
          utilities: 0.0065056,
          construction: 0.038653,
          info_comms: 0.02262,
          real_estate: 0.045845,
          admin_support: 0.0039521,
          public_admin: 0.10097,
          education: 0.078917,
        },
        2024,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.PSE,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0556, 2021),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadFill),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadFill),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.287924, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(10.96, 2026, {
      at: 'Damodaran, Country Averages (data as of January 2026), column median(Trailing PE), row Palestinian Authority',
      note: 'Median of the trailing price-to-earnings ratios of 14 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: estimatedBy(method.fillMedian),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: estimatedBy(method.fillMedian),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3813, employees: 0.2644, employers: 0.05148, helping: 0.3028 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:592, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0255,
        d2: 0.0402,
        d3: 0.0509,
        d4: 0.0619,
        d5: 0.0733,
        d6: 0.0875,
        d7: 0.1042,
        d8: 0.1263,
        d9: 0.1589,
        d10: 0.2714,
      },
      2023,
      {
        at: words('PIP pip endpoint, survey PECS 2023, welfare_type=consumption; ', {
          d1: 'decile1',
          d2: 'decile2',
          d3: 'decile3',
          d4: 'decile4',
          d5: 'decile5',
          d6: 'decile6',
          d7: 'decile7',
          d8: 'decile8',
          d9: 'decile9',
          d10: 'decile10',
        }),
      },
    ),
    inequality: by.households.inequality.of(0.3638, 2023, {
      at: 'PIP pip endpoint, survey PECS 2023, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0255,
        d2: 0.0402,
        d3: 0.0509,
        d4: 0.0619,
        d5: 0.0733,
        d6: 0.0875,
        d7: 0.1042,
        d8: 0.1263,
        d9: 0.1589,
        d10: 0.2714,
      },
      2023,
      {
        at: words(
          'PIP pip endpoint, survey PECS 2023, welfare_type=consumption; ',
          {
            d1: 'decile1',
            d2: 'decile2',
            d3: 'decile3',
            d4: 'decile4',
            d5: 'decile5',
            d6: 'decile6',
            d7: 'decile7',
            d8: 'decile8',
            d9: 'decile9',
            d10: 'decile10',
          },
          ' of consumption',
        ),
      },
    ),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsFindex),
    mortgages: estimatedBy(method.fillMedian),
    otherDebt: estimatedBy(method.fillMedian),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: estimatedBy(method.povertyLineGdp),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2493, 2025),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.8664, 2023),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0886 }, 2007),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.622, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

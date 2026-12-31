import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { centralAfricanFranc } from '../money/centralAfricanFranc';

export const chad = countryModel({
  name: 'Chad',
  code: 'TCD',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(21_003_705, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4596161963, '15_64': 0.5191943279, '65_plus': 0.02118947586 },
      2025,
    ),
    births: by.population.births.of(0.043264, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.042, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0504, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0618, 2024),
    yearsOfLife: by.population.yearsOfLife.of(55.238, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(32.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.7, 2026, {
      note: 'At the age of 32.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(5.21, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.01, christian: 0.441, muslim: 0.521, unaffiliated: 0.028 },
      2015,
      {
        at: 'The World Factbook, edition of January 2026, africa/cd, People and Society: Religions',
        note: 'The Factbook lists: Muslim 52.1%, Protestant 23.9%, Roman Catholic 20%, animist 0.3%, other Christian 0.2%, none 2.8%, unspecified 0.7% (2014-15 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { CAF: 0.0909, CMR: 0.0319, FRA: 0.0011, LBY: 0.0013, NER: 0.0032, NGA: 0.0117, SDN: 0.8436 },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.00499, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(5_994_618, 2025),
    employed: by.work.employed.of(5_812_872, 2025),
    unemployed: by.work.unemployed.of(0.030318, 2025),
    outForAYear: by.work.outForAYear.of(0.190577, 2022, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BB:15712',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.52816, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.036375, 2022, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:15712',
    }),
    selfEmployed: by.work.selfEmployed.of(0.882039, 2025),
    informal: by.work.informal.of(0.9757, 2022, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:15712',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.92998, 2022, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:15712',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.234, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.5838, 2022, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:15712',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00097,
        d2: 0.00267,
        d3: 0.00554,
        d4: 0.00925,
        d5: 0.01285,
        d6: 0.01724,
        d7: 0.02408,
        d8: 0.03661,
        d9: 0.07693,
        d10: 0.8139,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0028, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BB:15712, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0033, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BB:15712, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.hoursFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000282 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.009542 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 54,801 primary teachers in 2024 and 664 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 15_308,
        '2': 113_251,
        '3': 61_955,
        '4': 63_569,
        '5': 1_000_485,
        '7': 393_645,
        '8': 37_933,
        '96': 4_126_726,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '0': 0.4418, '2': 0.5446, '3': 0.7329, '4': 0.4676, '5': 0.935, '6': 0.9926 },
      2022,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, TCD, BB:15712, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.TCD,
    byIsic: table.jobs.byIsic.TCD,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Chad, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 8.67',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 1.25, y10: 2.75 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Chad, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 0',
          y5: '5 years of tenure: 5.42',
          y10: '10 years of tenure: 11.92',
        },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.058, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.003, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.10276, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 8.95% of GDP; over IMF WoRLD revenue G1 2024 (16.00% of GDP): 55.9% of the state income; times the state income of the WEO, 18.38% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.18637707, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0126169586, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.00258708, 2025),
    debt: by.state.debt.imfOutlook.of(0.33318812, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.048017, 2025, {
      note: 'Interest bill 1.6% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.08434, 2025),
    budgetRule: by.state.budgetRule.cemac2024.of({ number: 1 }, 2025),
    ruleLimits: by.state.ruleLimits.cemac2024.of({ union: { debt: 0.7, deficit: 0.015 } }, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0013335,
        consumption: 0.0262481,
        income: 0.00900897,
        profit: 0.049186,
        property: 0.00252073,
        social: 0,
        trade: 0.0144626,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 8.95% of GDP; this kind is ',
          {
            other: '1.3%',
            consumption: '25.5%',
            income: '8.8%',
            profit: '47.9%',
            property: '2.5%',
            social: '0.0%',
            trade: '14.1%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: centralAfricanFranc,

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Chad, row "Conventional peg", column "Exchange rate anchor, euro", CEMAC',
    }),
    inflationThisYear: by.money.inflationThisYear.of(-0.00682, 2026, {
      note: 'From December to December: 5.7%',
    }),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: by.banks.capitalForRisk.of(0.0597, 2020),
    badLoans: by.banks.badLoans.of(0.3151087228, 2023),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(378_900_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty TD',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.001364,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: estimatedBy(method.worldPriceShareFill),
    boughtAtWorldPrice: estimatedBy(method.worldPriceShareFill),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.07792 }, 2024),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.3385, EUR: 0.09094, USD: 0.5705 },
      2025,
    ),
    agreements: by.abroad.agreements.wtoRta.of({ afcfta: 2019, cemac: 1999 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { afcfta: '1086,', cemac: '95,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: {
        afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
        cemac: 'Economic and Monetary Community of Central Africa (CEMAC): a customs union.',
      },
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.TCD,
    ownsCompaniesIn: by.links.ownsCompaniesIn.imfDip.of({ other: 17_950_000 }, 2025, {
      at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart TCD, sum of 71 small pairs',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(21_465_515_790, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(60_695_565_610, 2025),
    growth: by.economy.growth.of(0.05909531578, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.05316, 2031, {
      note: 'Middle of the last three years of the forecast: 5.1, 5.4, 5.3%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0198, 2031, {
      note: 'Middle of the last three years of the forecast: 1.7, 2.0, 2.1%',
    }),
    inflation: by.economy.inflation.of(-0.03911981244, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0267554, 2031, {
      note: 'Yearly projections: 2026 -0.7%, 2027 5.3%, 2028 2.6%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': -0.0068154 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.052959 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.026049 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.029727 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.029748 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.029768 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.616920448, 2025),
    investment: by.economy.investment.worldBank.of(0.1610085983, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.09734669346, 2025),
    exports: by.economy.exports.worldBank.of(0.2577714499, 2025),
    imports: by.economy.imports.worldBank.of(0.1750977373, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.39106, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.2223, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.076, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.2134, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.37373,
          mining: 0.17359,
          utilities: 0.0065015,
          construction: 0.021344,
          info_comms: 0.010774,
          real_estate: 0.055381,
          admin_support: 0.0058259,
          public_admin: 0.038164,
          education: 0.020852,
        },
        2018,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.TCD,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.052, 2021),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadFill),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadFill),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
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
      { alone: 0.8157, employees: 0.02226, employers: 0.0007363, helping: 0.1613 },
      2022,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BB:15712, ECO_AGGREGATE_AGR, 2022' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0281,
        d2: 0.0408,
        d3: 0.0503,
        d4: 0.0596,
        d5: 0.0743,
        d6: 0.0847,
        d7: 0.0974,
        d8: 0.1162,
        d9: 0.1534,
        d10: 0.2953,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey EHCVM 2022, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3736, 2022, {
      at: 'PIP pip endpoint, survey EHCVM 2022, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0281,
        d2: 0.0408,
        d3: 0.0503,
        d4: 0.0596,
        d5: 0.0743,
        d6: 0.0847,
        d7: 0.0974,
        d8: 0.1162,
        d9: 0.1534,
        d10: 0.2953,
      },
      2022,
      {
        at: words(
          'PIP pip endpoint, survey EHCVM 2022, welfare_type=consumption; ',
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
    mortgages: estimatedBy(method.householdSplit),
    otherDebt: estimatedBy(method.householdSplit),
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
    povertyLine: by.households.povertyLine.of(478.9, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.117 international dollars of 2021 a day',
      note: '3.12 a day in international dollars of 2021. The newest survey is of 2022, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.4093, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.01735,
        couple_children: 0.6122,
        couple: 0.01784,
        parent_alone: 0.09371,
        wider: 0.2589,
      },
      2022,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:15712, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2022',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9415,
          couple_children: 0.914,
          couple: 0.9054,
          parent_alone: 0.9141,
          wider: 0.7629,
        },
        women: {
          alone: 0.781,
          couple_children: 0.4513,
          couple: 0.4223,
          parent_alone: 0.7516,
          wider: 0.5266,
        },
      },
      2022,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:15712, ',
          {
            'men.alone': 'SEX_M, HHT_AGGREGATE_O,',
            'men.couple_children': 'SEX_M, HHT_AGGREGATE_K,',
            'men.couple': 'SEX_M, HHT_AGGREGATE_C,',
            'men.parent_alone': 'SEX_M, HHT_AGGREGATE_L,',
            'men.wider': 'SEX_M, HHT_AGGREGATE_E,',
            'women.alone': 'SEX_F, HHT_AGGREGATE_O,',
            'women.couple_children': 'SEX_F, HHT_AGGREGATE_K,',
            'women.couple': 'SEX_F, HHT_AGGREGATE_C,',
            'women.parent_alone': 'SEX_F, HHT_AGGREGATE_L,',
            'women.wider': 'SEX_F, HHT_AGGREGATE_E,',
          },
          ' 2022',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.1263, 2024),
    electricity: by.households.electricity.of(0.134, 2024),
  },

  homes: {
    tenure: estimatedBy(method.tenantsFilled),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: estimatedBy(method.gapMedianPeers),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

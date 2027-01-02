import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const somalia = countryModel({
  name: 'Somalia',
  code: 'SOM',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(19_654_739, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4655387945, '15_64': 0.5082865003, '65_plus': 0.02617470525 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(58.967, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(32.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.3, 2026, {
      note: 'At the age of 32.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.96, 2021),
    beliefs: by.population.beliefs.of({ other: 0.001, muslim: 0.999 }, 2020, {
      at: 'The World Factbook, edition of January 2026, africa/so, People and Society: Religions',
      note: 'The Factbook lists: Muslim 99.9% (Sunni Muslim 98.1%, Shia Muslim 1.2%, Islamic schismatic 0.6%), ethnic religionist 0.1% (2020 est.). We add up the groups it names into seven.',
    }),
    cameFrom: by.population.cameFrom.of({ ETH: 0.3715, YEM: 0.2267 }, 2024),
    netMigration: by.population.netMigration.of(0.00203, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(3_400_270, 2025),
    employed: by.work.employed.of(3_027_308, 2025),
    unemployed: by.work.unemployed.of(0.109686, 2025),
    outForAYear: by.work.outForAYear.of(0.432338, 2022, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BB:16925',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.32369, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.106518, 2022, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:16925',
    }),
    selfEmployed: by.work.selfEmployed.of(0.52716, 2025),
    informal: by.work.informal.of(0.81935, 2019, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:15656',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.78627, 2019, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:15656',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: estimatedBy(method.aiPreparednessFill),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: by.work.payMedian.of(0.7771, 2022, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16925',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00324,
        d2: 0.00753,
        d3: 0.01305,
        d4: 0.02018,
        d5: 0.03033,
        d6: 0.04447,
        d7: 0.06545,
        d8: 0.0996,
        d9: 0.1727,
        d10: 0.5435,
      },
      2025,
      {
        at: words(
          'LAP_2LID_QTL_RT_A; ',
          {
            d1: 'DCL_DECILE_01;',
            d2: 'DCL_DECILE_02;',
            d3: 'DCL_DECILE_03;',
            d4: 'DCL_DECILE_04;',
            d5: 'DCL_DECILE_05;',
            d6: 'DCL_DECILE_06;',
            d7: 'DCL_DECILE_07;',
            d8: 'DCL_DECILE_08;',
            d9: 'DCL_DECILE_09;',
            d10: 'DCL_DECILE_10;',
          },
          ' status I',
        ),
        note: note.payShareByBand2,
      },
    ),
    bornAbroad: by.work.bornAbroad.of(0.0078, 2019, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2019, survey BA:15656, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0086, 2019, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2019, survey BA:15656, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.iloMinimumWageGuide.of(0, 2015),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.09705, middle: 0.1603, small: 0.7427 },
      2019,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:15656, making, building, mines and power, and market services, 2019',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 15,770 with unknown size. The shares cover 347,153 with a known size. ILO flags 20–49, 50 or more in manufacturing as unreliable (U). The survey lacks these sizes in construction — 20–49 (blank, U). In construction the total differs from the counts shown by 259 people. We leave that difference unassigned. ILO flags 50 or more in construction as unreliable (U). The survey lacks these sizes in mining and utilities — 20–49 (blank, U). In mining and utilities the total differs from the counts shown by 1,133 people. We leave that difference unassigned. ILO flags 10–19, 50 or more, unknown size in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.000212 }, 2014),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursOfGroup),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 328_938,
        '2': 658_127,
        '3': 80_429,
        '4': 46_200,
        '5': 174_394,
        '7': 180_685,
        '8': 158_031,
        '96': 1_400_505,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '0': 0.5151, '1': 0.8291, '2': 0.7658, '6': 0.9295, '9': 0.9235 },
      2019,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, SOM, BA:15656, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.SOM,
    byIsic: table.jobs.byIsic.SOM,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2023),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Somalia, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.29 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Somalia, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.5667, 2019, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:15656, 2019: 204.635 with an end date, 156.487 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0, 2023),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.0198865, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 2.12% of GDP; over IMF WoRLD revenue G1 2024 (7.51% of GDP): 28.3% of the state income; times the state income of the WEO, 7.04% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.07323044, 2025),
    onWelfare: by.state.onWelfare.of(0.000314156, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0, 2024),
    onHealth: by.state.onHealth.of(0.005303756, 2023),
    onPolice: by.state.onPolice.of(0.0121054, 2024),
    onPrisons: by.state.onPrisons.of(0.00110885, 2024),
    balance: by.state.balance.imfOutlook.of(-0.00286092, 2025),
    debt: estimatedBy(method.fillMedian),
    interestPaid: estimatedBy(method.fillMedian),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00130786,
        consumption: 0.0040147,
        income: 0.00194317,
        profit: 0.000331652,
        property: 0.000153344,
        social: 0,
        trade: 0.0121357,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 2.12% of GDP; this kind is ',
          {
            other: '6.6%',
            consumption: '20.2%',
            income: '9.8%',
            profit: '1.7%',
            property: '0.8%',
            social: '0.0%',
            trade: '61.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 6.7 million USD in 2024 for the central government, published by the OECD under heading 1300. That is 2.58% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Somali shilling',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Somalia, row "Free floating", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Somalia, row "Free floating", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Somalia, row "Free floating", column "Other"',
      note: note.managedAgainst3,
    }),
    bankSteers: by.money.bankSteers.of({ nothing: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Somalia, row "Free floating", column "Other"',
      note: 'Table, note 11: no framework for monetary policy',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.0625, 2026, {
      note: note.inflationThisYear9,
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.1176, 2025),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.02645099951, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(35_620_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SO',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.02805,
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
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of({ other: 0.8768, EUR: 0, USD: 0.1232 }, 2025),
  },

  links: {
    sellsTo: table.links.sellsTo.SOM,
    ownsCompaniesIn: by.links.ownsCompaniesIn.imfDip.of({ other: 12_910_000 }, 2025, {
      at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart SOM, sum of 66 small pairs',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(13_234_000_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(32_616_122_970, 2025),
    growth: by.economy.growth.of(0.03081332856, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.038, 2031, {
      note: 'Middle of the last three years of the forecast: 3.6, 3.8, 4.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.04857, 2031, {
      note: 'Middle of the last three years of the forecast: 5.6, 4.7, 4.9%',
    }),
    inflationExpected: by.economy.inflationExpected.of(0.0487185, 2031, {
      note: 'Yearly projections: 2026 6.3%, 2027 5.5%, 2028 5.0%, 2029 4.5%, 2030 4.0%, 2031 4.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.0625 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.055 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.05 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.045 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.04 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.04 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(1.232204927, 2025),
    investment: by.economy.investment.worldBank.of(0.223666314, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.08780414085, 2025),
    exports: by.economy.exports.worldBank.of(0.2031887562, 2025),
    imports: by.economy.imports.worldBank.of(0.7468641378, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.37553, 2025),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1124, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.52873, construction: 0.036854 }, 2024),
      estimatedBy(method.sectorUn),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.SOM,
      estimatedBy(method.kindPayGroup, method.statusByRest),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadFill),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadFill),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.172, 2026),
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
      { alone: 0.4369, employees: 0.2527, employers: 0.04171, helping: 0.2687 },
      2019,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:15656, ECO_AGGREGATE_AGR, 2019',
        note: note.farmWorkersByStatus3,
      },
    ),
  },

  // Households and homes

  households: {
    income: estimatedBy(method.fillMedian),
    inequality: estimatedBy(method.fillMedian),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.gapMedianPeers),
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
    povertyLine: by.households.povertyLine.of(542.2, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.6305, 2025, {
      note: note.belowPovertyLine10,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.2794, 2024),
    electricity: by.households.electricity.of(0.544, 2024),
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

import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { westAfricanFranc } from '../money/westAfricanFranc';

export const togo = countryModel({
  name: 'Togo',
  code: 'TGO',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(8_591_626, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4042535138, '15_64': 0.5609786785, '65_plus': 0.03476850598 },
      2025,
    ),
    births: by.population.births.of(0.032061, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.028, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0312, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0383, 2024),
    yearsOfLife: by.population.yearsOfLife.of(62.935, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(34.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.1, 2026, {
      note: 'At the age of 34.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(9.34, 2021),
    beliefs: by.population.beliefs.of(
      {
        other: 0.374,
        buddhist: 0.005,
        christian: 0.423,
        hindu: 0.005,
        jewish: 0.005,
        muslim: 0.14,
        unaffiliated: 0.062,
      },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, africa/to, People and Society: Religions',
        note: 'The Factbook lists: Christian 42.3%, folk religion 36.9%, Muslim 14%, Hindu <1%, Buddhist <1%, Jewish <1%, other <1%, none 6.2% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.TGO,
    netMigration: by.population.netMigration.of(-0.00553, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(4_152_682, 2025),
    employed: by.work.employed.of(4_072_346, 2025),
    unemployed: by.work.unemployed.of(0.019346, 2025),
    outForAYear: by.work.outForAYear.of(0.544809, 2022, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BB:16196',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.70201, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.036474, 2022, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:16196',
    }),
    selfEmployed: by.work.selfEmployed.of(0.765284, 2025),
    informal: by.work.informal.of(0.95067, 2022, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:16196',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.91948, 2022, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:16196',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.316, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.6056, 2022, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16196',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.0016,
        d2: 0.00453,
        d3: 0.01101,
        d4: 0.01937,
        d5: 0.02901,
        d6: 0.0415,
        d7: 0.05883,
        d8: 0.09102,
        d9: 0.1655,
        d10: 0.5776,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0661, 2017, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2017, survey BA:14123, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0434, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BB:16196, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursFill),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.238, 2019, {
      at: 'ILR_CBCT_NOC_RT_A (XX:16058), 2019',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.02333, middle: 0.04322, small: 0.9335 },
      2017,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:14123, making, building, mines and power, and market services, 2017',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 74,093 with unknown size. The shares cover 1,092,583 with a known size. ILO flags 20–49 in manufacturing as unreliable (U). The survey lacks these sizes in construction — 50 or more (blank, U). In construction the total differs from the counts shown by 1,836 people. We leave that difference unassigned. ILO flags 10–19, 20–49, unknown size in construction as unreliable (U). The survey lacks these sizes in mining and utilities — 2–4 (blank, U), 5–9 (blank, U). In mining and utilities the total differs from the counts shown by 856 people. We leave that difference unassigned. ILO flags 1, 10–19, 20–49, 50 or more in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000159 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.010584 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 36,787 primary teachers in 2024 and 6,316 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 34_382,
        '2': 179_311,
        '3': 70_393,
        '4': 53_371,
        '5': 1_293_565,
        '7': 529_801,
        '8': 140_297,
        '96': 1_771_225,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '2': 0.6286, '3': 0.7556, '4': 0.5986, '5': 0.8903, '6': 0.98, '7': 0.9645, '9': 0.8824 },
      2022,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, TGO, BB:16196, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.TGO,
    byIsic: table.jobs.byIsic.TGO,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0.35, y5: 1.75, y10: 4.5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Togo, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1.52',
          y5: '5 years of tenure: 7.58',
          y10: '10 years of tenure: 19.5',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.6866, 2017, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:14123, 2017: 257.287 with an end date, 117.414 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.159, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.017, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.151787, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 17.40% of GDP; over IMF WoRLD revenue G1 2024 (18.99% of GDP): 91.6% of the state income; times the state income of the WEO, 16.56% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.1978593, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.006805678, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.03224381, 2025),
    debt: by.state.debt.imfOutlook.of(0.64858578, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.040532, 2023, {
      note: "Interest paid by the central government, 2.6% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (3.98% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: by.state.invests.wbInvestmentByOwner.of(0.0765, 2023),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: note.budgetRuleState4,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00258814,
        consumption: 0.0769788,
        income: 0.0129938,
        profit: 0.0247603,
        property: 0.000767506,
        social: 0,
        trade: 0.0336981,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 17.40% of GDP; this kind is ',
          {
            other: '1.7%',
            consumption: '50.7%',
            income: '8.6%',
            profit: '16.3%',
            property: '0.5%',
            social: '0.0%',
            trade: '22.2%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: westAfricanFranc,

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Togo, row "Conventional peg", column "Exchange rate anchor, euro", WAEMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.0106, 2026, {
      note: 'From December to December: 1.4%',
    }),
    aim: by.money.aim.bdfFrancs.of({ law: 1 }, 2026),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(2_394_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty TG',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.04075,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0202, 2025, {
      note: 'Exports of fuel 0.3% of GDP, imports 2.3%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0339, 2025, {
      note: 'Exports of ores and metals 3.7% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0114, 2025, {
      note: 'Exports of food 4.9% of GDP, imports 6.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0102853, 2020, {
      note: 'Newest year is 2020, when travel had collapsed: not a normal year.',
    }),
    travellersSpend: by.abroad.travellersSpend.of(0.00304794, 2020, {
      note: 'Newest year is 2020, when travel had collapsed: not a normal year.',
    }),
    sentHome: by.abroad.sentHome.of(0.0868799, 2020),
    sentAway: by.abroad.sentAway.of(0.0134556, 2020),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.00005959, EUR: 0.6683, USD: 0.3316 },
      2023,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.001799, EUR: 0.4198, USD: 0.5784 },
      2023,
      { note: note.importsBilledIn6 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.132, fuel: 0.0653, metals: 0.0717 },
      2020,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2018, 2019, 2020',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1626, fuel: 0.1409, metals: 0.008 },
      2020,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2018, 2019, 2020',
        ),
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.231, EUR: 0.2943, USD: 0.4747 },
      2025,
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.TGO,
    ownsCompaniesIn: table.links.ownsCompaniesIn.TGO,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(11_889_949_070, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(35_048_367_800, 2025),
    growth: by.economy.growth.of(0.06310326716, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.055, 2031, {
      note: 'Middle of the last three years of the forecast: 5.5, 5.5, 5.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02, 2031),
    inflation: by.economy.inflation.of(0.004331834513, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0189259, 2031, {
      note: 'Yearly projections: 2026 1.1%, 2027 2.3%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.0106 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.023 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.75657396, 2025),
    investment: by.economy.investment.worldBank.of(0.2129745578, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1235524316, 2025),
    exports: by.economy.exports.worldBank.of(0.2536912251, 2025),
    imports: by.economy.imports.worldBank.of(0.3588916901, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.42149, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.1347, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0467, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0786, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.19515,
          mining: 0.0081011,
          utilities: 0.035529,
          construction: 0.023479,
          info_comms: 0.053903,
          real_estate: 0.064102,
          admin_support: 0.021579,
          public_admin: 0.061225,
          education: 0.050104,
        },
        2019,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.TGO,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.loanRateOwnGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadFill),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadFill),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.126, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.27, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.8169, employees: 0.02669, employers: 0.01041, helping: 0.1461 },
      2017,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:14123, ECO_AGGREGATE_AGR, 2017',
        note: note.farmWorkersByStatus3,
      },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.375, 2019),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0279,
        d2: 0.0403,
        d3: 0.05,
        d4: 0.06,
        d5: 0.0711,
        d6: 0.0827,
        d7: 0.0971,
        d8: 0.1187,
        d9: 0.1561,
        d10: 0.2963,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey EHCVM 2021.63, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3786, 2021, {
      at: 'PIP pip endpoint, survey EHCVM 2021.63, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0279,
        d2: 0.0403,
        d3: 0.05,
        d4: 0.06,
        d5: 0.0711,
        d6: 0.0827,
        d7: 0.0971,
        d8: 0.1187,
        d9: 0.1561,
        d10: 0.2963,
      },
      2021,
      {
        at: words(
          'PIP pip endpoint, survey EHCVM 2021.63, welfare_type=consumption; ',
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
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(549.6, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.392 international dollars of 2021 a day',
      note: '3.39 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3711, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.04705,
        couple_children: 0.3419,
        couple: 0.02852,
        parent_alone: 0.04466,
        wider: 0.5378,
      },
      2011,
      {
        at: words(
          'GED_TWAP_HHT_NB, BX:686, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2011',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9175,
          couple_children: 0.9403,
          couple: 0.9494,
          parent_alone: 0.8848,
          wider: 0.8569,
        },
        women: {
          alone: 0.8774,
          couple_children: 0.8442,
          couple: 0.8769,
          parent_alone: 0.9613,
          wider: 0.8296,
        },
      },
      2011,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BX:686, ',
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
          ' 2011',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.3948, 2024),
    electricity: by.households.electricity.of(0.611, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.3152 }, 2022),
    taxOfGdp: by.homes.taxOfGdp.of(0.0001707, 2024),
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

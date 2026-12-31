import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const burundi = countryModel({
  name: 'Burundi',
  code: 'BDI',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(14_390_003, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4398125365, '15_64': 0.5347063699, '65_plus': 0.02548109356 },
      2025,
    ),
    births: by.population.births.of(0.033211, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.025, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0269, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0339, 2024),
    yearsOfLife: by.population.yearsOfLife.of(63.818, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.1, 2026, {
      note: 'At the age of 33.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.65, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.013, christian: 0.939, muslim: 0.034, unaffiliated: 0.013 },
      2017,
      {
        at: 'The World Factbook, edition of January 2026, africa/by, People and Society: Religions',
        note: 'The Factbook lists: Christian 93.9% (Roman Catholic 58.6%, Protestant 35.3% [includes Adventist 2.7% and other Protestant religions 32.6%]), Muslim 3.4%, other 1.3%, none 1.3% (2016-17 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { BEL: 0.0021, COD: 0.5789, FRA: 0.001, KEN: 0.0036, RWA: 0.2221, TZA: 0.0966, UGA: 0.0031 },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00304, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(6_302_802, 2025),
    employed: by.work.employed.of(6_246_439, 2025),
    unemployed: by.work.unemployed.of(0.008943, 2025),
    outForAYear: by.work.outForAYear.of(0.955191, 2014, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / (DUR_AGGREGATE_TOTAL - DUR_AGGREGATE_X); survey BB:7040',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.78188, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.029473, 2020, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:7040',
    }),
    selfEmployed: by.work.selfEmployed.of(0.840613, 2025),
    informal: by.work.informal.of(0.98044, 2014, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:7040',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.89282, 2014, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:7040',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.295, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.4471, 2020, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:7040',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00788,
        d2: 0.01461,
        d3: 0.02009,
        d4: 0.02613,
        d5: 0.03273,
        d6: 0.04126,
        d7: 0.05419,
        d8: 0.07555,
        d9: 0.124,
        d10: 0.6035,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0084, 2020, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2020, survey BB:7040, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0018, 2020, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2020, survey BB:7040, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000166 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.006924 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 40,495 primary teachers in 2024 and 2,757 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 17_669,
        '2': 135_632,
        '3': 30_317,
        '4': 12_203,
        '5': 300_667,
        '7': 141_352,
        '8': 55_592,
        '96': 5_553_006,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.BDI,
    byIsic: table.jobs.byIsic.BDI,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Burundi, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Burundi, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 0', y5: '5 years of tenure: 8.67', y10: '10 years of tenure: 13' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.851, 2020, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BB:7040, 2020: 612.601 with an end date, 107.249 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.133, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.057, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.115766, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 12.12% of GDP; over IMF WoRLD revenue G1 2024 (17.33% of GDP): 70.0% of the state income; times the state income of the WEO, 16.55% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.19746272, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0134036565, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.03198874, 2025),
    debt: by.state.debt.imfOutlook.of(0.42008165, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.032212, 2025, {
      note: "Interest bill 1.4% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (0.76% in 2021)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: estimatedBy(method.fillMedian),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0,
        consumption: 0.0733785,
        income: 0.0125162,
        profit: 0.0180725,
        property: 0,
        social: 3.80903e-9,
        trade: 0.0117993,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 12.12% of GDP; this kind is ',
          { consumption: '63.4%', income: '10.8%', profit: '15.6%', trade: '10.2%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Burundian franc',
    bank: {
      rate: measured(
        share(0.1),
        from.cbRateBdi.at('"Taux Directeur 10.00%"', 2026, 'In force since 26 February 2026'),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Burundi, row "Crawl-like arrangement", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Burundi, row "Crawl-like arrangement", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Burundi, row "Crawl-like arrangement", column "Monetary aggregate target"',
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026),
    inflationThisYear: by.money.inflationThisYear.of(0.10501, 2026, {
      note: 'From December to December: 12.6%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.1003, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2402, 2018),
    badLoans: by.banks.badLoans.of(0.03848021667, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(492_300_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BI',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.00132,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0773, 2023),
    metals: by.abroad.metals.of(-0.0024, 2023, {
      note: 'Exports of ores and metals 0.1% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0086, 2023, {
      note: 'Exports of food 3.9% of GDP, imports 4.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.000882547, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0098716, 2025),
    sentHome: by.abroad.sentHome.of(0.0749854, 2025),
    sentAway: by.abroad.sentAway.of(0.00622128, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.001949, EUR: 0.004621, own: 0, USD: 0.9934 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.01291, EUR: 0.08404, own: 0, USD: 0.903 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.3187, fuel: 0.0001, metals: 0.0306 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1167, fuel: 0.1797, metals: 0.0084 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.02642 }, 2023),
    earns: by.abroad.earns.of(
      {
        all: 0.0002659,
        bonds: 0,
        direct: 8.806e-7,
        loans: 0.00005175,
        reserves: 0.0002011,
        shares: 0.00001218,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.004682, bonds: 0, direct: 0.002952, loans: 0.001727, shares: 0.000003704 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.3803, EUR: 0.1302, USD: 0.4895 },
      2025,
    ),
    agreements: by.abroad.agreements.wtoRta.of({ afcfta: 2019, comesa: 1994, eac: 2007 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { afcfta: '1086,', comesa: '121,', eac: '94,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: {
        afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
        comesa: 'Common Market for Eastern and Southern Africa (COMESA): a customs union.',
        eac: 'East African Community (EAC): a customs union.',
      },
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.BDI,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 7_871_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart BDI, sum of 69 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { BEL: 19_980_000, MUS: 19_000_000, UGA: -3823000 },
        2025,
        {
          note: words('BDI does not report, so this is what ', {
            BEL: 'BEL reports. Many companies there only pass the money on to other countries.',
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
            UGA: 'UGA reports. Below zero: the companies there lent more to their owners than the stake is worth.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(3_652_227_649, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(17_963_110_080, 2025),
    growth: by.economy.growth.of(0.04261033256, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0447, 2031, {
      note: 'Middle of the last three years of the forecast: 4.6, 4.0, 4.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.11389, 2031, {
      note: 'Middle of the last three years of the forecast: 12.4, 11.4, 9.9%',
    }),
    inflation: by.economy.inflation.of(0.3413399857, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.117023, 2031, {
      note: 'Yearly projections: 2026 10.5%, 2027 12.2%, 2028 13.1%, 2029 12.3%, 2030 11.7%, 2031 10.3%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.10501 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.12232 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.13126 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.12309 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.11738 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.10335 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.860836, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.3% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.106359, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.3% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.23392, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.3% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.0826404, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.3% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.290375, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.3% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.38405, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.229, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0408, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1396, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.32128, construction: 0.033406 }, 2024),
      estimatedBy(method.sectorUn, method.foodFactories),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.BDI,
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1237, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0044, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0027 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.616 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0031, 2023),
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
      { alone: 0.4908, employees: 0.06798, employers: 0.009466, helping: 0.4318 },
      2020,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BB:7040, ECO_AGGREGATE_AGR, 2020' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0288,
        d2: 0.0418,
        d3: 0.0509,
        d4: 0.0608,
        d5: 0.071,
        d6: 0.0824,
        d7: 0.0968,
        d8: 0.1172,
        d9: 0.1517,
        d10: 0.2986,
      },
      2020,
      {
        at: words('PIP pip endpoint, survey EICVMB 2020.15, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3746, 2020, {
      at: 'PIP pip endpoint, survey EICVMB 2020.15, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0288,
        d2: 0.0418,
        d3: 0.0509,
        d4: 0.0608,
        d5: 0.071,
        d6: 0.0824,
        d7: 0.0968,
        d8: 0.1172,
        d9: 0.1517,
        d10: 0.2986,
      },
      2020,
      {
        at: words(
          'PIP pip endpoint, survey EICVMB 2020.15, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(596.1, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2020, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.7304, 2025, {
      note: note.belowPovertyLine5,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02174,
        couple_children: 0.6795,
        couple: 0.01943,
        parent_alone: 0.109,
        wider: 0.1704,
      },
      2020,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:7040, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2020',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8906,
          couple_children: 0.9639,
          couple: 0.9924,
          parent_alone: 0.9563,
          wider: 0.8788,
        },
        women: {
          alone: 0.9484,
          couple_children: 0.934,
          couple: 0.8893,
          parent_alone: 0.9449,
          wider: 0.852,
        },
      },
      2020,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:7040, ',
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
          ' 2020',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.08596, 2024),
    electricity: by.households.electricity.of(0.201, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0852 }, 2008),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(5.65, 2016),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

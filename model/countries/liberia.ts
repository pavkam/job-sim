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

export const liberia = countryModel({
  name: 'Liberia',
  code: 'LBR',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(5_731_206, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.390803611, '15_64': 0.5758470381, '65_plus': 0.0333493509 },
      2025,
    ),
    births: by.population.births.of(0.030577, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.038, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0565, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0696, 2024),
    yearsOfLife: by.population.yearsOfLife.of(62.324, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(34, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.9, 2026, {
      note: 'At the age of 34.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(5.97, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.006, christian: 0.849, muslim: 0.12, unaffiliated: 0.026 },
      2022,
      {
        at: 'The World Factbook, edition of January 2026, africa/li, People and Society: Religions',
        note: 'The Factbook lists: Christian 84.9%, Muslim 12%, Traditional 0.5%, other 0.1%, none 2.6% (2022 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.LBR,
    netMigration: by.population.netMigration.of(-0.00292, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(1_598_438, 2025),
    employed: by.work.employed.of(1_553_267, 2025),
    unemployed: by.work.unemployed.of(0.028259, 2025),
    outForAYear: by.work.outForAYear.of(0.619972, 2017, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:16',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.45782, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.403044, 2017, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:16',
    }),
    selfEmployed: by.work.selfEmployed.of(0.836937, 2025),
    informal: by.work.informal.of(0.89351, 2017, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:16',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.87733, 2017, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:16',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.37, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.6047, 2014, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:7322',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.0009,
        d2: 0.00248,
        d3: 0.00493,
        d4: 0.00774,
        d5: 0.01113,
        d6: 0.01607,
        d7: 0.02426,
        d8: 0.04372,
        d9: 0.1137,
        d10: 0.775,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0195, 2017, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2017, survey BA:16, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0237, 2017, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2017, survey BA:16, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.08846, middle: 0.06497, small: 0.8466 },
      2017,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:16, making, building, mines and power, and market services, 2017',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 10,326 with unknown size. The shares cover 216,317 with a known size. The survey lacks these sizes in manufacturing — 20–49 (blank, U). In manufacturing the total differs from the counts shown by 521 people. We leave that difference unassigned. ILO flags 5–9, 10–19, 50 or more, unknown size in manufacturing as unreliable (U). The survey lacks these sizes in construction — 5–9 (blank, U), 10–19 (blank, U), 20–49 (blank, U). In construction the total differs from the counts shown by 1,763 people. We leave that difference unassigned. ILO flags 2–4, 50 or more, unknown size in construction as unreliable (U). The survey lacks these sizes in mining and utilities — 20–49 (blank, U). In mining and utilities the total differs from the counts shown by 594 people. We leave that difference unassigned. ILO flags 5–9, 10–19, 50 or more, unknown size in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.000616, primary_teach: 0.032749 }, 2022, {
        at: {
          doctors:
            'SH.MED.PHYS.ZS Physicians per 1,000 people (World Bank WDI, from WHO and OECD), 2022, x SP.POP.TOTL',
          primary_teach:
            'SE.PRM.TCHR 2022 + SE.PRE.TCHR 2017 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        },
        note: {
          doctors:
            'Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
          primary_teach:
            'The newest count of each, from two different years: 37,210 primary teachers in 2022 and 13,658 pre-primary teachers in 2017, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        },
      }),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursOfGroup, method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 74_933,
        '2': 152_737,
        '3': 77_436,
        '4': 14_873,
        '5': 429_900,
        '7': 66_010,
        '8': 58_182,
        '96': 679_196,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '1': 0.5951, '2': 0.6283, '3': 0.592, '4': 0.4878, '5': 0.7107, '7': 0.9511, '9': 0.782 },
      2017,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, LBR, BA:16, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        A: 0.0631,
        B: 0,
        G: 0.0322,
        H: 0.1423,
        M: 0.488,
        N: 0.3769,
        O: 0.7255,
        P: 0.4434,
        Q: 0.5432,
      },
      2017,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, LBR, BA:16, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.LBR,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, { note: note.benefitCoverage3 }),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0.923, y5: 4.615, y10: 9.231 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Liberia, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 4', y5: '5 years of tenure: 20', y10: '10 years of tenure: 40' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.3596, 2017, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:16, 2017: 46.922 with an end date, 83.545 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.034, 2019),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.127481, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 11.85% of GDP; over IMF WoRLD revenue G1 2024 (19.39% of GDP): 61.1% of the state income; times the state income of the WEO, 20.86% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.22966285, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0130092859, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.0210337, 2025),
    debt: by.state.debt.imfOutlook.of(0.55094263, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.030377, 2025, {
      note: 'Interest bill 1.7% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, LBR: "The Government of Liberia does not maintain a Sovereign Wealth Fund (SWF) or similar entity."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025, {
      at: 'IMF IIP, assets, LBR, 2025: O_FL1_S13 + P_F3_S13_MV',
      note: 'End of 2025. loans and deposits 0.0, bonds 0.0 billion dollars. Not reported: shares, so the whole may be larger. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: 'It has rules on debt. We have not read their numbers',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00947945,
        consumption: 0.0445275,
        income: 0.0357316,
        profit: 0.0119207,
        property: 0.00109045,
        social: 0,
        trade: 0.0247316,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 11.85% of GDP; this kind is ',
          {
            other: '7.4%',
            consumption: '34.9%',
            income: '28.0%',
            profit: '9.4%',
            property: '0.9%',
            social: '0.0%',
            trade: '19.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 41.1 million USD in 2024 for the central government, published by the OECD under heading 1300. That is 7.25% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Liberian dollar',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Liberia, row "Floating", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Liberia, row "Floating", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Liberia, row "Floating", column "Monetary aggregate target"',
      note: note.managedAgainst3,
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Liberia, row "Floating", column "Monetary aggregate target"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.0588, 2026, {
      note: 'From December to December: 6.9%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.038, 2025),
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(30_360_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty LR',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.001022,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0988, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 9.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.1734, 2025, {
      note: 'Exports of ores and metals 17.6% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0303, 2025, {
      note: 'Exports of food 6.5% of GDP, imports 9.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00092729, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0014977, 2025),
    sentHome: by.abroad.sentHome.of(0.187784, 2025),
    sentAway: by.abroad.sentAway.of(0.0371119, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of({ other: 0, EUR: 0, own: 0, USD: 1 }, 2023),
    importsBilledIn: by.abroad.importsBilledIn.of({ other: 0, EUR: 0, own: 0, USD: 1 }, 2023),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1877, fuel: 0.0218, metals: 0.1475 },
      2025,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2022, 2023, 2025',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1923, fuel: 0.226, metals: 0.0056 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.3568,
        bonds: 0,
        derivatives: 0,
        direct: 0.1229,
        loans: 0.1014,
        reserves: 0.1324,
        shares: 0,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.86, bonds: 0, derivatives: 0, direct: 1.346, loans: 0.5135, shares: 0 },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.0001238, bonds: 0, direct: 0.0001238, loans: 0, reserves: 0, shares: 0 },
      2025,
    ),
    pays: by.abroad.pays.of({ all: 0.07697, bonds: 0, direct: 0.07697, loans: 0, shares: 0 }, 2025),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.2388, EUR: 0.03833, USD: 0.7228 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: table.links.sellsTo.LBR,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 527_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Liberia, 2025-12: 527 million dollars',
    }),
    ownsCompaniesIn: table.links.ownsCompaniesIn.LBR,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(5_216_000_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(11_357_500_170, 2025),
    growth: by.economy.growth.of(0.0504835605, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.05399, 2031, {
      note: 'Middle of the last three years of the forecast: 5.4, 5.6, 5.4%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01538, 2031, {
      note: 'Middle of the last three years of the forecast: 1.5, 1.5, 2.0%',
    }),
    inflation: by.economy.inflation.of(0.08315643294, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0550327, 2031, {
      note: 'Yearly projections: 2026 5.9%, 2027 7.1%, 2028 5.5%, 2029 5.0%, 2030 4.9%, 2031 4.7%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.058803 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.071094 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.055311 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.049799 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.048859 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.046525 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.884044, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 107.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.177456, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 107.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.131505, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 107.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.24906, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 107.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.366105, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 107.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.35706, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.2693, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0526, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.2192, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.20747,
          mining: 0.17227,
          utilities: 0.0035927,
          construction: 0.037038,
          info_comms: 0.013343,
          real_estate: 0.036763,
          admin_support: 0.0013961,
          public_admin: 0.044338,
          education: 0.026879,
        },
        2024,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.LBR,
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1299, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1125, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0724 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6429 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.159, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.75528, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.451, employees: 0.07439, employers: 0.34, helping: 0.1346 },
      2017,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:16, ECO_AGGREGATE_AGR, 2017' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0294,
        d2: 0.0427,
        d3: 0.0529,
        d4: 0.063,
        d5: 0.0741,
        d6: 0.0863,
        d7: 0.1011,
        d8: 0.1224,
        d9: 0.1572,
        d10: 0.2708,
      },
      2016,
      {
        at: words('PIP pip endpoint, survey HIES 2016, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3527, 2016, {
      at: 'PIP pip endpoint, survey HIES 2016, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0294,
        d2: 0.0427,
        d3: 0.0529,
        d4: 0.063,
        d5: 0.0741,
        d6: 0.0863,
        d7: 0.1011,
        d8: 0.1224,
        d9: 0.1572,
        d10: 0.2708,
      },
      2016,
      {
        at: words(
          'PIP pip endpoint, survey HIES 2016, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(755.6, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.264 international dollars of 2021 a day',
      note: '3.26 a day in international dollars of 2021. The newest survey is of 2016, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.379, 2025, {
      note: note.belowPovertyLine,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.05519,
        couple_children: 0.499,
        couple: 0.05517,
        parent_alone: 0.08406,
        wider: 0.3065,
      },
      2016,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:7322, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2016',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9,
          couple_children: 0.9484,
          couple: 0.9053,
          parent_alone: 0.9404,
          wider: 0.8474,
        },
        women: {
          alone: 0.8183,
          couple_children: 0.8205,
          couple: 0.8466,
          parent_alone: 0.8495,
          wider: 0.8095,
        },
      },
      2016,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:7322, ',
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
          ' 2016',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.3223, 2024),
    electricity: by.households.electricity.of(0.349, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1635 }, 2008),
    taxOfGdp: by.homes.taxOfGdp.of(0.00008445, 2025),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(3.087, 2012),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

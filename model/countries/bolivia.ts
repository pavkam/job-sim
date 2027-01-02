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

export const bolivia = countryModel({
  name: 'Bolivia',
  code: 'BOL',
  region: 'Americas',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(12_581_843, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2944031846, '15_64': 0.6481963592, '65_plus': 0.05740045625 },
      2025,
    ),
    births: by.population.births.of(0.021026, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.042, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0128, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0156, 2024),
    yearsOfLife: by.population.yearsOfLife.of(68.739, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(37.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.2, 2026, {
      note: 'At the age of 37.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.2, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.07, christian: 0.846, unaffiliated: 0.084 },
      2023,
      {
        at: 'The World Factbook, edition of January 2026, south-america/bl, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 65%, Protestant 19.6% (Evangelical (non-specific) 11.9%, Evangelical Baptist 2.1%, Evangelical Pentecostal 1.8%, Evangelical Methodist 0.7%, Adventist 2.8%, Protestant (non-specific) 0.3%), Believer (not belonging to the church) 0.9%, other 4.8%, atheist 1.7%, agnostic 0.6%, none 6.1%, unspecified 1.3% (2023 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.BOL,
    netMigration: by.population.netMigration.of(-0.00057, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(7_044_499, 2025),
    employed: by.work.employed.of(6_867_119, 2025),
    unemployed: by.work.unemployed.of(0.02518, 2025),
    outForAYear: by.work.outForAYear.of(0.219189, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:74',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 6% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.7935, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.084253, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:74',
    }),
    selfEmployed: by.work.selfEmployed.of(0.662001, 2025),
    informal: by.work.informal.of(0.85837, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:74',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.81926, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:74',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.377, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8718, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:74',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00981,
        d2: 0.02176,
        d3: 0.03569,
        d4: 0.05063,
        d5: 0.06512,
        d6: 0.08154,
        d7: 0.1048,
        d8: 0.1318,
        d9: 0.1754,
        d10: 0.3235,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0124, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey AA:942, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0021, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:74, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.03916, middle: 0.0768, small: 0.884 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:74, making, building, mines and power, and market services, 2025',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.002232 }, 2021),
        by.jobs.workers.of({ primary_teach: 0.012833 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 76,710 primary teachers in 2024 and 11,414 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.BOL, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 75_999,
        '2': 485_094,
        '3': 397_123,
        '4': 198_856,
        '5': 1_659_636,
        '7': 1_375_579,
        '8': 635_954,
        '96': 2_038_878,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.0518,
        '2': 0.1457,
        '3': 0.4408,
        '4': 0.458,
        '5': 0.8685,
        '6': 0.9321,
        '7': 0.9254,
        '8': 0.5857,
        '9': 0.7548,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, BOL, BA:74, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.BOL,
    byIsic: table.jobs.byIsic.BOL,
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
    notice: estimatedBy(method.highestOfSimilar),
    severance: estimatedBy(method.highestOfSimilar),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.7077, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:74, 2025: 1523.324 with an end date, 629.174 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.07, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.162443, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 23.60% of GDP; over IMF WoRLD revenue G1 2024 (24.39% of GDP): 96.8% of the state income; times the state income of the WEO, 16.78% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.28151006, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0465502548, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.11366447, 2025),
    debt: by.state.debt.imfOutlook.of(0.83316786, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.030261, 2025, {
      note: 'Interest bill 2.5% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, BOL: "Neither the Bolivian government nor any government-affiliated entity maintains a sovereign wealth fund."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.0001313, 2025, {
      at: 'IMF IIP, assets, BOL, 2025: O_FL1_S13 + P_F3_S13_MV',
      note: 'End of 2025. loans and deposits 0.0, bonds 0.0 billion dollars. Not reported: shares, so the whole may be larger. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.2606, banks: 0.01224, central_bank: 0.4315, funds: 0, others: 0.2957 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, BOL, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0210605,
        consumption: 0.0728004,
        income: 0.00207328,
        profit: 0.016945,
        property: 0.000802489,
        social: 0.0399618,
        trade: 0.00879995,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 23.60% of GDP; this kind is ',
          {
            other: '13.0%',
            consumption: '44.8%',
            income: '1.3%',
            profit: '10.4%',
            property: '0.5%',
            social: '24.6%',
            trade: '5.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Bolivian boliviano',
    bank: {
      rate: by.currency.rate.imfMfsIrLoans.of(0.14, 2026, {
        at: 'IMF MFS_IR, DISR_RT_PT_A_PT, monthly, 2026-M11',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Bolivia, row "Stabilized arrangement", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Bolivia, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Bolivia, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Bolivia, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.12698, 2026, {
      note: 'From December to December: 14.2%',
    }),
    mayLeave: measured(
      share({ rationed: 1 }),
      from.usStateClimateBol.at(
        '“severe dollar shortages that began in early 2023 have made this increasingly difficult in practice”',
        2025,
        'The report describes the spring of 2025',
      ),
      method.moneyMayLeave,
    ),
    lawfulAim: measured(
      share({ prices: 1 }),
      from.boliviaBankLaw.at(
        '“El objeto del BCB es procurar la estabilidad del poder adquisitivo interno de la moneda nacional”',
        2025,
        'Article 2: what the money buys at home. By article 4 the bank takes the policy of the government into account',
      ),
      method.bankLaws,
    ),
    bankMoves: measured(
      share({ amount: 1 }),
      from.boliviaBankLaw.at(
        '“regulará la cantidad de dinero y el volumen del crédito de acuerdo con su programa monetario”',
        2025,
        'Article 6',
      ),
      method.bankLaws,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0392, 2025),
    capital: by.banks.capital.of(0.0704, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.127, 2015),
    badLoans: by.banks.badLoans.of(0.03144234037, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(2_526_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BO',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.01175,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0285, 2025, {
      note: 'Exports of fuel 1.7% of GDP, imports 4.6%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0679, 2025, {
      note: 'Exports of ores and metals 7.0% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0189, 2025, {
      note: 'Exports of food 3.1% of GDP, imports 1.2%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.012638, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00717853, 2025),
    sentHome: by.abroad.sentHome.of(0.0192446, 2025),
    sentAway: by.abroad.sentAway.of(0.00216976, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1839, fuel: 0.1391, metals: 0.3303 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0642, fuel: 0.2455, metals: 0.0082 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.262,
        bonds: 0.036,
        derivatives: 0.00000838,
        direct: 0.009891,
        loans: 0.1561,
        reserves: 0.05692,
        shares: 0.003128,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.4065,
        bonds: 0.02836,
        derivatives: 0.003873,
        direct: 0.1412,
        loans: 0.2293,
        shares: 0.003767,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.003016,
        bonds: 0.00004896,
        direct: 0.002593,
        loans: 0.0002241,
        reserves: 0.0001496,
        shares: 0,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.02953, bonds: 0.001667, direct: 0.01948, loans: 0.008383, shares: 0.000007817 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.01815, EUR: 0.0623, USD: 0.9195 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: table.links.sellsTo.BOL,
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 56_400_000 }, 2025, {
        at: 'Sum of 4 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of BOL, 4 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of({ USA: 1_339_000_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), BOL on USA, debt securities, all issuers, end of 2025',
      }),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 19_300_000 }, 2025, {
        at: 'Sum of 4 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of BOL, 4 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of({ NLD: 71_930_000, USA: 111_900_000 }, 2025, {
        note: words('Shares of companies and funds of ', {
          NLD: 'NLD held by residents of BOL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of NLD only pass the money on to other countries.',
          USA: 'USA held by residents of BOL as portfolio (stakes under 10%), end of 2025.',
        }),
      }),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 264_100_000 }, 2025, {
        note: 'All pairs come to 0.6 billion dollars, and the total of direct investment abroad in the record by kind to 0.6 billion dollars (2025), a difference of 0 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ BRA: 240_300_000, PRY: 141_000_000 }, 2025, {
        at: 'IMF DIP, BOL, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
        note: '',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(64_768_947_530, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(161_966_561_800, 2025),
    growth: by.economy.growth.of(-0.01582375673, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02709, 2031, {
      note: 'Middle of the last three years of the forecast: 2.5, 2.9, 2.7%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0512, 2031, {
      note: 'Middle of the last three years of the forecast: 6.6, 5.1, 4.5%',
    }),
    inflation: by.economy.inflation.of(0.195171208, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0906866, 2031, {
      note: 'Yearly projections: 2026 12.7%, 2027 15.8%, 2028 8.2%, 2029 7.3%, 2030 5.8%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.12698 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.15758 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.082144 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.073198 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.058219 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.05 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6962704074, 2024),
    investment: by.economy.investment.worldBank.of(0.1660881176, 2024),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1653368993, 2024),
    exports: by.economy.exports.worldBank.of(0.2143506243, 2024),
    imports: by.economy.imports.worldBank.of(0.2554280919, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.55381, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.9809, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0666, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0947, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.088263,
          mining: 0.10648,
          utilities: 0.019531,
          construction: 0.055922,
          info_comms: 0.018531,
          real_estate: 0.075082,
          public_admin: 0.045749,
          education: 0.069893,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D+E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g, 2024',
          ),
        },
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.169,
          mining: 0.2109,
          construction: 0.7161,
          info_comms: 0.399,
          real_estate: 0.006943,
          public_admin: 0.984,
          education: 0.9575,
          arts_sport: 0.1559,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
            {
              agri: 'A,',
              mining: 'B,',
              construction: 'F,',
              info_comms: 'J,',
              real_estate: 'L,',
              public_admin: 'O,',
              education: 'P,',
              arts_sport: 'R,',
            },
            ' 2024',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workForThemselves: table.industries.workForThemselves.BOL,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1019, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0355, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0158 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4462 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.198, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: estimatedBy(method.fillMedian),
    newCapitalTax: by.companies.newCapitalTax.of(0.47889, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.5742, employees: 0.05301, employers: 0.0122, helping: 0.3606 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:74, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0189,
        d2: 0.0349,
        d3: 0.0466,
        d4: 0.0577,
        d5: 0.0694,
        d6: 0.0831,
        d7: 0.1001,
        d8: 0.1224,
        d9: 0.1608,
        d10: 0.3063,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey EH 2024, welfare_type=income; ', {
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
        note: note.incomeShareByBand3,
      },
    ),
    inequality: by.households.inequality.of(0.4087, 2024, {
      at: 'PIP pip endpoint, survey EH 2024, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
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
    povertyLine: by.households.povertyLine.of(1636, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 9.651 international dollars of 2021 a day',
      note: '9.65 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2258, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.07567,
        couple_children: 0.5823,
        couple: 0.07475,
        parent_alone: 0.09228,
        wider: 0.175,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:73, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2024',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9658,
          couple_children: 0.9831,
          couple: 0.9727,
          parent_alone: 0.9947,
          wider: 0.9204,
        },
        women: {
          alone: 0.9142,
          couple_children: 0.6328,
          couple: 0.6863,
          parent_alone: 0.8661,
          wider: 0.739,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:73, ',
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
          ' 2024',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.797, 2024),
    electricity: by.households.electricity.of(0.966, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1648 }, 2012),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(4.418, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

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

export const madagascar = countryModel({
  name: 'Madagascar',
  code: 'MDG',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(32_740_678, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3893766036, '15_64': 0.5758943966, '65_plus': 0.03472899981 },
      2025,
    ),
    births: by.population.births.of(0.031714, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.038, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0384, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0473, 2024),
    yearsOfLife: by.population.yearsOfLife.of(63.835, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.6, 2026, {
      note: 'At the age of 33.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(6.09, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.023, christian: 0.744, muslim: 0.014, unaffiliated: 0.219 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, africa/ma, People and Society: Religions',
        note: 'The Factbook lists: Church of Jesus Christ in Madagascar/Malagasy Lutheran Church/Anglican Church 34%, Roman Catholic 32.3%, other Christian 8.1%, traditional/Animist 1.7%, Muslim 1.4%, other 0.6%, none 21.9% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { CHN: 0.0617, COM: 0.3417, FRA: 0.279, IND: 0.0492 },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00008, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(15_063_590, 2025),
    employed: by.work.employed.of(14_601_971, 2025),
    unemployed: by.work.unemployed.of(0.030645, 2025),
    outForAYear: by.work.outForAYear.of(0.20915, 2022, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BX:220',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.75347, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.032518, 2022, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BX:220',
    }),
    selfEmployed: by.work.selfEmployed.of(0.880256, 2025),
    informal: by.work.informal.of(0.96081, 2022, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BX:220',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.88214, 2022, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BX:220',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.305, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.3077, 2022, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:220',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00179,
        d2: 0.00389,
        d3: 0.00619,
        d4: 0.01004,
        d5: 0.02004,
        d6: 0.03706,
        d7: 0.05706,
        d8: 0.08376,
        d9: 0.1451,
        d10: 0.6351,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0018, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BX:220, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.03543, middle: 0.07827, small: 0.8863 },
      2022,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BX:220, making, building, mines and power, and market services, 2022',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000359 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.01227 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 138,648 primary teachers in 2024 and 40,521 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.MDG, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 77_188,
        '2': 377_491,
        '3': 189_320,
        '4': 130_154,
        '5': 1_018_516,
        '7': 1_287_007,
        '8': 187_171,
        '96': 11_335_124,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.4281,
        '1': 0.6645,
        '2': 0.6811,
        '3': 0.6522,
        '4': 0.4614,
        '5': 0.833,
        '6': 0.9806,
        '7': 0.9176,
        '8': 0.7285,
        '9': 0.9822,
      },
      2022,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, MDG, BX:220, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        C: 0.0074,
        F: 0.0197,
        H: 0.0231,
        I: 0,
        L: 0,
        M: 0.3329,
        N: 0.1431,
        O: 0.9077,
        P: 0.7357,
        Q: 0.5172,
        R: 0,
        T: 0,
      },
      2022,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, MDG, BX:220, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.MDG,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1.5, y10: 1.5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Madagascar, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 6.5',
          y10: '10 years of tenure: 6.5',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.385, y5: 1.923, y10: 3.846 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Madagascar, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1.67',
          y5: '5 years of tenure: 8.33',
          y10: '10 years of tenure: 16.67',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.5627, 2022, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BX:220, 2022: 1496.22 with an end date, 1162.894 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.192, 2022),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.0846355, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 10.41% of GDP; over IMF WoRLD revenue G1 2024 (14.06% of GDP): 74.0% of the state income; times the state income of the WEO, 11.43% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.13530205, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0098797482, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.02095463, 2025),
    debt: by.state.debt.imfOutlook.of(0.47746566, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.78888, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.014282, 2025, {
      note: "Interest bill 0.7% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (1.40% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.7889, banks: 0.0875, central_bank: 0.09032, funds: 0, others: 0.03329 },
      2024,
      {
        note: {
          abroad: 'The record public_debt_held_abroad, 2026.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: by.state.invests.wbInvestmentByOwner.of(0.06216, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.86837, own: 0.13163 },
      2026,
      {
        at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.CG.CD and DP.DOD.DECF.CR.CG.CD, 2026Q2',
        note: words(
          '',
          { other: 'All foreign money together: the source does not split it. Debt', own: 'Debt' },
          ' of the central government only.',
        ),
      },
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0029074,
        consumption: 0.0460967,
        income: 0.0101672,
        profit: 0.0131405,
        property: 0.000529674,
        social: 0,
        trade: 0.011794,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 10.41% of GDP; this kind is ',
          {
            other: '3.4%',
            consumption: '54.5%',
            income: '12.0%',
            profit: '15.5%',
            property: '0.6%',
            social: '0.0%',
            trade: '13.9%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 244.94 billion MGA in 2024 for the central government, published by the OECD under heading 1300. That is 2.96% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Malagasy ariary',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Madagascar, row "Floating", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Madagascar, row "Floating", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Madagascar, row "Floating", column "Monetary aggregate target"',
      note: note.managedAgainst3,
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Madagascar, row "Floating", column "Monetary aggregate target"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.08425, 2026, {
      note: 'From December to December: 9.3%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.121, 2025),
    capital: by.banks.capital.of(0.0746, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1343, 2019),
    badLoans: by.banks.badLoans.of(0.07627143324, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(899_300_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty MG',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.006692,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0436, 2025, {
      note: 'Exports of fuel 0.3% of GDP, imports 4.7%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0319, 2025, {
      note: 'Exports of ores and metals 4.0% of GDP, imports 0.8%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0206, 2025),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0391954, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00882274, 2025),
    sentHome: by.abroad.sentHome.of(0.031643, 2025),
    sentAway: by.abroad.sentAway.of(0.00404042, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0008943, EUR: 0.2559, own: 0.001589, USD: 0.7416 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.00954, EUR: 0.2062, own: 0.0003813, USD: 0.7839 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1896, fuel: 0.0164, metals: 0.2287 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1711, fuel: 0.1686, metals: 0.019 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.2927,
        bonds: 2.245e-8,
        derivatives: 0,
        direct: 0.06467,
        loans: 0.05855,
        reserves: 0.169,
        shares: 0.0004471,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.6982, bonds: 0.001096, derivatives: 0, direct: 0.2961, loans: 0.4009, shares: 0 },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.002955,
        bonds: 0,
        direct: 0,
        loans: 0.00001435,
        reserves: 0.00292,
        shares: 0.00002079,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.02467, bonds: 0.000002575, direct: 0.02095, loans: 0.002621, shares: 0.0011 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.2912, EUR: 0.1212, USD: 0.5876 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 4% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of(
        { eu_eastern_and_southern_africa_states: 2012 },
        2026,
        { note: note.inTradeAgreement16 },
      ),
      by.abroad.agreements.ukPreferentialTariffs.of(
        { uk_eastern_and_southern_africa_states: 2024 },
        2026,
        { note: 'United Kingdom - Eastern and Southern Africa States: free trade in goods.' },
      ),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.MDG,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 28_760_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart MDG, sum of 66 small pairs',
        note: 'All pairs come to 1.2 billion dollars, and the total of direct investment abroad in the record by kind to 1.3 billion dollars (2025), a difference of -0.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { BEL: 31_730_000, CHL: 32_210_000, MUS: 1_105_000_000, NLD: -95180000, ZAF: 31_430_000 },
        2025,
        {
          note: words('MDG does not report, so this is what ', {
            BEL: 'BEL reports. Many companies there only pass the money on to other countries.',
            CHL: 'CHL reports.',
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
            NLD: 'NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
            ZAF: 'ZAF reports.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ SAU: 20_310_000 }, 2023, {
        at: 'IMF DIP, SAU, reported, INWD_D_NETLA_FALL_ALL, counterpart MDG, 2023',
        note: 'MDG does not report, so this is what SAU reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(19_478_810_490, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(63_925_661_020, 2025),
    growth: by.economy.growth.of(0.03002572517, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.04833, 2031, {
      note: 'Middle of the last three years of the forecast: 4.7, 4.8, 4.8%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.05249, 2031, {
      note: 'Middle of the last three years of the forecast: 5.8, 5.2, 4.8%',
    }),
    inflation: by.economy.inflation.of(0.08050524318, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0655727, 2031, {
      note: 'Yearly projections: 2026 8.4%, 2027 8.0%, 2028 6.5%, 2029 6.0%, 2030 5.5%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.084248 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.079624 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.065 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.06 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.055 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.05 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7281419, 2025),
    investment: by.economy.investment.worldBank.of(0.2103629, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1461197, 2025),
    exports: by.economy.exports.worldBank.of(0.2133326, 2025),
    imports: by.economy.imports.worldBank.of(0.3290811, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.37835, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.9952, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0379, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0553, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.22458, construction: 0.061732 }, 2024),
      estimatedBy(method.sectorUn, method.foodFactories),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.MDG,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.6, 2025, {
      note: note.lendingRateCompanies4,
    }),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0296, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0184 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6217 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.126, 2026),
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
      { alone: 0.4204, employees: 0.2256, employers: 0.05438, helping: 0.2996 },
      2022,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BX:220, ECO_AGGREGATE_AGR, 2022' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0293,
        d2: 0.0428,
        d3: 0.0529,
        d4: 0.0618,
        d5: 0.0718,
        d6: 0.0828,
        d7: 0.0959,
        d8: 0.1159,
        d9: 0.1507,
        d10: 0.2962,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey EPM 2021.75, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3682, 2021, {
      at: 'PIP pip endpoint, survey EPM 2021.75, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0293,
        d2: 0.0428,
        d3: 0.0529,
        d4: 0.0618,
        d5: 0.0718,
        d6: 0.0828,
        d7: 0.0959,
        d8: 0.1159,
        d9: 0.1507,
        d10: 0.2962,
      },
      2021,
      {
        at: words(
          'PIP pip endpoint, survey EPM 2021.75, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(378, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.6735, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.2804,
        couple_children: 0.08073,
        couple: 0.2625,
        parent_alone: 0.003268,
        wider: 0.3731,
      },
      2022,
      {
        at: words(
          'GED_TWAP_HHT_NB, BX:220, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2022',
        ),
        note: words(
          'People aged 25 to 54, at work or not. ',
          { parent_alone: 'The ILO marks it as unreliable (U). Handle', rest: 'Handle' },
          " with care: this edition (BX:220, 2022) stands for 795,024 people, the one of 2015 (BA:7423) for 6,527,011 people. We don't know why",
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: { alone: 0.9214, couple_children: 0.8009, couple: 0.922, wider: 0.876 },
        women: { alone: 0.9588, couple_children: 0.7063, couple: 0.7522, wider: 0.7426 },
      },
      2022,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BX:220, ',
          {
            'men.alone': 'SEX_M, HHT_AGGREGATE_O,',
            'men.couple_children': 'SEX_M, HHT_AGGREGATE_K,',
            'men.couple': 'SEX_M, HHT_AGGREGATE_C,',
            'men.wider': 'SEX_M, HHT_AGGREGATE_E,',
            'women.alone': 'SEX_F, HHT_AGGREGATE_O,',
            'women.couple_children': 'SEX_F, HHT_AGGREGATE_K,',
            'women.couple': 'SEX_F, HHT_AGGREGATE_C,',
            'women.wider': 'SEX_F, HHT_AGGREGATE_E,',
          },
          ' 2022',
        ),
        note: "Aged 25 to 54. Handle with care: this edition (BX:220, 2022) stands for 795,024 people, the one of 2015 (BA:7423) for 6,527,011 people. We don't know why",
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.1868, 2024),
    electricity: by.households.electricity.of(0.425, 2024),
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

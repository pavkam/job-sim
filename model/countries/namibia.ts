import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { rand } from '../money/rand';

export const namibia = countryModel({
  name: 'Namibia',
  code: 'NAM',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(3_092_816, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3665063867, '15_64': 0.595563138, '65_plus': 0.03793047535 },
      2025,
    ),
    births: by.population.births.of(0.025891, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.011, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0326, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.04, 2024),
    yearsOfLife: by.population.yearsOfLife.of(67.516, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(35.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.2, 2026, {
      note: 'At the age of 35.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.59, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.006, christian: 0.975, unaffiliated: 0.019 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, africa/wa, People and Society: Religions',
        note: "The Factbook lists: Christian 97.5%, other 0.6% (includes Muslim, Baha'i, Jewish, Buddhist), unaffiliated 1.9% (2020 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.NAM,
    netMigration: by.population.netMigration.of(0.00656, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(1_158_965, 2025),
    employed: by.work.employed.of(938_392, 2025),
    unemployed: by.work.unemployed.of(0.190319, 2025),
    outForAYear: by.work.outForAYear.of(0.677487, 2018, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1468',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.59153, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.162945, 2018, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:1468',
    }),
    selfEmployed: by.work.selfEmployed.of(0.379726, 2025),
    informal: by.work.informal.of(0.55637, 2018, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1468',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.46328, 2018, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1468',
    }),
    averagePay: by.work.averagePay.of(6558.864, 2018, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:1468 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.42, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: by.work.payMedian.of(0.3871, 2018, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1468',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00155,
        d2: 0.00419,
        d3: 0.00836,
        d4: 0.01488,
        d5: 0.02351,
        d6: 0.03627,
        d7: 0.05623,
        d8: 0.09396,
        d9: 0.1988,
        d10: 0.5623,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.1069, 2023, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2023, survey AA:1467, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0883, 2023, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2023, survey AA:1467, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.409, 2020, {
      at: 'ILR_CBCT_NOC_RT_A (XX:16053), 2020',
    }),
    workplaces: withRest(
      by.work.workplaces.iloWorkplaceSize.of({ large: 0.1975 }, 2016, {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:1468, making, building, mines and power, and market services, 2016',
        note: note.peopleByWorkplaceSize4,
      }),
      estimatedBy(method.workplaceSizeSplit),
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.024681 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 21,240 primary teachers in 2024 and 1,920 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 79_943,
        '2': 118_020,
        '3': 85_383,
        '4': 47_615,
        '5': 124_779,
        '7': 104_673,
        '8': 38_357,
        '96': 339_622,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.NAM,
    byIsic: table.jobs.byIsic.NAM,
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
    severance: by.jobLoss.severance.of({ y1: 0.231, y5: 1.154, y10: 2.308 }, 2019, {
      at: words('Panel 2003-2019, EW2020, Namibia, Severance pay for redundancy dismissal, ', {
        y1: '1 year of tenure: 1 week',
        y5: '5 years of tenure: 5 weeks',
        y10: '10 years of tenure: 10 weeks',
      }),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.4617, 2018, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1468, 2018: 208.375 with an end date, 242.947 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.701, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.205216, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 23.32% of GDP; over IMF WoRLD revenue G1 2024 (37.32% of GDP): 62.5% of the state income; times the state income of the WEO, 32.84% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.3875647, 2025),
    onWelfare: by.state.onWelfare.of(0.0470542, 2022),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0, 2022),
    onHealth: by.state.onHealth.of(0.0554813719, 2023),
    onPolice: by.state.onPolice.of(0.0227655, 2022),
    onPrisons: by.state.onPrisons.of(0.00472274, 2022),
    balance: by.state.balance.imfOutlook.of(-0.05913296, 2025),
    debt: by.state.debt.imfOutlook.of(0.67548575, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.077158, 2025, {
      note: "Interest bill 5.2% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (7.64% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.001895, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.1727, banks: 0.285, central_bank: 0.008098, funds: 0, others: 0.5341 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, NAM, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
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
    invests: by.state.invests.wbInvestmentByOwner.of(0.01624, 2025),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, namibia, 2021',
      note: 'It has rules on spending, debt. We have not read their numbers',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00163687,
        consumption: 0.0723654,
        income: 0.0734546,
        profit: 0.0501004,
        property: 0.00133369,
        social: 0,
        trade: 0.00632519,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 23.32% of GDP; this kind is ',
          {
            other: '0.8%',
            consumption: '35.3%',
            income: '35.8%',
            profit: '24.4%',
            property: '0.6%',
            social: '0.0%',
            trade: '3.1%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Namibian dollar',
    to: rand,
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.065, 2025, {
        at: 'IMF MFS_IR, MFS1903_RT_PT_A_PT (rate at which the central bank lends for a short time against securities), monthly, 2025-M10',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Namibia, row "Conventional peg", column "Exchange rate anchor, other"',
      2026,
      note.monetaryRegime,
    ),
    price: from.imfErAnchor.at(
      'IMF ER, XDC_USD, PA_RT, monthly, NAM over ZAF, 2024-M01 to 2026-M10',
      2026,
      note.anchorCurrency,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Namibia, row "Conventional peg", column "Exchange rate anchor, other"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.04117, 2026, {
      note: 'From December to December: 5.0%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0538, 2024),
    capital: by.banks.capital.of(0.1106, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1522, 2020),
    badLoans: by.banks.badLoans.of(0.04323937493, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_772_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty NA',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.1004, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0692, 2025, {
      note: 'Exports of fuel 0.5% of GDP, imports 7.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.1092, 2025, {
      note: 'Exports of ores and metals 15.6% of GDP, imports 4.7%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0342, 2025, {
      note: 'Exports of food 11.3% of GDP, imports 7.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0373692, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0145432, 2025),
    sentHome: by.abroad.sentHome.of(0.00863279, 2025),
    sentAway: by.abroad.sentAway.of(0.00910982, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.1179, EUR: 0.1172, USD: 0.7649 },
      2023,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.6413, EUR: 0.06012, USD: 0.2985 },
      2023,
      {
        note: 'Trade in goods. The share of its own money is not reported and sits inside other. The Chinese yuan has 3%, inside other.',
      },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.264, fuel: 0.0133, metals: 0.2948 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1215, fuel: 0.149, metals: 0.0719 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.339,
        bonds: 0.2983,
        derivatives: 0.005988,
        direct: 0.09069,
        loans: 0.133,
        reserves: 0.2058,
        shares: 0.6049,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.246,
        bonds: 0.006705,
        derivatives: 0.02004,
        direct: 0.8944,
        loans: 0.3216,
        shares: 0.00287,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.03249,
        bonds: 0.009027,
        direct: 0.001199,
        loans: 0.001694,
        reserves: 0.004817,
        shares: 0.01575,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.09437, bonds: 0.005676, direct: 0.07365, loans: 0.01505, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          afcfta: 2019,
          efta_sacu: 2008,
          mercosur_sacu: 2016,
          namibia_zimbabwe: 1993,
          sacu: 2004,
          sadc: 2000,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              afcfta: '1086,',
              efta_sacu: '621,',
              mercosur_sacu: '752,',
              namibia_zimbabwe: '413,',
              sacu: '7,',
              sadc: '45,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
            efta_sacu: 'EFTA - SACU: free trade in goods.',
            mercosur_sacu: 'MERCOSUR - SACU: lower customs on some goods.',
            namibia_zimbabwe: 'Namibia - Zimbabwe: free trade in goods.',
            sacu: 'Southern African Customs Union (SACU): a customs union.',
            sadc: 'Southern African Development Community (SADC): free trade in goods.',
          },
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_sadc: 2019 }, 2026, {
        note: note.inTradeAgreement89,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_sacu_and_mozambique: 2021 }, 2026, {
        note: note.inTradeAgreement128,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.NAM,
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 51_020_000 }, 2025, {
        at: 'Sum of 199 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of NAM, 199 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        {
          GGY: 667_000_000,
          IRL: 61_620_000,
          LUX: 161_700_000,
          USA: 133_500_000,
          ZAF: 3_256_000_000,
        },
        2025,
        {
          note: words('Bonds of the state, banks and companies of ', {
            GGY: 'GGY held by residents of NAM as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of GGY only pass the money on to other countries.',
            IRL: 'IRL held by residents of NAM as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of IRL only pass the money on to other countries.',
            LUX: 'LUX held by residents of NAM as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            USA: 'USA held by residents of NAM as portfolio (stakes under 10%), end of 2025.',
            ZAF: 'ZAF held by residents of NAM as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    holdsSharesOf: table.links.holdsSharesOf.NAM,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 24_620_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart NAM, sum of 61 small pairs',
        note: 'All pairs come to 1.5 billion dollars, and the total of direct investment abroad in the record by kind to 1.4 billion dollars (2025), a difference of 0.2 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BWA: 91_770_000,
          ESP: 255_000_000,
          ITA: 103_200_000,
          MUS: 149_100_000,
          NLD: 377_200_000,
          ZAF: 520_000_000,
        },
        2025,
        {
          note: words('NAM does not report, so this is what ', {
            BWA: 'BWA reports.',
            ESP: 'ESP reports.',
            ITA: 'ITA reports.',
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
            ZAF: 'ZAF reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(15_080_340_650, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(37_069_626_680, 2025),
    growth: by.economy.growth.of(0.01730181539, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03036, 2031, {
      note: 'Middle of the last three years of the forecast: 3.1, 3.0, 3.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02907, 2031, {
      note: 'Middle of the last three years of the forecast: 3.0, 2.9, 2.9%',
    }),
    inflation: by.economy.inflation.of(0.03510745396, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0343938, 2031, {
      note: 'Yearly projections: 2026 4.1%, 2027 4.2%, 2028 3.3%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.041172 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.042261 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.03301 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.03 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.03 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.03 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7827097385, 2025),
    investment: by.economy.investment.worldBank.of(0.2151772351, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2228058332, 2025),
    exports: by.economy.exports.worldBank.of(0.4467675986, 2025),
    imports: by.economy.imports.worldBank.of(0.6390374132, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.47101, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.1889, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0551, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0403, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.069891,
          mining: 0.13989,
          utilities: 0.034205,
          construction: 0.01524,
          info_comms: 0.0108,
          real_estate: 0.047092,
          admin_support: 0.0096813,
          public_admin: 0.082133,
          education: 0.089827,
        },
        2025,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(
      joined(
        by.industries.paysEmployees.of(
          {
            agri: 0.2368,
            mining: 0.159,
            construction: 0.1611,
            info_comms: 0.541,
            real_estate: 0.02034,
            admin_support: 0.3814,
            public_admin: 0.9056,
            education: 0.9446,
            personal_household: 0.521,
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
                admin_support: 'N,',
                public_admin: 'O,',
                education: 'P,',
                personal_household: 'S,',
              },
              ' 2024',
            ),
          },
        ),
        by.industries.paysEmployees.of({ arts_sport: 1.398 }, 2019, {
          at: 'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 R, 2019',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.NAM,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1096, 2024),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0886, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0469 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.529 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0135, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.181818, 2024),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.101, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.32, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.56385, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.5174, employees: 0.3296, employers: 0.08239, helping: 0.0707 },
      2018,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1468, ECO_AGGREGATE_AGR, 2018',
        note: note.farmWorkersByStatus4,
      },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0096,
        d2: 0.0179,
        d3: 0.025,
        d4: 0.0331,
        d5: 0.0427,
        d6: 0.0556,
        d7: 0.0743,
        d8: 0.1043,
        d9: 0.1649,
        d10: 0.4724,
      },
      2015,
      {
        at: words('PIP pip endpoint, survey NHIES 2015.27, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2015, 11 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.5907, 2015, {
      at: 'PIP pip endpoint, survey NHIES 2015.27, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2015, 11 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0096,
        d2: 0.0179,
        d3: 0.025,
        d4: 0.0331,
        d5: 0.0427,
        d6: 0.0556,
        d7: 0.0743,
        d8: 0.1043,
        d9: 0.1649,
        d10: 0.4724,
      },
      2015,
      {
        at: words(
          'PIP pip endpoint, survey NHIES 2015.27, welfare_type=consumption; ',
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
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2015, 11 years old: it may no longer show how income is shared today',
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
    povertyLine: by.households.povertyLine.of(798.3, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.46 international dollars of 2021 a day',
      note: '4.46 a day in international dollars of 2021. The newest survey is of 2015, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3638, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2015, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1355,
        couple_children: 0.1578,
        couple: 0.03684,
        parent_alone: 0.06271,
        wider: 0.6072,
      },
      2018,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:1468, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2018',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.81,
          couple_children: 0.8327,
          couple: 0.7744,
          parent_alone: 0.8357,
          wider: 0.5524,
        },
        women: {
          alone: 0.8457,
          couple_children: 0.6185,
          couple: 0.6082,
          parent_alone: 0.7456,
          wider: 0.5469,
        },
      },
      2018,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:1468, ',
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
          ' 2018',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.6487, 2024),
    electricity: by.households.electricity.of(0.593, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.2143 }, 2023),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(11.208, 2021),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

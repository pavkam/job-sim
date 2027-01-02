import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, ofGdp, share, words, years } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const nigeria = countryModel({
  name: 'Nigeria',
  code: 'NGA',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(237_527_782, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4051972337, '15_64': 0.5641074032, '65_plus': 0.0306953631 },
      2025,
    ),
    births: by.population.births.of(0.032493, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.038, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0632, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.076, 2024),
    yearsOfLife: by.population.yearsOfLife.of(54.635, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34.6, 2026, {
      note: 'At the age of 33.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.99, 2021),
    beliefs: by.population.beliefs.of({ other: 0.006, christian: 0.459, muslim: 0.535 }, 2018, {
      at: 'The World Factbook, edition of January 2026, africa/ni, People and Society: Religions',
      note: 'The Factbook lists: Muslim 53.5%, Roman Catholic 10.6%, other Christian 35.3%, other 0.6% (2018 est.). We add up the groups it names into seven.',
    }),
    cameFrom: by.population.cameFrom.of(
      {
        BEN: 0.2882,
        CMR: 0.0401,
        GHA: 0.1821,
        LBR: 0.0168,
        MLI: 0.1318,
        NER: 0.0923,
        SLE: 0.0033,
        TCD: 0.0239,
        TGO: 0.1209,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00018, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(115_286_176, 2025),
    employed: by.work.employed.of(111_299_609, 2025),
    unemployed: by.work.unemployed.of(0.03458, 2025),
    outForAYear: by.work.outForAYear.of(0.524598, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:8313',
      note: note.longTermUnemployedShare5,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.816, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.035826, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:8313',
    }),
    selfEmployed: by.work.selfEmployed.of(0.861806, 2025),
    informal: by.work.informal.of(0.92787, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:8313',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.89562, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:8313',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.336, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.6537, 2024, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:7338',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00504,
        d2: 0.01056,
        d3: 0.01666,
        d4: 0.02435,
        d5: 0.0335,
        d6: 0.04565,
        d7: 0.06271,
        d8: 0.09301,
        d9: 0.1607,
        d10: 0.5478,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.02243, middle: 0.04775, small: 0.9298 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:8313, making, building, mines and power, and market services, 2025',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.000778 }, 2023),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.NGA, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    trainingByLaw: joined(
      measured(
        years({ teachers: 3, primary_teach: 3 }),
        from.ngaTeacherStandards.at(
          'PDF page 12: at least three years',
          2026,
          'The certificate in education is the least that the council for teachers registers.',
        ),
        method.trainingByLaw,
      ),
      measured(
        years({ doctors: 4.5 }),
        from.ngaMedicalStandards.at(
          'PDF page 94: not less than 54 months from direct entry',
          2026,
          'Who comes straight from school needs one more year before it',
        ),
        method.trainingByLaw,
      ),
      measured(
        years({ nurses: 0 }),
        from.ngaNursingAct.at(
          'Section 20, PDF page 12: who is not registered may not work as a nurse',
          2026,
          'It names no number of years. The council of nurses sets the course, and its site did not answer',
        ),
        method.trainingByLaw,
      ),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 826_172,
        '2': 5_248_572,
        '3': 2_423_274,
        '4': 993_413,
        '5': 33_069_973,
        '7': 13_570_747,
        '8': 6_261_779,
        '96': 48_905_679,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.3897,
        '2': 0.5626,
        '3': 0.405,
        '4': 0.5643,
        '5': 0.8198,
        '6': 0.9605,
        '7': 0.9472,
        '8': 0.8233,
        '9': 0.9408,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, NGA, BA:8313, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        C: 0.0041,
        E: 0,
        H: 0.0169,
        L: 0,
        M: 0.3018,
        N: 0.3154,
        O: 0.9324,
        P: 0.4255,
        Q: 0.3684,
        R: 0,
        T: 0,
      },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, NGA, BA:8313, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.NGA,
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
    notice: by.jobLoss.notice.of({ y1: 0.231, y5: 1, y10: 1 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Nigeria Lagos, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1 week',
          y5: '5 years of tenure: 4.33 weeks',
          y10: '10 years of tenure: 4.33 weeks',
        },
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Nigeria Lagos, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.0696, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:8313, 2025: 644.753 with an end date, 8625.413 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.196, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.021, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
    payInRate: measured(
      share(0.18),
      from.ngaPra2014.at(
        'Pension Reform Act 2014, section 4 (1): at least 10% of monthly pay by the employer and 8% by the employee',
        2014,
        "A minimum; employer and worker may agree on more. The savings sit in the worker's own retirement savings account.",
      ),
    ),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.0842116, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 8.86% of GDP; over IMF WoRLD revenue G1 2024 (10.75% of GDP): 82.4% of the state income; times the state income of the WEO, 10.22% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.11980741, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0060093319, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.01758156, 2025),
    debt: by.state.debt.imfOutlook.of(0.36061894, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.425583, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.071142, 2025, {
      note: 'Interest bill 2.6% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fromResources: measured(
      share(0.3529),
      from.cbnEr2025.at(
        'Economic reports Q1, Q2 and Q4 2025, federation account: oil N12.74 trillion of N36.09 trillion gross federation revenue',
        2025,
        'Quarters: 0.348, 0.39, 0.295, 0.402. Gross federation revenue, provisional. The third quarter is worked out from the fourth-quarter report.',
      ),
      method.oilShareRevenueNga,
    ),
    assetsAbroad: by.state.assetsAbroad.of(0.002607, 2022, {
      note: 'End of 2022. loans and deposits 1.7, bonds 0.0, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.4256, banks: 0.1182, central_bank: 0.336, funds: 0.1069, others: 0.01339 },
      2023,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, NGA, 2023, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: public_debt_held_abroad 2025',
        note: {
          abroad: 'The record public_debt_held_abroad, 2025.',
          others: 'What is left of the debt.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.43485, own: 0.56515 },
      2025,
    ),
    budgetRule: measured(
      share({ number: 1 }),
      from.ngaFra2007.at(
        'Fiscal Responsibility Act 2007, section 12(1). Commission annual report 2021, page 37. Finance Act 2020, section 61, replacing section 12(2).',
        2007,
        'The federal baseline is 3% of estimated GDP. The National Assembly can set another sustainable percentage for the year. Since the 2020 amendment, exceptions include war or invasion risk, a serious threat to public order, a pandemic, disaster or other danger to the federation. They require the specified presidential or legislative action.',
      ),
      method.budgetRules,
    ),
    ruleLimits: measured(
      ofGdp({ national: { deficit: 0.03 } }),
      from.ngaFra2007.at(
        'Fiscal Responsibility Act 2007, section 12(1). Commission annual report 2021, page 37. Finance Act 2020, section 61, replacing section 12(2).',
        2007,
        'The federal baseline is 3% of estimated GDP. The National Assembly can set another sustainable percentage for the year. Since the 2020 amendment, exceptions include war or invasion risk, a serious threat to public order, a pandemic, disaster or other danger to the federation. They require the specified presidential or legislative action.',
      ),
      method.budgetRules,
    ),
    fundTakesIn: measured(
      share({ above_price: 1 }),
      from.ifswfNga.at(
        'Principle 4: "subsequent funding is derived from amounts exceeding the Budgetary Smoothing Amount"',
        2025,
        'What comes in above what the budget counted on, by law every month.',
      ),
      method.fundRule,
    ),
    fundGivesOut: measured(
      share({ emergency: 1 }),
      from.ifswfNga.at(
        'Principle 2: "the Federal Ministry of Finance may request withdrawals from the Fund"',
        2025,
        'Only from the smallest of its three funds, in hard times.',
      ),
      method.fundRule,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00475264,
        consumption: 0.0176853,
        income: 0.00545844,
        profit: 0.0368435,
        property: 0.000558828,
        social: 0.0038853,
        trade: 0.0150276,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 8.86% of GDP; this kind is ',
          {
            other: '5.6%',
            consumption: '21.0%',
            income: '6.5%',
            profit: '43.8%',
            property: '0.7%',
            social: '4.6%',
            trade: '17.8%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Nigerian naira',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.27, 2026, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2026-M04',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Nigeria, row "Floating", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Nigeria, row "Floating", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Nigeria, row "Floating", column "Monetary aggregate target"',
      note: note.managedAgainst3,
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Nigeria, row "Floating", column "Monetary aggregate target"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.15574, 2026, {
      note: 'From December to December: 15.4%',
    }),
    aim: measured(
      share({ market: 1 }),
      from.cbnFxMarket.at(
        '“strengthening the role of demand and supply in exchange rate formation process”',
        2026,
        'Since June 2023. Before that it held several rates side by side',
      ),
      method.moneyAim,
    ),
    lawfulAim: measured(
      share({ several: 1 }),
      from.nigeriaBankLaw.at(
        '“ensure monetary and price stability”',
        2007,
        'Section 2 names it first of five aims. Another one is to safeguard the worth of the money abroad',
      ),
      method.bankLaws,
    ),
    decidedBy: measured(
      share({ bank: 1 }),
      from.nigeriaBankLaw.at(
        '“The MPC shall have responsibility within the Bank for formulating monetary and credit policy”',
        2007,
        'Section 12. Three of the twelve members are named by the president',
      ),
      method.bankLaws,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.113, 2025),
    capital: by.banks.capital.of(0.0455, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1505, 2020),
    badLoans: by.banks.badLoans.of(0.08121618063, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(43_030_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty NG',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.09677,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.1188, 2022),
    fuel: by.abroad.fuel.of(0.1148, 2025, {
      note: 'Exports of fuel 16.5% of GDP, imports 5.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0002, 2025, {
      note: 'Exports of ores and metals 0.2% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0063, 2025, {
      note: 'Exports of food 1.2% of GDP, imports 1.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00213323, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.020618, 2025),
    sentHome: by.abroad.sentHome.of(0.0783684, 2025),
    sentAway: by.abroad.sentAway.of(0.000389153, 2025),
    goods: measured(
      share({ oil: 0.5571 }),
      from.nairametricsTrade2025.at(
        'Foreign trade in 2025: crude oil exports N47.43 trillion of N85.13 trillion',
        2025,
        'Crude oil only. Gas, fuels and other oil products are in the rest: goods other than oil and gas were N12.36 trillion, 15%.',
      ),
      method.goodsExportShareNga,
    ),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0493, fuel: 0.8098, metals: 0.0101 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0822, fuel: 0.253, metals: 0.0079 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.4323,
        bonds: 0.01387,
        derivatives: 0.0008784,
        direct: 0.06379,
        loans: 0.191,
        reserves: 0.1575,
        shares: 0.005239,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.7426,
        bonds: 0.1565,
        derivatives: 0.0007291,
        direct: 0.3198,
        loans: 0.2496,
        shares: 0.01609,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01688,
        bonds: 0.0008621,
        direct: 0.005786,
        loans: 0.001333,
        reserves: 0.008768,
        shares: 0.0001328,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.05134, bonds: 0.01705, direct: 0.02344, loans: 0.0104, shares: 0.0004522 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.08547, EUR: 0.07902, USD: 0.8355 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    ownsCompaniesIn: table.links.ownsCompaniesIn.NGA,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(290_794_361_500, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(2_264_022_356_000, 2025),
    growth: by.economy.growth.of(0.04013361807, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.04186, 2031, {
      note: 'Middle of the last three years of the forecast: 4.2, 4.2, 4.2%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.09346, 2031, {
      note: 'Middle of the last three years of the forecast: 9.7, 9.3, 9.3%',
    }),
    inflation: by.economy.inflation.of(0.2301012358, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.125771, 2031, {
      note: 'Yearly projections: 2026 15.6%, 2027 14.7%, 2028 13.3%, 2029 11.5%, 2030 10.5%, 2031 10.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.15574 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.14682 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.13322 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.115 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.105 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.1 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.76736, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.4% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.162225, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.4% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.0656043, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.4% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.228225, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.4% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.228996, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.4% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.75126, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(8.8157, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0282, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0855, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.972, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.25873,
          mining: 0.041471,
          utilities: 0.010224,
          construction: 0.0437,
          info_comms: 0.086881,
          real_estate: 0.11069,
          admin_support: 0.012865,
          public_admin: 0.026777,
          education: 0.0087599,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D+E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              admin_support: 'N',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g, 2024',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.009943,
          mining: 0.45,
          construction: 0.1215,
          info_comms: 0.4641,
          real_estate: 0.3811,
          admin_support: 0.4394,
          public_admin: 0.7932,
          education: 0.4177,
          arts_sport: 0.3007,
          personal_household: 0.3388,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.NGA,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: withRest(table.industries.soldAbroad.NGA, estimatedBy(method.miningExportShare)),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1845, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.072, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0179 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.2487 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0009, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.298984, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(12.58, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 85 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.126, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.3, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.11802, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: estimatedBy(method.farmStatus),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.03,
        d2: 0.045,
        d3: 0.0552,
        d4: 0.0649,
        d5: 0.0757,
        d6: 0.088,
        d7: 0.1029,
        d8: 0.1226,
        d9: 0.153,
        d10: 0.2627,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey LSS 2022.71, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3389, 2022, {
      at: 'PIP pip endpoint, survey LSS 2022.71, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.03,
        d2: 0.045,
        d3: 0.0552,
        d4: 0.0649,
        d5: 0.0757,
        d6: 0.088,
        d7: 0.1029,
        d8: 0.1226,
        d9: 0.153,
        d10: 0.2627,
      },
      2022,
      {
        at: words(
          'PIP pip endpoint, survey LSS 2022.71, welfare_type=consumption; ',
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
    ownTheirHome: measured(
      share(0.704),
      from.nbsGhsW5.at(
        'General Household Survey panel wave 5, summary of housing: 70.4 percent of households own their homes',
        2024,
        'Rural 80.1%, urban 49.1%.',
      ),
    ),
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
    rentAdvance: measured(
      months(12),
      from.lagosTenancy2011.at(
        'Lagos State Tenancy Law 2011, sections 1 and 4(1)–(4). Sitting yearly tenant or new tenant in covered premises.',
        2011,
        'Local example only. Advance rent in Lagos under the 2011 law is limited to six months for sitting monthly tenants and a year for sitting yearly tenants and new tenants. It exempts Apapa, Ikeja GRA, Ikoyi, Victoria Island and specified staff and student housing, emergency, care, hospital and treatment premises. We could not verify assent and commencement of a replacement by 2 January 2027.',
      ),
    ),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(276.5, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.042 international dollars of 2021 a day',
      note: '3.04 a day in international dollars of 2021. The newest survey is of 2022, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.4098, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.0341,
        couple_children: 0.5288,
        couple: 0.0331,
        parent_alone: 0.05312,
        wider: 0.3509,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BX:7338, ',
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
          alone: 0.9222,
          couple_children: 0.9226,
          couple: 0.9808,
          parent_alone: 0.9869,
          wider: 0.8019,
        },
        women: {
          alone: 0.8846,
          couple_children: 0.7356,
          couple: 0.7692,
          parent_alone: 0.9205,
          wider: 0.6939,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BX:7338, ',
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
    online: by.households.online.of(0.4121, 2024),
    electricity: by.households.electricity.of(0.625, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.2272 }, 2006),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(15.747, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

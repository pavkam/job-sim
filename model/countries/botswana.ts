import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, ofGdp, share, words } from '../kit/number';
import * as method from '../methods';
import { basketCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const botswana = countryModel({
  name: 'Botswana',
  code: 'BWA',
  region: 'Africa',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(2_562_122, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3195665546, '15_64': 0.6396042031, '65_plus': 0.04082924232 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(69.293, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(34.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(39.2, 2026, {
      note: 'At the age of 34.7, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.35, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.058, christian: 0.791, unaffiliated: 0.152 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, africa/bc, People and Society: Religions',
        note: "The Factbook lists: Christian 79.1%, Badimo 4.1%, other 1.4% (includes Baha'i, Hindu, Muslim, Rastafarian), none 15.2%, unspecified 0.3% (2011 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.BWA,
    netMigration: by.population.netMigration.of(-0.00379, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(1_213_730, 2025),
    employed: by.work.employed.of(915_060, 2025),
    unemployed: by.work.unemployed.of(0.246076, 2025),
    outForAYear: by.work.outForAYear.of(0.575955, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BX:15710',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.6962, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.178808, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BX:15710',
    }),
    selfEmployed: by.work.selfEmployed.of(0.347622, 2025),
    informal: by.work.informal.of(0.75582, 2024, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BX:15710',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.69451, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BX:15710',
    }),
    averagePay: by.work.averagePay.of(5791.236, 2024, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BX:15710 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.413, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.3819, 2024, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:15710',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00269,
        d2: 0.0093,
        d3: 0.01497,
        d4: 0.02272,
        d5: 0.03348,
        d6: 0.04546,
        d7: 0.06412,
        d8: 0.1008,
        d9: 0.2023,
        d10: 0.5041,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0765, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BX:15710, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.345, 2020, {
      at: 'ILR_CBCT_NOC_RT_A (XX:16046), 2020',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: estimatedBy(
      method.occupationSplitOwn,
      method.detailPublishedLowered,
      method.detailPublishedNurses,
      method.detailSplitUs,
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.BWA, estimatedBy(method.hoursFill, method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 51_641,
        '2': 77_797,
        '3': 62_653,
        '4': 34_219,
        '5': 179_512,
        '7': 75_239,
        '8': 40_639,
        '96': 393_360,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.6072,
        '2': 0.2784,
        '3': 0.4301,
        '4': 0.6081,
        '5': 0.7166,
        '7': 0.722,
        '8': 0.6722,
        '9': 0.921,
      },
      2024,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, BWA, BX:15710, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.BWA,
    byIsic: table.jobs.byIsic.BWA,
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
    notice: by.jobLoss.notice.of({ y1: 0.033, y5: 1, y10: 1.385 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Botswana, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 0.14',
          y5: '5 years of tenure: 4.33',
          y10: '10 years of tenure: 6',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.554, y5: 2.769, y10: 8.308 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Botswana, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 2.4', y5: '5 years of tenure: 12', y10: '10 years of tenure: 36' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.5286, 2024, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BX:15710, 2024: 294.381 with an end date, 262.557 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.027, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.134592, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 12.87% of GDP; over IMF WoRLD revenue G1 2024 (24.39% of GDP): 52.7% of the state income; times the state income of the WEO, 25.52% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.31645035, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0472067308, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.06129642, 2025),
    debt: by.state.debt.imfOutlook.of(0.33963777, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.042877, 2023, {
      note: "Interest paid by the central government, 1.0% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (3.72% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: measured(
      ofGdp(0.1038),
      from.bobAr2025.at(
        "Bank of Botswana, Annual Report 2025, statement of financial position at 31 December 2025, note 1.2 Pula Fund: P'000 27 865 155",
        2025,
        'Pula Fund: 27.9 billion pula against a GDP of 269. The Pula Fund is part of the foreign exchange reserves of the Bank of Botswana: it is counted in the reserves too. It fell from P38.5 billion a year earlier.',
      ),
      method.swfShareGdp,
    ),
    fundAbroad: measured(
      share(1),
      from.ifswfBwa.at(
        'Principle 3: "Investments in the Pula Fund are all in foreign markets"',
        2025,
        'Pula Fund.',
      ),
      method.fundRule,
    ),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.3336, banks: 0.2465, central_bank: 0.03508, funds: 0.261, others: 0.1238 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, BWA, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          others: 'What is left of the debt.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: note.budgetRuleState5,
    }),
    fundTakesIn: measured(
      share({ surplus: 1 }),
      from.ifswfBwa.at(
        'Principle 4: "the Pula Fund acts as a residual fund"',
        2025,
        'What the central bank holds above the reserves it needs for imports.',
      ),
      method.fundRule,
    ),
    fundGivesOut: measured(
      share({ budget: 1 }),
      from.ifswfBwa.at(
        'Principle 4: "The Government cannot withdraw more than its share of the Pula Fund"',
        2025,
        'The rest backs the money of the country.',
      ),
      method.fundRule,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: withRest(
      by.taxation.brings.oecdTaxes.of(
        {
          other: 0,
          consumption: 0.0613333,
          property: 0.000351446,
          social: 0,
          trade: 0.00000585758,
        },
        2025,
        {
          at: words(
            'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, in money of the country; this kind is ',
            { consumption: '45.6%', property: '0.3%', rest: '0.0%' },
            ' of the taxes, applied to tax_revenue',
          ),
        },
      ),
      estimatedBy(method.taxUnsplit),
    ),
  }),

  // Money and banks

  currency: basketCurrency({
    name: 'Botswanan pula',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Botswana, row "Crawling peg", column "Exchange rate anchor, composite"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawling: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Botswana, row "Crawling peg", column "Exchange rate anchor, composite"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.07185, 2026, {
      note: 'From December to December: 10.5%',
    }),
    aim: measured(
      share({ steered: 1 }),
      from.bobCrawl.at(
        '“The crawling band exchange rate regime is implemented through continuous and gradual adjustment (crawling)”',
        2026,
        'The authorities set anew each year how fast it moves',
      ),
      method.moneyAim,
    ),
    mixWeights: measured(
      share({ XDR: 0.5, ZAR: 0.5 }),
      from.bobReview202608.at(
        '“the currency basket weights (50:50 South African rand and IMF Special Drawing Rights)”',
        2026,
        'The special drawing rights of the IMF are a mix themselves. The pula loses 2.76% a year against this mix, by plan',
      ),
      method.currencyMix,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0235, 2024),
    capital: by.banks.capital.of(0.0948, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2002, 2020),
    badLoans: by.banks.badLoans.of(0.0331703971, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(514_100_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BW',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.01495,
      2023,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0623, 2024, {
      note: 'Exports of fuel 0.2% of GDP, imports 6.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0429, 2024, {
      note: 'Exports of ores and metals 4.6% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0506, 2024, {
      note: 'Exports of food 0.6% of GDP, imports 5.6%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.029132, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00610461, 2025),
    sentHome: by.abroad.sentHome.of(0.00827505, 2025),
    sentAway: by.abroad.sentAway.of(0.0118251, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.05753, EUR: 0.001517, own: 0.04379, USD: 0.8972 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.628, EUR: 0.02475, own: 0.0367, USD: 0.3106 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0174, fuel: 0.0062, metals: 0.0972 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1327, fuel: 0.1671, metals: 0.0069 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.7632,
        bonds: 0.08233,
        derivatives: 0.00002577,
        direct: 0.03773,
        loans: 0.1913,
        reserves: 0.1824,
        shares: 0.2694,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.5605,
        bonds: 0.003361,
        derivatives: 0.00004779,
        direct: 0.3429,
        loans: 0.2118,
        shares: 0.00241,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.006916, bonds: 0, direct: 0.001704, reserves: 0.005212 },
      2025,
      {
        at: words(
          'IMF BOP, BWA, CD_T, ',
          { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', reserves: 'R_F_D4P,' },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.02302, bonds: 0.00001206, direct: 0.01804, loans: 0.004959 },
      2025,
      {
        at: words(
          'IMF BOP, BWA, DB_T, ',
          { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
          ' US dollars, 2025',
        ),
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.6046, EUR: 0.00032, USD: 0.395 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 6% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_sadc: 2016 }, 2026, {
        note: note.inTradeAgreement40,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_sacu_and_mozambique: 2021 }, 2026, {
        note: note.inTradeAgreement56,
      }),
    ),
  },

  links: {
    sellsTo: by.links.sellsTo.of(
      {
        ARE: 0.059426,
        AUS: 0.016649,
        BEL: 0.0068154,
        CAN: 0.0015151,
        CHN: 0.019115,
        IND: 0.019591,
        LSO: 0.000035637,
        NAM: 0.005003,
        SWZ: 0.000034986,
        ZAF: 0.021973,
        ZMB: 0.0019629,
        ZWE: 0.0061816,
      },
      2025,
    ),
    ownsCompaniesIn: table.links.ownsCompaniesIn.BWA,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(19_926_211_680, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(53_030_571_770, 2025),
    growth: by.economy.growth.of(-0.007338983133, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03945, 2031, {
      note: 'Middle of the last three years of the forecast: 3.9, 3.9, 4.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.04456, 2031, {
      note: 'Middle of the last three years of the forecast: 4.4, 4.5, 4.5%',
    }),
    inflation: by.economy.inflation.of(0.02659850384, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0538892, 2031, {
      note: 'Yearly projections: 2026 7.2%, 2027 7.4%, 2028 4.3%, 2029 4.5%, 2030 4.5%, 2031 4.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.071845 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.074 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.0435 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.0445 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.045 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.045 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4577807314, 2025),
    investment: by.economy.investment.worldBank.of(0.2822903343, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.3149813435, 2025),
    exports: by.economy.exports.worldBank.of(0.3179051088, 2025),
    imports: by.economy.imports.worldBank.of(0.3716671155, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.40045, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.4264, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0406, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0104, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.017812,
          mining: 0.089146,
          utilities: 0.013038,
          construction: 0.11974,
          info_comms: 0.029887,
          real_estate: 0.047713,
          admin_support: 0.019336,
          public_admin: 0.18212,
          education: 0.050424,
        },
        2025,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.1137,
          mining: 0.3309,
          construction: 0.2118,
          info_comms: 0.3022,
          real_estate: 0.02536,
          admin_support: 0.3471,
          public_admin: 0.6846,
          education: 0.9404,
          arts_sport: 0.1971,
          personal_household: 0.3174,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.BWA,
      estimatedBy(method.kindPayGroup, method.statusByRest),
    ),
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0626, 2024),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0616, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0369 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5996 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0004, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.214739, 2025),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.063, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.22, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(1.07892, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0141,
        d2: 0.0225,
        d3: 0.0295,
        d4: 0.037,
        d5: 0.0464,
        d6: 0.0602,
        d7: 0.0793,
        d8: 0.1117,
        d9: 0.1701,
        d10: 0.4293,
      },
      2015,
      {
        at: words('PIP pip endpoint, survey BMTHS 2015.85, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.5491, 2015, {
      at: 'PIP pip endpoint, survey BMTHS 2015.85, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2015, 11 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0141,
        d2: 0.0225,
        d3: 0.0295,
        d4: 0.037,
        d5: 0.0464,
        d6: 0.0602,
        d7: 0.0793,
        d8: 0.1117,
        d9: 0.1701,
        d10: 0.4293,
      },
      2015,
      {
        at: words(
          'PIP pip endpoint, survey BMTHS 2015.85, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(762.8, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.44 international dollars of 2021 a day',
      note: '4.44 a day in international dollars of 2021. The newest survey is of 2015, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3502, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2015, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1949,
        couple_children: 0.2195,
        couple: 0.06686,
        parent_alone: 0.1137,
        wider: 0.4051,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BX:15710, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2024',
        ),
        note: "People aged 25 to 54, at work or not. Handle with care: this edition (BX:15710, 2024) stands for 139,983 people, the one of 2021 (BX:15710) for 862,934 people. We don't know why",
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9022,
          couple_children: 0.8708,
          couple: 0.7568,
          parent_alone: 0.8867,
          wider: 0.4888,
        },
        women: {
          alone: 0.8575,
          couple_children: 0.5663,
          couple: 0.7222,
          parent_alone: 0.8056,
          wider: 0.5228,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BX:15710, ',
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
        note: words(
          'Aged 25 to 54. ',
          { 'men.parent_alone': 'The ILO marks it as unreliable (U). Handle', rest: 'Handle' },
          " with care: this edition (BX:15710, 2024) stands for 139,983 people, the one of 2021 (BX:15710) for 862,934 people. We don't know why",
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.5746, 2024),
    electricity: by.households.electricity.of(0.802, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.345 }, 2011),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(11.368, 2021),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, share, words } from '../kit/number';
import * as method from '../methods';
import { basketCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const vietnam = countryModel({
  name: 'Vietnam',
  code: 'VNM',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(101_598_527, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2285601739, '15_64': 0.6764944683, '65_plus': 0.09494535782 },
      2025,
    ),
    births: by.population.births.of(0.013423, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.106, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0105, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0134, 2024),
    yearsOfLife: by.population.yearsOfLife.of(74.736, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(43, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.2, 2026, {
      note: 'At the age of 43.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.3, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.008, buddhist: 0.058, christian: 0.071, unaffiliated: 0.863 },
      2019,
      {
        at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/vm, People and Society: Religions',
        note: 'The Factbook lists: Catholic 6.1%, Buddhist 5.8%, Protestant 1%, other 0.8%, none 86.3% (2019 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of({ CHN: 0.257, JPN: 0.0829, KHM: 0.003, KOR: 0.1492 }, 2024),
    netMigration: by.population.netMigration.of(0.00017, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(57_232_641, 2025),
    employed: by.work.employed.of(56_354_711, 2025),
    unemployed: by.work.unemployed.of(0.01534, 2025),
    outForAYear: by.work.outForAYear.of(0.194138, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1788',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.73022, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.07794, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:1788',
    }),
    selfEmployed: by.work.selfEmployed.of(0.499249, 2025),
    informal: by.work.informal.of(0.67032, 2024, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1788',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.56671, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1788',
    }),
    averagePay: by.work.averagePay.of(4260.516, 2024, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:1788 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.482, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.9324, 2024, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1788',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01544,
        d2: 0.02866,
        d3: 0.04101,
        d4: 0.05504,
        d5: 0.07423,
        d6: 0.09984,
        d7: 0.1223,
        d8: 0.1425,
        d9: 0.1688,
        d10: 0.2522,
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
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.245, 2018, {
      at: 'ILR_CBCT_NOC_RT_A (XX:16061), 2018',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.285, middle: 0.1545, small: 0.5606 },
      2020,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:1788, making, building, mines and power, and market services, 2020',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 1,133 with unknown size. The shares cover 30,399,406 with a known size. In manufacturing the total differs from the counts shown by 628 people and the unknown group is blank. We leave that difference unassigned. In construction the total differs from the counts shown by 259 people and the unknown group is blank. We leave that difference unassigned. ILO flags unknown size in market services as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.001943 }, 2021),
        by.jobs.workers.of({ primary_teach: 0.011403 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 380,535 primary teachers in 2024 and 262,101 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.VNM, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 599_288,
        '2': 4_154_970,
        '3': 1_679_883,
        '4': 1_370_045,
        '5': 10_986_985,
        '7': 7_603_689,
        '8': 8_119_887,
        '96': 21_839_965,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.0113,
        '1': 0.011,
        '2': 0.0266,
        '3': 0.0706,
        '4': 0.1456,
        '5': 0.608,
        '6': 0.8294,
        '7': 0.6791,
        '8': 0.1557,
        '9': 0.8048,
      },
      2024,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, VNM, BA:1788, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.VNM,
    byIsic: table.jobs.byIsic.VNM,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: measured(
      share(0.6),
      from.benefitLawVnm.at(
        'Employment Law 74/2025/QH15, articles 38–39, effective 1 January 2026. Eligible claimant with 144 contribution months. Government explanation of 16 January 2026. First payment in month 1. Zero from month 13.',
        2026,
        '60% of the average of the last six contribution months, capped at five times the regional monthly minimum. The example uses 2024 pay and minimum wage as a check on the cap. Ordinarily 12 contributions in 24 months are required, or in 36 for contracts of one to under twelve months. After 12 to 36 contributions the benefit lasts three months, then one more per full year up to 12. Five years gives five months.',
      ),
      method.benefitLaws,
    ),
    benefitMonths: measured(
      months(12),
      from.benefitLawVnm.at(
        'Employment Law 74/2025/QH15, articles 38–39, effective 1 January 2026. Eligible claimant with 144 contribution months. Government explanation of 16 January 2026. First payment in month 1. Zero from month 13.',
        2026,
        '60% of the average of the last six contribution months, capped at five times the regional monthly minimum. The example uses 2024 pay and minimum wage as a check on the cap. Ordinarily 12 contributions in 24 months are required, or in 36 for contracts of one to under twelve months. After 12 to 36 contributions the benefit lasts three months, then one more per full year up to 12. Five years gives five months.',
      ),
      method.benefitLaws,
    ),
    benefitPaidMonths: estimatedBy(method.lastPayment),
    benefitReaches: by.jobLoss.benefitReaches.of(0.666, 2019, {
      note: 'ILO also has 2021 (59.2%), a pandemic year, not used',
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: measured(
      share({ m1: 0.6, m13: 0 }),
      from.benefitLawVnm.at(
        'Employment Law 74/2025/QH15, articles 38–39, effective 1 January 2026. Eligible claimant with 144 contribution months. Government explanation of 16 January 2026. First payment in month 1. Zero from month 13.',
        2026,
        '60% of the average of the last six contribution months, capped at five times the regional monthly minimum. The example uses 2024 pay and minimum wage as a check on the cap. Ordinarily 12 contributions in 24 months are required, or in 36 for contracts of one to under twelve months. After 12 to 36 contributions the benefit lasts three months, then one more per full year up to 12. Five years gives five months.',
      ),
      method.benefitLaws,
    ),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Vietnam, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 2, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Vietnam, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 8.67',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.7196, 2024, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1788, 2024: 19854.53 with an end date, 7738.115 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.409, 2019),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.851, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.195085, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 17.18% of GDP; over IMF WoRLD revenue G1 2024 (18.43% of GDP): 93.2% of the state income; times the state income of the WEO, 20.93% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.20974634, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0202070236, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.00044148, 2025),
    debt: by.state.debt.imfOutlook.of(0.30483411, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.027611, 2025, {
      note: 'Interest bill 0.8% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7.8, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, vietnam, 2021',
      note: 'It has rules on spending, revenue, balance, debt. We have not read their numbers',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.0779227,
        income: 0.0183846,
        profit: 0.0399354,
        property: 0.000381711,
        social: 0.0584607,
        trade: 0,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 17.18% of GDP; this kind is ',
          {
            consumption: '39.9%',
            income: '9.4%',
            profit: '20.5%',
            property: '0.2%',
            social: '30.0%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: basketCurrency({
    name: 'Vietnamese dong',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Vietnam, row "Crawl-like arrangement", column "Exchange rate anchor, composite"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Vietnam, row "Crawl-like arrangement", column "Exchange rate anchor, composite"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.04721, 2026, {
      note: 'From December to December: 5.3%',
    }),
    priceGoal: measured(
      share(0.045),
      from.vietnamPlan2026.at(
        '“Tốc độ tăng chỉ số giá tiêu dùng (CPI) bình quân khoảng 4,5%”',
        2026,
        'About 4.5% on average over 2026, set by the parliament beside growth of at least 10%',
      ),
      method.bankLaws,
    ),
    lawfulAim: measured(
      share({ prices: 1 }),
      from.vietnamPolicy.at(
        '“the goal of maintaining the stability of the national currency value, which is denoted by the inflation rate”',
        2025,
        'The law speaks of the worth of the money and measures it by the rise in prices',
      ),
      method.bankLaws,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0478, 2023),
    capital: by.banks.capital.of(0.0855, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1179, 2019),
    badLoans: by.banks.badLoans.of(0.04848080567, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(47_010_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty VN',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.07897,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.4681, 2022),
    fuel: by.abroad.fuel.of(-0.0514, 2023, {
      note: 'Exports of fuel 0.8% of GDP, imports 5.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0194, 2023, {
      note: 'Exports of ores and metals 0.9% of GDP, imports 2.8%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0103, 2023, {
      note: 'Exports of food 7.6% of GDP, imports 6.6%. Positive: the country loses when the price falls.',
    }),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0825, fuel: 0.01, metals: 0.0111 },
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
      { food: 0.0829, fuel: 0.0656, metals: 0.0403 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.1663 }, 2025),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.3853, EUR: 0.04632, USD: 0.5683 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 26% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    agreements: joined(
      by.abroad.agreements.nzTradeAgreements.of({ cptpp: 2019 }, 2026),
      by.abroad.agreements.ecTradeAgreements.of({ eu_vietnam: 2020 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_vietnam: 2021 }, 2026, {
        note: 'United Kingdom - Viet Nam: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.VNM,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 2_613_000_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart VNM, sum of 80 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { KHM: 2_699_000_000, NLD: -1703000000, SGP: 586_200_000 },
        2025,
        {
          note: words('VNM does not report, so this is what ', {
            KHM: 'KHM reports.',
            NLD: 'NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
            SGP: 'SGP reports. Many companies there only pass the money on to other countries.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(514_697_215_200, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_837_764_101_000, 2025),
    growth: by.economy.growth.of(0.0801882999, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.057, 2031, {
      note: 'Middle of the last three years of the forecast: 5.9, 5.7, 5.7%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03763, 2031, {
      note: 'Middle of the last three years of the forecast: 4.1, 3.8, 3.4%',
    }),
    inflation: by.economy.inflation.of(0.03309993142, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0447545, 2031, {
      note: 'Yearly projections: 2026 4.7%, 2027 4.9%, 2028 4.7%, 2029 4.6%, 2030 4.2%, 2031 3.8%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.047209 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.048712 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.047386 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.045773 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.041936 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.037553 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5321150193, 2025),
    investment: by.economy.investment.worldBank.of(0.2920549708, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.09376249296, 2025),
    exports: by.economy.exports.worldBank.of(0.9824440786, 2025),
    imports: by.economy.imports.worldBank.of(0.9209240095, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.4732, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.4899, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0522, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0255, 2021),
    slumpsLast: estimatedBy(method.fillMedian),
    miningIsFuel: by.economy.miningIsFuel.of(0.093, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.11644,
          mining: 0.021044,
          utilities: 0.048897,
          construction: 0.06127,
          info_comms: 0.032629,
          real_estate: 0.034892,
          admin_support: 0.012313,
          public_admin: 0.02064,
          education: 0.038815,
        },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 300, ISIC rev. 4 ',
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
            ' over B.1*g, 2025',
          ),
        },
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: table.industries.workForThemselves.VNM,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.VNM,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0932, 2023),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadIncome),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.613952, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(11.35, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 606 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0813, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.2, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.09459, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.5989, employees: 0.1451, employers: 0.007791, helping: 0.2482 },
      2024,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1788, ECO_AGGREGATE_AGR, 2024' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.583, 2010, {
      at: 'Value of crop used for own consumption, share of total value of crop production, Viet Nam - 2010, National',
    }),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0257,
        d2: 0.0423,
        d3: 0.0539,
        d4: 0.0641,
        d5: 0.0746,
        d6: 0.0866,
        d7: 0.1005,
        d8: 0.1199,
        d9: 0.1512,
        d10: 0.2812,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey VHLSS 2022, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3609, 2022, {
      at: 'PIP pip endpoint, survey VHLSS 2022, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0257,
        d2: 0.0423,
        d3: 0.0539,
        d4: 0.0641,
        d5: 0.0746,
        d6: 0.0866,
        d7: 0.1005,
        d8: 0.1199,
        d9: 0.1512,
        d10: 0.2812,
      },
      2022,
      {
        at: words(
          'PIP pip endpoint, survey VHLSS 2022, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(1052, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 8.751 international dollars of 2021 a day',
      note: '8.75 a day in international dollars of 2021. The newest survey is of 2022, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1898, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.03184,
        couple_children: 0.4818,
        couple: 0.08511,
        parent_alone: 0.03129,
        wider: 0.3699,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:1788, ',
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
          alone: 0.9423,
          couple_children: 0.9641,
          couple: 0.9681,
          parent_alone: 0.9523,
          wider: 0.9431,
        },
        women: {
          alone: 0.9316,
          couple_children: 0.8917,
          couple: 0.899,
          parent_alone: 0.9172,
          wider: 0.857,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:1788, ',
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
    online: by.households.online.of(0.8712, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1144 }, 2019),
    taxOfGdp: by.homes.taxOfGdp.of(0.0003354, 2024),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.535, 2011),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, share, words, years } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const turkey = countryModel({
  name: 'Turkey',
  code: 'TUR',
  region: 'Europe and Central Asia',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(85_878_556, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2102290351, '15_64': 0.6840615566, '65_plus': 0.1057094083 },
      2025,
    ),
    births: by.population.births.of(0.011, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.05, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0074, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0087, 2024),
    yearsOfLife: by.population.yearsOfLife.of(77.421, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(43.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.5, 2026, {
      note: 'At the age of 43.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(2.69, 2021),
    beliefs: by.population.beliefs.of({ other: 0.002, muslim: 0.998 }, 2026, {
      at: 'The World Factbook, edition of January 2026, middle-east/tu, People and Society: Religions',
      note: 'The Factbook lists: Muslim 99.8% (mostly Sunni), other 0.2% (mostly Christians and Jews). We add up the groups it names into seven. The Factbook gives no year for these shares; 2026 is the year of its last edition.',
    }),
    cameFrom: table.population.cameFrom.TUR,
    netMigration: by.population.netMigration.of(0.00171, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(37_269_399, 2025),
    employed: by.work.employed.of(34_138_770, 2025),
    unemployed: by.work.unemployed.of(0.084, 2025),
    outForAYear: by.work.outForAYear.of(0.265134, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:622',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 20% of them.',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.1198, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 31.8%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(0.155, 2026, {
      at: 'jvs_q_r21, JOBVAC, NACE B-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 8 quarters, 2024 to 2026',
      note: '0.101 months in 2024, the shortest year, and 0.19 in 2026, the longest. Open places in all kinds of business but farms.',
    }),
    takePart: by.work.takePart.of(0.53818, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.158309, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:622',
    }),
    selfEmployed: by.work.selfEmployed.of(0.281895, 2025),
    informal: by.work.informal.of(0.26591, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:622',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.17033, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:622',
    }),
    averagePay: by.work.averagePay.of(12009.732, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:622 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.54, 2023, {
      at: 'IMF AI_HUB_AI_INFRASTRUCTURE, indicator AIPI, 2023',
    }),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7597, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:622',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01017,
        d2: 0.0264,
        d3: 0.04326,
        d4: 0.06655,
        d5: 0.07665,
        d6: 0.09436,
        d7: 0.105,
        d8: 0.1295,
        d9: 0.1691,
        d10: 0.279,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0252, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:622, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.472, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.051, 2025, {
      at: 'lfsa_ewhuis, TR, 2025, employees, all occupations: full-time 47.2 over all 44.9 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.153, 2025),
    workplaces: by.work.workplaces.oecdCompanySize.of(
      { large: 0.4522, middle: 0.19, small: 0.3578 },
      2024,
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(5.747, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.005566 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.011851 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 320,308 primary teachers in 2024 and 84,257 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.42, nurses: 0.96 }, 2023),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.TUR, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    trainingByLaw: joined(
      measured(
        years({ teachers: 4, primary_teach: 4 }),
        from.turTeacherLaw.at(
          'Article 7 (2): at least a bachelor’s degree, then training at the academy of the ministry',
          2026,
          'A bachelor’s degree takes at least eight half-years (Law 2547, Article 3). The time at the academy comes on top and is not counted',
        ),
        method.trainingByLaw,
      ),
      measured(
        years({ doctors: 6, nurses: 4 }),
        from.turHealthCourses.at(
          words(
            'Article ',
            {
              doctors: '3 (2): at least six years or 5,500',
              nurses: '4 (2): at least four years or 4,600',
            },
            ' hours',
          ),
          2026,
          {
            doctors: '',
            nurses: 'The law on nursing takes graduates of universities only (Law 6283, Article 1)',
          },
        ),
        method.trainingByLaw,
      ),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 1_929_758,
        '2': 4_468_340,
        '3': 2_462_351,
        '4': 2_451_121,
        '5': 6_626_969,
        '7': 4_444_044,
        '8': 3_201_013,
        '96': 8_555_175,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.0106,
        '2': 0.0117,
        '3': 0.0328,
        '4': 0.0191,
        '5': 0.212,
        '6': 0.4991,
        '7': 0.1671,
        '8': 0.0806,
        '9': 0.2279,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, TUR, BA:622, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.TUR,
    byIsic: table.jobs.byIsic.TUR,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.42, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(10, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.025, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0, 2025, {
      note: 'No minimum income for a single adult of working age in the OECD model of this country',
    }),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.42, m11: 0 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m11: '11' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 0.923, y5: 1.846, y10: 1.846 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Turkey, Notice period for redundancy dismissal, ',
        { y1: '1 year of tenure: 4', y5: '5 years of tenure: 8', y10: '10 years of tenure: 8' },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Turkey, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.1218, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 2846.4 of 23366.3 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(1.95, 2025, {
      at: 'lfsa_etgadc, TR, 2025, 15 to 64 years, both sexes; 100% of them said how long',
    }),
    shortTimeMonths: measured(
      months(3),
      from.lawTur.at(
        '"işyerinde üç ayı aşmamak üzere kısa çalışma yapılabilir"',
        2026,
        'The president may make it six',
      ),
    ),
    shortTimePay: measured(
      share(0.6),
      from.lawTur.at(
        '"günlük ortalama brüt kazancının % 60’ıdır"',
        2026,
        'At most one and a half times the minimum wage',
      ),
    ),
    shortTimeCompanyPays: measured(
      share(0),
      from.lawTur.at(
        '"Kısa çalışma halinde İşsizlik Sigortası Fonundan kısa çalışma ödeneği ödenir."',
        2026,
      ),
    ),
    shortTimeContributions: measured(
      share(0),
      from.lawTur.at(
        '"Kısa çalışma halinde İşsizlik Sigortası Fonundan kısa çalışma ödeneği ödenir."',
        2026,
        note.shortTimeCompanyContributions,
      ),
    ),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(50.5, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 52, women 49',
    }),
    pension: by.leavingWork.pension.of(0.691, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.859, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.44, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.245527, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 23.28% of GDP; over IMF WoRLD revenue G1 2024 (27.99% of GDP): 83.2% of the state income; times the state income of the WEO, 29.52% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.32284542, 2025),
    onWelfare: by.state.onWelfare.of(0.0964643, 2025),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.0033768, 2025),
    onHealth: by.state.onHealth.of(0.0324591351, 2023),
    onPolice: by.state.onPolice.of(0.0118437, 2025),
    onPrisons: by.state.onPrisons.of(0.00237641, 2025),
    balance: by.state.balance.imfOutlook.of(-0.02761031, 2025),
    debt: by.state.debt.imfOutlook.of(0.23664934, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.244848, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.15996, 2025, {
      note: "Interest paid by the central government, 3.8% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (11.03% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(4.4, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A24, Average Term to Maturity, 2026 (years), Türkiye',
    }),
    owesAtRateOfTheDay: measured(
      share(0.293),
      from.trDebtReport.at(
        'June 2026, p. 14, currency and interest composition of central government debt, end of May 2026: floating 29.3%, tied to prices 5.0%',
        2026,
        'Half of it is in foreign money or gold, where the rate is not that of the central bank of the country: 14.2 of the 29.3 points',
      ),
      method.stateDebtFloating,
    ),
    rateOnNewDebt: estimatedBy(method.yieldTurNewBorrowing),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.2448, banks: 0.5588, central_bank: 0.03819, funds: 0.1396, others: 0.01859 },
      2025,
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.41148, own: 0.58852 },
      2026,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00274472,
        consumption: 0.101606,
        income: 0.0360698,
        profit: 0.0210189,
        property: 0.00716672,
        social: 0.0714594,
        trade: 0.00546104,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 23.28% of GDP; this kind is ',
          {
            other: '1.1%',
            consumption: '41.4%',
            income: '14.7%',
            profit: '8.6%',
            property: '2.9%',
            social: '29.1%',
            trade: '2.2%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsLaw),
    incomeTaxTakes: estimatedBy(method.taxStepsLaw),
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 2.8093 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, TUR, 2025, over the average wage 833120',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.15, s2: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, TUR, 2025, over the average wage 833120',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0, s2: 2.8093 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, TUR, 2025, over the average wage 833120',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.1852, s2: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, TUR, 2025, over the average wage 833120',
    }),
  },

  // Money and banks

  currency: floatingCurrency({
    name: 'Turkish lira',
    bank: {
      rate: by.currency.rate.policyRates.of(0.36, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, TR Türkiye',
      }),
      target: measured(
        share(0.05),
        from.cbTargetTur.at(
          'Central bank page: "the inflation target, set jointly with the Government, has been maintained at 5%"',
          2026,
          'Band 3% to 7%. Medium-term target; band of 2 points each way. Year-end interim targets fall towards it: 24% for 2026 (then 21% for 2027, 13.5% for 2028), per the Inflation Report of November 2026 (Turkish PDF). PDF, Monetary Policy for 2026.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Türkiye, row "Crawl-like arrangement", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Türkiye, row "Crawl-like arrangement", column "Inflation-targeting framework"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Türkiye, row "Crawl-like arrangement", column "Inflation-targeting framework"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.31185, 2026, {
      note: 'From December to December: 29.9%',
    }),
    aim: measured(
      share({ market: 1 }),
      from.tcmbPolicy.at(
        '“the CBRT does not set any nominal or real exchange rate target”',
        2026,
        'The government and the bank choose together how the rate is made',
      ),
      method.moneyAim,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.576, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.552, 2025, {
      note: 'Of companies’ money 55%, of people’s 55%',
    }),
    capital: by.banks.capital.of(0.0667, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1874, 2020),
    badLoans: by.banks.badLoans.of(0.0165368192, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(128_300_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty TR',
    }),
    loansInForeignMoney: withRest(
      measured(
        share({ companies: 0.489 }),
        from.tcmbFsr20262.at(
          'Finansal İstikrar Raporu 2026-II, p. 19, table III.2.1: banks here lent companies 35.7% of all they owe in lira and 34.2% in foreign money, August 2026',
          2026,
          'Of what companies owe to banks here. 30.0% of these loans belong to companies whose exports of three years and own foreign money cover them in full, among the large ones (p. 22)',
        ),
      ),
      estimatedBy(method.loansForeignMoneyBan),
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.1035, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.1984, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest TR, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 7.1% is imported as it is or bought abroad and 12.7% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0065, 2025, {
      note: 'Exports of fuel 0.9% of GDP, imports 1.6%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0083, 2025, {
      note: 'Exports of ores and metals 0.8% of GDP, imports 1.6%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0041, 2025, {
      note: 'Exports of food 2.0% of GDP, imports 1.6%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0374568, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00559438, 2025),
    sentHome: by.abroad.sentHome.of(0.000474776, 2025),
    sentAway: by.abroad.sentAway.of(0.00127085, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.03202, EUR: 0.4693, own: 0.03665, USD: 0.462 },
      2024,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.02349, EUR: 0.3096, own: 0.0694, USD: 0.5976 },
      2024,
      { note: note.importsBilledIn5 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0844, fuel: 0.0422, metals: 0.0311 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0611, fuel: 0.0739, metals: 0.0639 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.2675,
        bonds: 0.001615,
        derivatives: 0.001922,
        direct: 0.04732,
        loans: 0.09924,
        reserves: 0.1148,
        shares: 0.002586,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.4803,
        bonds: 0.06351,
        derivatives: 0.002173,
        direct: 0.138,
        loans: 0.2512,
        shares: 0.02539,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.006702, bonds: 0.0006039, direct: 0.001735, loans: 0.004363, shares: 0 },
      2025,
      {
        at: words(
          'IMF BOP, TUR, CD_T, ',
          {
            all: '_T_F_D4P,',
            bonds: 'P_F3_D41,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            shares: 'P_F5_D4S,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.02034, bonds: 0.006093, direct: 0.004911, loans: 0.009335, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.004672, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=TR; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.1129, EUR: 0.2804, own: 0.1164, USD: 0.4903 },
      2025,
    ),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.01819, EUR: 0.2173, USD: 0.7645 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: by.abroad.countryOwesAbroadIn.of(
      { other: 0.07716, EUR: 0.1916, own: 0.3963, USD: 0.335 },
      2025,
      {
        note: words(
          'Shares and stakes 32%: its own money, in which they are priced; bonds and loans 68%: the IMF by currency, ',
          { rest: '2025', own: '2025. This is its own money' },
        ),
      },
    ),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_turkey: 1995 }, 2026, {
        note: 'EU - Türkiye: a customs union.',
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_turkey: 2021 }, 2026, {
        note: 'United Kingdom - Türkiye: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.TUR,
    holdsStateBondsOf: joined(
      by.links.holdsStateBondsOf.imfHoldings.of({ other: 216_500_000 }, 2025, {
        at: 'Sum of 225 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of TUR, 225 of them, added up.',
      }),
      by.links.holdsStateBondsOf.usTicHolders.of({ USA: 14_000_000_000 }, 2025, {
        at: 'US Treasury TIC, table 3, column for_treas_pos, Turkey, 2025-12: 14003 million dollars',
      }),
    ),
    holdsBondsOf: by.links.holdsBondsOf.imfHoldings.of({ other: 2_584_000_000 }, 2025, {
      at: 'Sum of 226 smaller pairs of the same source',
      note: 'All partners each below 0.1% of the GDP of TUR, 226 of them, added up.',
    }),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 578_200_000 }, 2025),
      by.links.holdsSharesOf.imfHoldingsMeasured.of({ USA: 3_565_000_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), TUR on USA, equity and investment fund shares, all issuers, end of 2025',
      }),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 17_830_000_000 }, 2025, {
        note: 'All pairs come to 70.9 billion dollars, and the total of direct investment abroad in the record by kind to 75.8 billion dollars (2025), a difference of -5 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          AUT: 1_816_000_000,
          CHE: 1_741_000_000,
          DEU: 3_095_000_000,
          DZA: 1_935_000_000,
          GBR: 2_483_000_000,
          JEY: 6_085_000_000,
          KAZ: 1_740_000_000,
          MLT: 2_197_000_000,
          NLD: 25_620_000_000,
          RUS: 2_226_000_000,
          USA: 4_110_000_000,
        },
        2025,
        {
          at: 'IMF DIP, TUR, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: words('', {
            'CHE JEY MLT NLD': 'Many companies there only pass the money on to other countries.',
            rest: '',
          }),
        },
      ),
    ),
    profitsControlledFrom: table.links.profitsControlledFrom.TUR,
    banksLendTo: by.links.banksLendTo.bisLbs.of({ other: 129_600_000_000 }, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting TR, all countries (5J)',
      note: 'This country publishes only the total, not the borrowers. All pairs come to 129.6 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 159.1 billion dollars in the record by kind (2025).',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_602_859_555_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(3_902_862_482_000, 2025),
    growth: by.economy.growth.of(0.03737499516, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0402, 2031, {
      note: 'Middle of the last three years of the forecast: 4.0, 4.0, 4.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.14513, 2031, {
      note: 'Middle of the last three years of the forecast: 16.6, 14.5, 12.9%',
    }),
    inflation: by.economy.inflation.of(0.3488117003, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.204542, 2031, {
      note: 'Yearly projections: 2026 31.2%, 2027 26.5%, 2028 20.6%, 2029 17.1%, 2030 15.0%, 2031 13.2%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.31185 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.26549 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.20615 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.17141 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.15049 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.13187 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5471317013, 2025),
    investment: by.economy.investment.worldBank.of(0.3071462228, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1386109469, 2025),
    exports: by.economy.exports.worldBank.of(0.2474796411, 2025),
    imports: by.economy.imports.worldBank.of(0.2500043328, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.41126, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.3748, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0571, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0083, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.396, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.TUR,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.TUR, estimatedBy(method.kindPayGroup)),
    workForThemselves: table.industries.workForThemselves.TUR,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.TUR,
    soldToHouseholds: table.industries.soldToHouseholds.TUR,
    soldToTheState: table.industries.soldToTheState.TUR,
    soldAsInvestment: table.industries.soldAsInvestment.TUR,
    soldAbroad: table.industries.soldAbroad.TUR,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    householdsBuy: table.industries.householdsBuy.TUR,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.TUR,
  },

  companies: {
    debt: by.companies.debt.of(0.3837, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansWithMovingRate: estimatedBy(method.loansMovingRateRule),
    bankLoansSetAnew: estimatedBy(method.loansSetAnewDue),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.357, 2025),
    loanRate: estimatedBy(method.loanRateUsualGap),
    cash: by.companies.cash.oecdFinBs.of(0.1334, 2025),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0066, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0039 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5887 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.3955 of GDP) it would be 0.0098.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0021, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.5002, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=TR; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.25, C26 0.67, C28 0.56)',
    }),
    marketValue: by.companies.marketValue.of(0.252266, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(20.72, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 512 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0889, 2026, {
      at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Equity Risk Premium, row Turkey (updated February 2026)',
    }),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: estimatedBy(method.capitalFill),
    borrowed: by.companies.borrowed.of(0.588, 2025),
    profitTax: by.companies.profitTax.of(0.25, 2025),
    newCapitalTax: by.companies.newCapitalTax.of(0.09564, 2025),
    lossesEnd: measured(
      share({ yes: 1 }),
      from.companyLossesTur.at(
        '"Beş yıldan fazla nakledilmemek şartıyla geçmiş yılların beyannamelerinde yer alan zararlar"',
        2026,
      ),
    ),
    lossesCount: estimatedBy(method.lossLawSilent),
    lossesLast: measured(
      years(5),
      from.companyLossesTur.at(
        '"Beş yıldan fazla nakledilmemek şartıyla geçmiş yılların beyannamelerinde yer alan zararlar"',
        2026,
      ),
    ),
    businessesClose: table.companies.businessesClose.TUR,
    businessesOpen: table.companies.businessesOpen.TUR,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.TUR,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.TUR,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.TUR,
    employersClose: table.companies.employersClose.TUR,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.1418, '5_9': 0.02958, '10_plus': 0.01939, all: 0.1157 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.1185, '5_9': 0.02974, '10_plus': 0.01092, all: 0.03562 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.TUR,
    employersLeftAfter1: table.companies.employersLeftAfter1.TUR,
    employersLeftAfter3: table.companies.employersLeftAfter3.TUR,
    employersLeftAfter5: table.companies.employersLeftAfter5.TUR,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.4502, employees: 0.1277, employers: 0.01325, helping: 0.4089 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:622, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0212,
        d2: 0.0339,
        d3: 0.0435,
        d4: 0.0535,
        d5: 0.0646,
        d6: 0.0771,
        d7: 0.0935,
        d8: 0.1157,
        d9: 0.1527,
        d10: 0.3443,
      },
      2023,
      {
        at: words('PIP pip endpoint, survey SILC-C 2023, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.4368, 2023, {
      at: 'PIP pip endpoint, survey SILC-C 2023, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsFindex),
    mortgages: by.households.mortgages.of(0.012358, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.096402 of GDP, times the share of home loans',
      note: 'Loans for homes are 12.8% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.084044, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.096402 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 12.8% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRateRule),
    loansSetAnew: estimatedBy(method.loansSetAnewDue),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.251, 2025),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: estimatedBy(method.wealthMoreGuess),
    holds: estimatedBy(method.wealthMoreGuess),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.086, q2: 0.059, q3: 0.053, q4: 0.041, q5: 0.033 },
      2020,
    ),
    homes: table.households.homes.TUR,
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRunningRule),
    povertyLine: by.households.povertyLine.of(2561, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 16.156 international dollars of 2021 a day',
      note: '16.16 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1941, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.0752,
        couple_children: 0.6259,
        couple: 0.1047,
        parent_alone: 0.03097,
        wider: 0.1633,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:622, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2025',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8418,
          couple_children: 0.8816,
          couple: 0.8668,
          parent_alone: 0.7786,
          wider: 0.7939,
        },
        women: {
          alone: 0.6849,
          couple_children: 0.3699,
          couple: 0.5065,
          parent_alone: 0.4683,
          wider: 0.4435,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:622, ',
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
          ' 2025',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.8977, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      { other: 0.1544, own_outright: 0.5571, rent_market: 0.2885 },
      2020,
      {
        at: 'HM1.3, sheet HM1.3.A1, Türkiye, 2020',
        note: {
          other: 'Share of households.',
          own_outright: 'Share of households. Owners with a mortgage are in it too.',
          rent_market:
            'Share of households. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
        },
      },
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      at: 'PH6.1, table PH6.1.1, Türkiye, regular rent increases',
      note: 'The OECD adds: "Rent increases with CPI."',
    }),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: table.baskets.spending.TUR,
    byIndustry: table.baskets.byIndustry.TUR,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(3.228, 2023),
    thefts: by.crime.thefts.of(174.8, 2024),
    police: by.crime.police.of(578.5, 2024),
  },
});

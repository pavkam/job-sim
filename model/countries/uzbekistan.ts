import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { calendarYear, joined, measured, months, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const uzbekistan = countryModel({
  name: 'Uzbekistan',
  code: 'UZB',
  region: 'Europe and Central Asia',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(37_053_428, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3129046927, '15_64': 0.6264021645, '65_plus': 0.06069314289 },
      2025,
    ),
    births: by.population.births.of(0.025557, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.078, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0111, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0144, 2024),
    yearsOfLife: by.population.yearsOfLife.of(72.528, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(39.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.9, 2026, {
      note: 'At the age of 39.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.34, 2021),
    beliefs: by.population.beliefs.of({ other: 0.03, christian: 0.09, muslim: 0.88 }, 2026, {
      at: 'The World Factbook, edition of January 2026, central-asia/uz, People and Society: Religions',
      note: 'The Factbook lists: Muslim 88% (mostly Sunni), Eastern Orthodox 9%, other 3%. We add up the groups it names into seven. The Factbook gives no year for these shares; 2026 is the year of its last edition.',
    }),
    cameFrom: by.population.cameFrom.of(
      {
        ARM: 0.005,
        AZE: 0.0174,
        BLR: 0.0227,
        DEU: 0.0074,
        KAZ: 0.0113,
        KGZ: 0.0042,
        RUS: 0.7496,
        TJK: 0.0098,
        UKR: 0.1064,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00031, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(14_752_030, 2025),
    employed: by.work.employed.of(14_092_562, 2025),
    unemployed: by.work.unemployed.of(0.044704, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.57944, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.442327, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(4215.864, 2022, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey EA:1769 (monthly average of employees times 12)',
    }),
    readyForAi: estimatedBy(method.aiPreparednessFill),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01894,
        d2: 0.03321,
        d3: 0.04307,
        d4: 0.05204,
        d5: 0.06225,
        d6: 0.07598,
        d7: 0.09326,
        d8: 0.114,
        d9: 0.1541,
        d10: 0.3531,
      },
      2025,
      {
        at: words(
          'LAP_2LID_QTL_RT_A; ',
          {
            d1: 'DCL_DECILE_01;',
            d2: 'DCL_DECILE_02;',
            d3: 'DCL_DECILE_03;',
            d4: 'DCL_DECILE_04;',
            d5: 'DCL_DECILE_05;',
            d6: 'DCL_DECILE_06;',
            d7: 'DCL_DECILE_07;',
            d8: 'DCL_DECILE_08;',
            d9: 'DCL_DECILE_09;',
            d10: 'DCL_DECILE_10;',
          },
          ' status I',
        ),
        note: note.payShareByBand2,
      },
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumFromAverage),
    fullTimeHours: estimatedBy(method.hoursFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.014699 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 126,102 primary teachers in 2024 and 81,051 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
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
        '1': 508_496,
        '2': 1_506_117,
        '3': 909_178,
        '4': 926_010,
        '5': 1_988_724,
        '7': 2_169_710,
        '8': 1_188_735,
        '96': 4_895_593,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.UZB,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: measured(
      share(0.5),
      from.benefitLawUzb.at(
        '"выплачивается в размере 50% от среднемесячной зарплаты"; "в размере 75% от среднемесячной зарплаты"; "в течение 3 месяцев"',
        2025,
        'A business newspaper on the decree. Never more than three times the minimum wage, which average pay of 2022 does not reach. The same at five years',
      ),
      method.benefitLaws,
    ),
    benefitMonths: measured(
      months(3),
      from.benefitLawUzb.at(
        '"выплачивается в размере 50% от среднемесячной зарплаты"; "в размере 75% от среднемесячной зарплаты"; "в течение 3 месяцев"',
        2025,
        'A business newspaper on the decree. Never more than three times the minimum wage, which average pay of 2022 does not reach. The same at five years',
      ),
      method.benefitLaws,
    ),
    benefitReaches: by.jobLoss.benefitReaches.of(0.06, 2022, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    benefitSteps: measured(
      share({ m1: 0.75, m2: 0.5, m4: 0 }),
      from.benefitLawUzb.at(
        '"выплачивается в размере 50% от среднемесячной зарплаты"; "в размере 75% от среднемесячной зарплаты"; "в течение 3 месяцев"',
        2025,
        'A business newspaper on the decree. Never more than three times the minimum wage, which average pay of 2022 does not reach. The same at five years',
      ),
      method.benefitLaws,
    ),
    notice: by.jobLoss.notice.of({ y1: 2, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Uzbekistan, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 8.67 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 2, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Uzbekistan, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 8.67 weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.445, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.182981, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 17.19% of GDP; over IMF WoRLD revenue G1 2024 (24.17% of GDP): 71.1% of the state income; times the state income of the WEO, 25.72% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.2736882, 2025),
    onWelfare: by.state.onWelfare.of(0.0661016, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.000978811, 2023),
    onHealth: by.state.onHealth.of(0.0238440657, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.01646652, 2025),
    debt: by.state.debt.imfOutlook.of(0.28585044, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.025257, 2025, {
      note: "Interest bill 0.7% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (2.14% in 2023)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.00003294, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.8827, banks: 0.0937, central_bank: 0, funds: 0, others: 0.02358 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, UZB, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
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
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.000876665,
        consumption: 0.0614836,
        income: 0.0254359,
        profit: 0.0373694,
        property: 0.0114887,
        social: 0.038298,
        trade: 0.00802891,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 17.19% of GDP; this kind is ',
          {
            other: '0.5%',
            consumption: '33.6%',
            income: '13.9%',
            profit: '20.4%',
            property: '6.3%',
            social: '20.9%',
            trade: '4.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Uzbekistani som',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.14, 2025, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2025-M08',
      }),
      target: measured(
        share(0.05),
        from.cbTargetUzb.at(
          'Central bank page: "the inflation target has been set at 5 percent"',
          2026,
          'Medium-term target. The bank expects to reach it in 2027.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Uzbekistan, row "Crawl-like arrangement", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Uzbekistan, row "Crawl-like arrangement", column "Inflation-targeting framework"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.06858, 2026, {
      note: 'From December to December: 6.9%',
    }),
    targetSince: measured(
      calendarYear(2019),
      from.aimUzbekistan.at(
        '"keeping a permanent inflation target at 5% in 2023"',
        2019,
        'Decree of November 2019, in force from January 2020',
      ),
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.181, 2024),
    capital: by.banks.capital.of(0.1334, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1836, 2020),
    badLoans: by.banks.badLoans.of(0.03887917276, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(17_170_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty UZ',
    }),
    loansInForeignMoney: measured(
      share({ companies: 0.617 }),
      from.cbuFsr2025.at(
        'Loans of companies in foreign money, 236.8 trillion soum, over all loans of companies, 383.7 trillion, 1 January 2026',
        2026,
        'Loans of the state’s own companies are in it',
      ),
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.0404, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0169, 2025, {
      note: 'Exports of fuel 0.7% of GDP, imports 2.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0028, 2025, {
      note: 'Exports of ores and metals 0.9% of GDP, imports 0.6%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0144, 2025, {
      note: 'Exports of food 1.8% of GDP, imports 3.3%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0276244, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0365825, 2025),
    sentHome: by.abroad.sentHome.of(0.129792, 2025),
    sentAway: by.abroad.sentAway.of(0.00687904, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.1624, EUR: 0.0515, own: 0.00274, USD: 0.7834 },
      2023,
      { note: note.exportsBilledIn6 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.1506, EUR: 0.1071, own: 0.001896, USD: 0.7405 },
      2023,
      { note: 'Trade in goods. The Chinese yuan has 2%, inside other.' },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.083, fuel: 0.0396, metals: 0.0569 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0998, fuel: 0.0755, metals: 0.0186 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.8738,
        bonds: 0,
        derivatives: 0,
        direct: 0.00278,
        loans: 0.4201,
        reserves: 0.4509,
        shares: 0.00002351,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.7362,
        bonds: 0.0925,
        derivatives: 0,
        direct: 0.1685,
        loans: 0.4742,
        shares: 0.0009727,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.00321,
        bonds: 0,
        direct: 0,
        loans: 0.0005143,
        reserves: 0.002687,
        shares: 0.000009001,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.03839, bonds: 0.00612, direct: 0.01307, loans: 0.01918, shares: 0.00002154 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1109, EUR: 0.1007, USD: 0.7884 },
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
    agreements: by.abroad.agreements.wtoRta.of(
      {
        cis: 1994,
        kazakhstan_uzbekistan: 1998,
        kyrgyzstan_uzbekistan: 1998,
        russia_uzbekistan: 1993,
        ukraine_uzbekistan: 1996,
      },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          {
            cis: '99,',
            kazakhstan_uzbekistan: '1249,',
            kyrgyzstan_uzbekistan: '105,',
            russia_uzbekistan: '861,',
            ukraine_uzbekistan: '578,',
          },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: words(
          '',
          {
            cis: 'Commonwealth of Independent States (CIS):',
            kazakhstan_uzbekistan: 'Kazakhstan - Uzbekistan:',
            kyrgyzstan_uzbekistan: 'Kyrgyz Republic - Uzbekistan:',
            russia_uzbekistan: 'Russian Federation - Uzbekistan:',
            ukraine_uzbekistan: 'Ukraine - Uzbekistan:',
          },
          ' free trade in goods.',
        ),
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.UZB,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 388_800_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart UZB, sum of 75 small pairs',
        note: 'All pairs come to 0.1 billion dollars, and the total of direct investment abroad in the record by kind to 0.5 billion dollars (2025), a difference of -0.4 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ CYP: -301500000 }, 2023, {
        at: 'IMF DIP, CYP, reported, INWD_D_NETLA_FALL_ALL, counterpart UZB, 2023',
        note: 'UZB does not report, so this is what CYP reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ FRA: 304_300_000, NLD: -299600000 }, 2025, {
        note: words('UZB does not report, so this is what ', {
          FRA: 'FRA reports.',
          NLD: 'NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
        }),
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(169_071_621_500, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(578_383_271_000, 2025),
    growth: by.economy.growth.of(0.07831776181, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.05711, 2031, {
      note: 'Middle of the last three years of the forecast: 5.8, 5.7, 5.7%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.06583, 2031, {
      note: 'Middle of the last three years of the forecast: 6.8, 6.6, 6.5%',
    }),
    inflation: by.economy.inflation.of(0.08796308905, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0543364, 2031, {
      note: 'Yearly projections: 2026 6.9%, 2027 5.7%, 2028 5.0%, 2029 5.0%, 2030 5.0%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.06858 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.057204 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.050157 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.050052 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.050159 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.05 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.623640728, 2025),
    investment: by.economy.investment.worldBank.of(0.3283520278, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1393657644, 2025),
    exports: by.economy.exports.worldBank.of(0.1916424842, 2025),
    imports: by.economy.imports.worldBank.of(0.3108803449, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.44384, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(6.2794, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0554, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.2047, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.1656,
          mining: 0.026567,
          utilities: 0.021294,
          construction: 0.069864,
          info_comms: 0.028226,
          real_estate: 0.049118,
          admin_support: 0.012713,
          public_admin: 0.056498,
          education: 0.055858,
        },
        2025,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.05556,
          mining: 0.159,
          construction: 0.1435,
          info_comms: 0.3338,
          real_estate: 0.02453,
          admin_support: 0.3257,
          public_admin: 0.9558,
          education: 0.8236,
          arts_sport: 0.5164,
          personal_household: 0.1152,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.7778,
            mining: 0.02715,
            utilities: 0.8154,
            construction: 0.0594,
            info_comms: 0.3033,
            admin_support: 0.2159,
            public_admin: 0.006598,
            education: 0.009721,
            arts_sport: 0.1924,
            personal_household: 0.601,
          },
          2020,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                agri: 'A,',
                mining: 'B,',
                utilities: 'D E,',
                construction: 'F,',
                info_comms: 'J,',
                admin_support: 'N,',
                public_admin: 'O,',
                education: 'P,',
                arts_sport: 'R,',
                personal_household: 'S T,',
              },
              ' 2020',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { real_estate: 0.06292 },
          2020,
          {
            at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L, 2020',
          },
        ),
      ),
      estimatedBy(method.kindPayGroup),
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.2313, 2024),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0233, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0129 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5562 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.140177, 2025),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0889, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.15, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: estimatedBy(method.farmStatus),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0242,
        d2: 0.0463,
        d3: 0.0578,
        d4: 0.0686,
        d5: 0.0795,
        d6: 0.0918,
        d7: 0.1061,
        d8: 0.1262,
        d9: 0.1572,
        d10: 0.2423,
      },
      2025,
      {
        at: words('PIP pip endpoint, survey HBS 2025, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.3266, 2025, {
      at: 'PIP pip endpoint, survey HBS 2025, welfare_type=income; gini',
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
    povertyLine: by.households.povertyLine.of(1179, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 9.567 international dollars of 2021 a day',
      note: '9.57 a day in international dollars of 2021. The newest survey is of 2025, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1716, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2025, and the World Bank carries it on to 2025.',
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.8951, 2024),
    electricity: by.households.electricity.of(1, 2024),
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
    murders: by.crime.murders.of(1.399, 2021),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

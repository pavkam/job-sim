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

export const algeria = countryModel({
  name: 'Algeria',
  code: 'DZA',
  region: 'Africa',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(47_435_312, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.299254997, '15_64': 0.6326856945, '65_plus': 0.06805930852 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(76.475, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(41.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.9, 2026, {
      note: 'At the age of 41.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(2.18, 2021),
    beliefs: by.population.beliefs.of({ other: 0.005, muslim: 0.99 }, 2012, {
      at: 'The World Factbook, edition of January 2026, africa/ag, People and Society: Religions',
      note: 'The Factbook lists: Muslim (official; predominantly Sunni) 99%, other (includes Christian, Jewish, Ahmadi Muslim, Shia Muslim, Ibadi Muslim) <1% (2012 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.DZA,
    netMigration: by.population.netMigration.of(-0.00045, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(13_804_227, 2025),
    employed: by.work.employed.of(12_247_876, 2025),
    unemployed: by.work.unemployed.of(0.112745, 2025),
    outForAYear: by.work.outForAYear.of(0.630772, 2017, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:269',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.41529, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.309413, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.37, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00801,
        d2: 0.02193,
        d3: 0.03356,
        d4: 0.04436,
        d5: 0.05502,
        d6: 0.06446,
        d7: 0.07675,
        d8: 0.1057,
        d9: 0.1629,
        d10: 0.4273,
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
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.024294 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 279,150 primary teachers in 2024 and 18,397 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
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
        '1': 308_413,
        '2': 1_499_668,
        '3': 537_155,
        '4': 899_594,
        '5': 3_515_884,
        '7': 2_188_339,
        '8': 945_230,
        '96': 2_353_593,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.fillMedian),
    byIsic: table.jobs.byIsic.DZA,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: estimatedBy(method.benefitLaws),
    benefitMonths: estimatedBy(method.benefitLaws),
    benefitPaidMonths: estimatedBy(method.lastPayment),
    benefitReaches: by.jobLoss.benefitReaches.of(0.131, 2020, {
      note: 'Only a pandemic year (2020) is published, when many countries paid people they normally do not: probably higher than in a normal year',
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    benefitSteps: withRest(
      measured(
        share({ m37: 0 }),
        from.benefitLawDza.at(
          '"Salaire mensuel de référence = (Salaire mensuel moyen des 12 derniers mois + SNMG) / 2"; "1ère période 100 % 2 e période 80 % 3 e période 60 % 4 e période 50 %"; "être de nationalité algérienne et résider en Algérie"; "12 mois minimum et 36 mois maximum"',
          2026,
          'Algerians only, and only after layoffs for economic reasons. Counted on the mean of own pay and the minimum wage, so we set it against average pay (2025, ours) and the minimum wage of 2024. After five years: 12 months',
        ),
        method.benefitLaws,
      ),
      estimatedBy(method.benefitLaws),
    ),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 3, y5: 3, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Algeria, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 13 weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.4788, 2013, {
      at: 'EES_XTMP_SEX_RT_A, survey BA:269, 2013',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.886, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.036, 2015),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.106975, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 9.35% of GDP; over IMF WoRLD revenue G1 2024 (22.99% of GDP): 40.7% of the state income; times the state income of the WEO, 26.31% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.36789496, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0230922818, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.10480977, 2025),
    debt: by.state.debt.imfOutlook.of(0.52081266, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.03462, 2025, {
      note: 'Interest bill 1.8% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(5.7, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.005883, banks: 0.5372, central_bank: 0.4194, funds: 0, others: 0.03754 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, DZA, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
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
    fundTakesIn: measured(
      share({ above_price: 1 }),
      from.dzaFrr.at(
        'Text: "alimenter le fonds lorsque le prix réel du baril dépasse le prix de référence"',
        2025,
        'Above the price that the budget counts on.',
      ),
      method.fundRule,
    ),
    fundGivesOut: measured(
      share({ shortfall: 1 }),
      from.dzaFrr.at(
        'Text: "le mobiliser lorsque les cours retombent"; "affichera un solde symbolique d\'un (1) dinar"',
        2025,
        'The draft budget for 2026 left the fund empty.',
      ),
      method.fundRule,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.00850593,
        consumption: 0.0394037,
        income: 0.0318653,
        profit: 0.0155432,
        property: 0,
        social: 0,
        trade: 0.0116565,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 9.35% of GDP; this kind is ',
          {
            other: '8.0%',
            consumption: '36.8%',
            income: '29.8%',
            profit: '14.5%',
            trade: '10.9%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Algerian dinar',
    bank: {
      rate: measured(
        share(0.025),
        from.cbRateDza.at(
          '"refinancement est fixé à 2,50%"',
          2026,
          'Instruction 02-2026 of 7 January 2026. We found no later one',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Algeria, row "Stabilized arrangement", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Algeria, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Algeria, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Algeria, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.06177, 2026, {
      note: note.inflationThisYear8,
    }),
    mayLeave: measured(
      share({ permit: 1 }),
      from.algeriaRule201404.at(
        '“sont soumis à l’autorisation préalable du Conseil de la monnaie et du Crédit”',
        2014,
        'Article 3, for companies that invest abroad. Article 4 leaves out money that only looks for a return',
      ),
      method.moneyMayLeave,
    ),
    lawfulAim: measured(
      share({ prices: 1 }),
      from.algeriaMission.at(
        '“a pour mission de veiller à la stabilité des prix en tant qu’objectif de la politique monétaire”',
        2026,
        'In the words of the bank. We have not read its law',
      ),
      method.bankLaws,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0175, 2025),
    capital: by.banks.capital.of(0.0911, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1905, 2018),
    badLoans: by.banks.badLoans.of(0.2068078016, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(945_800_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty DZ',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.008195, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.1676, 2024, {
      note: 'Exports of fuel 17.0% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0064, 2024, {
      note: 'Exports of ores and metals 0.1% of GDP, imports 0.7%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0465, 2024, {
      note: 'Exports of food 0.1% of GDP, imports 4.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.000521256, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00608382, 2025),
    sentHome: by.abroad.sentHome.of(0.00589093, 2025),
    sentAway: by.abroad.sentAway.of(0.000431132, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of({ other: 0.0042, EUR: 0.0058, USD: 0.99 }, 2004, {
      note: 'Trade in goods. The newest figure there is, and old. The share of its own money is not reported and sits inside other.',
    }),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.069, EUR: 0.4396, USD: 0.4914 },
      2010,
      {
        note: 'Trade in goods. The newest figure there is, and old. The share of its own money is not reported and sits inside other.',
      },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0082, fuel: 0.8788, metals: 0.0027 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2016, 2017, 2024',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1796, fuel: 0.0228, metals: 0.0199 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2016, 2017, 2024',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 0.2925, direct: 0.009906, loans: 0.0125, reserves: 0.2701 },
      2025,
      {
        at: words(
          'IMF IIP, DZA, A_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,', reserves: 'R,' },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.1642, direct: 0.08828, loans: 0.07589 },
      2025,
      {
        at: words(
          'IMF IIP, DZA, L_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.01039, direct: 0.00155, loans: 0.0002501, reserves: 0.008589 },
      2025,
      {
        at: words(
          'IMF BOP, DZA, CD_T, ',
          { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,', reserves: 'R_F_D4P,' },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of({ all: 0.01765, direct: 0.01704, loans: 0.0006092 }, 2025, {
      at: words(
        'IMF BOP, DZA, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of({ other: 0.8652, EUR: 0.1348, USD: 0 }, 2025),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.ecTradeAgreements.of({ eu_algeria: 2005 }, 2026),
  },

  links: {
    sellsTo: table.links.sellsTo.DZA,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 1_132_000_000 }, 2025, {
        note: 'All pairs come to 2.7 billion dollars, and the total of direct investment abroad in the record by kind to 2.8 billion dollars (2025), a difference of -0.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { CHE: 303_800_000, ESP: 305_000_000, ITA: 999_200_000 },
        2025,
        {
          at: 'IMF DIP, DZA, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: {
            CHE: 'Many companies there only pass the money on to other countries.',
            rest: '',
          },
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(287_031_226_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(881_645_077_500, 2025),
    growth: by.economy.growth.of(0.03815543719, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02979, 2031, {
      note: 'Middle of the last three years of the forecast: 3.1, 3.0, 3.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02886, 2031, {
      note: 'Middle of the last three years of the forecast: 2.7, 2.9, 3.5%',
    }),
    inflation: by.economy.inflation.of(0.01418351514, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0424859, 2031, {
      note: 'Yearly projections: 2026 6.2%, 2027 3.9%, 2028 3.9%, 2029 3.9%, 2030 3.8%, 2031 3.8%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.061772 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.039194 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.038832 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.038576 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.038372 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.03838 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4176092872, 2025),
    investment: by.economy.investment.worldBank.of(0.3939828474, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1828102229, 2025),
    exports: by.economy.exports.worldBank.of(0.1683477516, 2025),
    imports: by.economy.imports.worldBank.of(0.2214416886, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.30511, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.3298, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0442, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.2259, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareImf),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.1395970615057671,
          mining: 0.12170390564356251,
          utilities: 0.012649014189057717,
          construction: 0.13305764464827188,
          public_admin: 0.08927840148572751,
          education: 0.03541468596210481,
          personal_household: 0.007507300187447071,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D',
              construction: 'F',
              public_admin: 'O',
              education: 'P',
              personal_household: 'S and T',
            },
            ' over B.1*g.',
          ),
          note: { utilities: 'Electricity and gas include water and waste.', rest: '' },
        },
      ),
      estimatedBy(method.industryAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.1037,
          mining: 0.04844,
          construction: 0.1718,
          public_admin: 0.9238,
          education: 0.7945,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
            { agri: 'A,', mining: 'B,', construction: 'F,', public_admin: 'O,', education: 'P,' },
            ' 2024',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workForThemselves: estimatedBy(method.fillMedian),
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.08, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0357, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0248 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6949 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0013, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.00190907, 2018, {
      note: note.stockMarketCapShareGdp,
    }),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.101, 2026),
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
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0405,
        d2: 0.0531,
        d3: 0.0636,
        d4: 0.0731,
        d5: 0.0824,
        d6: 0.0923,
        d7: 0.1039,
        d8: 0.119,
        d9: 0.1436,
        d10: 0.2286,
      },
      2011,
      {
        at: words('PIP pip endpoint, survey ENCNVM 2011.17, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2011, 15 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.2762, 2011, {
      at: 'PIP pip endpoint, survey ENCNVM 2011.17, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2011, 15 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0405,
        d2: 0.0531,
        d3: 0.0636,
        d4: 0.0731,
        d5: 0.0824,
        d6: 0.0923,
        d7: 0.1039,
        d8: 0.119,
        d9: 0.1436,
        d10: 0.2286,
      },
      2011,
      {
        at: words(
          'PIP pip endpoint, survey ENCNVM 2011.17, welfare_type=consumption; ',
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
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2011, 15 years old: it may no longer show how income is shared today',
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
    povertyLine: by.households.povertyLine.of(888.6, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 6.457 international dollars of 2021 a day',
      note: '6.46 a day in international dollars of 2021. The newest survey is of 2011, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1621, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2011, and the World Bank carries it on to 2025.',
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.7742, 2024),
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
    murders: by.crime.murders.of(1.161, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

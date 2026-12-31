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

export const belarus = countryModel({
  name: 'Belarus',
  code: 'BLR',
  region: 'Europe and Central Asia',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(9_082_690, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1588882617, '15_64': 0.6582660404, '65_plus': 0.1828456979 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(74.365, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(49.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(28.5, 2026, {
      note: 'At the age of 49.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(15.61, 2021),
    beliefs: by.population.beliefs.of({ other: 0.446, christian: 0.554 }, 2011, {
      at: 'The World Factbook, edition of January 2026, europe/bo, People and Society: Religions',
      note: 'The Factbook lists: Orthodox 48.3%, Catholic 7.1%, other 3.5%, non-believers 41.1% (2011 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.BLR,
    netMigration: by.population.netMigration.of(-0.00083, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(4_823_549, 2025),
    employed: by.work.employed.of(4_701_465, 2025),
    unemployed: by.work.unemployed.of(0.02531, 2025),
    outForAYear: by.work.outForAYear.of(0.309766, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:13362',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 19% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.63736, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.046343, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.471, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02134,
        d2: 0.04064,
        d3: 0.05395,
        d4: 0.06539,
        d5: 0.07639,
        d6: 0.08931,
        d7: 0.1048,
        d8: 0.1244,
        d9: 0.1577,
        d10: 0.2661,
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
    withoutCitizenship: by.work.withoutCitizenship.of(0.0085, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:13362, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.014115 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 22,228 primary teachers in 2024 and 44,133 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 423_502,
        '2': 1_095_214,
        '3': 470_314,
        '4': 149_277,
        '5': 677_203,
        '7': 713_761,
        '8': 652_869,
        '96': 519_326,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.BLR,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.446, 2015, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 2, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Belarus, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 8.67 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 3, y5: 3, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Belarus, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 13 weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.9129, 2022),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.382631, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 36.09% of GDP; over IMF WoRLD revenue G1 2024 (38.98% of GDP): 92.6% of the state income; times the state income of the WEO, 41.33% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.41261876, 2025),
    onWelfare: by.state.onWelfare.of(0.135583, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.000137102, 2024),
    onHealth: by.state.onHealth.of(0.047274251, 2023),
    onPolice: by.state.onPolice.of(0.0112763, 2024),
    onPrisons: by.state.onPrisons.of(0.00184244, 2024),
    balance: by.state.balance.imfOutlook.of(0.00063232, 2025),
    debt: by.state.debt.imfOutlook.of(0.31257656, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.050731, 2025, {
      note: "Interest bill 1.6% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.35% in 2024)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(4, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.0003212, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0286115,
        consumption: 0.138963,
        income: 0.0525779,
        profit: 0.031446,
        property: 0.0120816,
        social: 0.093859,
        trade: 0.0250922,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 36.09% of GDP; this kind is ',
          {
            other: '7.5%',
            consumption: '36.3%',
            income: '13.7%',
            profit: '8.2%',
            property: '3.2%',
            social: '24.5%',
            trade: '6.6%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Belarusian ruble',
    bank: { rate: by.currency.rate.imfMfsIrMonthly.of(0.0925, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Belarus, row "Floating", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Belarus, row "Floating", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Belarus, row "Floating", column "Monetary aggregate target"',
      note: note.managedAgainst3,
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Belarus, row "Floating", column "Monetary aggregate target"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.05091, 2026, {
      note: 'From December to December: 5.2%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0676, 2025),
    capital: by.banks.capital.of(0.1274, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1716, 2020),
    badLoans: by.banks.badLoans.of(0.02228932301, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(2_675_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BY',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.1291, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.3681, 2022),
    fuel: by.abroad.fuel.of(-0.049, 2020, {
      note: 'Exports of fuel 6.0% of GDP, imports 10.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0143, 2021, {
      note: 'Exports of ores and metals 0.7% of GDP, imports 2.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0335, 2021, {
      note: 'Exports of food 9.5% of GDP, imports 6.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00612814, 2021, {
      note: 'Newest year is 2021, when travel had collapsed: not a normal year.',
    }),
    travellersSpend: by.abroad.travellersSpend.of(0.00835408, 2021, {
      note: 'Newest year is 2021, when travel had collapsed: not a normal year.',
    }),
    sentHome: by.abroad.sentHome.of(0.0253639, 2025),
    sentAway: by.abroad.sentAway.of(0.00510501, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.8742, EUR: 0.06268, own: 0.003748, USD: 0.05939 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.6475, EUR: 0.1722, own: 0.008743, USD: 0.1716 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1316, fuel: 0.154, metals: 0.0093 },
      2020,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2018, 2019, 2020',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0988, fuel: 0.2296, metals: 0.028 },
      2020,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2018, 2019, 2020',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.4115,
        bonds: 0.00262,
        derivatives: 0.00000689,
        direct: 0.02774,
        loans: 0.2297,
        reserves: 0.1502,
        shares: 0.001211,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.5826,
        bonds: 0.02798,
        derivatives: 0.00002973,
        direct: 0.2071,
        loans: 0.3469,
        shares: 0.0005304,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01211,
        bonds: 0.0006108,
        direct: 0.004054,
        loans: 0.007365,
        reserves: 0,
        shares: 0.00008418,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.03612, bonds: 0.001589, direct: 0.02268, loans: 0.01177, shares: 0.00008483 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.0925, EUR: 0.03769, USD: 0.8698 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of(
      {
        cis_free_trade: 2012,
        eaeu_iran: 2025,
        eaeu_serbia: 2021,
        eaeu_vietnam: 2016,
        eaeu: 2015,
        ukraine_belarus: 2006,
      },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          {
            cis_free_trade: '762,',
            eaeu_iran: '1316,',
            eaeu_serbia: '1149,',
            eaeu_vietnam: '973,',
            eaeu: '909,',
            ukraine_belarus: '571,',
          },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          cis_free_trade:
            'Treaty on a Free Trade Area between members of the Commonwealth of Independent States (CIS): free trade in goods.',
          eaeu_iran: 'EAEU - Iran: free trade in goods.',
          eaeu_serbia: 'EAEU - Serbia: free trade in goods.',
          eaeu_vietnam: 'EAEU - Viet Nam: free trade in goods.',
          eaeu: 'Eurasian Economic Union (EAEU): a customs union.',
          ukraine_belarus: 'Ukraine - Belarus: free trade in goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.BLR,
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 14_470_000 }, 2025),
      by.links.holdsBondsOf.imfHoldingsMeasured.of({ RUS: 276_500_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), BLR on RUS, debt securities, all issuers, end of 2025',
        note: 'Bonds of the state, banks and companies of RUS held by residents of BLR as portfolio (stakes under 10%), end of 2025.',
      }),
    ),
    holdsSharesOf: by.links.holdsSharesOf.imfHoldings.of({ other: 90_550_000 }, 2025, {
      at: 'Sum of 226 smaller pairs of the same source',
      note: 'All partners each below 0.1% of the GDP of BLR, 226 of them, added up.',
    }),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 262_600_000 }, 2025, {
        note: 'All pairs come to 2.7 billion dollars, and the total of direct investment abroad in the record by kind to 2.6 billion dollars (2025), a difference of 0.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ RUS: 2_400_000_000 }, 2025, {
        at: 'IMF DIP, BLR, reported, OTWD_D_NETAL_FALL_ALL, counterpart RUS, 2025',
        note: '',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(93_397_215_860, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(315_429_062_500, 2025),
    growth: by.economy.growth.of(0.013, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.00774, 2031, {
      note: 'Middle of the last three years of the forecast: 0.9, 0.8, 0.8%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.05954, 2031, {
      note: 'Middle of the last three years of the forecast: 7.0, 6.0, 5.6%',
    }),
    inflation: by.economy.inflation.of(0.0659877946, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0504746, 2031, {
      note: 'Yearly projections: 2026 5.1%, 2027 5.1%, 2028 5.1%, 2029 5.0%, 2030 5.0%, 2031 4.9%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.050913 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.051409 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.051088 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.050236 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.04985 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.049352 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5557689383, 2025),
    investment: by.economy.investment.worldBank.of(0.2508219014, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.18899615, 2025),
    exports: by.economy.exports.worldBank.of(0.5508057843, 2025),
    imports: by.economy.imports.worldBank.of(0.5702704739, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.54564, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.4354, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0435, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0186, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.664, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.068993,
          mining: 0.006246,
          utilities: 0.039009,
          construction: 0.065509,
          info_comms: 0.04683,
          real_estate: 0.063289,
          admin_support: 0.017271,
          public_admin: 0.04055,
          education: 0.045518,
        },
        2025,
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
            ' over B.1*g, 2025',
          ),
        },
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.4682,
          mining: 0.3443,
          construction: 0.545,
          info_comms: 0.7436,
          real_estate: 0.1008,
          admin_support: 0.5267,
          public_admin: 0.8721,
          education: 0.8792,
          arts_sport: 0.5872,
          personal_household: 0.5333,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: table.industries.workForThemselves.BLR,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.BLR,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.3057, 2020),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1095, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0769, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.035 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4544 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0032, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.0593022, 2025),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.309, 2026),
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
    workers: by.farms.workers.of({ alone: 0.004216, employees: 0.9958 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:13362, ECO_AGGREGATE_AGR, 2025',
      note: 'Employers are not told apart and stand among those on their own. 3% had no clear status and are spread like the rest',
    }),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0445,
        d2: 0.0585,
        d3: 0.0685,
        d4: 0.0767,
        d5: 0.0849,
        d6: 0.0947,
        d7: 0.1053,
        d8: 0.1193,
        d9: 0.1403,
        d10: 0.2072,
      },
      2020,
      {
        at: words('PIP pip endpoint, survey HHS 2020, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.2438, 2020, {
      at: 'PIP pip endpoint, survey HHS 2020, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0445,
        d2: 0.0585,
        d3: 0.0685,
        d4: 0.0767,
        d5: 0.0849,
        d6: 0.0947,
        d7: 0.1053,
        d8: 0.1193,
        d9: 0.1403,
        d10: 0.2072,
      },
      2020,
      {
        at: words(
          'PIP pip endpoint, survey HHS 2020, welfare_type=consumption; ',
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
    savingsLast: estimatedBy(method.gapMedianPeers),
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
    povertyLine: by.households.povertyLine.of(1511, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 12.598 international dollars of 2021 a day',
      note: '12.60 a day in international dollars of 2021. The newest survey is of 2020, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.0739, 2025, {
      note: note.belowPovertyLine5,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9553, 2025),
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
    murders: by.crime.murders.of(2.385, 2019),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

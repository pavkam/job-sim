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

export const sierraLeone = countryModel({
  name: 'Sierra Leone',
  code: 'SLE',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(8_819_794, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3765072064, '15_64': 0.5906563124, '65_plus': 0.03283648121 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(61.964, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.5, 2026, {
      note: note.yearsLeftAtMiddleAge2,
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(6.14, 2021),
    beliefs: by.population.beliefs.of({ christian: 0.229, muslim: 0.771 }, 2019, {
      at: 'The World Factbook, edition of January 2026, africa/sl, People and Society: Religions',
      note: 'The Factbook lists: Muslim 77.1%, Christian 22.9% (2019 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.SLE,
    netMigration: by.population.netMigration.of(-0.00024, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(3_606_486, 2025),
    employed: by.work.employed.of(3_550_216, 2025),
    unemployed: by.work.unemployed.of(0.015602, 2025),
    outForAYear: by.work.outForAYear.of(0.630564, 2014, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1629',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 10% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.65583, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.043166, 2018, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BX:15953',
    }),
    selfEmployed: by.work.selfEmployed.of(0.870343, 2025),
    informal: by.work.informal.of(0.9447, 2018, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BX:15953',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.87683, 2018, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BX:15953',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.298, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.3789, 2018, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:15953',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00296,
        d2: 0.00678,
        d3: 0.01149,
        d4: 0.01636,
        d5: 0.02417,
        d6: 0.0321,
        d7: 0.04287,
        d8: 0.0717,
        d9: 0.1405,
        d10: 0.6511,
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
    bornAbroad: by.work.bornAbroad.of(0.0111, 2015, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2015, survey AA:16118, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000312 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.014687 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 46,575 primary teachers in 2024 and 5,566 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.SLE, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 30_272,
        '2': 150_527,
        '3': 26_176,
        '4': 17_143,
        '5': 771_999,
        '7': 201_537,
        '8': 123_582,
        '96': 2_228_979,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '2': 0.294, '3': 0.3948, '5': 0.5342, '7': 0.8848, '8': 0.7473, '9': 0.8444 },
      2018,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, SLE, BX:15953, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.SLE,
    byIsic: table.jobs.byIsic.SLE,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, { note: note.benefitCoverage3 }),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 3, y5: 3, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Sierra Leone, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 13 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1.938, y5: 10.846, y10: 30.462 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Sierra Leone, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 8.4',
          y5: '5 years of tenure: 47',
          y10: '10 years of tenure: 132',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.2317, 2014, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1629, 2014: 28.837 with an end date, 95.634 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.07, 2019),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.0732448, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 7.31% of GDP; over IMF WoRLD revenue G1 2024 (12.78% of GDP): 57.2% of the state income; times the state income of the WEO, 12.80% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.16964273, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0078892416, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.04163131, 2025),
    debt: by.state.debt.imfOutlook.of(0.51355963, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.08968, 2025, {
      note: 'Interest bill 4.6% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    assetsAbroad: by.state.assetsAbroad.of(0, 2024),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.10191, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.0275623,
        income: 0.0212391,
        profit: 0.015228,
        property: 0,
        social: 0,
        trade: 0.00921537,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 7.31% of GDP; this kind is ',
          { consumption: '37.6%', income: '29.0%', profit: '20.8%', trade: '12.6%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Sierra Leonean leone',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.1675, 2026, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2026-M04',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Sierra Leone, row "Stabilized arrangement", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Sierra Leone, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Sierra Leone, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Sierra Leone, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.13808, 2026, {
      note: 'From December to December: 19.0%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0704, 2025),
    capital: estimatedBy(method.banksFill),
    capitalForRisk: by.banks.capitalForRisk.of(0.3398, 2015),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(105_900_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SL',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.02376, 2023),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0023, 2018, {
      note: 'Exports of fuel 0.0% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.015, 2018, {
      note: 'Exports of ores and metals 1.7% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0288, 2018, {
      note: 'Exports of food 4.0% of GDP, imports 6.8%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00378101, 2024),
    travellersSpend: by.abroad.travellersSpend.of(0.00319297, 2024),
    sentHome: by.abroad.sentHome.of(0.0460221, 2024),
    sentAway: by.abroad.sentAway.of(0.001389, 2024),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.5781, EUR: 0.004932, own: 0, USD: 0.4169 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.06017, EUR: 0.0206, own: 0, USD: 0.9192 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.4747, fuel: 0.0005, metals: 0.0741 },
      2018,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2015, 2017, 2018',
        ),
        note: 'Old: the country has not reported its trade since 2018.',
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.2595, fuel: 0.0204, metals: 0.0094 },
      2018,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2016, 2017, 2018',
        ),
        note: note.worldPriceShareImports2,
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.1495,
        bonds: 0.001719,
        derivatives: 0,
        direct: 0,
        loans: 0.08519,
        reserves: 0.06226,
        shares: 0.000356,
      },
      2024,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.7218, bonds: 0, derivatives: 0, direct: 0.3711, loans: 0.3507, shares: 0 },
      2024,
    ),
    earns: by.abroad.earns.of(
      { all: 2.396e-7, bonds: 0, direct: 0, loans: 1.33e-7, reserves: 1.065e-7, shares: 0 },
      2024,
    ),
    pays: by.abroad.pays.of(
      { all: 0.006975, bonds: 0, direct: 0.005427, loans: 0.001548, shares: 0 },
      2024,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.2853, EUR: 0.04957, USD: 0.6651 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of({ afcfta: 2019, ecowas: 1995 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { afcfta: '1086,', ecowas: '36,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: {
        afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
        ecowas: 'Economic Community of West African States (ECOWAS): a customs union.',
      },
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.SLE,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 19_770_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart SLE, sum of 68 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { GRC: 12_210_000, MUS: 62_000_000, NGA: 17_910_000 },
        2025,
        {
          note: words('SLE does not report, so this is what ', {
            GRC: 'GRC reports.',
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
            NGA: 'NGA reports.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ MLI: -21640000 }, 2024, {
        at: 'IMF DIP, MLI, reported, INWD_D_NETLA_FALL_ALL, counterpart SLE, 2024',
        note: 'SLE does not report, so this is what MLI reports. Below zero: the companies there lent more to their owners than the stake is worth.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(7_464_157_904, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(32_782_240_320, 2025),
    growth: by.economy.growth.of(0.04608650776, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.04594, 2031, {
      note: 'Middle of the last three years of the forecast: 4.6, 4.6, 4.6%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.07323, 2031, {
      note: 'Middle of the last three years of the forecast: 7.2, 7.3, 7.5%',
    }),
    inflation: by.economy.inflation.of(0.07487501666, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.104977, 2031, {
      note: 'Yearly projections: 2026 13.8%, 2027 13.0%, 2028 9.3%, 2029 9.0%, 2030 9.0%, 2031 9.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.13808 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.13015 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.092776 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.09 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.09 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.09 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7816962988, 2025),
    investment: by.economy.investment.worldBank.of(0.2319727922, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.05947036292, 2025),
    exports: by.economy.exports.worldBank.of(0.2089106456, 2025),
    imports: by.economy.imports.worldBank.of(0.2820501013, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.36842, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(1.4575, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0591, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0904, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.32113,
          mining: 0.090287,
          utilities: 0.0067238,
          construction: 0.075056,
          info_comms: 0.021478,
          real_estate: 0.022108,
          public_admin: 0.028532,
          education: 0.011669,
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
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.SLE,
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.2144, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0121, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0077 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6316 of GDP)',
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
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.5596, employees: 0.008827, employers: 0.03782, helping: 0.3938 },
      2018,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BX:15953, ECO_AGGREGATE_AGR, 2018' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.436, 2018),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0335,
        d2: 0.0455,
        d3: 0.0542,
        d4: 0.0625,
        d5: 0.0711,
        d6: 0.0816,
        d7: 0.0953,
        d8: 0.1145,
        d9: 0.1479,
        d10: 0.2939,
      },
      2018,
      {
        at: words('PIP pip endpoint, survey SLIHS 2018, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3569, 2018, {
      at: 'PIP pip endpoint, survey SLIHS 2018, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0335,
        d2: 0.0455,
        d3: 0.0542,
        d4: 0.0625,
        d5: 0.0711,
        d6: 0.0816,
        d7: 0.0953,
        d8: 0.1145,
        d9: 0.1479,
        d10: 0.2939,
      },
      2018,
      {
        at: words(
          'PIP pip endpoint, survey SLIHS 2018, welfare_type=consumption; ',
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
    mortgages: estimatedBy(method.householdSplit),
    otherDebt: estimatedBy(method.householdSplit),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: estimatedBy(method.povertyLineGdp),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3828, 2025, {
      note: note.belowPovertyLine3,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.01548,
        couple_children: 0.2201,
        couple: 0.01378,
        parent_alone: 0.02336,
        wider: 0.7273,
      },
      2018,
      {
        at: words(
          'GED_TWAP_HHT_NB, BX:15953, ',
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
          alone: 0.9081,
          couple_children: 0.9415,
          couple: 0.8603,
          parent_alone: 0.9301,
          wider: 0.8038,
        },
        women: {
          alone: 0.7025,
          couple_children: 0.8083,
          couple: 0.5898,
          parent_alone: 0.8781,
          wider: 0.776,
        },
      },
      2018,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BX:15953, ',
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
    online: by.households.online.of(0.251, 2024),
    electricity: by.households.electricity.of(0.392, 2024),
  },

  homes: {
    tenure: estimatedBy(method.tenantsFilled),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(2.224, 2020),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

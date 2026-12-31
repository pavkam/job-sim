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

export const mozambique = countryModel({
  name: 'Mozambique',
  code: 'MOZ',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(35_631_653, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4416852623, '15_64': 0.5309759275, '65_plus': 0.02733881024 },
      2025,
    ),
    births: by.population.births.of(0.037028, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.02, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0398, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0473, 2024),
    yearsOfLife: by.population.yearsOfLife.of(63.797, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(32.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.1, 2026, {
      note: 'At the age of 32.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(10.61, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.218, christian: 0.457, muslim: 0.191, unaffiliated: 0.135 },
      2017,
      {
        at: 'The World Factbook, edition of January 2026, africa/mz, People and Society: Religions',
        note: 'The Factbook lists: Catholic 27.3%, Islam 19.1%, Pentecostal 16.7%, Saio/Zione 16.3%, no religion 13.5%, other 4.3%, Anglican 1.7%, unknown 1.2% (2017 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.MOZ,
    netMigration: by.population.netMigration.of(-0.00125, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(15_719_002, 2025),
    employed: by.work.employed.of(14_655_514, 2025),
    unemployed: by.work.unemployed.of(0.067656, 2025),
    outForAYear: by.work.outForAYear.of(0.288702, 2022, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BB:8363',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 44% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.79015, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.045643, 2022, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:8363',
    }),
    selfEmployed: by.work.selfEmployed.of(0.850452, 2025),
    informal: by.work.informal.of(0.95511, 2015, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:8363',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.8614, 2015, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:8363',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.257, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.5526, 2022, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:8363',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00201,
        d2: 0.00389,
        d3: 0.00753,
        d4: 0.01222,
        d5: 0.02049,
        d6: 0.03104,
        d7: 0.04631,
        d8: 0.0776,
        d9: 0.1508,
        d10: 0.6481,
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
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: estimatedBy(
      method.occupationSplitOwn,
      method.detailPublishedLowered,
      method.detailPublishedNurses,
      method.detailSplitUs,
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.MOZ, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 51_813,
        '2': 405_902,
        '3': 219_120,
        '4': 67_078,
        '5': 1_598_365,
        '7': 638_318,
        '8': 365_335,
        '96': 11_309_584,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.8858,
        '1': 0.6575,
        '2': 0.8645,
        '3': 0.676,
        '4': 0.6227,
        '5': 0.6566,
        '6': 0.724,
        '7': 0.663,
        '8': 0.6184,
        '9': 0.8139,
      },
      2015,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, MOZ, BB:8363, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.MOZ,
    byIsic: table.jobs.byIsic.MOZ,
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
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Mozambique, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.29 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.5, y5: 7.5, y10: 15 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Mozambique, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.17',
          y5: '5 years of tenure: 32.5',
          y10: '10 years of tenure: 65',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.1345, 2022, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BB:8363, 2022: 234.257 with an end date, 1507.476 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.423, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.164, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.197389, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 20.76% of GDP; over IMF WoRLD revenue G1 2024 (27.07% of GDP): 76.7% of the state income; times the state income of the WEO, 25.74% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.30862916, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.02249192, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlookModelled.of(-0.05118897, 2025),
    debt: by.state.debt.imfOutlookModelled.of(0.90293727, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.05142, 2025, {
      note: "Interest bill 4.6% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (4.00% in 2025)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00191202,
        consumption: 0.0750115,
        income: 0.0410419,
        profit: 0.0608313,
        property: 0.00261617,
        social: 0.00121329,
        trade: 0.0147628,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 20.76% of GDP; this kind is ',
          {
            other: '1.0%',
            consumption: '38.0%',
            income: '20.8%',
            profit: '30.8%',
            property: '1.3%',
            social: '0.6%',
            trade: '7.5%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Mozambican metical',
    bank: {
      rate: measured(
        share(0.0925),
        from.cbRateMoz.at('"MIMO POLICY RATE UNCHANGED AT 9.25%"', 2026, 'MIMO rate'),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Mozambique, row "Stabilized arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Mozambique, row "Stabilized arrangement", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Mozambique, row "Stabilized arrangement", column "Other"',
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Mozambique, row "Stabilized arrangement", column "Other"',
      note: note.policySteers,
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.05617, 2026, {
      note: 'From December to December: 8.0%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0577, 2025),
    capital: by.banks.capital.of(0.1288, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.171, 2015),
    badLoans: by.banks.badLoans.of(0.07471333655, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(2_902_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty MZ',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.04034,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.0939, 2025, {
      note: 'Exports of fuel 18.0% of GDP, imports 8.6%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.073, 2025, {
      note: 'Exports of ores and metals 9.1% of GDP, imports 1.8%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.048, 2025, {
      note: 'Exports of food 4.1% of GDP, imports 8.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0114268, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00911717, 2025),
    sentHome: by.abroad.sentHome.of(0.0112737, 2025),
    sentAway: by.abroad.sentAway.of(0.0111438, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.016, EUR: 0.008, own: 0.001, USD: 0.975 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.16, EUR: 0.059, own: 0.002, USD: 0.779 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1034, fuel: 0.4973, metals: 0.2155 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1733, fuel: 0.1874, metals: 0.022 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.07,
        bonds: 0.001146,
        derivatives: 0,
        direct: 0.0016,
        loans: 0.8895,
        reserves: 0.1773,
        shares: 0.0005072,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 4.175,
        bonds: 0.03288,
        derivatives: 0.001074,
        direct: 2.82,
        loans: 1.32,
        shares: 0.0001833,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.01071, bonds: 0.002453, direct: 0.001218, loans: 0.007044, reserves: 0, shares: 0 },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.106, bonds: 0, direct: 0.08301, loans: 0.02295, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.2781, EUR: 0.0861, USD: 0.6358 },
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
      by.abroad.agreements.wtoRta.of(
        { afcfta: 2019, gstp: 1989, mozambique_indonesia: 2022, sadc: 2000 },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            { afcfta: '1086,', gstp: '146,', mozambique_indonesia: '1151,', sadc: '45,' },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
            gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
            mozambique_indonesia: 'Mozambique - Indonesia: free trade in goods.',
            sadc: 'Southern African Development Community (SADC): free trade in goods.',
          },
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_sadc: 2018 }, 2026, {
        note: note.inTradeAgreement89,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_sacu_and_mozambique: 2021 }, 2026, {
        note: note.inTradeAgreement128,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.MOZ,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 31_890_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart MOZ, sum of 68 small pairs',
        note: 'All pairs come to 1.2 billion dollars, and the total of direct investment abroad in the record by kind to 0 billion dollars (2025), a difference of 1.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          FRA: -43230000,
          ITA: -28950000,
          MUS: 109_000_000,
          NLD: -265600000,
          PRT: 115_700_000,
          ZAF: 1_248_000_000,
        },
        2025,
        {
          note: words('MOZ does not report, so this is what ', {
            FRA: 'FRA reports. Below zero: the companies there lent more to their owners than the stake is worth.',
            ITA: 'ITA reports. Below zero: the companies there lent more to their owners than the stake is worth.',
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
            NLD: 'NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
            PRT: 'PRT reports.',
            ZAF: 'ZAF reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(23_538_139_600, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(60_713_113_450, 2025),
    growth: by.economy.growth.of(-0.001686849898, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.09812, 2031, {
      note: 'Middle of the last three years of the forecast: 3.1, 9.8, 13.1%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.053, 2031, {
      note: 'Middle of the last three years of the forecast: 5.4, 5.3, 5.1%',
    }),
    inflation: by.economy.inflation.of(0.04368469501, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0543439, 2031, {
      note: 'Yearly projections: 2026 5.6%, 2027 6.8%, 2028 5.3%, 2029 5.0%, 2030 5.0%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.056175 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.0675 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.0525 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.05 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.05 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.05 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.739254, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 110.2% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.228431, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 110.2% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.184032, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 110.2% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.411404, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 110.2% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.461056, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 110.2% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.61837, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.0946, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.05, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1491, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.25838,
          mining: 0.1287,
          utilities: 0.017776,
          construction: 0.0077298,
          info_comms: 0.025535,
          real_estate: 0.017113,
          admin_support: 0.003105,
          public_admin: 0.081425,
          education: 0.049044,
        },
        2025,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.04817,
          mining: 0.1062,
          construction: 0.2644,
          info_comms: 0.2932,
          real_estate: 0.07628,
          admin_support: 0.1463,
          public_admin: 0.8917,
          education: 0.8717,
          arts_sport: 0.1254,
          personal_household: 1.307,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.MOZ,
      estimatedBy(method.kindPayGroup),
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
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1753, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.042, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.016 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.3816 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0011, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.172, 2026),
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
      { alone: 0.8082, employees: 0.01158, employers: 0.002863, helping: 0.1774 },
      2022,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BB:8363, ECO_AGGREGATE_AGR, 2022' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0173,
        d2: 0.0293,
        d3: 0.0385,
        d4: 0.0475,
        d5: 0.057,
        d6: 0.0679,
        d7: 0.0828,
        d8: 0.105,
        d9: 0.1467,
        d10: 0.4081,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey IOF 2022.08, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.4956, 2022, {
      at: 'PIP pip endpoint, survey IOF 2022.08, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0173,
        d2: 0.0293,
        d3: 0.0385,
        d4: 0.0475,
        d5: 0.057,
        d6: 0.0679,
        d7: 0.0828,
        d8: 0.105,
        d9: 0.1467,
        d10: 0.4081,
      },
      2022,
      {
        at: words(
          'PIP pip endpoint, survey IOF 2022.08, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(514.8, 2025),
    belowPovertyLine: by.households.belowPovertyLine.of(0.8117, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02992,
        couple_children: 0.5239,
        couple: 0.04229,
        parent_alone: 0.06872,
        wider: 0.3352,
      },
      2022,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:8363, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2022',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8648,
          couple_children: 0.9083,
          couple: 0.9224,
          parent_alone: 0.8337,
          wider: 0.8126,
        },
        women: {
          alone: 0.8682,
          couple_children: 0.8233,
          couple: 0.8122,
          parent_alone: 0.8998,
          wider: 0.7729,
        },
      },
      2022,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:8363, ',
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
          ' 2022',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.2053, 2024),
    electricity: by.households.electricity.of(0.369, 2024),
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
    murders: by.crime.murders.of(3.59, 2011),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

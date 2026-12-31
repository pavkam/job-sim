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

export const kyrgyzstan = countryModel({
  name: 'Kyrgyzstan',
  code: 'KGZ',
  region: 'Europe and Central Asia',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(7_343_064, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3190821099, '15_64': 0.621262175, '65_plus': 0.05965571513 },
      2025,
    ),
    births: by.population.births.of(0.0194, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.056, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.013, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0165, 2024),
    yearsOfLife: by.population.yearsOfLife.of(72.4, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(39, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.5, 2026, {
      note: 'At the age of 39.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(6.8, 2021),
    beliefs: by.population.beliefs.of({ other: 0.03, christian: 0.07, muslim: 0.9 }, 2017, {
      at: 'The World Factbook, edition of January 2026, central-asia/kg, People and Society: Religions',
      note: "The Factbook lists: Muslim 90% (majority Sunni), Christian 7% (Russian Orthodox 3%), other 3% (includes Jewish, Buddhist, Baha'i) (2017 est.). We add up the groups it names into seven.",
    }),
    cameFrom: table.population.cameFrom.KGZ,
    netMigration: by.population.netMigration.of(0.00267, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(2_877_811, 2025),
    employed: by.work.employed.of(2_777_678, 2025),
    unemployed: by.work.unemployed.of(0.034795, 2025),
    outForAYear: by.work.outForAYear.of(0.239208, 2023, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:496',
      note: note.longTermUnemployedShare9,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.57935, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.193384, 2023, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:496',
    }),
    selfEmployed: by.work.selfEmployed.of(0.30388, 2025),
    informal: by.work.informal.of(0.57548, 2023, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:496',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.55842, 2023, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:496',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.426, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01863,
        d2: 0.032,
        d3: 0.04138,
        d4: 0.05035,
        d5: 0.0609,
        d6: 0.07629,
        d7: 0.09631,
        d8: 0.1185,
        d9: 0.1607,
        d10: 0.345,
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
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: withRest(
      by.work.workplaces.iloWorkplaceSize.of({ large: 0.07116 }, 2023, {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:496, making, building, mines and power, and market services, 2023',
        note: note.peopleByWorkplaceSize4,
      }),
      estimatedBy(method.workplaceSizeSplit),
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.004008 }, 2023),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.KGZ, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 67_671,
        '2': 358_169,
        '3': 168_712,
        '4': 58_622,
        '5': 569_434,
        '7': 509_171,
        '8': 331_204,
        '96': 714_693,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.3676,
        '2': 0.1372,
        '3': 0.2753,
        '4': 0.3415,
        '5': 0.6894,
        '6': 0.9673,
        '7': 0.8766,
        '8': 0.6696,
        '9': 0.8157,
      },
      2023,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, KGZ, BA:496, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.KGZ,
    byIsic: table.jobs.byIsic.KGZ,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.027, 2019, {
      note: 'ILO also has 2021 (0.3%), a pandemic year, not used',
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Kyrgyz Republic, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.33 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 3, y5: 3, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Kyrgyz Republic, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 13 weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.2, 2023, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:496, 2023: 164.111 with an end date, 656.498 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.236315, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 21.85% of GDP; over IMF WoRLD revenue G1 2024 (35.58% of GDP): 61.4% of the state income; times the state income of the WEO, 38.47% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.35852146, 2025),
    onWelfare: by.state.onWelfare.of(0.0807939, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00181122, 2024),
    onHealth: by.state.onHealth.of(0.0240183544, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(0.02617373, 2025),
    debt: by.state.debt.imfOutlook.of(0.39447609, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.51646, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.027964, 2025, {
      note: "Interest bill 1.1% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (2.28% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, KGZ: "The Kyrgyz Republic has no official sovereign wealth fund."',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.5165, banks: 0.1795, central_bank: 0.02642, funds: 0, others: 0.2777 },
      2025,
      {
        note: {
          abroad: 'The record public_debt_held_abroad, 2026.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.52161, own: 0.47839 },
      2026,
      {
        at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.CG.CD and DP.DOD.DECF.CR.CG.CD, 2026Q2',
        note: words(
          '',
          { other: 'All foreign money together: the source does not split it. Debt', own: 'Debt' },
          ' of the central government only.',
        ),
      },
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.014668,
        consumption: 0.145327,
        income: 0.0205662,
        profit: 0.0247579,
        property: 0.00231372,
        social: 0,
        trade: 0.0286823,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 21.85% of GDP; this kind is ',
          {
            other: '6.2%',
            consumption: '61.5%',
            income: '8.7%',
            profit: '10.5%',
            property: '1.0%',
            social: '0.0%',
            trade: '12.1%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Kyrgyz som',
    bank: {
      rate: measured(
        share(0.12),
        from.cbRateKgz.at(
          '"Policy rate next decision will be made on January 25, 2027 12.00%"',
          2026,
          'Policy rate',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Kyrgyz Rep, row "Crawl-like arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Kyrgyz Rep, row "Crawl-like arrangement", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Kyrgyz Rep, row "Crawl-like arrangement", column "Other"',
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Kyrgyz Rep, row "Crawl-like arrangement", column "Other"',
      note: note.policySteers,
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.12662, 2026, {
      note: 'From December to December: 15.0%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0167, 2024),
    capital: by.banks.capital.of(0.1436, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.224, 2015),
    badLoans: by.banks.badLoans.of(0.1005776914, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_659_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty KG',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.1023, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0492, 2025, {
      note: 'Exports of fuel 1.2% of GDP, imports 6.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0187, 2025, {
      note: 'Exports of ores and metals 2.3% of GDP, imports 0.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0573, 2025, {
      note: 'Exports of food 1.5% of GDP, imports 7.2%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0524233, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0263076, 2025),
    sentHome: by.abroad.sentHome.of(0.166449, 2025),
    sentAway: by.abroad.sentAway.of(0.0172113, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.649, EUR: 0.05565, own: 0, USD: 0.2954 },
      2023,
      { note: note.exportsBilledIn6 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.2588, EUR: 0.08874, own: 0, USD: 0.6525 },
      2023,
      { note: 'Trade in goods. The Chinese yuan has 7%, inside other.' },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0614, fuel: 0.041, metals: 0.0668 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0874, fuel: 0.0816, metals: 0.0057 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.6315,
        bonds: 0.006854,
        derivatives: 0,
        direct: 0.01579,
        loans: 0.2367,
        reserves: 0.3722,
      },
      2025,
      {
        at: words(
          'IMF IIP, KGZ, A_P, ',
          {
            all: 'IIP,',
            bonds: 'P_F3_MV,',
            derivatives: 'F_F7_T,',
            direct: 'D,',
            loans: 'O,',
            reserves: 'R,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.8956, bonds: 0.03108, derivatives: 0, direct: 0.2783, loans: 0.5862 },
      2025,
      {
        at: words(
          'IMF IIP, KGZ, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', derivatives: 'F_F7_T,', direct: 'D,', loans: 'O,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.005934, bonds: 0, direct: 0, loans: 0.005934, shares: 0 },
      2025,
      {
        at: words(
          'IMF BOP, KGZ, CD_T, ',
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
      { all: 0.009619, bonds: 0, direct: 0.002305, loans: 0.007314, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1813, EUR: 0.04796, USD: 0.7708 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 3% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of(
      {
        cis_free_trade: 2013,
        eaeu_iran: 2025,
        eaeu_serbia: 2021,
        eaeu_vietnam: 2016,
        eaeu: 2015,
        kyrgyzstan_armenia: 1995,
        kyrgyzstan_azerbaijan: 2006,
        kyrgyzstan_kazakhstan: 1995,
        kyrgyzstan_moldova: 1996,
        kyrgyzstan_ukraine: 1998,
        kyrgyzstan_uzbekistan: 1998,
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
            kyrgyzstan_armenia: '90,',
            kyrgyzstan_azerbaijan: '1072,',
            kyrgyzstan_kazakhstan: '100,',
            kyrgyzstan_moldova: '102,',
            kyrgyzstan_ukraine: '104,',
            kyrgyzstan_uzbekistan: '105,',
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
          kyrgyzstan_armenia: 'Kyrgyz Republic - Armenia: free trade in goods.',
          kyrgyzstan_azerbaijan: 'Kyrgyz Republic - Azerbaijan: free trade in goods.',
          kyrgyzstan_kazakhstan: 'Kyrgyz Republic - Kazakhstan: free trade in goods.',
          kyrgyzstan_moldova: 'Kyrgyz Republic - Moldova, Republic of: free trade in goods.',
          kyrgyzstan_ukraine: 'Kyrgyz Republic - Ukraine: free trade in goods.',
          kyrgyzstan_uzbekistan: 'Kyrgyz Republic - Uzbekistan: free trade in goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.KGZ,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 27_270_000 }, 2025, {
        note: 'All pairs come to 0.1 billion dollars, and the total of direct investment abroad in the record by kind to 0.4 billion dollars (2025), a difference of -0.3 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ CHN: 45_730_000 }, 2025, {
        at: 'IMF DIP, KGZ, reported, OTWD_D_NETAL_FALL_ALL, counterpart CHN, 2025',
        note: '',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(22_623_752_100, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(67_699_484_560, 2025),
    growth: by.economy.growth.of(0.1109602033, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.05481, 2031, {
      note: 'Middle of the last three years of the forecast: 6.5, 5.5, 5.3%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.07892, 2031, {
      note: 'Middle of the last three years of the forecast: 9.9, 7.9, 6.8%',
    }),
    inflation: by.economy.inflation.of(0.08214960134, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.105277, 2031, {
      note: 'Yearly projections: 2026 12.7%, 2027 14.3%, 2028 11.9%, 2029 9.9%, 2030 7.9%, 2031 6.8%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.12662 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.14302 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.11858 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.098708 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.078922 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.067717 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.9333576167, 2025),
    investment: by.economy.investment.worldBank.of(0.2575550142, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1221274512, 2025),
    exports: by.economy.exports.worldBank.of(0.268114573, 2025),
    imports: by.economy.imports.worldBank.of(0.6559599034, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.32396, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.3566, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0373, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1151, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.079994,
          mining: 0.021448,
          utilities: 0.019267,
          construction: 0.086881,
          info_comms: 0.022509,
          real_estate: 0.041686,
          admin_support: 0.0042278,
          public_admin: 0.050239,
          education: 0.042586,
        },
        2025,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.02612,
          mining: 0.3139,
          construction: 0.1142,
          info_comms: 0.4036,
          real_estate: 0.06593,
          admin_support: 0.4732,
          public_admin: 0.7822,
          education: 0.8975,
          arts_sport: 0.7442,
          personal_household: 0.2586,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.KGZ,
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1978, 2024),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0297, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0201 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.676 of GDP)',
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
    profitTax: estimatedBy(method.fillMedian),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3405, employees: 0.1962, employers: 0.08622, helping: 0.3771 },
      2023,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:496, ECO_AGGREGATE_AGR, 2023' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0418,
        d2: 0.0546,
        d3: 0.0638,
        d4: 0.072,
        d5: 0.0808,
        d6: 0.0908,
        d7: 0.1035,
        d8: 0.1196,
        d9: 0.1442,
        d10: 0.2289,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey KIHS 2024, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.2755, 2024, {
      at: 'PIP pip endpoint, survey KIHS 2024, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0418,
        d2: 0.0546,
        d3: 0.0638,
        d4: 0.072,
        d5: 0.0808,
        d6: 0.0908,
        d7: 0.1035,
        d8: 0.1196,
        d9: 0.1442,
        d10: 0.2289,
      },
      2024,
      {
        at: words(
          'PIP pip endpoint, survey KIHS 2024, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(709.1, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.866 international dollars of 2021 a day',
      note: '4.87 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1867, 2025, {
      note: note.belowPovertyLine9,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9203, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0387 }, 2009),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.747, 2020),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

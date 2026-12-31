import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, share, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { dollar } from '../money/dollar';

export const qatar = countryModel({
  name: 'Qatar',
  code: 'QAT',
  region: 'Arab States',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(2_873_401, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1500029606, '15_64': 0.832988889, '65_plus': 0.01700815032 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(82.522, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(37.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(46.8, 2026, {
      note: 'At the age of 37.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.7, 2021),
    beliefs: by.population.beliefs.of(
      {
        other: 0.0055,
        buddhist: 0.038,
        christian: 0.137,
        hindu: 0.159,
        jewish: 0.0005,
        muslim: 0.652,
        unaffiliated: 0.005,
      },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, middle-east/qa, People and Society: Religions',
        note: 'The Factbook lists: Muslim 65.2%, Christian 13.7%, Hindu 15.9%, Buddhist 3.8%, folk religion <0.1%, Jewish <0.1%, other <1%, unaffiliated <1% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.QAT,
    netMigration: by.population.netMigration.of(0.01807, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(2_331_763, 2025),
    employed: by.work.employed.of(2_329_361, 2025),
    unemployed: by.work.unemployed.of(0.00103, 2025),
    outForAYear: by.work.outForAYear.of(0.222579, 2022, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:696',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.88041, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.012618, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.535, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadFill),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01529,
        d2: 0.03706,
        d3: 0.05645,
        d4: 0.07507,
        d5: 0.09017,
        d6: 0.103,
        d7: 0.1137,
        d8: 0.1304,
        d9: 0.1616,
        d10: 0.2172,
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
    withoutCitizenship: by.work.withoutCitizenship.of(0.9431, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:696, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: measured(
      months(0.46),
      from.gulfTimesQatar.at(
        'An official of the Ministry of Interior, 16 June 2026: 14 days after the permit is cancelled, before that 30',
        2026,
        'The time starts when the permit is cancelled, not when the job ends. The text of the rule was not published where we could open it',
      ),
      method.mustLeave,
    ),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumFromAverage),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.003974 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.007913 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 14,931 primary teachers in 2024 and 3,502 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursOfGroup, method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 66_416,
        '2': 359_693,
        '3': 230_526,
        '4': 201_130,
        '5': 236_052,
        '7': 579_215,
        '8': 310_464,
        '96': 345_866,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.QAT,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.01, 2019, { note: '' }),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Qatar, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 8.67',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.692, y5: 3.462, y10: 6.923 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Qatar, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 3', y5: '5 years of tenure: 15', y10: '10 years of tenure: 30' },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.08, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.072, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0385821, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 3.84% of GDP; over IMF WoRLD revenue G1 2024 (26.69% of GDP): 14.4% of the state income; times the state income of the WEO, 26.83% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.27786989, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0209512258, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.0095559, 2025),
    debt: by.state.debt.imfOutlook.of(0.42465497, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.03075, 2025, {
      note: 'Interest bill 1.3% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7.8, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: estimatedBy(method.swfOutsideEstimate),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
    fundTakesIn: measured(
      share({ surplus: 1 }),
      from.ifswfQat.at(
        'Principle 4: "QIA is assigned, from time to time, fiscal surpluses by the Supreme Council"',
        2025,
        'How much is decided each time.',
      ),
      method.fundRule,
    ),
    fundGivesOut: measured(
      share({ emergency: 1 }),
      from.ifswfQat.at(
        'Principle 4: "Withdrawals would be limited to cases of emergency expenditures"; "there has been no withdrawal of assets by the Government"',
        2025,
        'By a decision of the Amir.',
      ),
      method.fundRule,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 1.00544e-10,
        consumption: 0,
        income: 0,
        profit: 0.0347827,
        property: 0,
        social: 5.0272e-9,
        trade: 0.00379945,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 3.84% of GDP; this kind is ',
          { profit: '90.2%', trade: '9.8%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Qatari riyal',
    to: dollar,
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.046, 2026, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2026-M10',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Qatar, row "Conventional peg", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Qatar, row "Conventional peg", column "Exchange rate anchor, US dollar"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.03564, 2026),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0468, 2025),
    capital: estimatedBy(method.banksFill),
    capitalForRisk: by.banks.capitalForRisk.of(0.156, 2015),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(194_600_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty QA',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.3543, 2024, {
      note: 'Exports of fuel 36.4% of GDP, imports 1.0%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0028, 2024, {
      note: 'Exports of ores and metals 1.1% of GDP, imports 0.8%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0179, 2024, {
      note: 'Exports of food 0.0% of GDP, imports 1.8%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0243692, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0572711, 2025),
    sentHome: by.abroad.sentHome.of(0.00583582, 2025),
    sentAway: by.abroad.sentAway.of(0.0559367, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0006, fuel: 0.6667, metals: 0.0189 },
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
      { food: 0.0534, fuel: 0.0166, metals: 0.023 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.2591 }, 2025),
    earns: by.abroad.earns.of({ all: 0.09253 }, 2025, {
      at: 'IMF BOP, QAT, CD_T, _T_F_D4P, US dollars, 2025',
      note: 'The kinds given leave 9.3% of GDP without a name.',
    }),
    pays: by.abroad.pays.of({ all: 0.112 }, 2025, {
      at: 'IMF BOP, QAT, DB_T, _T_F_D4P, US dollars, 2025',
      note: 'The kinds given leave 11.2% of GDP without a name.',
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    agreements: by.abroad.agreements.wtoRta.of(
      { efta_gcc: 2014, gcc_singapore: 2013, gcc: 2003, pafta: 1998 },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { efta_gcc: '462,', gcc_singapore: '921,', gcc: '17,', pafta: '16,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          efta_gcc: 'EFTA - GCC: free trade in goods.',
          gcc_singapore: 'GCC - Singapore: free trade in goods.',
          gcc: 'Gulf Cooperation Council (GCC): a customs union.',
          pafta: 'Pan-Arab Free Trade Area (PAFTA): free trade in goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.QAT,
    ownsCompaniesIn: table.links.ownsCompaniesIn.QAT,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(215_559_590_900, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(383_262_480_800, 2025),
    growth: by.economy.growth.of(0.0186780939, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0524, 2031, {
      note: 'Middle of the last three years of the forecast: 5.5, 5.2, 3.3%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(-0.00132, 2031, {
      note: 'Middle of the last three years of the forecast: -0.4, -0.1, 0.3%',
    }),
    inflation: by.economy.inflation.of(0.01267343103, 2024),
    inflationExpected: by.economy.inflationExpected.of(0.0243667, 2031, {
      note: 'Yearly projections: 2026 3.6%, 2027 3.1%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.03564 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.030721 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.01967 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02031 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.019978 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.241931, 2024),
    investment: by.economy.investment.unSnaMainAggregates.of(0.329715, 2024),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.175006, 2024),
    exports: by.economy.exports.unSnaMainAggregates.of(0.57134, 2024),
    imports: by.economy.imports.unSnaMainAggregates.of(0.317992, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.27757, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.6714, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0628, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.2729, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareImf),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.0028743,
          mining: 0.37153,
          utilities: 0.017563,
          construction: 0.11253,
          info_comms: 0.013593,
          real_estate: 0.061911,
          public_admin: 0.061844,
          education: 0.025083,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 100, ISIC rev. 4 ',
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
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.234,
          mining: 0.05118,
          construction: 0.4924,
          info_comms: 0.2559,
          real_estate: 0.03934,
          admin_support: 0.5222,
          public_admin: 0.7221,
          education: 0.7308,
          arts_sport: 0.6181,
        },
        2019,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
            {
              agri: 'A,',
              mining: 'B,',
              construction: 'F,',
              info_comms: 'J,',
              real_estate: 'L,',
              admin_support: 'N,',
              public_admin: 'O,',
              education: 'P,',
              arts_sport: 'R,',
            },
            ' 2019',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          {
            agri: 0.004512,
            mining: 0,
            utilities: 0,
            public_admin: 0,
            personal_household: 0.0001714,
          },
          2024,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                agri: 'A,',
                mining: 'B,',
                utilities: 'D E,',
                public_admin: 'O U,',
                personal_household: 'S T,',
              },
              ' 2024',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            construction: 0.002932,
            info_comms: 0.005539,
            real_estate: 0.009159,
            admin_support: 0.002272,
            education: 0.006595,
            arts_sport: 0.01365,
          },
          2024,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                construction: 'F,',
                info_comms: 'J,',
                real_estate: 'L,',
                admin_support: 'N,',
                education: 'P,',
                arts_sport: 'R,',
              },
              ' 2024',
            ),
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0475, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadIncome),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.820695, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(13.18, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 35 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0487, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.1, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.04461, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0256,
        d2: 0.0396,
        d3: 0.0522,
        d4: 0.0643,
        d5: 0.0766,
        d6: 0.0901,
        d7: 0.1061,
        d8: 0.1271,
        d9: 0.1609,
        d10: 0.2577,
      },
      2017,
      {
        at: words('PIP pip endpoint, survey HIES 2017.5, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.3513, 2017, {
      at: 'PIP pip endpoint, survey HIES 2017.5, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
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
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(12_060, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 37.512 international dollars of 2021 a day',
      note: '37.51 a day in international dollars of 2021. The newest survey is of 2017, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1762, 2025, {
      note: note.belowPovertyLine2,
    }),
    online: by.households.online.of(0.9809, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.6047 }, 2010),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.069, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { calendarYear, joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const mongolia = countryModel({
  name: 'Mongolia',
  code: 'MNG',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(3_572_835, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3156022007, '15_64': 0.6300871457, '65_plus': 0.05431065366 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(72.398, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(40.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34.5, 2026, {
      note: 'At the age of 40.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(18.5, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.031, buddhist: 0.518, christian: 0.013, muslim: 0.032, unaffiliated: 0.406 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/mg, People and Society: Religions',
        note: 'The Factbook lists: Buddhist 51.8%, no religion 40.6%, Muslim 3.2%, Shaman 2.5%, Christian 1.3%, Other 0.6% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.MNG,
    netMigration: by.population.netMigration.of(0.00101, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(1_478_743, 2025),
    employed: by.work.employed.of(1_398_773, 2025),
    unemployed: by.work.unemployed.of(0.05408, 2025),
    outForAYear: by.work.outForAYear.of(0.170237, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:702',
      note: note.longTermUnemployedShare5,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.61433, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.20641, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:702',
    }),
    selfEmployed: by.work.selfEmployed.of(0.390306, 2025),
    informal: by.work.informal.of(0.3724, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:702',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.19094, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:702',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.484, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.9056, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:702',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00912,
        d2: 0.01426,
        d3: 0.0218,
        d4: 0.0419,
        d5: 0.07694,
        d6: 0.09987,
        d7: 0.1198,
        d8: 0.1419,
        d9: 0.1782,
        d10: 0.2962,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0014, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:702, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.2842, middle: 0.3007, small: 0.4151 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:702, making, building, mines and power, and market services, 2025',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.010167 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.014096 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 11,972 primary teachers in 2024 and 7,745 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.MNG, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 113_592,
        '2': 247_365,
        '3': 46_825,
        '4': 38_362,
        '5': 201_142,
        '7': 154_416,
        '8': 151_009,
        '96': 446_062,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.0212,
        '2': 0.0175,
        '3': 0.0531,
        '5': 0.2352,
        '6': 0.6053,
        '7': 0.303,
        '8': 0.0527,
        '9': 0.2365,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, MNG, BA:702, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.MNG,
    byIsic: table.jobs.byIsic.MNG,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.288, 2019, {
      note: 'ILO also has 2021 (26.7%), a pandemic year, not used',
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 1, y10: 1 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Mongolia, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.33 weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.1059, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:702, 2025: 88.323 with an end date, 745.474 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.182634, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 19.26% of GDP; over IMF WoRLD revenue G1 2024 (38.90% of GDP): 49.5% of the state income; times the state income of the WEO, 36.89% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.34649082, 2025),
    onWelfare: by.state.onWelfare.of(0.0959933, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0, 2024, {
      note: 'The country itself reports 0 to the IMF, although 27% of the unemployed get benefits there. The money is probably booked under another heading, so read this as not shown separately',
    }),
    onHealth: by.state.onHealth.of(0.0272985005, 2023),
    onPolice: by.state.onPolice.of(0.00656676, 2024),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(0.02242946, 2025),
    debt: by.state.debt.imfOutlook.of(0.45035163, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.943911, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.03406, 2025, {
      note: "Interest bill 1.5% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.28% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.9439, banks: 0.04602, central_bank: 0.01007, funds: 0, others: 0 },
      2025,
      {
        note: {
          abroad: 'The record public_debt_held_abroad, 2026.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others:
            'The other holders together report 105% of the debt, so nothing is left here and the holders at home were scaled down. Insurers, pension and investment funds are in it.',
          rest: 'Scaled down, as all holders together report 105% of the debt.',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.94391, own: 0.05609 },
      2026,
    ),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, mongolia, 2021',
      note: note.budgetRuleState4,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.0837713,
        income: 0,
        profit: 0.0759064,
        property: 0,
        social: 0,
        trade: 0.0229565,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 19.26% of GDP; this kind is ',
          { consumption: '45.9%', profit: '41.6%', trade: '12.6%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Mongolian tugrik',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.1251, 2026, {
        note: 'The IMF figure for this month lies between two rates, probably an average over a month in which the rate changed',
      }),
      target: measured(
        share(0.06),
        from.cbTargetMng.at(
          'Central bank page: "to stabilize inflation at 6 percent within a ±2 percentage point range in 2026, and to reduce it to 5 percent within a ±2 percentage point range from 2027 onward"',
          2026,
          'Band 4% to 8%. CPI. Falling path: 6% is the 2026 value, 5% (+/-2) applies from 1 January 2027, so this row changes in days.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Mongolia, row "Stabilized arrangement", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Mongolia, row "Stabilized arrangement", column "Inflation-targeting framework"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Mongolia, row "Stabilized arrangement", column "Inflation-targeting framework"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.11047, 2026, {
      note: 'From December to December: 13.0%',
    }),
    targetSince: measured(
      calendarYear(2007),
      from.aimMongolbank.at(
        '"The main objective of monetary policy is to maintain inflation measured in CPI at an annual average of 6.0 % over the years of 2008-2010"',
        2007,
        'Resolution of parliament of 2007, for 2008 to 2010',
      ),
    ),
  },

  banks: {
    capital: by.banks.capital.of(0.0909, 2025),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.03451521553, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(4_600_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty MN',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.09379, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.3524, 2023, {
      note: 'Exports of fuel 45.7% of GDP, imports 10.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.1948, 2023, {
      note: 'Exports of ores and metals 19.6% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0252, 2023, {
      note: 'Exports of food 2.5% of GDP, imports 5.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0275954, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0681657, 2025),
    sentHome: by.abroad.sentHome.of(0.0219831, 2025),
    sentAway: by.abroad.sentAway.of(0.0114928, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.314, EUR: 0.004, own: 0.001, USD: 0.681 },
      2023,
      { note: 'Trade in goods. The Chinese yuan has 31%, inside other.' },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.358, EUR: 0.074, own: 0.001, USD: 0.567 },
      2023,
      { note: 'Trade in goods. The Chinese yuan has 22%, inside other.' },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0211, fuel: 0.4894, metals: 0.3533 },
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
      { food: 0.0898, fuel: 0.1534, metals: 0.0035 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.4862,
        bonds: 0.002401,
        derivatives: 0.0002724,
        direct: 0.04547,
        loans: 0.1415,
        reserves: 0.2761,
        shares: 0.02038,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 2.309,
        bonds: 0.1803,
        derivatives: 0.0004954,
        direct: 1.428,
        loans: 0.6892,
        shares: 0.01052,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.007748, bonds: 0.002693, direct: 0.001165, loans: 0.0008246, reserves: 0.003066 },
      2025,
      {
        at: words(
          'IMF BOP, MNG, CD_T, ',
          {
            all: '_T_F_D4P,',
            bonds: 'P_F3_D41,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            reserves: 'R_F_D4P,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of({ all: 0.1588, bonds: 0.01385, direct: 0.119, loans: 0.02587 }, 2025, {
      at: words(
        'IMF BOP, MNG, DB_T, ',
        { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1159, EUR: 0.04141, USD: 0.8427 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 7% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of({ japan_mongolia: 2016 }, 2026, {
      at: 'Export of all agreements, sheet 1, RTA ID 835, columns Current signatories, Type and Entry into Force',
      note: 'Japan - Mongolia: free trade in goods.',
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.MNG,
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 43_220_000 }, 2025),
      by.links.holdsBondsOf.imfHoldingsMeasured.of({ SGP: 32_110_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), MNG on SGP, debt securities, all issuers, end of 2025',
        note: 'Bonds of the state, banks and companies of SGP held by residents of MNG as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of SGP only pass the money on to other countries.',
      }),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 106_300_000 }, 2025, {
        at: 'Sum of 222 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of MNG, 222 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        { DEU: 33_310_000, HKG: 102_100_000, SGP: 60_570_000, USA: 109_100_000 },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            DEU: 'DEU held by residents of MNG as portfolio (stakes under 10%), end of 2025.',
            HKG: 'HKG held by residents of MNG as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of HKG only pass the money on to other countries.',
            SGP: 'SGP held by residents of MNG as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of SGP only pass the money on to other countries.',
            USA: 'USA held by residents of MNG as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 51_580_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart MNG, sum of 65 small pairs',
        note: 'All pairs come to 0.2 billion dollars, and the total of direct investment abroad in the record by kind to 1.2 billion dollars (2025), a difference of -0.9 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { CAN: 50_340_000, HUN: 31_540_000, KOR: 50_670_000, POL: 31_100_000 },
        2025,
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(25_369_107_330, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(74_226_766_700, 2025),
    growth: by.economy.growth.of(0.06843914159, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.05016, 2031, {
      note: 'Middle of the last three years of the forecast: 5.1, 5.0, 5.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0694, 2031, {
      note: 'Middle of the last three years of the forecast: 7.6, 6.9, 6.7%',
    }),
    inflation: by.economy.inflation.of(0.08605364874, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0845112, 2031, {
      note: 'Yearly projections: 2026 11.0%, 2027 10.7%, 2028 8.2%, 2029 7.4%, 2030 6.8%, 2031 6.7%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.11047 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.10653 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.081911 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.074 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.0685 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.0665 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5148446188, 2025),
    investment: by.economy.investment.worldBank.of(0.2801903567, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1461898936, 2025),
    exports: by.economy.exports.worldBank.of(0.6806908758, 2025),
    imports: by.economy.imports.worldBank.of(0.6263835323, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.32883, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.7092, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0493, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.3314, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.089388,
          mining: 0.25292,
          utilities: 0.02246,
          construction: 0.038365,
          info_comms: 0.020305,
          real_estate: 0.047041,
          admin_support: 0.007753,
          public_admin: 0.053133,
          education: 0.049244,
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
          agri: 0.08603,
          mining: 0.1482,
          construction: 0.4802,
          info_comms: 0.334,
          real_estate: 0.04452,
          admin_support: 0.6427,
          public_admin: 0.7338,
          education: 0.8721,
          arts_sport: 0.7181,
          personal_household: 0.7065,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.MNG,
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1601, 2021),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0601, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0404 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6712 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0001, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.101, 2026),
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
      { alone: 0.9254, employees: 0.03688, employers: 0.02752, helping: 0.01022 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:702, ECO_AGGREGATE_AGR, 2025' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.375, 2019),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0339,
        d2: 0.048,
        d3: 0.0583,
        d4: 0.0677,
        d5: 0.0781,
        d6: 0.0901,
        d7: 0.1039,
        d8: 0.122,
        d9: 0.1515,
        d10: 0.2465,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey HSES 2022, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3142, 2022, {
      at: 'PIP pip endpoint, survey HSES 2022, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0339,
        d2: 0.048,
        d3: 0.0583,
        d4: 0.0677,
        d5: 0.0781,
        d6: 0.0901,
        d7: 0.1039,
        d8: 0.122,
        d9: 0.1515,
        d10: 0.2465,
      },
      2022,
      {
        at: words(
          'PIP pip endpoint, survey HSES 2022, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(1213, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 8.394 international dollars of 2021 a day',
      note: '8.39 a day in international dollars of 2021. The newest survey is of 2022, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1638, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.0351,
        couple_children: 0.6126,
        couple: 0.03768,
        parent_alone: 0.05377,
        wider: 0.2608,
      },
      2018,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:7019, ',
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
          alone: 0.8718,
          couple_children: 0.9003,
          couple: 0.8546,
          parent_alone: 0.8241,
          wider: 0.702,
        },
        women: {
          alone: 0.7614,
          couple_children: 0.7181,
          couple: 0.7644,
          parent_alone: 0.7787,
          wider: 0.6124,
        },
      },
      2018,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:7019, ',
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
    online: by.households.online.of(0.8512, 2024),
    electricity: by.households.electricity.of(0.991, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0366 }, 2020),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(5.915, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

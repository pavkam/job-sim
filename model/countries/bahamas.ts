import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { dollar } from '../money/dollar';

export const bahamas = countryModel({
  name: 'Bahamas',
  code: 'BHS',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(403_033, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1754846073, '15_64': 0.703571052, '65_plus': 0.1209443407 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(74.71, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(44.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34.9, 2026, {
      note: 'At the age of 44.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(3.25, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.032, christian: 0.949, unaffiliated: 0.019 },
      2010,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/bf, People and Society: Religions',
        note: "The Factbook lists: Protestant 69.9% (includes Baptist 34.9%, Anglican 13.7%, Pentecostal 8.9% Seventh Day Adventist 4.4%, Methodist 3.6%, Church of God 1.9%, Plymouth Brethren 1.6%, other Protestant 0.9%), Roman Catholic 12%, other Christian 13% (includes Jehovah's Witness 1.1%), other 0.6%, none 1.9%, unspecified 2.6% (2010 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.BHS,
    netMigration: by.population.netMigration.of(0.00216, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(251_324, 2025),
    employed: by.work.employed.of(230_331, 2025),
    unemployed: by.work.unemployed.of(0.08353, 2025),
    outForAYear: by.work.outForAYear.of(0.325805, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:17',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 13% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.7563, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.22261, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:17',
    }),
    selfEmployed: by.work.selfEmployed.of(0.154465, 2025),
    informal: by.work.informal.of(0.15502, 2024, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:17',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.14769, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:17',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.458, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.5775, 2024, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:17',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00529,
        d2: 0.01715,
        d3: 0.02429,
        d4: 0.0308,
        d5: 0.03796,
        d6: 0.0476,
        d7: 0.06052,
        d8: 0.07976,
        d9: 0.2632,
        d10: 0.4335,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.1249, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:17, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.1162, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:17, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.3104, middle: 0.2686, small: 0.4211 },
      2024,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:17, making, building, mines and power, and market services, 2024',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 7,757 with unknown size. The shares cover 107,329 with a known size. In manufacturing the total differs from the counts shown by 116 people and the unknown group is blank. We leave that difference unassigned. ILO flags 20–49 in manufacturing as unreliable (U). ILO flags unknown size in construction as unreliable (U). The survey lacks these sizes in mining and utilities — 1 (blank, U), 2–4 (no row), 10–19 (blank, U). In mining and utilities the total differs from the counts shown by 199 people. We leave that difference unassigned. ILO flags 5–9, 20–49 in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.003213 }, 2017),
        by.jobs.workers.of({ primary_teach: 0.007255 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 1,497 primary teachers in 2024 and 174 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.BHS, estimatedBy(method.hoursFill, method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 17_759,
        '2': 23_894,
        '3': 27_904,
        '4': 21_542,
        '5': 60_604,
        '7': 26_291,
        '8': 10_179,
        '96': 42_159,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '2': 0.0403, '3': 0.0652, '5': 0.1013, '6': 0.4296, '7': 0.1786, '8': 0.1439, '9': 0.1497 },
      2024,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, BHS, BA:17, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      { A: 0, C: 0, D: 0.6285, H: 0.2224, L: 0, O: 0.9729, P: 0.5267, Q: 0.4505, S: 0, T: 0 },
      2024,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, BHS, BA:17, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.BHS,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.301, 2019, {
      note: 'ILO also has 2020 (26.9%), a pandemic year, not used',
    }),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    notice: by.jobLoss.notice.of({ y1: 0.462, y5: 0.462, y10: 0.462 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Bahamas, The, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 2 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.462, y5: 2.308, y10: 4.615 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Bahamas, The, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 2', y5: '5 years of tenure: 10', y10: '10 years of tenure: 20' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.234, 2024, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:17, 2024: 28.971 with an end date, 94.818 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.748, 2019),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.51, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.19061, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2022, 17.53% of GDP; over IMF WoRLD revenue G1 2022 (18.77% of GDP): 93.4% of the state income; times the state income of the WEO, 20.41% of GDP (2025)',
      note: note.taxRevenue4,
    }),
    spends: by.state.spends.imfOutlook.of(0.20881643, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0318650889, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.00473948, 2025),
    debt: by.state.debt.imfOutlook.of(0.71741528, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.056321, 2025, {
      note: "Interest bill 4.0% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (5.23% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.444, banks: 0.2612, central_bank: 0.08656, funds: 0.0004206, others: 0.2077 },
      2024,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, BHS, 2024, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          others: 'What is left of the debt.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, Bahamas, The, 2021',
      note: note.budgetRuleState5,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.116665,
        income: 0,
        profit: 0,
        property: 0.0188538,
        social: 0.0217623,
        trade: 0.0333294,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2022, 17.53% of GDP; this kind is ',
          { consumption: '61.2%', property: '9.9%', social: '11.4%', trade: '17.5%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Bahamian dollar',
    to: dollar,
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.04, 2026, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2026-M08',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: The Bahamas, row "Conventional peg", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: The Bahamas, row "Conventional peg", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03754, 2026, {
      note: 'From December to December: 5.2%',
    }),
    aim: measured(
      share({ promise: 1 }),
      from.bahamasPeg.at(
        '“we have a commitment to maintain a fixed exchange rate, at one to one against the US dollar”',
        2018,
        note.moneyAim4,
      ),
      method.moneyAim,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.00591, 2025),
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(54_480_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BS',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0317, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 3.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0029, 2025, {
      note: 'Exports of ores and metals 0.5% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0358, 2025, {
      note: 'Exports of food 2.4% of GDP, imports 6.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.345158, 2024),
    travellersSpend: by.abroad.travellersSpend.of(0.0168819, 2024),
    sentHome: by.abroad.sentHome.of(0.0041096, 2024),
    sentAway: by.abroad.sentAway.of(0.0200042, 2024),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.09145, EUR: 0.02079, own: 0, USD: 0.8878 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.7092, EUR: 0.002003, own: 0, USD: 0.2888 },
      2023,
      { note: 'Trade in goods. The Chinese yuan has 4%, inside other.' },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.059, fuel: 0, metals: 0.0236 },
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
      { food: 0.145, fuel: 0.1064, metals: 0.0044 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.1634 }, 2025),
    earns: by.abroad.earns.of({ all: 0.006289, loans: 0.002469, reserves: 0.003821 }, 2024, {
      at: words(
        'IMF BOP, BHS, CD_T, ',
        { all: '_T_F_D4P,', loans: 'O_F_D4P,', reserves: 'R_F_D4P,' },
        ' US dollars, 2024',
      ),
      note: {
        all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
        rest: '',
      },
    }),
    pays: by.abroad.pays.of(
      { all: 0.04965, bonds: 0.01647, direct: 0.01638, loans: 0.01679 },
      2024,
      {
        at: words(
          'IMF BOP, BHS, DB_T, ',
          { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
          ' US dollars, 2024',
        ),
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_cariforum_states: 2008 }, 2026, {
        note: note.inTradeAgreement7,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_cariforum_states: 2021 }, 2026, {
        note: note.inTradeAgreement53,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.BHS,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 26_340_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Bahamas, 2025-12: 26335 million dollars',
      note: 'US Treasury securities held in Bahamas, by households, companies, banks, funds and the central bank, end of 2025. Counted for all countries by where they are kept, not by who owns them. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries.',
    }),
    holdsBondsOf: table.links.holdsBondsOf.BHS,
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 27_000_000 }, 2024, {
        at: 'Sum of 220 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of BHS, 220 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        {
          ARG: 62_000_000,
          BRA: 797_000_000,
          BRB: 1_079_000_000,
          CHE: 797_000_000,
          PAN: 109_000_000,
          USA: 523_000_000,
        },
        2024,
        {
          note: words(
            'Shares of companies and funds of ',
            {
              ARG: 'ARG held by residents of BHS as portfolio (stakes under 10%), end of 2024. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in',
              BRA: 'BRA held by residents of BHS as portfolio (stakes under 10%), end of 2024. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in',
              BRB: 'BRB held by residents of BHS as portfolio (stakes under 10%), end of 2024. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in',
              CHE: 'CHE held by residents of BHS as portfolio (stakes under 10%), end of 2024. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries. Many of the companies and funds of CHE only pass the money on to',
              PAN: 'PAN held by residents of BHS as portfolio (stakes under 10%), end of 2024. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries. Many of the companies and funds of PAN only pass the money on to',
              USA: 'USA held by residents of BHS as portfolio (stakes under 10%), end of 2024. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in',
            },
            ' other countries.',
          ),
        },
      ),
    ),
    ownsCompaniesIn: table.links.ownsCompaniesIn.BHS,
    banksLendTo: by.links.banksLendTo.bisLbs.of({ other: 54_610_000_000 }, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting BS, all countries (5J)',
      note: 'This country publishes only the total, not the borrowers. All pairs come to 54.6 billion dollars.',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(17_218_700_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(18_587_996_960, 2025),
    growth: by.economy.growth.of(0.03800695249, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.015, 2031, { note: note.trendGrowthReal }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01971, 2031, {
      note: 'Middle of the last three years of the forecast: 1.9, 2.0, 2.0%',
    }),
    inflation: by.economy.inflation.of(0.01108797787, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.027912, 2031, {
      note: 'Yearly projections: 2026 3.8%, 2027 4.2%, 2028 2.7%, 2029 2.1%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.037538 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.042265 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.027042 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02081 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.020077 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.019971 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6066311626, 2025),
    investment: by.economy.investment.worldBank.of(0.2593517513, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1303756962, 2025),
    exports: by.economy.exports.worldBank.of(0.3837571942, 2025),
    imports: by.economy.imports.worldBank.of(0.3845876866, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.34413, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(6.6285, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0398, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0001, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.005147,
          mining: 0.0061087,
          utilities: 0.029705,
          construction: 0.054148,
          info_comms: 0.032858,
          real_estate: 0.13253,
          admin_support: 0.0261,
          public_admin: 0.06225,
          education: 0.021825,
        },
        2024,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.1526,
          mining: 0.09649,
          construction: 1.143,
          info_comms: 0.118,
          real_estate: 0.02427,
          admin_support: 0.312,
          public_admin: 0.8018,
          education: 0.9511,
        },
        2023,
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
            },
            ' 2023',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.BHS,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0425, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0292, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0191 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6559 of GDP)',
    }),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.101, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ alone: 0.483, employees: 0.1645, employers: 0.3525 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:17, ECO_AGGREGATE_AGR, 2023',
      note: '1% had no clear status and are spread like the rest. The newer survey of 2024 has too many people without a clear status, or is of another kind',
    }),
  },

  // Households and homes

  households: {
    income: estimatedBy(method.fillMedian),
    inequality: estimatedBy(method.fillMedian),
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
    povertyLine: by.households.povertyLine.of(7198, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 15.222 international dollars of 2021 a day',
      note: '15.22 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2278, 2025, {
      note: note.belowPovertyLine10,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9247, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.3488 }, 2010),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(32.198, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const mauritius = countryModel({
  name: 'Mauritius',
  code: 'MUS',
  region: 'Africa',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(1_243_741, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1453713476, '15_64': 0.7134831084, '65_plus': 0.141145544 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(73.789, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(45.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(33, 2026, {
      note: 'At the age of 45.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(10.52, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.007, christian: 0.327, hindu: 0.485, muslim: 0.173, unaffiliated: 0.007 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, africa/mp, People and Society: Religions',
        note: 'The Factbook lists: Hindu 48.5%, Roman Catholic 26.3%, Muslim 17.3%, other Christian 6.4%, other 0.6%, none 0.7%, unspecified 0.1% (2011 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.MUS,
    netMigration: by.population.netMigration.of(-0.00336, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(631_081, 2025),
    employed: by.work.employed.of(597_725, 2025),
    unemployed: by.work.unemployed.of(0.052855, 2025),
    outForAYear: by.work.outForAYear.of(0.190532, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:82',
      note: note.longTermUnemployedShare5,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.58223, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.193753, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:82',
    }),
    selfEmployed: by.work.selfEmployed.of(0.202118, 2025),
    informal: by.work.informal.of(0.23451, 2024, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:82',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.2159, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:82',
    }),
    averagePay: by.work.averagePay.of(8388.072, 2024, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:82 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.525, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7706, 2024, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:82',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01497,
        d2: 0.02868,
        d3: 0.03957,
        d4: 0.05019,
        d5: 0.06198,
        d6: 0.07442,
        d7: 0.09197,
        d8: 0.1173,
        d9: 0.1614,
        d10: 0.3595,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0695, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey AA:1441, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0652, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey AA:1441, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.4, 2018, {
      at: 'ILR_CBCT_NOC_RT_A (FX:792), 2018',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.013849 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 6,144 primary teachers in 2024 and 2,134 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.MUS, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 28_442,
        '2': 79_480,
        '3': 74_206,
        '4': 55_591,
        '5': 127_271,
        '7': 88_082,
        '8': 40_809,
        '96': 103_844,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.0586,
        '2': 0.06,
        '3': 0.0564,
        '4': 0.0472,
        '5': 0.1612,
        '6': 0.3769,
        '7': 0.3687,
        '8': 0.1375,
        '9': 0.2912,
      },
      2024,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, MUS, BA:82, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.MUS,
    byIsic: table.jobs.byIsic.MUS,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.012, 2021, {
      note: 'Only a pandemic year (2021) is published, when many countries paid people they normally do not: probably higher than in a normal year',
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Mauritius, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.29 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.2, y5: 1, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Mauritius, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 0.87',
          y5: '5 years of tenure: 4.33',
          y10: '10 years of tenure: 8.67',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.0439, 2024, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:82, 2024: 18.866 with an end date, 410.762 without, thousand',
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
    income: by.state.income.oecdTaxes.of(0.232135, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 22.90% of GDP; over IMF WoRLD revenue G1 2024 (26.57% of GDP): 86.2% of the state income; times the state income of the WEO, 26.93% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.30725503, 2025),
    onWelfare: by.state.onWelfare.of(0.142572, 2025),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0, 2025, {
      note: 'The country itself reports 0 to the IMF, although 1% of the unemployed get benefits there. The money is probably booked under another heading, so read this as not shown separately',
    }),
    onHealth: by.state.onHealth.of(0.0246710205, 2023),
    onPolice: by.state.onPolice.of(0.0167867, 2025),
    onPrisons: by.state.onPrisons.of(0.00168533, 2025),
    balance: by.state.balance.imfOutlook.of(-0.03797078, 2025),
    debt: by.state.debt.imfOutlook.of(0.86797656, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.160054, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.039646, 2025, {
      note: "Interest bill 3.4% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.36% in 2025)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.04587, 2025, {
      note: 'End of 2025. loans and deposits 0.0, bonds 0.6, shares 0.2 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.1601, banks: 0.4525, central_bank: 0.0000347, funds: 0.09454, others: 0.2929 },
      2025,
    ),
    invests: by.state.invests.wbInvestmentByOwner.of(0.03596, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.15789, own: 0.84211 },
      2026,
    ),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: 'It has rules on debt. We have not read their numbers',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00742885,
        consumption: 0.128047,
        income: 0.0203403,
        profit: 0.0451568,
        property: 0.0117975,
        social: 0.016567,
        trade: 0.00279735,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 22.90% of GDP; this kind is ',
          {
            other: '3.2%',
            consumption: '55.2%',
            income: '8.8%',
            profit: '19.5%',
            property: '5.1%',
            social: '7.1%',
            trade: '1.2%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Mauritian rupee',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.0475, 2026, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2026-M10',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Mauritius, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.04657, 2026, {
      note: 'From December to December: 6.4%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0454, 2025),
    capital: by.banks.capital.of(0.0906, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1971, 2020),
    badLoans: by.banks.badLoans.of(0.0345050563, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(22_860_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty MU',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.7029, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.4382, 2022),
    fuel: by.abroad.fuel.of(-0.0891, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 8.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0017, 2025, {
      note: 'Exports of ores and metals 0.3% of GDP, imports 0.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0177, 2025, {
      note: 'Exports of food 6.9% of GDP, imports 8.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.123671, 2024),
    travellersSpend: by.abroad.travellersSpend.of(0.0328526, 2024),
    sentHome: by.abroad.sentHome.of(0.0175965, 2024),
    sentAway: by.abroad.sentAway.of(0.0688327, 2024),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.05897, EUR: 0.3764, USD: 0.5647 },
      2023,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.09164, EUR: 0.2253, USD: 0.683 },
      2023,
      { note: note.importsBilledIn6 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1733, fuel: 0, metals: 0.0108 },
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
      { food: 0.1732, fuel: 0.1733, metals: 0.009 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 39.37,
        bonds: 1.424,
        derivatives: 0.2854,
        direct: 24.76,
        loans: 4.446,
        reserves: 0.5697,
        shares: 7.884,
      },
      2024,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 36.81,
        bonds: 0.7856,
        derivatives: 0.04498,
        direct: 24.13,
        loans: 6.163,
        shares: 5.695,
      },
      2024,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.8689,
        bonds: 0.01354,
        direct: 0.5218,
        loans: 0.1692,
        reserves: 0.0238,
        shares: 0.1405,
      },
      2024,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.7461, bonds: 0.01544, direct: 0.4906, loans: 0.1383, shares: 0.1018 },
      2024,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.3785, EUR: 0.1883, USD: 0.4332 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 5% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          afcfta: 2019,
          china_mauritius: 2021,
          comesa: 1994,
          india_mauritius: 2021,
          mauritius_pakistan: 2007,
          sadc: 2000,
          turkey_mauritius: 2013,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              afcfta: '1086,',
              china_mauritius: '1034,',
              comesa: '121,',
              india_mauritius: '517,',
              mauritius_pakistan: '638,',
              sadc: '45,',
              turkey_mauritius: '806,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
            china_mauritius: 'China - Mauritius: free trade in goods.',
            comesa: 'Common Market for Eastern and Southern Africa (COMESA): a customs union.',
            india_mauritius: 'India - Mauritius: free trade in goods.',
            mauritius_pakistan: 'Mauritius - Pakistan: lower customs on some goods.',
            sadc: 'Southern African Development Community (SADC): free trade in goods.',
            turkey_mauritius: 'Türkiye - Mauritius: free trade in goods.',
          },
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of(
        { eu_eastern_and_southern_africa_states: 2012 },
        2026,
        { note: note.inTradeAgreement65 },
      ),
      by.abroad.agreements.ukPreferentialTariffs.of(
        { uk_eastern_and_southern_africa_states: 2021 },
        2026,
        {
          note: 'United Kingdom - Eastern and Southern Africa States: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
        },
      ),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.MUS,
    holdsBondsOf: table.links.holdsBondsOf.MUS,
    holdsSharesOf: table.links.holdsSharesOf.MUS,
    ownsCompaniesIn: table.links.ownsCompaniesIn.MUS,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(17_616_574_590, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(45_071_763_060, 2025),
    growth: by.economy.growth.of(0.03510419392, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03299, 2031, {
      note: 'Middle of the last three years of the forecast: 3.3, 3.3, 3.3%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03501, 2031, {
      note: 'Middle of the last three years of the forecast: 3.5, 3.5, 3.5%',
    }),
    inflation: by.economy.inflation.of(0.036735928, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0405563, 2031, {
      note: 'Yearly projections: 2026 4.7%, 2027 5.5%, 2028 3.7%, 2029 3.5%, 2030 3.5%, 2031 3.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.04657 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.054765 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.036885 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.035489 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.034986 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.034805 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7016631927, 2025),
    investment: by.economy.investment.worldBank.of(0.209584245, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1397429869, 2025),
    exports: by.economy.exports.worldBank.of(0.6491424876, 2025),
    imports: by.economy.imports.worldBank.of(0.6948016127, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.41723, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.6292, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0397, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.046175,
          mining: 0.0032758,
          utilities: 0.013531,
          construction: 0.047736,
          info_comms: 0.03667,
          real_estate: 0.041231,
          admin_support: 0.02414,
          public_admin: 0.053156,
          education: 0.038742,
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
          agri: 0.3912,
          mining: 0.4002,
          construction: 0.4858,
          info_comms: 0.3568,
          real_estate: 0.08262,
          admin_support: 0.4316,
          public_admin: 0.8021,
          education: 0.6353,
          arts_sport: 0.2738,
          personal_household: 0.4485,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.MUS,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.MUS,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.4455, 2022),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.09, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(1, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.6033 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5828 of GDP)',
      note: 'Capped at 1. A financial centre: much of this income only passes through holding companies on its way to owners elsewhere, so it is larger than the profit of the firms that work there. All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.7128, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.504666, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(7.02, 2026),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0708, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.15, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(-0.54906, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.4045, employees: 0.4827, employers: 0.06713, helping: 0.04575 },
      2024,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:82, ECO_AGGREGATE_AGR, 2024' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0292,
        d2: 0.0431,
        d3: 0.0533,
        d4: 0.0626,
        d5: 0.0721,
        d6: 0.0828,
        d7: 0.0963,
        d8: 0.1143,
        d9: 0.1477,
        d10: 0.2987,
      },
      2017,
      {
        at: words('PIP pip endpoint, survey HBS 2017, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3676, 2017, {
      at: 'PIP pip endpoint, survey HBS 2017, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0292,
        d2: 0.0431,
        d3: 0.0533,
        d4: 0.0626,
        d5: 0.0721,
        d6: 0.0828,
        d7: 0.0963,
        d8: 0.1143,
        d9: 0.1477,
        d10: 0.2987,
      },
      2017,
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
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(1603, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 8.449 international dollars of 2021 a day',
      note: '8.45 a day in international dollars of 2021. The newest survey is of 2017, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1714, 2025, {
      note: note.belowPovertyLine2,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.03391,
        couple_children: 0.4882,
        couple: 0.07514,
        parent_alone: 0.04466,
        wider: 0.3581,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:82, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2024',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8829,
          couple_children: 0.9656,
          couple: 0.9561,
          parent_alone: 0.9497,
          wider: 0.8949,
        },
        women: {
          alone: 0.7963,
          couple_children: 0.6427,
          couple: 0.6569,
          parent_alone: 0.7264,
          wider: 0.6959,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:82, ',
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
          ' 2024',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.7331, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0653 }, 2022),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(2.272, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

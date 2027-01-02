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

export const theGambia = countryModel({
  name: 'The Gambia',
  code: 'GMB',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(2_822_093, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3972326568, '15_64': 0.570917755, '65_plus': 0.03184958823 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(66.057, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(39.4, 2026, {
      note: 'At the age of 33.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.81, 2021),
    beliefs: by.population.beliefs.of({ other: 0.001, christian: 0.035, muslim: 0.964 }, 2020, {
      at: 'The World Factbook, edition of January 2026, africa/ga, People and Society: Religions',
      note: 'The Factbook lists: Muslim 96.4%, Christian 3.5%, other or none 0.1% (2019-20 est.). We add up the groups it names into seven.',
    }),
    cameFrom: by.population.cameFrom.of(
      { GIN: 0.2097, GNB: 0.064, LBR: 0.005, MLI: 0.048, MRT: 0.0169, SEN: 0.6152, SLE: 0.0121 },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00126, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(887_656, 2025),
    employed: by.work.employed.of(825_050, 2025),
    unemployed: by.work.unemployed.of(0.07053, 2025),
    outForAYear: by.work.outForAYear.of(0.294943, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:7014',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.52182, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.089053, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:7014',
    }),
    selfEmployed: by.work.selfEmployed.of(0.658163, 2025),
    informal: by.work.informal.of(0.84055, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:7014',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.8344, 2026, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:7014',
    }),
    averagePay: by.work.averagePay.of(993.912, 2018, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:7014 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.36, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.6895, 2018, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:7014',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01006,
        d2: 0.02058,
        d3: 0.02956,
        d4: 0.03908,
        d5: 0.0497,
        d6: 0.06444,
        d7: 0.08603,
        d8: 0.113,
        d9: 0.1617,
        d10: 0.4259,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0768, 2026, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2026, survey BA:7014, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0648, 2026, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2026, survey BA:7014, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.04007, middle: 0.06861, small: 0.8913 },
      2026,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:7014, making, building, mines and power, and market services, 2026',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000294 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.020547 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 13,493 primary teachers in 2024 and 3,459 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.GMB, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 20_729,
        '2': 54_250,
        '3': 25_098,
        '4': 7860,
        '5': 265_063,
        '7': 128_354,
        '8': 46_764,
        '96': 276_931,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.3297,
        '2': 0.2885,
        '3': 0.4276,
        '4': 0.5081,
        '5': 0.7037,
        '7': 0.9719,
        '8': 0.8289,
        '9': 0.8765,
      },
      2026,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, GMB, BA:7014, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.GMB,
    byIsic: table.jobs.byIsic.GMB,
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
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 6, y5: 6, y10: 6 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Gambia, The, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 26 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 6, y5: 6, y10: 6 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Gambia, The, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 26 weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.2071, 2026, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:7014, 2026: 51.65 with an end date, 197.769 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.17, 2015),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.123496, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 12.04% of GDP; over IMF WoRLD revenue G1 2024 (22.28% of GDP): 54.0% of the state income; times the state income of the WEO, 22.85% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.27564867, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0129954684, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlookModelled.of(-0.04714656, 2025),
    debt: by.state.debt.imfOutlookModelled.of(0.7366764, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.041825, 2025, {
      note: 'Interest bill 3.1% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: by.state.invests.wbInvestmentByOwner.of(0.09045, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.000660749,
        consumption: 0.0619341,
        income: 0.0127169,
        profit: 0.023841,
        property: 0.000528712,
        social: 0,
        trade: 0.023815,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 12.04% of GDP; this kind is ',
          {
            other: '0.5%',
            consumption: '50.2%',
            income: '10.3%',
            property: '0.4%',
            social: '0.0%',
            rest: '19.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Gambian dalasi',
    bank: { rate: by.currency.rate.imfMfsIrMonthly.of(0.14, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: The Gambia, row "Crawl-like arrangement", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: The Gambia, row "Crawl-like arrangement", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: The Gambia, row "Crawl-like arrangement", column "Monetary aggregate target"',
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.07002, 2026, {
      note: 'From December to December: 6.0%',
    }),
    mayLeave: measured(
      share({ free: 1 }),
      from.usStateClimateGmb.at(
        '“Domestic investors have no limitations on investing abroad”',
        2025,
      ),
      method.moneyMayLeave,
    ),
    ownTarget: measured(
      share(0.05),
      from.gambiaStatement202608.at(
        '“inflation remained above the Central Bank’s implicit target of 5.0 percent”',
        2026,
        'The bank itself calls this target implicit, so it binds itself less than others do',
      ),
      method.bankLaws,
    ),
    lawfulAim: measured(
      share({ several: 1 }),
      from.gambiaMandate.at(
        '“Achieve and maintain price stability. Promote and maintain the stability of the currency of The Gambia”',
        2026,
        'By its law of 2018, in the words of the bank',
      ),
      method.bankLaws,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.065, 2025),
    capital: by.banks.capital.of(0.1215, 2022),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.04557737961, 2022),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(116_400_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty GM',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(0.04, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.1256, 2024, {
      note: 'Exports of fuel 0.0% of GDP, imports 12.6%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0058, 2024, {
      note: 'Exports of ores and metals 1.1% of GDP, imports 0.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0447, 2024, {
      note: 'Exports of food 13.2% of GDP, imports 8.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.152778, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00579732, 2025),
    sentHome: by.abroad.sentHome.of(0.220215, 2025),
    sentAway: by.abroad.sentAway.of(0.029637, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.1068, EUR: 0.01034, own: 0.09327, USD: 0.7896 },
      2016,
    ),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.3004, fuel: 0, metals: 0.0428 },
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
      { food: 0.1318, fuel: 0.2377, metals: 0.0083 },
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
      { all: 0.3185, bonds: 0.008725, direct: 0.01504, loans: 0.1211, reserves: 0.1736 },
      2024,
      {
        at: words(
          'IMF IIP, GMB, A_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', reserves: 'R,' },
          ' US dollars, 2024',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.8668, direct: 0.1965, loans: 0.6704 },
      2024,
      {
        at: words(
          'IMF IIP, GMB, L_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,' },
          ' US dollars, 2024',
        ),
      },
    ),
    earns: by.abroad.earns.of({ all: 0.02624, direct: 0, loans: 0.02624, reserves: 0 }, 2024, {
      at: words(
        'IMF BOP, GMB, CD_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,', reserves: 'R_F_D4P,' },
        ' US dollars, 2024',
      ),
    }),
    pays: by.abroad.pays.of({ all: 0.01179, direct: 0.006916, loans: 0.00487 }, 2024, {
      at: words(
        'IMF BOP, GMB, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2024',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.5015, EUR: 0.0674, USD: 0.4311 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: table.links.sellsTo.GMB,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 11_080_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart GMB, sum of 68 small pairs',
        note: 'All pairs come to 0 billion dollars, and the total of direct investment abroad in the record by kind to 0 billion dollars (2024), a difference of -0 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ MUS: 14_000_000 }, 2025, {
        at: 'IMF DIP, MUS, reported, INWD_D_NETLA_FALL_ALL, counterpart GMB, 2025',
        note: 'GMB does not report, so this is what MUS reports. Many companies there only pass the money on to other countries.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(2_801_736_135, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(10_482_916_120, 2025),
    growth: by.economy.growth.of(0.05731733327, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.05, 2031, { note: note.trendGrowthReal5 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.04762, 2031, {
      note: 'Middle of the last three years of the forecast: 4.8, 4.8, 4.8%',
    }),
    inflation: by.economy.inflation.of(0.1156105329, 2024),
    inflationExpected: by.economy.inflationExpected.of(0.0549782, 2031, {
      note: 'Yearly projections: 2026 7.0%, 2027 5.8%, 2028 5.3%, 2029 5.0%, 2030 5.0%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.070017 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.0575 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.0525 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.05 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.05 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.05 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.811093, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: share of GDP, year 2024',
      note: 'Taken from the UN because its parts add up to GDP and the World Bank series does not (found by the review)',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.303812, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: share of GDP, year 2024',
      note: 'Taken from the UN because its parts add up to GDP and the World Bank series does not (found by the review)',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.141068, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: share of GDP, year 2024',
      note: 'Taken from the UN because its parts add up to GDP and the World Bank series does not (found by the review)',
    }),
    exports: by.economy.exports.worldBank.of(0.08250748378, 2025),
    imports: by.economy.imports.unSnaMainAggregates.of(0.339157, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: share of GDP, year 2024',
      note: note.imports2,
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.41636, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.3142, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0685, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0286, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.23596,
          mining: 0.0056445,
          utilities: 0.018474,
          construction: 0.12855,
          info_comms: 0.024439,
          real_estate: 0.014432,
          admin_support: 0.0071136,
          public_admin: 0.036499,
          education: 0.018035,
        },
        2025,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.GMB,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.22, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0194, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0113 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5836 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.113, 2026, {
      at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Equity Risk Premium, row Gambia',
    }),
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
      { alone: 0.8024, employees: 0.05659, employers: 0.01904, helping: 0.1219 },
      2026,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:7014, ECO_AGGREGATE_AGR, 2026' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0259,
        d2: 0.0399,
        d3: 0.0496,
        d4: 0.0593,
        d5: 0.0702,
        d6: 0.0817,
        d7: 0.0972,
        d8: 0.1205,
        d9: 0.1504,
        d10: 0.3053,
      },
      2020,
      {
        at: words('PIP pip endpoint, survey IHS 2020.08, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3876, 2020, {
      at: 'PIP pip endpoint, survey IHS 2020.08, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0259,
        d2: 0.0399,
        d3: 0.0496,
        d4: 0.0593,
        d5: 0.0702,
        d6: 0.0817,
        d7: 0.0972,
        d8: 0.1205,
        d9: 0.1504,
        d10: 0.3053,
      },
      2020,
      {
        at: words(
          'PIP pip endpoint, survey IHS 2020.08, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(495.6, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.999 international dollars of 2021 a day',
      note: '4.00 a day in international dollars of 2021. The newest survey is of 2020, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3134, 2025, {
      note: note.belowPovertyLine5,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.01316,
        couple_children: 0.1352,
        couple: 0.008197,
        parent_alone: 0.01564,
        wider: 0.8278,
      },
      2023,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:7014, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2023',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9238,
          couple_children: 0.7283,
          couple: 0.9177,
          parent_alone: 0.6916,
          wider: 0.5651,
        },
        women: {
          alone: 0.6589,
          couple_children: 0.584,
          couple: 0.2688,
          parent_alone: 0.7435,
          wider: 0.5502,
        },
      },
      2023,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:7014, ',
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
          ' 2023',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.571, 2024),
    electricity: by.households.electricity.of(0.69, 2024),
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
    murders: estimatedBy(method.gapMedianPeers),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

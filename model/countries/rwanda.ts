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

export const rwanda = countryModel({
  name: 'Rwanda',
  code: 'RWA',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(14_569_341, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3701944505, '15_64': 0.5895638859, '65_plus': 0.04024166365 },
      2025,
    ),
    births: by.population.births.of(0.028062, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.026, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0262, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0323, 2024),
    yearsOfLife: by.population.yearsOfLife.of(68.017, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(34.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.1, 2026, {
      note: 'At the age of 34.7, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.68, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.02, christian: 0.927, muslim: 0.02, unaffiliated: 0.03 },
      2022,
      {
        at: 'The World Factbook, edition of January 2026, africa/rw, People and Society: Religions',
        note: 'The Factbook lists: Catholic 39.9%, Pentecostal 21.3%, Protestant 14.6%, Adventist 12.2%, other Christians 4.2%, no religion 3.0%, Muslim 2.0%, other religions 2.0%; less than 1%: Jehovah Witness, not specified, Animist (2022 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { BDI: 0.255, COD: 0.4605, KEN: 0.005, TZA: 0.0831, UGA: 0.1791 },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00154, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(5_813_024, 2025),
    employed: by.work.employed.of(5_501_272, 2025),
    unemployed: by.work.unemployed.of(0.05363, 2025),
    outForAYear: by.work.outForAYear.of(0.198779, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1590',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 22% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.63351, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.049938, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:1590',
    }),
    selfEmployed: by.work.selfEmployed.of(0.404561, 2025),
    informal: by.work.informal.of(0.90055, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1590',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.78981, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1590',
    }),
    averagePay: by.work.averagePay.of(635.904, 2024, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:1590 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.437, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.5011, 2024, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1590',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01729,
        d2: 0.0267,
        d3: 0.03088,
        d4: 0.03428,
        d5: 0.0457,
        d6: 0.06318,
        d7: 0.08671,
        d8: 0.1198,
        d9: 0.168,
        d10: 0.4075,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0311, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:1590, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0036, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:1590, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumFromAverage),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.057, 2019, {
      at: 'ILR_CBCT_NOC_RT_A (XX:16056), 2019',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.1052, middle: 0.1527, small: 0.7421 },
      2019,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:1590, making, building, mines and power, and market services, 2019',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000223 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.01368 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 68,326 primary teachers in 2024 and 6,931 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.RWA, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 44_202,
        '2': 240_242,
        '3': 70_081,
        '4': 39_435,
        '5': 838_691,
        '7': 345_731,
        '8': 136_504,
        '96': 3_786_385,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.2128,
        '2': 0.1917,
        '3': 0.4229,
        '4': 0.4468,
        '5': 0.7596,
        '6': 0.9616,
        '7': 0.9402,
        '8': 0.7556,
        '9': 0.9827,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, RWA, BA:1590, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.RWA,
    byIsic: table.jobs.byIsic.RWA,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2023),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Rwanda, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.29 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 2, y5: 3, y10: 4 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Rwanda, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 8.67',
          y5: '5 years of tenure: 13',
          y10: '10 years of tenure: 17.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.6951, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1590, 2025: 2168.333 with an end date, 951.329 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.167, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.002, 2023),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.133106, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 14.28% of GDP; over IMF WoRLD revenue G1 2024 (20.29% of GDP): 70.4% of the state income; times the state income of the WEO, 18.91% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.23259564, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0241123104, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.04351573, 2025),
    debt: by.state.debt.imfOutlook.of(0.64680511, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.872767, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.034541, 2025, {
      note: "Interest bill 2.2% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.31% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025.of(0.02239, 2023, {
      at: 'section 6, Sovereign Wealth Funds, RWA: "the fund managed assets worth $331.5 million"',
      note: 'Agaciro Development Fund. It invests mainly in Rwanda. As the US State Department reports it.',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.01418, 2025, {
      note: 'End of 2025. loans and deposits 0.0, bonds 0.0, shares 0.2 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.8728, banks: 0.1139, central_bank: 0.009315, funds: 0, others: 0.00405 },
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
      { other: 0.87194, own: 0.12806 },
      2026,
    ),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.0579452,
        income: 0.0284394,
        profit: 0.0312554,
        property: 0.00207793,
        social: 0,
        trade: 0.0133886,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 14.28% of GDP; this kind is ',
          {
            consumption: '43.5%',
            income: '21.4%',
            profit: '23.5%',
            property: '1.6%',
            trade: '10.1%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Rwandan franc',
    bank: { rate: by.currency.rate.imfMfsIrLoans.of(0.0875, 2025) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Rwanda, row "Crawl-like arrangement", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Rwanda, row "Crawl-like arrangement", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Rwanda, row "Crawl-like arrangement", column "Monetary aggregate target"',
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.123, 2026, {
      note: 'From December to December: 12.0%',
    }),
    mayLeave: measured(
      share({ limit: 1 }),
      from.usStateClimateRwa.at(
        '“regulations specify limits for sending money outside the country; the BNR must approve any transaction exceeding these limits”',
        2025,
        'The report does not name the sum',
      ),
      method.moneyMayLeave,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.103, 2024),
    capital: by.banks.capital.of(0.1238, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.2149, 2020),
    badLoans: by.banks.badLoans.of(0.0418430964, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_070_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty RW',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.03471, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0432, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 4.3%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0283, 2025, {
      note: 'Exports of ores and metals 3.4% of GDP, imports 0.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0384, 2025, {
      note: 'Exports of food 4.8% of GDP, imports 8.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0369222, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.02192, 2025),
    sentHome: by.abroad.sentHome.of(0.0400417, 2025),
    sentAway: by.abroad.sentAway.of(0.00556712, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.002086, EUR: 0.002432, own: 0.1226, USD: 0.8729 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.08026, EUR: 0.08109, own: 0.005726, USD: 0.8329 },
      2023,
      { note: note.importsBilledIn5 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.173, fuel: 0.0013, metals: 0.1123 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.211, fuel: 0.1112, metals: 0.0125 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.2248,
        bonds: 0.005639,
        derivatives: 0,
        direct: 0.006902,
        loans: 0.06881,
        reserves: 0.1293,
        shares: 0.01418,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.9898,
        bonds: 0.0387,
        derivatives: 0,
        direct: 0.2907,
        loans: 0.6516,
        shares: 0.008854,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.0009463, bonds: 0, direct: 0, loans: 0, reserves: 0.0005676, shares: 0.0003787 },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.02467, bonds: 0.002083, direct: 0.01099, loans: 0.01075, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.2621, EUR: 0.1126, USD: 0.6252 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 2% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: table.links.sellsTo.RWA,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 16_840_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart RWA, sum of 68 small pairs',
        note: 'All pairs come to 1 billion dollars, and the total of direct investment abroad in the record by kind to 0.1 billion dollars (2025), a difference of 0.9 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ MUS: 964_000_000 }, 2025, {
        at: 'IMF DIP, MUS, reported, INWD_D_NETLA_FALL_ALL, counterpart RWA, 2025',
        note: 'RWA does not report, so this is what MUS reports. Many companies there only pass the money on to other countries.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(16_372_132_990, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(60_673_096_980, 2025),
    growth: by.economy.growth.of(0.09375798342, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.07009, 2031, {
      note: 'Middle of the last three years of the forecast: 7.0, 7.0, 7.1%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.05012, 2031, {
      note: 'Middle of the last three years of the forecast: 5.0, 5.0, 5.0%',
    }),
    inflation: by.economy.inflation.of(0.05913000169, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.066661, 2031, {
      note: 'Yearly projections: 2026 12.3%, 2027 7.9%, 2028 5.0%, 2029 5.0%, 2030 5.0%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.123 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.079 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.05 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.05 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.05 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.05 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.643812757, 2025),
    investment: by.economy.investment.worldBank.of(0.3219230184, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1505683286, 2025),
    exports: by.economy.exports.worldBank.of(0.2155473145, 2025),
    imports: by.economy.imports.worldBank.of(0.351186183, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.39766, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.0286, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0485, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0402, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.20302,
          mining: 0.018728,
          utilities: 0.011588,
          construction: 0.10698,
          info_comms: 0.019156,
          real_estate: 0.062599,
          admin_support: 0.04169,
          public_admin: 0.038996,
          education: 0.031642,
        },
        2025,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.RWA,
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1602, 2024),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0122, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0073 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6023 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0003, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.195649, 2025),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.113, 2026),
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
      { alone: 0.2897, employees: 0.6589, employers: 0.01305, helping: 0.03833 },
      2024,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1590, ECO_AGGREGATE_AGR, 2024',
        note: '1% had no clear status and are spread like the rest. The newer survey of 2025 has too many people without a clear status, or is of another kind',
      },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0309,
        d2: 0.0428,
        d3: 0.0506,
        d4: 0.0584,
        d5: 0.067,
        d6: 0.0772,
        d7: 0.0899,
        d8: 0.1076,
        d9: 0.1415,
        d10: 0.3341,
      },
      2023,
      {
        at: words('PIP pip endpoint, survey EICV7 2023.77, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3936, 2023, {
      at: 'PIP pip endpoint, survey EICV7 2023.77, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0309,
        d2: 0.0428,
        d3: 0.0506,
        d4: 0.0584,
        d5: 0.067,
        d6: 0.0772,
        d7: 0.0899,
        d8: 0.1076,
        d9: 0.1415,
        d10: 0.3341,
      },
      2023,
      {
        at: words(
          'PIP pip endpoint, survey EICV7 2023.77, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(339.9, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.133 international dollars of 2021 a day',
      note: '3.13 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3858, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.08017,
        couple_children: 0.62,
        couple: 0.04483,
        parent_alone: 0.0817,
        wider: 0.1733,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:1590, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2025',
        ),
        note: "People aged 25 to 54, at work or not. Handle with care: this edition (BA:1590, 2025) stands for 560,165 people, the one of 2018 (BA:1590) for 3,143,598 people. We don't know why",
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9214,
          couple_children: 0.9373,
          couple: 0.9005,
          parent_alone: 0.907,
          wider: 0.8337,
        },
        women: {
          alone: 0.8819,
          couple_children: 0.833,
          couple: 0.8165,
          parent_alone: 0.8548,
          wider: 0.7899,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:1590, ',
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
          ' 2025',
        ),
        note: "Aged 25 to 54. Handle with care: this edition (BA:1590, 2025) stands for 560,165 people, the one of 2018 (BA:1590) for 3,143,598 people. We don't know why",
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.317, 2024),
    electricity: by.households.electricity.of(0.72, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.2233 }, 2022),
    taxOfGdp: by.homes.taxOfGdp.of(0.001368, 2025),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(3.612, 2020),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

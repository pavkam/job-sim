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

export const democraticRepublicOfTheCongo = countryModel({
  name: 'Democratic Republic of the Congo',
  code: 'COD',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(112_832_473, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4594979054, '15_64': 0.5096632598, '65_plus': 0.03083883485 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(62.074, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.4, 2026),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.77, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.014, christian: 0.959, muslim: 0.013, unaffiliated: 0.013 },
      2014,
      {
        at: 'The World Factbook, edition of January 2026, africa/cg, People and Society: Religions',
        note: 'The Factbook lists: Christian 93/1% (Roman Catholic 29.9%, Protestant 26.7%, other Christian 36.5%), Kimbanguist 2.8%, Muslim 1.3%, other (includes syncretic sects and indigenous beliefs) 1.2%, none 1.3%, unspecified 0.2% (2014 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        AGO: 0.1858,
        BDI: 0.0621,
        CAF: 0.3393,
        COG: 0.0066,
        RWA: 0.2638,
        SDN: 0.0056,
        SSD: 0.0955,
        UGA: 0.0062,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.00022, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(38_411_704, 2025),
    employed: by.work.employed.of(36_588_794, 2025),
    unemployed: by.work.unemployed.of(0.047457, 2025),
    outForAYear: by.work.outForAYear.of(0.940225, 2016, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BX:16939',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.62984, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.076934, 2020, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:7091',
    }),
    selfEmployed: by.work.selfEmployed.of(0.852104, 2025),
    informal: by.work.informal.of(0.96298, 2020, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:7091',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.93912, 2012, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:3051',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.247, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.616, 2016, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:16939',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00086,
        d2: 0.00233,
        d3: 0.00334,
        d4: 0.00401,
        d5: 0.00671,
        d6: 0.00977,
        d7: 0.01541,
        d8: 0.03217,
        d9: 0.1486,
        d10: 0.7768,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0014, 2020, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2020, survey BB:7091, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0012, 2020, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2020, survey BB:7091, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000582 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.015528 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 549,943 primary teachers in 2024 and 18,222 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.COD, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 984_114,
        '2': 1_806_728,
        '3': 1_033_486,
        '4': 160_356,
        '5': 3_720_700,
        '7': 622_189,
        '8': 699_671,
        '96': 27_561_550,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.8838,
        '2': 0.88,
        '3': 0.8893,
        '4': 0.7506,
        '5': 0.9571,
        '6': 0.998,
        '8': 0.9603,
        '9': 1,
      },
      2020,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, COD, BB:7091, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    byIsic: table.jobs.byIsic.COD,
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
    notice: by.jobLoss.notice.of({ y1: 0.969, y5: 2.262, y10: 3.877 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Congo, Dem. Rep., Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.2',
          y5: '5 years of tenure: 9.8',
          y10: '10 years of tenure: 16.8',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Congo, Dem. Rep., Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.1866, 2012, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:3051, 2012: 450.515 with an end date, 1964.299 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.01, 2022),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.105877, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 10.71% of GDP; over IMF WoRLD revenue G1 2024 (14.63% of GDP): 73.2% of the state income; times the state income of the WEO, 14.46% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.1688318, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0068990564, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlookModelled.of(-0.02427882, 2025),
    debt: by.state.debt.imfOutlookModelled.of(0.20425526, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.63786, 2024, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2024Q3',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.013653, 2025, {
      note: "Interest bill 0.3% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (0.51% in 2022)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.6379, banks: 0.02816, central_bank: 0.1373, funds: 0, others: 0.1967 },
      2023,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, COD, 2023, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: public_debt_held_abroad 2024',
        note: {
          abroad: 'The record public_debt_held_abroad, 2024.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: by.state.invests.wbInvestmentByOwner.of(0.15506, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.90397, own: 0.09603 },
      2024,
      {
        at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.CG.CD and DP.DOD.DECF.CR.CG.CD, 2024Q3',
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
        other: 0.00281092,
        consumption: 0.0344599,
        income: 0.010885,
        profit: 0.0369224,
        property: 0.000756711,
        social: 0.00994512,
        trade: 0.0100974,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 10.71% of GDP; this kind is ',
          {
            other: '2.7%',
            consumption: '32.5%',
            income: '10.3%',
            profit: '34.9%',
            property: '0.7%',
            social: '9.4%',
            trade: '9.5%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Congolese franc',
    bank: {
      rate: measured(share(0.125), from.cbRateCod.at('"Taux directeur 12,50 %"', 2026, 'Key rate')),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Democratic Rep. of the Congo, row "Other managed arrangement", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ managed: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Democratic Rep. of the Congo, row "Other managed arrangement", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Democratic Rep. of the Congo, row "Other managed arrangement", column "Monetary aggregate target"',
      note: note.managedAgainst3,
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Democratic Rep. of the Congo, row "Other managed arrangement", column "Monetary aggregate target"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.04251, 2026, {
      note: 'From December to December: 8.7%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0789, 2025),
    capital: by.banks.capital.of(0.0819, 2025),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.04922803055, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(2_857_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty CD',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.01029,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.3621, 2022),
    fuel: by.abroad.fuel.of(-0.0505, 2025, {
      note: 'Exports of fuel 1.2% of GDP, imports 6.3%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.2637, 2025, {
      note: 'Exports of ores and metals 29.1% of GDP, imports 2.7%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0224, 2025, {
      note: 'Exports of food 0.6% of GDP, imports 2.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00303993, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00316023, 2025),
    sentHome: by.abroad.sentHome.of(0.0357443, 2025),
    sentAway: by.abroad.sentAway.of(0.0156812, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of({ other: 0.02701, EUR: 0, USD: 0.973 }, 2019, {
      note: note.exportsBilledIn7,
    }),
    importsBilledIn: by.abroad.importsBilledIn.of({ other: 0.4818, EUR: 0, USD: 0.5182 }, 2019, {
      note: note.importsBilledIn6,
    }),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0111, fuel: 0.0153, metals: 0.7012 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0605, fuel: 0.1886, metals: 0.0586 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.07308 }, 2023),
    earns: by.abroad.earns.of({ all: 0.003294, direct: 0, loans: 0.003294 }, 2025, {
      at: words(
        'IMF BOP, COD, CD_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    pays: by.abroad.pays.of({ all: 0.03963, direct: 0.02496, loans: 0.01467 }, 2025, {
      at: words(
        'IMF BOP, COD, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1077, EUR: 0.0049, USD: 0.8874 },
      2025,
    ),
    agreements: by.abroad.agreements.wtoRta.of({ afcfta: 2019, comesa: 1994, sadc: 2000 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { afcfta: '1086,', comesa: '121,', sadc: '45,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: {
        afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
        comesa: 'Common Market for Eastern and Southern Africa (COMESA): a customs union.',
        sadc: 'Southern African Development Community (SADC): free trade in goods.',
      },
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.COD,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: -1288000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart COD, sum of 74 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { BEL: 256_200_000, UGA: 108_500_000, ZAF: 134_600_000 },
        2025,
        {
          note: words('COD does not report, so this is what ', {
            BEL: 'BEL reports. Many companies there only pass the money on to other countries.',
            UGA: 'UGA reports.',
            ZAF: 'ZAF reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(92_833_570_210, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(216_518_929_100, 2025),
    growth: by.economy.growth.of(0.05710718928, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.05467, 2031, {
      note: 'Middle of the last three years of the forecast: 5.5, 5.5, 5.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0627, 2031, {
      note: 'Middle of the last three years of the forecast: 6.2, 6.3, 6.4%',
    }),
    inflation: by.economy.inflation.of(0.02885851073, 2016),
    inflationExpected: by.economy.inflationExpected.of(0.0658581, 2031, {
      note: 'Yearly projections: 2026 4.3%, 2027 7.4%, 2028 7.0%, 2029 7.0%, 2030 7.0%, 2031 7.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.042509 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.07425 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.070145 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.069522 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.069521 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.069521 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5634361477, 2025),
    investment: by.economy.investment.worldBank.of(0.2814424854, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1706336301, 2025),
    exports: by.economy.exports.worldBank.of(0.403639407, 2025),
    imports: by.economy.imports.worldBank.of(0.4472272035, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.37744, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.9052, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0366, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.3883, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.022, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.10172, construction: 0.051285 }, 2024),
      estimatedBy(method.sectorUn, method.foodFactories),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.congoWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.COD,
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.2411, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0265, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0165 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6226 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.126, 2026, {
      at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Equity Risk Premium, row Congo (Democratic Republic of)',
    }),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.3, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.19773, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.7694, employees: 0.02964, employers: 0.004653, helping: 0.1963 },
      2016,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BX:16939, ECO_AGGREGATE_AGR, 2016' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0213,
        d2: 0.0336,
        d3: 0.0433,
        d4: 0.0527,
        d5: 0.0626,
        d6: 0.0741,
        d7: 0.0895,
        d8: 0.1121,
        d9: 0.1541,
        d10: 0.3567,
      },
      2020,
      {
        at: words('PIP pip endpoint, survey EGI-ODD 2020, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.4467, 2020, {
      at: 'PIP pip endpoint, survey EGI-ODD 2020, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0213,
        d2: 0.0336,
        d3: 0.0433,
        d4: 0.0527,
        d5: 0.0626,
        d6: 0.0741,
        d7: 0.0895,
        d8: 0.1121,
        d9: 0.1541,
        d10: 0.3567,
      },
      2020,
      {
        at: words(
          'PIP pip endpoint, survey EGI-ODD 2020, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(625.1, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2020, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.8183, 2025, {
      note: note.belowPovertyLine5,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02547,
        couple_children: 0.6272,
        couple: 0.03338,
        parent_alone: 0.06487,
        wider: 0.2491,
      },
      2020,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:7091, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2020',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8915,
          couple_children: 0.8786,
          couple: 0.8218,
          parent_alone: 0.9015,
          wider: 0.7122,
        },
        women: {
          alone: 0.8157,
          couple_children: 0.7273,
          couple: 0.638,
          parent_alone: 0.8886,
          wider: 0.6085,
        },
      },
      2020,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:7091, ',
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
          ' 2020',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.1967, 2024),
    electricity: by.households.electricity.of(0.225, 2024),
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
    murders: estimatedBy(method.gapMedianPeers),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

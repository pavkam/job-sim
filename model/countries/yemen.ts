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

export const yemen = countryModel({
  name: 'Yemen',
  code: 'YEM',
  region: 'Arab States',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(41_773_878, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4102040085, '15_64': 0.5643425368, '65_plus': 0.02545345473 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(69.439, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(40.1, 2026, {
      note: note.yearsLeftAtMiddleAge2,
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.21, 2021),
    beliefs: by.population.beliefs.of({ other: 0.009, muslim: 0.991 }, 2020, {
      at: 'The World Factbook, edition of January 2026, middle-east/ym, People and Society: Religions',
      note: "The Factbook lists: Muslim 99.1% (official; virtually all are citizens, an estimated 65% are Sunni and 35% are Shia), other 0.9% (includes Jewish, Baha'i, Hindu, and Christian; many are refugees or temporary foreign residents) (2020 est.). We add up the groups it names into seven.",
    }),
    cameFrom: by.population.cameFrom.of(
      {
        EGY: 0.02,
        ERI: 0.005,
        ETH: 0.0414,
        IRQ: 0.0258,
        PSE: 0.0099,
        SDN: 0.0699,
        SOM: 0.7257,
        SSD: 0.0014,
        SYR: 0.0104,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00072, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(8_176_538, 2025),
    employed: by.work.employed.of(6_771_386, 2025),
    unemployed: by.work.unemployed.of(0.171852, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.33187, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.193871, 2014, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:13360',
    }),
    selfEmployed: by.work.selfEmployed.of(0.545147, 2025),
    informal: by.work.informal.of(0.77376, 2014, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:13360',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.68365, 2014, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:13360',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.253, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: by.work.payMedian.of(0.6675, 2014, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:13360',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00367,
        d2: 0.0109,
        d3: 0.02058,
        d4: 0.03077,
        d5: 0.04652,
        d6: 0.06911,
        d7: 0.0855,
        d8: 0.1099,
        d9: 0.1606,
        d10: 0.4625,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.00057 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.021591 }, 2016, {
          at: 'SE.PRM.TCHR 2016 + SE.PRE.TCHR 2016 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: '144,824 primary teachers in 2016 and 1,375 pre-primary teachers in 2016, divided by all workers. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 7349,
        '2': 582_159,
        '3': 267_043,
        '4': 373_157,
        '5': 1_657_704,
        '7': 627_614,
        '8': 591_597,
        '96': 2_664_763,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.fillMedian),
    byIsic: table.jobs.byIsic.YEM,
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
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Yemen, Rep., Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.29 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Yemen, Rep., Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.3524, 2014, {
      at: 'EES_XTMP_SEX_RT_A, survey BA:13360, 2014',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.178, 2022),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0413124, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 1.98% of GDP; over IMF WoRLD revenue G1 2024 (6.44% of GDP): 30.8% of the state income; times the state income of the WEO, 13.42% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.17327539, 2025),
    onWelfare: by.state.onWelfare.of(0.0705807, 2012),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0081872302, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.03907012, 2025),
    debt: estimatedBy(method.fillMedian),
    interestPaid: estimatedBy(method.fillMedian),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.00829, 2018),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0,
        consumption: 0,
        income: 0.0218764,
        profit: 0.0112696,
        property: 0,
        social: 2.50261e-9,
        trade: 0.00816641,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 1.98% of GDP; this kind is ',
          { income: '53.0%', profit: '27.3%', trade: '19.8%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Yemeni rial',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Yemen, row "Floating", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Yemen, row "Floating", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Yemen, row "Floating", column "Monetary aggregate target"',
      note: note.managedAgainst3,
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Yemen, row "Floating", column "Monetary aggregate target"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.05, 2026, { note: '' }),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(388_600_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty YE',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    metals: by.abroad.metals.of(0.0001, 2018, {
      note: 'Exports of ores and metals 0.1% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0297, 2018, {
      note: 'Exports of food 2.5% of GDP, imports 5.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00319307, 2016),
    travellersSpend: by.abroad.travellersSpend.of(0.00156081, 2016),
    sentHome: by.abroad.sentHome.of(0.120397, 2016),
    sentAway: by.abroad.sentAway.of(0.0106233, 2016),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1089, fuel: 0.2707, metals: 0.0022 },
      2015,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2013, 2014, 2015',
        ),
        note: 'Old: the country has not reported its trade since 2015.',
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.3306, fuel: 0.0388, metals: 0.0042 },
      2015,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2013, 2014, 2015',
        ),
        note: 'Old: the country has not reported its trade since 2015.',
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.4091, EUR: 0.01528, USD: 0.5756 },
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
  },

  links: {
    sellsTo: table.links.sellsTo.YEM,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 27_020_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart YEM, sum of 63 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BHR: 15_270_000,
          CHN: 11_120_000,
          CYP: 35_340_000,
          KOR: 10_520_000,
          MAR: 21_640_000,
          NLD: -52880000,
        },
        2025,
        {
          note: words('YEM does not report, so this is what ', {
            BHR: 'BHR reports.',
            CHN: 'CHN reports.',
            CYP: 'CYP reports. Many companies there only pass the money on to other countries.',
            KOR: 'KOR reports.',
            MAR: 'MAR reports.',
            NLD: 'NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ SAU: 4_363_000_000 }, 2023, {
        at: 'IMF DIP, SAU, reported, INWD_D_NETLA_FALL_ALL, counterpart YEM, 2023',
        note: 'YEM does not report, so this is what SAU reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.imfOutlook.of(8_069_016_000, 2024, {
      note: "The World Bank's figures stop in 2018 at 21.6 billion dollars (the IMF has 11.5 billion for that year). This is the IMF's newest year that is not a projection",
    }),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(92_755_605_480, 2013),
    growth: by.economy.growth.of(0.00752447593, 2018),
    usualGrowth: by.economy.usualGrowth.of(0.02, 2031, {
      note: 'Middle of the last three years of the forecast: 1.5, 2.0, 2.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.07333, 2031, {
      note: 'Middle of the last three years of the forecast: 8.0, 7.3, 6.7%',
    }),
    inflation: by.economy.inflation.of(0.08104725836, 2014),
    inflationExpected: by.economy.inflationExpected.of(0.112751, 2031, {
      note: 'Yearly projections: 2026 5.0%, 2027 17.0%, 2028 13.0%, 2029 12.0%, 2030 11.0%, 2031 10.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.05 }, 2026, { note: note.inflationExpectedByYear }),
      by.economy.inflationByYear.of({ '2027': 0.17 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.13 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.12 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.11 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.1 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(1.233977664, 2018),
    investment: by.economy.investment.worldBank.of(0.06176710784, 2018),
    stateBuys: by.economy.stateBuys.worldBank.of(0.08991140807, 2018),
    exports: by.economy.exports.worldBank.of(0.08756102383, 2018),
    imports: by.economy.imports.worldBank.of(0.4732172034, 2018),
    goesToWorkers: by.economy.goesToWorkers.of(0.32383, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(16.2981, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0272, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0488, 2018),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.2047, construction: 0.042843 }, 2024),
      estimatedBy(method.sectorUn, method.foodFactories),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: estimatedBy(method.fillMedian),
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
    bankLoans: estimatedBy(method.banksFill),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadFill),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadFill),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.198, 2026, {
      at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Equity Risk Premium, row Yemen, Republic',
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
      { alone: 0.4094, employees: 0.2418, employers: 0.08019, helping: 0.2687 },
      2014,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:13360, ECO_AGGREGATE_AGR, 2014' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0301,
        d2: 0.0429,
        d3: 0.0527,
        d4: 0.062,
        d5: 0.0711,
        d6: 0.0819,
        d7: 0.0961,
        d8: 0.1162,
        d9: 0.1527,
        d10: 0.2943,
      },
      2014,
      {
        at: words('PIP pip endpoint, survey HBS 2014, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2014, 12 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.3671, 2014, {
      at: 'PIP pip endpoint, survey HBS 2014, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2014, 12 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0301,
        d2: 0.0429,
        d3: 0.0527,
        d4: 0.062,
        d5: 0.0711,
        d6: 0.0819,
        d7: 0.0961,
        d8: 0.1162,
        d9: 0.1527,
        d10: 0.2943,
      },
      2014,
      {
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2014, 12 years old: it may no longer show how income is shared today',
      },
    ),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.gapMedianPeers),
    mortgages: estimatedBy(method.fillMedian),
    otherDebt: estimatedBy(method.fillMedian),
    shortOfMoney: estimatedBy(method.fillMedian),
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
    povertyLine: by.households.povertyLine.of(726.6, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2014, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.7381, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2014, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.002332,
        couple_children: 0.4791,
        couple: 0.01956,
        parent_alone: 0.01074,
        wider: 0.4883,
      },
      2014,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:13360, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2014',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.5819,
          couple_children: 0.8574,
          couple: 0.8441,
          parent_alone: 0.7551,
          wider: 0.7525,
        },
        women: {
          alone: 0.09137,
          couple_children: 0.04982,
          couple: 0.09521,
          parent_alone: 0.2095,
          wider: 0.04745,
        },
      },
      2014,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:13360, ',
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
          ' 2014',
        ),
        note: {
          'women.alone': 'Aged 25 to 54. The ILO marks it as unreliable (U)',
          rest: 'Aged 25 to 54',
        },
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.1749, 2019),
    electricity: by.households.electricity.of(0.863, 2024),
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
    murders: by.crime.murders.of(5.81, 2013),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

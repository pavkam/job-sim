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

export const sudan = countryModel({
  name: 'Sudan',
  code: 'SDN',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(51_662_147, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4021333898, '15_64': 0.5639964541, '65_plus': 0.03387015609 },
      2025,
    ),
    births: by.population.births.of(0.032996, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.041, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0384, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0472, 2024),
    yearsOfLife: by.population.yearsOfLife.of(66.521, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(40.1, 2026, {
      note: 'At the age of 33.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(3.16, 2021),
    cameFrom: table.population.cameFrom.SDN,
    netMigration: by.population.netMigration.of(-0.00278, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(10_949_150, 2022),
    employed: by.work.employed.of(10_124_679, 2022),
    unemployed: by.work.unemployed.of(0.0753, 2022),
    outForAYear: by.work.outForAYear.of(0.704814, 2022, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1603',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 10% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.37523, 2022),
    forTheState: by.work.forTheState.workSurveys.of(0.121268, 2022, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:1603',
    }),
    selfEmployed: by.work.selfEmployed.of(0.46521, 2022),
    informal: by.work.informal.of(0.94194, 2022, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1603',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.91535, 2022, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1603',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.233, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.5167, 2022, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1603',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    bornAbroad: by.work.bornAbroad.of(0.0168, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BA:1603, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0267, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BA:1603, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.03424, middle: 0.09164, small: 0.8741 },
      2022,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:1603, making, building, mines and power, and market services, 2022',
        note: 'Everyone at work, by the size of the place where they work, so a branch of a large company can count as small. Without farms and the state. 8% did not know the size and are left out',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.001055 }, 2017),
        by.jobs.workers.of({ primary_teach: 0.023172 }, 2019, {
          at: 'SE.PRM.TCHR 2019 + SE.PRE.TCHR 2017 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 193,338 primary teachers in 2019 and 41,270 pre-primary teachers in 2017, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.SDN, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 143_845,
        '2': 665_816,
        '3': 182_619,
        '4': 66_286,
        '5': 2_172_425,
        '7': 916_386,
        '8': 434_261,
        '96': 5_543_042,
      },
      2022,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '0': 0.8039, '2': 0.5781, '3': 0.6521, '5': 0.9333, '6': 0.9827, '8': 0.9379, '9': 0.979 },
      2022,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, SDN, BA:1603, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.SDN,
    byIsic: table.jobs.byIsic.SDN,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Sudan, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 0',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.2032, 2022, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1603, 2022: 183.871 with an end date, 720.801 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.106, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.007, 2019),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0151085, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 1.95% of GDP; over IMF WoRLD revenue G1 2024 (3.92% of GDP): 49.7% of the state income; times the state income of the WEO, 3.04% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.0613419, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0059154689, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlookModelled.of(-0.0309583, 2025),
    debt: by.state.debt.imfOutlookModelled.of(2.0439866, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.0010049, 2025),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.00000722399,
        consumption: 0.00978669,
        income: 0.000423398,
        profit: 0.001828,
        property: 0.00000240417,
        social: 0,
        trade: 0.00306079,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 1.95% of GDP; this kind is ',
          { consumption: '64.8%', income: '2.8%', profit: '12.1%', trade: '20.3%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Sudanese pound',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Sudan, row "Stabilized arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Sudan, row "Stabilized arrangement", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Sudan, row "Stabilized arrangement", column "Other"',
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Sudan, row "Stabilized arrangement", column "Other"',
      note: note.policySteers,
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.413, 2026, {
      note: 'From December to December: 43.5%',
    }),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_699_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SD',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.09752,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0158, 2018, {
      note: 'Exports of fuel 1.5% of GDP, imports 3.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.001, 2018, {
      note: 'Exports of ores and metals 0.1% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0182, 2018, {
      note: 'Exports of food 5.4% of GDP, imports 7.3%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.000714698, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00123356, 2025),
    sentHome: by.abroad.sentHome.of(0.000198472, 2025),
    sentAway: by.abroad.sentAway.of(0.000352113, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.3287, fuel: 0.0869, metals: 0.0085 },
      2018,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2016, 2017, 2018',
        ),
        note: 'Old: the country has not reported its trade since 2018.',
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.2736, fuel: 0.088, metals: 0.0067 },
      2018,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2016, 2017, 2018',
        ),
        note: note.worldPriceShareImports2,
      },
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.00002831,
        bonds: 0,
        direct: 0.000006788,
        loans: 0.00001992,
        reserves: 0,
        shares: 0.000001602,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.04016, bonds: 0, direct: 4.357e-7, loans: 2.025e-7, shares: 0.04016 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.4567, EUR: 0.06242, USD: 0.4809 },
      2025,
    ),
    agreements: by.abroad.agreements.wtoRta.of({ comesa: 1994, gstp: 1989, pafta: 1998 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { comesa: '121,', gstp: '146,', pafta: '16,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: {
        comesa: 'Common Market for Eastern and Southern Africa (COMESA): a customs union.',
        gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
        pafta: 'Pan-Arab Free Trade Area (PAFTA): free trade in goods.',
      },
    }),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 36_020_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart SDN, sum of 72 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ BHR: 106_800_000, CIV: 81_830_000 }, 2025),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ SAU: 122_100_000 }, 2023, {
        at: 'IMF DIP, SAU, reported, INWD_D_NETLA_FALL_ALL, counterpart SDN, 2023',
        note: 'SDN does not report, so this is what SAU reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(60_162_634_570, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(113_257_494_700, 2025),
    growth: by.economy.growth.of(0.03064279342, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.08, 2031, {
      note: 'Middle of the last three years of the forecast: 8.0, 8.0, 8.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.11749, 2031, {
      note: 'Middle of the last three years of the forecast: 12.1, 11.7, 11.7%',
    }),
    inflation: by.economy.inflation.of(1.388084602, 2022),
    inflationExpected: by.economy.inflationExpected.of(0.244496, 2031, {
      note: 'Yearly projections: 2026 41.3%, 2027 50.9%, 2028 23.7%, 2029 12.3%, 2030 12.0%, 2031 12.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.413 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.50933 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.23654 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.12303 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.12 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.12 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.815413845, 2025),
    investment: by.economy.investment.worldBank.of(0.007342918727, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1790023968, 2025),
    exports: by.economy.exports.worldBank.of(0.01103042027, 2025),
    imports: by.economy.imports.worldBank.of(0.01278888257, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.36307, 2022),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.1638, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0401, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1275, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.22076, construction: 0.026902 }, 2024),
      estimatedBy(method.sectorUn),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.SDN,
      estimatedBy(method.kindPayGroup, method.fillMedian),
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
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0381, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0242 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6369 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.309, 2026),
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
    workers: by.farms.workers.of(
      { alone: 0.4158, employees: 0.2743, employers: 0.08255, helping: 0.2274 },
      2022,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1603, ECO_AGGREGATE_AGR, 2022' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0317,
        d2: 0.0466,
        d3: 0.056,
        d4: 0.0647,
        d5: 0.0747,
        d6: 0.0863,
        d7: 0.0997,
        d8: 0.1169,
        d9: 0.1458,
        d10: 0.2778,
      },
      2014,
      {
        at: words('PIP pip endpoint, survey NBHS 2014, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3424, 2014, {
      at: 'PIP pip endpoint, survey NBHS 2014, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2014, 12 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0317,
        d2: 0.0466,
        d3: 0.056,
        d4: 0.0647,
        d5: 0.0747,
        d6: 0.0863,
        d7: 0.0997,
        d8: 0.1169,
        d9: 0.1458,
        d10: 0.2778,
      },
      2014,
      {
        at: words(
          'PIP pip endpoint, survey NBHS 2014, welfare_type=consumption; ',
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
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2014, 12 years old: it may no longer show how income is shared today',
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
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(967.3, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.009 international dollars of 2021 a day',
      note: '3.01 a day in international dollars of 2021. The newest survey is of 2014, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.413, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2014, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.001183,
        couple_children: 0.587,
        couple: 0.03206,
        parent_alone: 0.02476,
        wider: 0.355,
      },
      2011,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:1603, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2011',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 1,
          couple_children: 0.9216,
          couple: 0.9326,
          parent_alone: 0.734,
          wider: 0.7794,
        },
        women: {
          alone: 0.6903,
          couple_children: 0.2245,
          couple: 0.201,
          parent_alone: 0.613,
          wider: 0.2648,
        },
      },
      2011,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:1603, ',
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
          ' 2011',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.186, 2017),
    electricity: by.households.electricity.of(0.66, 2024),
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
    murders: by.crime.murders.of(5.148, 2008),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

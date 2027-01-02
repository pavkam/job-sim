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

export const tonga = countryModel({
  name: 'Tonga',
  code: 'TON',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(103_742, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3491980104, '15_64': 0.5822955023, '65_plus': 0.06850648725 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(73.07, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(39.2, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.6, 2026, {
      note: 'At the age of 39.2, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.73, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.022, christian: 0.973, unaffiliated: 0.006 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, australia-oceania/tn, People and Society: Religions',
        note: "The Factbook lists: Protestant 63.9% (Free Wesleyan Church 34.2%, Free Church of Tonga 11.3%, Church of Tonga 6.8%, Seventh Day Adventist 2.5%, Assembly of God 2.5%, Tokaikolo/Maamafo'ou 1.5%, Constitutional Church of Tonga 1.2%, other Protestant 4%), Church of Jesus Christ 19.7%, Roman Catholic 13.7%, other 2.1%, none 0.6%, no answer 0.1% (2021 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { CHN: 0.0304, FJI: 0.1257, IND: 0.0472, JPN: 0.0173, WSM: 0.0581 },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.01985, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(34_720, 2025),
    employed: by.work.employed.of(34_083, 2025),
    unemployed: by.work.unemployed.of(0.018347, 2025),
    outForAYear: by.work.outForAYear.of(0.044503, 2018, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / (DUR_AGGREGATE_TOTAL - DUR_AGGREGATE_X); survey BA:1712',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. A newer survey was passed over: in 2023 the number for 12 months or more is missing.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.51425, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.247694, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:16119',
    }),
    selfEmployed: by.work.selfEmployed.of(0.417363, 2025),
    informal: by.work.informal.of(0.59206, 2023, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1712',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.46798, 2023, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1712',
    }),
    averagePay: by.work.averagePay.of(7953.432, 2023, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:1712 (monthly average of employees times 12)',
    }),
    readyForAi: estimatedBy(method.aiPreparednessFill),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8267, 2023, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1712',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01547,
        d2: 0.03361,
        d3: 0.04709,
        d4: 0.05782,
        d5: 0.06994,
        d6: 0.08424,
        d7: 0.1006,
        d8: 0.1245,
        d9: 0.1616,
        d10: 0.3051,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0222, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BB:16119, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.02, 2023, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2023, survey BA:1712, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.08987, middle: 0.2792, small: 0.6309 },
      2023,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:1712, making, building, mines and power, and market services, 2023',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. ILO flags 20–49, 50 or more in manufacturing as unreliable (U). ILO flags 1 in construction as unreliable (U). The survey lacks these sizes in mining and utilities — 1 (blank, U), 2–4 (blank, U). In mining and utilities the total differs from the counts shown by 54 people. We leave that difference unassigned. ILO flags 20–49 in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.030279 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2015 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 818 primary teachers in 2024 and 214 pre-primary teachers in 2015, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.TON, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      { '1': 1240, '2': 3826, '3': 2096, '4': 1324, '5': 4485, '7': 6876, '8': 1721, '96': 12_516 },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.1252,
        '2': 0.1337,
        '3': 0.1779,
        '4': 0.1944,
        '5': 0.6052,
        '7': 0.7782,
        '8': 0.6192,
        '9': 0.7458,
      },
      2023,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, TON, BA:1712, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.TON,
    byIsic: table.jobs.byIsic.TON,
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
    notice: estimatedBy(method.highestOfSimilar),
    severance: estimatedBy(method.highestOfSimilar),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.1175, 2023, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1712, 2023: 1.92 with an end date, 14.423 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.767, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.173737, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 18.23% of GDP; over IMF WoRLD revenue G1 2024 (51.45% of GDP): 35.4% of the state income; times the state income of the WEO, 49.02% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.47848872, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0340475059, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(0.01175383, 2025),
    debt: by.state.debt.imfOutlook.of(0.26929161, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.223928, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.worldBank.of(0.015827, 2023, {
      note: "Interest paid by the central government, 0.6% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.56% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.02324, 2024),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.2239, banks: 0.08577, central_bank: 0.000004941, funds: 0, others: 0.6903 },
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
      { other: 0.22393, own: 0.77607 },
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
        other: 0.00829758,
        consumption: 0.121478,
        income: 0.0138908,
        profit: 0.0154867,
        property: 0,
        social: 0,
        trade: 0.0145839,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 18.23% of GDP; this kind is ',
          {
            other: '4.8%',
            consumption: '69.9%',
            income: '8.0%',
            profit: '8.9%',
            trade: '8.4%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 14.2 million TOP in 2024 for the whole state, published by the OECD under heading 1300. That is 4.78% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Tongan paʻanga',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Tonga, row "Other managed arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ managed: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Tonga, row "Other managed arrangement", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Tonga, row "Other managed arrangement", column "Other"',
      note: note.managedAgainst3,
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Tonga, row "Other managed arrangement", column "Other"',
      note: note.policySteers,
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03828, 2026, {
      note: 'From December to December: 7.1%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0151, 2025),
    capital: by.banks.capital.of(0.1508, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.3054, 2020),
    badLoans: by.banks.badLoans.of(0.1347103545, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(54_270_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty TO',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.084, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 8.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0036, 2025, {
      note: 'Exports of ores and metals 0.0% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.132, 2025, {
      note: 'Exports of food 0.2% of GDP, imports 13.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.1086, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0997005, 2025),
    sentHome: by.abroad.sentHome.of(0.390487, 2025),
    sentAway: by.abroad.sentAway.of(0.0434536, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.2649, EUR: 0, own: 0.1367, USD: 0.5985 },
      2024,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.4865, EUR: 0.002374, own: 0.00006488, USD: 0.5111 },
      2024,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.074, fuel: 0, metals: 0.0007 },
      2025,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2022, 2023, 2025',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.2103, fuel: 0.1445, metals: 0.0045 },
      2025,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2022, 2023, 2025',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.7623,
        bonds: 0.02324,
        derivatives: 0,
        direct: 0.06597,
        loans: 0.05181,
        reserves: 0.6212,
        shares: 0.0000652,
      },
      2024,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.8298, bonds: 0, derivatives: 0, direct: 0.2785, loans: 0.5508, shares: 0.0004044 },
      2024,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.0124,
        bonds: 0,
        direct: 0.0003641,
        loans: 0.000003275,
        reserves: 0.01204,
        shares: 0,
      },
      2024,
    ),
    pays: by.abroad.pays.of(
      { all: 0.03501, bonds: 0, direct: 0.03114, loans: 0.003864, shares: 0.000006036 },
      2024,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of({ other: 0.6086, EUR: 0, USD: 0.3914 }, 2025),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: table.links.sellsTo.TON,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 568_100 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart TON, sum of 66 small pairs',
        note: 'All pairs come to 0 billion dollars, and the total of direct investment abroad in the record by kind to 0 billion dollars (2024), a difference of -0 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ CHN: 5_986_000 }, 2025, {
        at: 'IMF DIP, CHN, reported, INWD_D_NETLA_FALL_ALL, counterpart TON, 2025',
        note: 'TON does not report, so this is what CHN reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(683971011.8, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(916239265.6, 2025),
    growth: by.economy.growth.of(0.04406040194, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01549, 2031, { note: note.trendGrowthReal }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03035, 2031, {
      note: 'Middle of the last three years of the forecast: 3.4, 3.0, 3.0%',
    }),
    inflation: by.economy.inflation.of(0.05592766421, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0433978, 2031, {
      note: 'Yearly projections: 2026 3.8%, 2027 7.5%, 2028 5.3%, 2029 3.4%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.038277 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.075231 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.053215 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.034304 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.029755 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.030351 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(1.037406631, 2025),
    investment: by.economy.investment.worldBank.of(0.2409801079, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2295448453, 2025),
    exports: by.economy.exports.worldBank.of(0.1726019874, 2025),
    imports: by.economy.imports.worldBank.of(0.6359914666, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.43681, 2025),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0004, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.18567,
          mining: 0.0066704,
          utilities: 0.011725,
          construction: 0.10294,
          info_comms: 0.033656,
          real_estate: 0.12981,
          admin_support: 0.0031658,
          public_admin: 0.067412,
          education: 0.039792,
        },
        2024,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.TON,
      estimatedBy(method.kindPayGroup, method.fillMedian),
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0756, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0216, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0122 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5632 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0008, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: estimatedBy(method.fillMedian),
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
      { alone: 0.7497, employees: 0.07366, employers: 0.138, helping: 0.03864 },
      2018,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1712, ECO_AGGREGATE_AGR, 2018',
        note: note.farmWorkersByStatus5,
      },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0396,
        d2: 0.0538,
        d3: 0.0642,
        d4: 0.0742,
        d5: 0.0832,
        d6: 0.0923,
        d7: 0.1056,
        d8: 0.1212,
        d9: 0.1457,
        d10: 0.2201,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey HIES 2021, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.271, 2021, {
      at: 'PIP pip endpoint, survey HIES 2021, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0396,
        d2: 0.0538,
        d3: 0.0642,
        d4: 0.0742,
        d5: 0.0832,
        d6: 0.0923,
        d7: 0.1056,
        d8: 0.1212,
        d9: 0.1457,
        d10: 0.2201,
      },
      2021,
      {
        at: words(
          'PIP pip endpoint, survey HIES 2021, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(2600, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 7.41 international dollars of 2021 a day',
      note: '7.41 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1381, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.0183,
        couple_children: 0.3662,
        couple: 0.0221,
        parent_alone: 0.0261,
        wider: 0.5673,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:16119, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2025',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8036,
          couple_children: 0.8908,
          couple: 0.8551,
          parent_alone: 0.9631,
          wider: 0.8014,
        },
        women: {
          alone: 0.6775,
          couple_children: 0.6022,
          couple: 0.6199,
          parent_alone: 0.7453,
          wider: 0.5498,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:16119, ',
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
        note: {
          'men.parent_alone': 'Aged 25 to 54. The ILO marks it as unreliable (U)',
          rest: 'Aged 25 to 54',
        },
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.6744, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0436 }, 2021),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.946, 2019),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { westAfricanFranc } from '../money/westAfricanFranc';

export const niger = countryModel({
  name: 'Niger',
  code: 'NER',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(27_917_831, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4622636515, '15_64': 0.5115563598, '65_plus': 0.0261799887 },
      2025,
    ),
    births: by.population.births.of(0.04142, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.04, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0604, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0706, 2024),
    yearsOfLife: by.population.yearsOfLife.of(61.433, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(32, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(40, 2026, {
      note: 'At the age of 32.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.48, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.041, christian: 0.003, muslim: 0.955, unaffiliated: 0.001 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, africa/ng, People and Society: Religions',
        note: 'The Factbook lists: Muslim 95.5%, ethnic religionist 4.1%, Christian 0.3%, agnostics and other 0.1% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        BEN: 0.0657,
        BFA: 0.0709,
        CIV: 0.0052,
        CMR: 0.0015,
        DZA: 0.0017,
        GHA: 0.0062,
        MLI: 0.3126,
        NGA: 0.4446,
        SDN: 0.0051,
        SEN: 0.0042,
        TCD: 0.0042,
        TGO: 0.0356,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00002, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(11_914_937, 2025),
    employed: by.work.employed.of(11_868_060, 2025),
    unemployed: by.work.unemployed.of(0.003934, 2025),
    outForAYear: by.work.outForAYear.of(0.479682, 2022, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BB:13367',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.79367, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.017857, 2022, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:13367',
    }),
    selfEmployed: by.work.selfEmployed.of(0.89148, 2025),
    informal: by.work.informal.of(0.9847, 2022, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:13367',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.94509, 2022, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:13367',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.326, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.666, 2022, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:13367',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00072,
        d2: 0.0017,
        d3: 0.00257,
        d4: 0.00351,
        d5: 0.00612,
        d6: 0.01013,
        d7: 0.01519,
        d8: 0.02467,
        d9: 0.0543,
        d10: 0.8811,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0108, 2017, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2017, survey BA:14071, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0063, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BB:13367, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.005478, middle: 0.01739, small: 0.9771 },
      2017,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:14071, making, building, mines and power, and market services, 2017',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 67,305 with unknown size. The shares cover 990,860 with a known size. ILO flags 20–49, 50 or more in manufacturing as unreliable (U). The survey lacks these sizes in construction — 20–49 (blank, U), 50 or more (blank, U). In construction the total differs from the counts shown by 1,886 people. We leave that difference unassigned. ILO flags 10–19 in construction as unreliable (U). The survey lacks these sizes in mining and utilities — 10–19 (blank, U), 20–49 (blank, U). In mining and utilities the total differs from the counts shown by 1,588 people. We leave that difference unassigned. ILO flags 5–9, 50 or more in mining and utilities as unreliable (U). ILO flags 20–49, 50 or more in market services as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000084 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.006343 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 69,636 primary teachers in 2024 and 5,643 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.NER, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 11_866,
        '2': 166_353,
        '3': 69_018,
        '4': 68_884,
        '5': 2_039_665,
        '7': 430_046,
        '8': 40_766,
        '96': 9_041_460,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '0': 0.3507, '2': 0.4775, '3': 0.5689, '4': 0.4611, '5': 0.9535, '6': 1, '9': 0.9723 },
      2022,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, NER, BB:13367, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      { B: 0, C: 0, D: 0, F: 0, I: 0, L: 0, O: 0.8869, P: 0.6742, Q: 0.515, S: 0.0231, T: 0 },
      2022,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, NER, BB:13367, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.NER,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, { note: note.benefitCoverage3 }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 1.2, y5: 2, y10: 3.5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Niger, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 5.2',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 15.17',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.2981, 2017, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:14071, 2017: 136.259 with an end date, 320.781 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.058, 2015),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.0927814, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 6.72% of GDP; over IMF WoRLD revenue G1 2024 (9.16% of GDP): 73.3% of the state income; times the state income of the WEO, 12.65% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.15561301, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0097196257, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.02910129, 2025),
    debt: by.state.debt.imfOutlook.of(0.45534355, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.038323, 2025, {
      note: 'Interest bill 1.7% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0, 2024),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: by.state.invests.wbInvestmentByOwner.of(0.02792, 2024),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: note.budgetRuleState4,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0091189,
        consumption: 0.0416694,
        income: 0.00874528,
        profit: 0.022846,
        property: 0.00197519,
        social: 0,
        trade: 0.00842661,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 6.72% of GDP; this kind is ',
          {
            other: '9.8%',
            consumption: '44.9%',
            income: '9.4%',
            profit: '24.6%',
            property: '2.1%',
            social: '0.0%',
            trade: '9.1%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: westAfricanFranc,

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Niger, row "Conventional peg", column "Exchange rate anchor, euro", WAEMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(-0.01894, 2026, {
      note: 'From December to December: 8.9%',
    }),
    aim: by.money.aim.bdfFrancs.of({ law: 1 }, 2026),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(413_500_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty NE',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.00101,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.0948, 2025, {
      note: 'Exports of fuel 11.6% of GDP, imports 2.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0011, 2025, {
      note: 'Exports of ores and metals 0.0% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0596, 2025, {
      note: 'Exports of food 0.3% of GDP, imports 6.2%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00388596, 2024),
    travellersSpend: by.abroad.travellersSpend.of(0.00484836, 2024),
    sentHome: by.abroad.sentHome.of(0.0329647, 2024),
    sentAway: by.abroad.sentAway.of(0.0236269, 2024),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.01289, EUR: 0.549, USD: 0.4381 },
      2023,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.00000679, EUR: 0.7843, USD: 0.2157 },
      2023,
      { note: note.importsBilledIn6 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0605, fuel: 0.3749, metals: 0.2006 },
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
      { food: 0.2409, fuel: 0.0759, metals: 0.0056 },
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
        all: 0.1089,
        bonds: 0.02084,
        derivatives: 0,
        direct: 0.01553,
        loans: 0.01891,
        reserves: 0.05256,
        shares: 0.001073,
      },
      2024,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.038, bonds: 0.2144, derivatives: 0, direct: 0.516, loans: 0.3066, shares: 0.001038 },
      2024,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.003014,
        bonds: 0.001426,
        direct: 0.0005952,
        loans: 0.0009423,
        reserves: 0,
        shares: 0.00005111,
      },
      2024,
    ),
    pays: by.abroad.pays.of(
      { all: 0.021, bonds: 0.007166, direct: 0.007913, loans: 0.005925, shares: 5.014e-7 },
      2024,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.3161, EUR: 0.1164, USD: 0.5675 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: table.links.sellsTo.NER,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 20_000_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart NER, sum of 72 small pairs',
        note: 'All pairs come to 0.6 billion dollars, and the total of direct investment abroad in the record by kind to 0.3 billion dollars (2024), a difference of 0.3 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ FRA: 23_670_000, HUN: 550_300_000 }, 2025),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(21_229_612_230, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(60_718_736_110, 2025),
    growth: by.economy.growth.of(0.06892756483, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.06, 2031, {
      note: 'Middle of the last three years of the forecast: 6.0, 6.0, 6.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02, 2031),
    inflation: by.economy.inflation.of(-0.04454708041, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0134036, 2031, {
      note: 'Yearly projections: 2026 -1.9%, 2027 2.0%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': -0.018944 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.02 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6946508354, 2025),
    investment: by.economy.investment.worldBank.of(0.2167245313, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1131245651, 2025),
    exports: by.economy.exports.worldBank.of(0.1341431471, 2025),
    imports: by.economy.imports.worldBank.of(0.1645888706, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.27758, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.9372, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0471, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0641, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.45911,
          mining: 0.067926,
          utilities: 0.012157,
          construction: 0.03351,
          info_comms: 0.012994,
          real_estate: 0.010275,
          admin_support: 0.013385,
          public_admin: 0.063421,
          education: 0.026026,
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
          agri: 0.03385,
          mining: 0.1868,
          construction: 0.3343,
          info_comms: 0.1776,
          real_estate: 0.01539,
          admin_support: 0.3047,
          public_admin: 0.4065,
          education: 0.8419,
          arts_sport: 0.3042,
        },
        2024,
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
            ' 2024',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.NER,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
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
    loanRate: estimatedBy(method.loanRateOwnGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0104, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0075 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.7224 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0004, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.172, 2026),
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
    workers: by.farms.workers.of({ alone: 0.6901, employees: 0.1095, helping: 0.2004 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:14071, ECO_AGGREGATE_AGR, 2017',
      note: 'Employers are not told apart and stand among those on their own. 1% had no clear status and are spread like the rest. The newer survey of 2022 has too many people without a clear status, or is of another kind',
    }),
    eatenAtHome: by.farms.eatenAtHome.of(0.671, 2019),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0378,
        d2: 0.0496,
        d3: 0.0578,
        d4: 0.0658,
        d5: 0.0746,
        d6: 0.0839,
        d7: 0.0954,
        d8: 0.1128,
        d9: 0.1442,
        d10: 0.2781,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey EHCVM 2021.5, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3286, 2021, {
      at: 'PIP pip endpoint, survey EHCVM 2021.5, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0378,
        d2: 0.0496,
        d3: 0.0578,
        d4: 0.0658,
        d5: 0.0746,
        d6: 0.0839,
        d7: 0.0954,
        d8: 0.1128,
        d9: 0.1442,
        d10: 0.2781,
      },
      2021,
      {
        at: words(
          'PIP pip endpoint, survey EHCVM 2021.5, welfare_type=consumption; ',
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
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(445.5, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.535, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.005825,
        couple_children: 0.52,
        couple: 0.01441,
        parent_alone: 0.02694,
        wider: 0.4329,
      },
      2014,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:13367, ',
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
          alone: 0.8108,
          couple_children: 0.9769,
          couple: 0.9656,
          parent_alone: 1,
          wider: 0.8912,
        },
        women: {
          alone: 0.9437,
          couple_children: 0.6881,
          couple: 0.5449,
          parent_alone: 0.8264,
          wider: 0.676,
        },
      },
      2014,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:13367, ',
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
        note: words('Aged 25 to ', {
          rest: '54',
          'men.parent_alone women.alone': '54. The ILO marks it as unreliable (U)',
        }),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.3947, 2025),
    electricity: by.households.electricity.of(0.213, 2024),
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
    murders: by.crime.murders.of(4.418, 2012),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

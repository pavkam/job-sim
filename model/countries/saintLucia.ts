import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { easternCaribbeanDollar } from '../money/easternCaribbeanDollar';

export const saintLucia = countryModel({
  name: 'Saint Lucia',
  code: 'LCA',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(180_149, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1724516928, '15_64': 0.7279113401, '65_plus': 0.09963696718 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(72.846, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(42.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(33.4, 2026, {
      note: 'At the age of 42.7, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(5.27, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.037, christian: 0.904, unaffiliated: 0.059 },
      2010,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/st, People and Society: Religions',
        note: "The Factbook lists: Roman Catholic 61.5%, Protestant 25.5% (includes Seventh Day Adventist 10.4%, Pentecostal 8.9%, Baptist 2.2%, Anglican 1.6%, Church of God 1.5%, other Protestant 0.9%), other Christian 3.4% (includes Evangelical 2.3% and Jehovah's Witness 1.1%), Rastafarian 1.9%, other 0.4%, none 5.9%, unspecified 1.4% (2010 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.LCA,
    netMigration: by.population.netMigration.of(-0.00011, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(102_725, 2025),
    employed: by.work.employed.of(94_855, 2025),
    unemployed: by.work.unemployed.of(0.076612, 2025),
    outForAYear: by.work.outForAYear.of(0.425179, 2016, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BB:16927',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 31% of them. The newer surveys of 2017 to 2023 were passed over. In the newest, the duration is unknown for 78% of the unemployed.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.68905, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.185402, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:1352',
    }),
    selfEmployed: by.work.selfEmployed.of(0.272553, 2025),
    informal: by.work.informal.of(0.29212, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1352',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.25106, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1352',
    }),
    averagePay: by.work.averagePay.of(9428.676, 2016, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:16927 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.374, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: by.work.payMedian.of(0.7116, 2016, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16927',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.0104,
        d2: 0.02487,
        d3: 0.03891,
        d4: 0.05291,
        d5: 0.06705,
        d6: 0.08306,
        d7: 0.1029,
        d8: 0.1278,
        d9: 0.167,
        d10: 0.325,
      },
      2025,
      {
        at: words(
          'LAP_2LID_QTL_RT_A; ',
          {
            d1: 'DCL_DECILE_01;',
            d2: 'DCL_DECILE_02;',
            d3: 'DCL_DECILE_03;',
            d4: 'DCL_DECILE_04;',
            d5: 'DCL_DECILE_05;',
            d6: 'DCL_DECILE_06;',
            d7: 'DCL_DECILE_07;',
            d8: 'DCL_DECILE_08;',
            d9: 'DCL_DECILE_09;',
            d10: 'DCL_DECILE_10;',
          },
          ' status I',
        ),
        note: note.payShareByBand2,
      },
    ),
    bornAbroad: by.work.bornAbroad.of(0.0176, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:1352, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.017321 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2016 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 1,067 primary teachers in 2024 and 576 pre-primary teachers in 2016, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursOfGroup, method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 6558,
        '2': 9264,
        '3': 8863,
        '4': 7027,
        '5': 27_599,
        '7': 10_322,
        '8': 5420,
        '96': 19_803,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '2': 0.0655, '3': 0.0684, '5': 0.1028, '7': 0.301, '8': 0.1134, '9': 0.2735 },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, LCA, BA:1352, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        A: 0,
        D: 0,
        E: 0.6581,
        F: 0,
        H: 0.2193,
        I: 0,
        J: 0,
        M: 0,
        O: 0.9642,
        P: 0.8068,
        Q: 0.7163,
        S: 0.1841,
      },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, LCA, BA:1352, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.LCA,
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
    notice: by.jobLoss.notice.of({ y1: 0.231, y5: 0.923, y10: 1.385 }, 2019, {
      at: words('Panel 2003-2019, EW2020, St. Lucia, Notice period for redundancy dismissal, ', {
        y1: '1 year of tenure: 1 week',
        y5: '5 years of tenure: 4 weeks',
        y10: '10 years of tenure: 6 weeks',
      }),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 2.308, y10: 6.923 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, St. Lucia, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 0', y5: '5 years of tenure: 10', y10: '10 years of tenure: 30' },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.484, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.134, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.198803, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 18.92% of GDP; over IMF WoRLD revenue G1 2024 (22.47% of GDP): 84.2% of the state income; times the state income of the WEO, 23.60% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.25472759, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0238351178, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.01869785, 2025),
    debt: by.state.debt.imfOutlook.of(0.76817349, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.616865, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.042072, 2025, {
      note: 'Interest bill 3.2% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.09728, 2025, {
      note: 'End of 2025. loans and deposits 0.0, bonds 0.0, shares 0.2 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.6169, banks: 0.05811, central_bank: 0.01713, funds: 0, others: 0.3079 },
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
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of({ other: 0.5764, own: 0.4236 }, 2026),
    budgetRule: by.state.budgetRule.eccb2026.of({ number: 1 }, 2026, {
      at: 'Saint Lucia’s debt strategy, 7 July 2023, p. 9, and Antigua and Barbuda’s 2 March 2023 budget, published 6 March. ECCU public debt goal of 60% of GDP by 2035.',
    }),
    ruleLimits: by.state.ruleLimits.eccb2026.of({ union: { debt: 0.6 } }, 2026, {
      at: 'Saint Lucia’s debt strategy, 7 July 2023, p. 9, and Antigua and Barbuda’s 2 March 2023 budget, published 6 March. ECCU public debt goal of 60% of GDP by 2035.',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00384901,
        consumption: 0.100599,
        income: 0.0228435,
        profit: 0.0223555,
        property: 0.00560631,
        social: 0,
        trade: 0.0435495,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 18.92% of GDP; this kind is ',
          {
            other: '1.9%',
            consumption: '50.6%',
            income: '11.5%',
            profit: '11.2%',
            property: '2.8%',
            social: '0.0%',
            trade: '21.9%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 25.5 million XCD in 2024 for the central government, published by the OECD under heading 1300. That is 1.94% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: easternCaribbeanDollar,

  money: {
    arrangement: by.money.arrangement.of({ board: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: St. Lucia, row "Currency board", column "Exchange rate anchor, US dollar", ECCU',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.02898, 2026, {
      note: note.inflationThisYear4,
    }),
    aim: by.money.aim.eccbPeg.of({ promise: 1 }, 2017),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0118, 2025),
    capital: by.banks.capital.of(0.0958, 2025),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.08511319, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(437_500_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty LC',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.0269, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0366, 2020, {
      note: 'Exports of fuel 0.1% of GDP, imports 3.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0003, 2020, {
      note: 'Exports of ores and metals 0.2% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0765, 2020, {
      note: 'Exports of food 1.5% of GDP, imports 9.2%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.493106, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0377173, 2025),
    sentHome: by.abroad.sentHome.of(0.0235197, 2025),
    sentAway: by.abroad.sentAway.of(0.00608702, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0314, fuel: 0.0028, metals: 0.0042 },
      2020,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2018, 2019, 2020',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1746, fuel: 0.1062, metals: 0.004 },
      2020,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2018, 2019, 2020',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.187,
        bonds: 0.307,
        derivatives: 0,
        direct: 0.2632,
        loans: 0.3339,
        reserves: 0.1609,
        shares: 0.1218,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.741,
        bonds: 0.1635,
        derivatives: 0.00003663,
        direct: 0.9169,
        loans: 0.6544,
        shares: 0.006385,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.02169,
        bonds: 0.01095,
        direct: 0.005616,
        loans: 0.004004,
        reserves: 0,
        shares: 0.001127,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.1091, bonds: 0.01082, direct: 0.08342, loans: 0.01451, shares: 0.0003367 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.03643, EUR: 0.000289, USD: 0.9633 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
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
    sellsTo: table.links.sellsTo.LCA,
    ownsCompaniesIn: table.links.ownsCompaniesIn.LCA,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(2_656_448_148, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(5_165_565_726, 2025),
    growth: by.economy.growth.of(-0.005745617397, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01508, 2031, { note: note.trendGrowthReal }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02429, 2031, {
      note: 'Middle of the last three years of the forecast: 2.4, 2.4, 2.4%',
    }),
    inflation: by.economy.inflation.of(0.02027095121, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0229953, 2031, {
      note: 'Yearly projections: 2026 2.9%, 2027 2.5%, 2028 2.2%, 2029 2.1%, 2030 2.1%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.028981 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.025043 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.021999 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.020941 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.020718 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.020318 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.601114, 2024),
    investment: by.economy.investment.unSnaMainAggregates.of(0.231253, 2024),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.104484, 2024),
    exports: by.economy.exports.unSnaMainAggregates.of(0.620271, 2024),
    imports: by.economy.imports.unSnaMainAggregates.of(0.557121, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.47412, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.8203, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.037, 2023),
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
          agri: 0.016574,
          mining: 0.001212,
          utilities: 0.026289,
          construction: 0.043605,
          info_comms: 0.034738,
          real_estate: 0.094736,
          admin_support: 0.045623,
          public_admin: 0.034136,
          education: 0.026263,
        },
        2025,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.LCA,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitCluster),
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0625, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1323, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0696 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5259 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0079, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: estimatedBy(method.fillMedian),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.3, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ alone: 0.5805, employees: 0.2528, employers: 0.1667 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1352, ECO_AGGREGATE_AGR, 2025',
      note: note.farmWorkersByStatus,
    }),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0206,
        d2: 0.0345,
        d3: 0.044,
        d4: 0.0524,
        d5: 0.063,
        d6: 0.0749,
        d7: 0.0914,
        d8: 0.116,
        d9: 0.1628,
        d10: 0.3405,
      },
      2015,
      {
        at: words('PIP pip endpoint, survey SLCHBS 2015.78, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2015, 11 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.4369, 2015, {
      at: 'PIP pip endpoint, survey SLCHBS 2015.78, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2015, 11 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0206,
        d2: 0.0345,
        d3: 0.044,
        d4: 0.0524,
        d5: 0.063,
        d6: 0.0749,
        d7: 0.0914,
        d8: 0.116,
        d9: 0.1628,
        d10: 0.3405,
      },
      2015,
      {
        at: words(
          'PIP pip endpoint, survey SLCHBS 2015.78, welfare_type=consumption; ',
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
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2015, 11 years old: it may no longer show how income is shared today',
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
    povertyLine: by.households.povertyLine.of(3589, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 14.195 international dollars of 2021 a day',
      note: '14.20 a day in international dollars of 2021. The newest survey is of 2015, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1848, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2015, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1972,
        couple_children: 0.2218,
        couple: 0.07768,
        parent_alone: 0.1186,
        wider: 0.3847,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:1352, ',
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
          alone: 0.8633,
          couple_children: 0.9556,
          couple: 0.9395,
          parent_alone: 0.8874,
          wider: 0.8186,
        },
        women: {
          alone: 0.8323,
          couple_children: 0.8513,
          couple: 0.8503,
          parent_alone: 0.9119,
          wider: 0.8034,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:1352, ',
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
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.6821, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1601 }, 2022),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(39.044, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

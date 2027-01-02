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

export const burkinaFaso = countryModel({
  name: 'Burkina Faso',
  code: 'BFA',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(24_074_580, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4116993111, '15_64': 0.5614586007, '65_plus': 0.02684208821 },
      2025,
    ),
    births: by.population.births.of(0.031336, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.042, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0392, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0479, 2024),
    yearsOfLife: by.population.yearsOfLife.of(61.292, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.5, 2026),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.5, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.092, christian: 0.263, muslim: 0.638, unaffiliated: 0.007 },
      2019,
      {
        at: 'The World Factbook, edition of January 2026, africa/uv, People and Society: Religions',
        note: 'The Factbook lists: Muslim 63.8%, Roman Catholic 20.1%, Animiste 9%, Protestant 6.2%, other 0.2%, none 0.7% (2019 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        BEN: 0.006,
        CIV: 0.7764,
        GHA: 0.0463,
        MLI: 0.0512,
        NER: 0.0183,
        NGA: 0.0074,
        SEN: 0.0058,
        TGO: 0.0221,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00088, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(9_773_460, 2025),
    employed: by.work.employed.of(9_268_426, 2025),
    unemployed: by.work.unemployed.of(0.051674, 2025),
    outForAYear: by.work.outForAYear.of(0.779504, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:904',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 13% of them. A newer survey was passed over: in 2025 the duration is unknown for 62% of the unemployed.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.69007, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.038704, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:904',
    }),
    selfEmployed: by.work.selfEmployed.of(0.829383, 2025),
    informal: by.work.informal.of(0.9473, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:904',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.93077, 2023, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:15678',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.312, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.405, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:904',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00306,
        d2: 0.00915,
        d3: 0.01478,
        d4: 0.02142,
        d5: 0.03022,
        d6: 0.04106,
        d7: 0.05864,
        d8: 0.08968,
        d9: 0.1633,
        d10: 0.5686,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0066, 2023, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2023, survey BA:15678, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.009725, middle: 0.02862, small: 0.9617 },
      2023,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:15678, making, building, mines and power, and market services, 2023',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 189,124 with unknown size. The shares cover 2,728,973 with a known size. The survey lacks these sizes in construction — 20–49 (blank, U). In construction the total differs from the counts shown by 789 people. We leave that difference unassigned. ILO flags 10–19, 50 or more in construction as unreliable (U). ILO flags 20–49 in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000359 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.010443 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 91,764 primary teachers in 2024 and 5,030 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.BFA, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 172_780,
        '2': 389_439,
        '3': 353_696,
        '4': 99_698,
        '5': 2_303_875,
        '7': 1_161_022,
        '8': 273_629,
        '96': 4_514_287,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.412,
        '1': 0.6518,
        '2': 0.6233,
        '3': 0.785,
        '4': 0.7479,
        '5': 0.8953,
        '6': 1,
        '7': 0.9735,
        '8': 0.9105,
        '9': 0.9591,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, BFA, BA:904, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.BFA,
    byIsic: table.jobs.byIsic.BFA,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0.25, y5: 1.25, y10: 2.75 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Burkina Faso, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1.08',
          y5: '5 years of tenure: 5.42',
          y10: '10 years of tenure: 11.92',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.6499, 2023, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:15678, 2023: 604.332 with an end date, 325.516 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.067, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.003, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.18548, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 17.17% of GDP; over IMF WoRLD revenue G1 2024 (21.81% of GDP): 78.7% of the state income; times the state income of the WEO, 23.56% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.25074731, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0245250058, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.015151, 2025),
    debt: by.state.debt.imfOutlook.of(0.53171596, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.042058, 2025, {
      note: "Interest bill 2.2% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.81% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.0004645, 2024),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.4685, banks: 0.218, central_bank: 0.04113, funds: 0, others: 0.2724 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, BFA, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: by.state.invests.wbInvestmentByOwner.of(0.07937, 2022),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: note.budgetRuleState4,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00319548,
        consumption: 0.0971347,
        income: 0.0186801,
        profit: 0.039478,
        property: 0.00200516,
        social: 0,
        trade: 0.0249863,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 17.17% of GDP; this kind is ',
          {
            other: '1.7%',
            consumption: '52.4%',
            income: '10.1%',
            profit: '21.3%',
            property: '1.1%',
            social: '0.0%',
            trade: '13.5%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 10.69 billion XOF in 2024 for the central government, published by the OECD under heading 1300. That is 0.44% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: westAfricanFranc,

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Burkina Faso, row "Conventional peg", column "Exchange rate anchor, euro", WAEMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.021, 2026, {
      note: 'From December to December: 3.7%',
    }),
    aim: by.money.aim.bdfFrancs.of({ law: 1 }, 2026),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(881_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BF',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0855, 2025, {
      note: 'Exports of fuel 0.1% of GDP, imports 8.7%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0006, 2025, {
      note: 'Exports of ores and metals 0.1% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.011, 2025, {
      note: 'Exports of food 2.0% of GDP, imports 3.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00546876, 2024),
    travellersSpend: by.abroad.travellersSpend.of(0.0044401, 2024),
    sentHome: by.abroad.sentHome.of(0.0257275, 2024),
    sentAway: by.abroad.sentAway.of(0.00877553, 2024),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0009095, EUR: 0.8523, USD: 0.1468 },
      2023,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.008912, EUR: 0.4562, USD: 0.5349 },
      2023,
      { note: note.importsBilledIn6 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0633, fuel: 0.0001, metals: 0.0052 },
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
      { food: 0.0961, fuel: 0.3351, metals: 0.004 },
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
        all: 0.5975,
        bonds: 0.2035,
        derivatives: 0,
        direct: 0.01108,
        loans: 0.2961,
        reserves: 0.06245,
        shares: 0.0244,
      },
      2024,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.07, bonds: 0.2167, derivatives: 0, direct: 0.16, loans: 0.6455, shares: 0.04786 },
      2024,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.009741,
        bonds: 0.007572,
        direct: 0.0009924,
        loans: 0.001097,
        reserves: 0,
        shares: 0.0000789,
      },
      2024,
    ),
    pays: by.abroad.pays.of(
      { all: 0.05958, bonds: 0.008032, direct: 0.04369, loans: 0.005352, shares: 0.002506 },
      2024,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 58_320_000 }, 2024, {
        note: 'All pairs come to 0.2 billion dollars, and the total of direct investment abroad in the record by kind to 0.3 billion dollars (2024), a difference of -0.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { BEN: 35_530_000, CIV: 79_120_000, TGO: 58_020_000 },
        2024,
        { at: 'IMF DIP, BFA, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2024', note: '' },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(27_627_297_460, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(73_948_093_050, 2025),
    growth: by.economy.growth.of(0.05294618393, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.04837, 2031, {
      note: 'Middle of the last three years of the forecast: 4.8, 4.8, 4.9%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0211, 2031, {
      note: 'Middle of the last three years of the forecast: 2.2, 2.1, 1.9%',
    }),
    inflation: by.economy.inflation.of(-0.005862353163, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0204997, 2031),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.021 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.022 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5999522373, 2025),
    investment: by.economy.investment.worldBank.of(0.1672921771, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1780563932, 2025),
    exports: by.economy.exports.worldBank.of(0.3498990012, 2025),
    imports: by.economy.imports.worldBank.of(0.3001305057, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.43474, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.0516, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0609, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.2014, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.19943,
          mining: 0.20819,
          utilities: 0.0043404,
          construction: 0.021921,
          info_comms: 0.0188,
          real_estate: 0.037326,
          admin_support: 0.0084138,
          public_admin: 0.096925,
          education: 0.046083,
        },
        2025,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.02216,
          mining: 0.2828,
          construction: 0.2164,
          info_comms: 0.2015,
          real_estate: 0.00158,
          admin_support: 1.057,
          public_admin: 0.3495,
          education: 0.9023,
          arts_sport: 0.238,
          personal_household: 0.4421,
        },
        2022,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.BFA,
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
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0779, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.044 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5653 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0008, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.139, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.275, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.5485, employees: 0.04228, employers: 0.05707, helping: 0.3521 },
      2023,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:15678, ECO_AGGREGATE_AGR, 2023' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.511, 2019),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0303,
        d2: 0.0424,
        d3: 0.0517,
        d4: 0.0603,
        d5: 0.0702,
        d6: 0.081,
        d7: 0.0948,
        d8: 0.1161,
        d9: 0.1514,
        d10: 0.3018,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey EHCVM 2021.67, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3739, 2021, {
      at: 'PIP pip endpoint, survey EHCVM 2021.67, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0303,
        d2: 0.0424,
        d3: 0.0517,
        d4: 0.0603,
        d5: 0.0702,
        d6: 0.081,
        d7: 0.0948,
        d8: 0.1161,
        d9: 0.1514,
        d10: 0.3018,
      },
      2021,
      {
        at: words(
          'PIP pip endpoint, survey EHCVM 2021.67, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(437, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.041 international dollars of 2021 a day',
      note: '3.04 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.4072, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.01865,
        couple_children: 0.4643,
        couple: 0.0205,
        parent_alone: 0.07551,
        wider: 0.421,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:904, ',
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
          alone: 0.9582,
          couple_children: 0.9464,
          couple: 0.9386,
          parent_alone: 0.9636,
          wider: 0.8488,
        },
        women: {
          alone: 0.9501,
          couple_children: 0.808,
          couple: 0.625,
          parent_alone: 0.8715,
          wider: 0.7207,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:904, ',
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
    online: by.households.online.of(0.2825, 2024),
    electricity: by.households.electricity.of(0.34, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.094 }, 2006),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.25, 2017),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

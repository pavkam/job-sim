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

export const mali = countryModel({
  name: 'Mali',
  code: 'MLI',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(25_198_821, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.457939035, '15_64': 0.5184301774, '65_plus': 0.02363078765 },
      2025,
    ),
    births: by.population.births.of(0.039532, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.033, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0433, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0516, 2024),
    yearsOfLife: by.population.yearsOfLife.of(60.675, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(32.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.2, 2026, {
      note: 'At the age of 32.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.16, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.007, christian: 0.028, muslim: 0.939, unaffiliated: 0.025 },
      2018,
      {
        at: 'The World Factbook, edition of January 2026, africa/ml, People and Society: Religions',
        note: 'The Factbook lists: Muslim 93.9%, Christian 2.8%, animist 0.7%, none 2.5% (2018 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.MLI,
    netMigration: by.population.netMigration.of(-0.00169, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(8_607_671, 2025),
    employed: by.work.employed.of(8_221_983, 2025),
    unemployed: by.work.unemployed.of(0.044807, 2025),
    outForAYear: by.work.outForAYear.of(0.810913, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:219',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.63017, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.032398, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:219',
    }),
    selfEmployed: by.work.selfEmployed.of(0.779418, 2025),
    informal: by.work.informal.of(0.92768, 2024, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:219',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.88332, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:219',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.296, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.656, 2024, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:219',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00502,
        d2: 0.01057,
        d3: 0.01712,
        d4: 0.02575,
        d5: 0.03724,
        d6: 0.05193,
        d7: 0.07416,
        d8: 0.1096,
        d9: 0.1739,
        d10: 0.4947,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0204, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:219, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0052, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:219, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.008508, middle: 0.02541, small: 0.9661 },
      2024,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:219, making, building, mines and power, and market services, 2024',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 63,848 with unknown size. The shares cover 2,512,515 with a known size. ILO flags 50 or more in manufacturing as unreliable (U). The survey lacks these sizes in construction — 20–49 (no row), 50 or more (blank, U). In construction the total differs from the counts shown by 673 people. We leave that difference unassigned. ILO flags unknown size in construction as unreliable (U). The survey lacks these sizes in mining and utilities — 20–49 (blank, U). In mining and utilities the total differs from the counts shown by 952 people. We leave that difference unassigned.',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000543 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.003982 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 26,061 primary teachers in 2024 and 6,677 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursOfGroup),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 13_179,
        '2': 206_046,
        '3': 190_137,
        '4': 221_351,
        '5': 1_968_213,
        '7': 791_919,
        '8': 31_110,
        '96': 4_800_028,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '0': 0.7051, '2': 0.8444, '3': 0.9042, '4': 0.9097, '5': 0.9649, '9': 0.9509 },
      2024,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, MLI, BA:219, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.MLI,
    byIsic: table.jobs.byIsic.MLI,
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
    severance: by.jobLoss.severance.of({ y1: 1.2, y5: 2, y10: 3.25 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Mali, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 5.2',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 14.08',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.6101, 2024, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:219, 2024: 492.092 with an end date, 314.425 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.056, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.01, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.107455, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 12.73% of GDP; over IMF WoRLD revenue G1 2024 (22.05% of GDP): 57.7% of the state income; times the state income of the WEO, 18.61% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.20137035, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0134937346, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.01528058, 2025),
    debt: by.state.debt.imfOutlook.of(0.40307056, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.03704, 2025, {
      note: "Interest bill 1.5% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (2.60% in 2020)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    assetsAbroad: by.state.assetsAbroad.of(0, 2022),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: by.state.invests.wbInvestmentByOwner.of(0.06094, 2025),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: note.budgetRuleState4,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0114158,
        consumption: 0.0494225,
        income: 0.00986963,
        profit: 0.0215528,
        property: 0.00217189,
        social: 0,
        trade: 0.013022,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 12.73% of GDP; this kind is ',
          {
            other: '10.6%',
            consumption: '46.0%',
            income: '9.2%',
            profit: '20.1%',
            property: '2.0%',
            social: '0.0%',
            trade: '12.1%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 103.20 billion XOF in 2024 for the central government, published by the OECD under heading 1300. That is 4.99% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: westAfricanFranc,

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Mali, row "Conventional peg", column "Exchange rate anchor, euro", WAEMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03, 2026, {
      note: 'From December to December: 2.2%',
    }),
    aim: by.money.aim.bdfFrancs.of({ law: 1 }, 2026),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(759_900_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty ML',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.001543,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0812, 2024, {
      note: 'Exports of fuel 0.6% of GDP, imports 8.7%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0014, 2024, {
      note: 'Exports of ores and metals 0.3% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0174, 2024, {
      note: 'Exports of food 1.6% of GDP, imports 3.3%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00633998, 2024),
    travellersSpend: by.abroad.travellersSpend.of(0.00546115, 2024),
    sentHome: by.abroad.sentHome.of(0.0398632, 2024),
    sentAway: by.abroad.sentAway.of(0.00992299, 2024),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.00003645, EUR: 0.9719, USD: 0.02809 },
      2023,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of({ other: 0, EUR: 0.8772, USD: 0.1228 }, 2023, {
      note: note.importsBilledIn6,
    }),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0552, fuel: 0.0149, metals: 0.0076 },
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
      { food: 0.1194, fuel: 0.3291, metals: 0.0039 },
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
        all: 0.1336,
        bonds: 0.05549,
        direct: 0.006887,
        loans: 0.0364,
        reserves: 0.03177,
        shares: 0.003012,
      },
      2023,
      {
        at: words(
          'IMF IIP, MLI, A_P, ',
          {
            all: 'IIP,',
            bonds: 'P_F3_MV,',
            direct: 'D,',
            loans: 'O,',
            reserves: 'R,',
            shares: 'P_F5_MV,',
          },
          ' US dollars, 2023',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.7502, bonds: 0.1043, direct: 0.2539, loans: 0.3904, shares: 0.001597 },
      2023,
      {
        at: words(
          'IMF IIP, MLI, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2023',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.004413, bonds: 0.003108, direct: 0.001277, loans: 0.00002384, shares: 0.000003955 },
      2023,
      {
        at: words(
          'IMF BOP, MLI, CD_T, ',
          {
            all: '_T_F_D4P,',
            bonds: 'P_F3_D41,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            shares: 'P_F5_D4S,',
          },
          ' US dollars, 2023',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.04254, bonds: 0.004285, direct: 0.03451, loans: 0.003701, shares: 0.00004121 },
      2023,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.3673, EUR: 0.09308, USD: 0.5396 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: table.links.sellsTo.MLI,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 76_940_000 }, 2025, {
        note: 'All pairs come to 0.2 billion dollars, and the total of direct investment abroad in the record by kind to 0.2 billion dollars (2023), a difference of -0 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ HKG: 77_080_000, PRI: 35_590_000 }, 2025, {
        at: 'IMF DIP, MLI, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
        note: { HKG: 'Many companies there only pass the money on to other countries.', PRI: '' },
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(30_134_169_940, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(88_263_967_570, 2025),
    growth: by.economy.growth.of(0.05603975868, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0525, 2031, {
      note: 'Middle of the last three years of the forecast: 5.3, 5.3, 5.3%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02, 2031),
    inflation: by.economy.inflation.of(0.03278235404, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0224929, 2031, {
      note: 'Yearly projections: 2026 3.0%, 2027 2.5%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.03 }, 2026, { note: note.inflationExpectedByYear }),
      by.economy.inflationByYear.of({ '2027': 0.025 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7186493092, 2025),
    investment: by.economy.investment.worldBank.of(0.1945905312, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1314859443, 2025),
    exports: by.economy.exports.worldBank.of(0.2505601011, 2025),
    imports: by.economy.imports.worldBank.of(0.2619244934, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.37705, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(1.6145, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0482, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1842, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.29788,
          mining: 0.19613,
          utilities: 0.010561,
          construction: 0.042837,
          info_comms: 0.046585,
          real_estate: 0.041261,
          public_admin: 0.045949,
          education: 0.028978,
        },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D+E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g, 2025',
          ),
        },
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.MLI,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShareFill),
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
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0534, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0333 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.623 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0009, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.159, 2026),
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
      { alone: 0.6554, employees: 0.0084, employers: 0.002046, helping: 0.3341 },
      2024,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:219, ECO_AGGREGATE_AGR, 2024' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.475, 2019),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0323,
        d2: 0.044,
        d3: 0.0534,
        d4: 0.0617,
        d5: 0.0711,
        d6: 0.0825,
        d7: 0.0974,
        d8: 0.1188,
        d9: 0.1554,
        d10: 0.2834,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey EHCVM 2021.57, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3565, 2021, {
      at: 'PIP pip endpoint, survey EHCVM 2021.57, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0323,
        d2: 0.044,
        d3: 0.0534,
        d4: 0.0617,
        d5: 0.0711,
        d6: 0.0825,
        d7: 0.0974,
        d8: 0.1188,
        d9: 0.1554,
        d10: 0.2834,
      },
      2021,
      {
        at: words(
          'PIP pip endpoint, survey EHCVM 2021.57, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(458.9, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.209 international dollars of 2021 a day',
      note: '3.21 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3817, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.00366,
        couple_children: 0.3649,
        couple: 0.008846,
        parent_alone: 0.02243,
        wider: 0.6002,
      },
      2022,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:16232, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2022',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 1,
          couple_children: 0.9353,
          couple: 0.9304,
          parent_alone: 0.9689,
          wider: 0.9144,
        },
        women: {
          alone: 0.8443,
          couple_children: 0.4524,
          couple: 0.5449,
          parent_alone: 0.7619,
          wider: 0.4447,
        },
      },
      2022,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:16232, ',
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
          ' 2022',
        ),
        note: {
          'women.alone': 'Aged 25 to 54. The ILO marks it as unreliable (U)',
          rest: 'Aged 25 to 54',
        },
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.368, 2024),
    electricity: by.households.electricity.of(0.495, 2024),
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

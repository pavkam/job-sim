import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words, years } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const ethiopia = countryModel({
  name: 'Ethiopia',
  code: 'ETH',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(135_472_051, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3877972711, '15_64': 0.5792454105, '65_plus': 0.03295731838 },
      2025,
    ),
    births: by.population.births.of(0.031469, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.055, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0291, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0396, 2024),
    yearsOfLife: by.population.yearsOfLife.of(67.603, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(40.9, 2026),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(6.07, 2021),
    beliefs: by.population.beliefs.of({ other: 0.014, christian: 0.673, muslim: 0.313 }, 2016, {
      at: 'The World Factbook, edition of January 2026, africa/et, People and Society: Religions',
      note: 'The Factbook lists: Ethiopian Orthodox 43.8%, Muslim 31.3%, Protestant 22.8%, Catholic 0.7%, traditional 0.6%, other 0.8% (2016 est.). We add up the groups it names into seven.',
    }),
    cameFrom: by.population.cameFrom.of(
      {
        CHN: 0.023,
        DJI: 0.0012,
        ERI: 0.1514,
        KEN: 0.0048,
        SDN: 0.0761,
        SOM: 0.3331,
        SSD: 0.3798,
        YEM: 0.0021,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.00025, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(55_759_996, 2025),
    employed: by.work.employed.of(53_971_960, 2025),
    unemployed: by.work.unemployed.of(0.032067, 2025),
    outForAYear: by.work.outForAYear.of(0.0261, 2021, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1126',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.67232, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.06557, 2021, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:1126',
    }),
    selfEmployed: by.work.selfEmployed.of(0.839898, 2025),
    informal: by.work.informal.of(0.77654, 2021, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1126',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.65918, 2021, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1126',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.254, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7626, 2021, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1126',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00333,
        d2: 0.00681,
        d3: 0.01006,
        d4: 0.01398,
        d5: 0.01939,
        d6: 0.02641,
        d7: 0.03583,
        d8: 0.05093,
        d9: 0.1038,
        d10: 0.7295,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0004, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey BA:1126, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.iloMinimumWageGuide.of(0, 2015),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.01, 2019, {
      at: 'ILR_CBCT_NOC_RT_A (FX:7127), 2019',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000341 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.006711 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2017 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 338,716 primary teachers in 2024 and 23,467 pre-primary teachers in 2017, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.ETH, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      measured(
        years({ teachers: 0, primary_teach: 0 }),
        from.ethTeacherProfile.at(
          'Section on professional standards: Directive 83 of 2013 on licences for teachers',
          2026,
          'A licence asks for a degree and an exam. It names no number of years. Not every teacher has one yet',
        ),
        method.trainingByLaw,
      ),
      measured(
        years({ doctors: 0, nurses: 0 }),
        from.ethHealthExam.at(
          'Article 2 (1), PDF page 2: an exam after the studies, for a licence',
          2026,
          words(
            'It names no number of years. ',
            {
              doctors: 'A university of the state takes six years (Arsi',
              nurses: 'Universities take four years (Wachemo',
            },
            ' University)',
          ),
        ),
        method.trainingByLaw,
      ),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 315_707,
        '2': 1_521_453,
        '3': 711_579,
        '4': 330_650,
        '5': 7_102_186,
        '7': 1_314_934,
        '8': 918_480,
        '96': 41_756_971,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.0931,
        '1': 0.1378,
        '2': 0.0452,
        '3': 0.0978,
        '4': 0.1108,
        '5': 0.6262,
        '6': 0.6756,
        '7': 0.7783,
        '8': 0.5668,
        '9': 0.7914,
      },
      2021,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, ETH, BA:1126, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.ETH,
    byIsic: table.jobs.byIsic.ETH,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2024),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Ethiopia, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.989, y5: 2.308, y10: 3.956 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Ethiopia, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.29',
          y5: '5 years of tenure: 10',
          y10: '10 years of tenure: 17.14',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.419, 2021, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1126, 2021: 2133.009 with an end date, 2957.595 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.042, 2024),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.003, 2024),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0885863, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 6.16% of GDP; over IMF WoRLD revenue G1 2024 (7.55% of GDP): 81.6% of the state income; times the state income of the WEO, 10.86% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.12046368, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.00614245, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.01187665, 2025),
    debt: by.state.debt.imfOutlook.of(0.43259347, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.018495, 2025, {
      note: "Interest bill 0.8% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (1.77% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.05539, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.00620844,
        consumption: 0.0340436,
        income: 0.0174792,
        profit: 0.0192186,
        property: 0.00125083,
        social: 0,
        trade: 0.0103857,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 6.16% of GDP; this kind is ',
          {
            other: '7.0%',
            consumption: '38.4%',
            income: '19.7%',
            profit: '21.7%',
            property: '1.4%',
            social: '0.0%',
            trade: '11.7%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Ethiopian birr',
    bank: {
      rate: measured(
        share(0.16),
        from.cbRateEth.at('"NBE POLICY RATE (NBR) 16%"', 2026, 'Raised from 15% in July 2026'),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Ethiopia, row "Other managed arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ managed: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Ethiopia, row "Other managed arrangement", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Ethiopia, row "Other managed arrangement", column "Other"',
      note: note.managedAgainst3,
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Ethiopia, row "Other managed arrangement", column "Other"',
      note: note.policySteers,
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.11707, 2026, {
      note: 'From December to December: 13.9%',
    }),
    lawfulAim: measured(
      share({ prices: 1 }),
      from.ethiopiaStatement202607.at(
        '“The National Bank remains committed to its price stability mandate”',
        2026,
        'In the words of the bank. We have not read its law',
      ),
      method.bankLaws,
    ),
    bankMoves: measured(
      share({ rate: 1 }),
      from.ethiopiaStatement202607.at(
        '“now has a fully functioning interest-rate-based framework at its disposal”',
        2026,
        'Since July 2026. Before that it put a cap on how much more banks may lend',
      ),
      method.bankLaws,
    ),
  },

  banks: {
    capital: by.banks.capital.of(0.0706, 2021),
    capitalForRisk: by.banks.capitalForRisk.of(0.1618, 2020),
    badLoans: by.banks.badLoans.of(0.05414859338, 2021),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(7_845_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty ET',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.007444,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0196, 2023, {
      note: 'Exports of fuel 0.0% of GDP, imports 2.0%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0011, 2023, {
      note: 'Exports of ores and metals 0.0% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0029, 2023, {
      note: 'Exports of food 2.1% of GDP, imports 1.8%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00709607, 2024),
    travellersSpend: by.abroad.travellersSpend.of(0.00167127, 2024),
    sentHome: by.abroad.sentHome.of(0.0476671, 2024),
    sentAway: by.abroad.sentAway.of(0.00046258, 2024),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.295, fuel: 0, metals: 0.0021 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1678, fuel: 0.073, metals: 0.0076 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.02527 }, 2024),
    earns: by.abroad.earns.of(
      { all: 0.0008163, bonds: 0.000002173, direct: 0.000003009, loans: 0.0008111 },
      2024,
      {
        at: words(
          'IMF BOP, ETH, CD_T, ',
          { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
          ' US dollars, 2024',
        ),
      },
    ),
    pays: by.abroad.pays.of({ all: 0.001378, bonds: 0, direct: 1.028e-8, loans: 0.001378 }, 2024, {
      at: words(
        'IMF BOP, ETH, DB_T, ',
        { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2024',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.09875, EUR: 0.08365, USD: 0.8176 },
      2025,
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.ETH,
    ownsCompaniesIn: by.links.ownsCompaniesIn.imfDip.of({ other: 222_200_000 }, 2025, {
      at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart ETH, sum of 70 small pairs',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(126_358_758_700, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(490_635_723_500, 2025),
    growth: by.economy.growth.of(0.09771518221, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.07993, 2031, {
      note: 'Middle of the last three years of the forecast: 8.2, 8.0, 7.7%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.08637, 2031, {
      note: 'Middle of the last three years of the forecast: 9.5, 8.4, 8.6%',
    }),
    inflation: by.economy.inflation.of(0.1322964328, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0904379, 2031, {
      note: 'Yearly projections: 2026 11.7%, 2027 12.3%, 2028 9.2%, 2029 7.8%, 2030 6.8%, 2031 6.7%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.11707 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.12281 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.091923 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.077732 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.067732 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.066732 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.809328979, 2025),
    investment: by.economy.investment.worldBank.of(0.2011997216, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.05839403425, 2025),
    exports: by.economy.exports.worldBank.of(0.1328375458, 2025),
    imports: by.economy.imports.worldBank.of(0.2017602807, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.38525, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.2174, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0414, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0587, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.3487, construction: 0.20046 }, 2024),
      estimatedBy(method.sectorUn, method.foodFactories),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.ETH,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.banksFill),
    loanRate: estimatedBy(method.loanRateUsualGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadIncome),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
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
      { alone: 0.6313, employees: 0.01737, employers: 0.0006614, helping: 0.3507 },
      2021,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1126, ECO_AGGREGATE_AGR, 2021' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.335, 2016),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0346,
        d2: 0.0487,
        d3: 0.0589,
        d4: 0.0686,
        d5: 0.0785,
        d6: 0.0895,
        d7: 0.1031,
        d8: 0.1209,
        d9: 0.1494,
        d10: 0.2477,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey HCES 2021, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3114, 2021, {
      at: 'PIP pip endpoint, survey HCES 2021, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0346,
        d2: 0.0487,
        d3: 0.0589,
        d4: 0.0686,
        d5: 0.0785,
        d6: 0.0895,
        d7: 0.1031,
        d8: 0.1209,
        d9: 0.1494,
        d10: 0.2477,
      },
      2021,
      {
        at: words(
          'PIP pip endpoint, survey HCES 2021, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(350.7, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.279 international dollars of 2021 a day',
      note: '3.28 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3577, 2025, {
      note: note.belowPovertyLine6,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.2194, 2024),
    electricity: by.households.electricity.of(0.566, 2024),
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
    murders: by.crime.murders.of(8.511, 2012),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

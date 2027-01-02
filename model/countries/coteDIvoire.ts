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

export const coteDIvoire = countryModel({
  name: "Côte d'Ivoire",
  code: 'CIV',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(32_711_547, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4045539852, '15_64': 0.5689114393, '65_plus': 0.02653457549 },
      2025,
    ),
    births: by.population.births.of(0.031564, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.03, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0389, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0504, 2024),
    yearsOfLife: by.population.yearsOfLife.of(62.11, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(34.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.2, 2026, {
      note: 'At the age of 34.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.39, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.041, christian: 0.339, muslim: 0.429, unaffiliated: 0.191 },
      2014,
      {
        at: 'The World Factbook, edition of January 2026, africa/iv, People and Society: Religions',
        note: 'The Factbook lists: Muslim 42.9%, Catholic 17.2%, Evangelical 11.8%, Methodist 1.7%, other Christian 3.2%, animist 3.6%, other religion 0.5%, none 19.1% (2014 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        BEN: 0.0261,
        BFA: 0.6321,
        GHA: 0.0338,
        GIN: 0.0388,
        LBR: 0.0056,
        MLI: 0.1401,
        NER: 0.034,
        NGA: 0.0211,
        SEN: 0.0112,
        TGO: 0.0331,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.00019, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(12_857_631, 2025),
    employed: by.work.employed.of(12_565_763, 2025),
    unemployed: by.work.unemployed.of(0.0227, 2025),
    outForAYear: by.work.outForAYear.of(0.679287, 2019, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:7345',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 20% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.66011, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.034387, 2022, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:16197',
    }),
    selfEmployed: by.work.selfEmployed.of(0.707541, 2025),
    informal: by.work.informal.of(0.92125, 2022, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:16197',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.85673, 2022, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:16197',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.366, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.6281, 2022, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16197',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00726,
        d2: 0.01422,
        d3: 0.02128,
        d4: 0.02955,
        d5: 0.03982,
        d6: 0.0538,
        d7: 0.07447,
        d8: 0.1068,
        d9: 0.1713,
        d10: 0.4815,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.1402, 2019, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2019, survey BA:7345, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.1988, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BB:16197, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.05038, middle: 0.06242, small: 0.8872 },
      2017,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:14098, making, building, mines and power, and market services, 2017',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 219,403 with unknown size. The shares cover 3,449,764 with a known size. ILO flags 20–49 in construction as unreliable (U). ILO flags 5–9, 10–19, 20–49, 50 or more in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000412 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.009161 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 105,502 primary teachers in 2024 and 9,618 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.CIV, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 23_210,
        '2': 314_082,
        '3': 299_052,
        '4': 317_652,
        '5': 3_860_588,
        '7': 1_162_741,
        '8': 190_558,
        '96': 6_397_880,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.191,
        '2': 0.246,
        '3': 0.1837,
        '4': 0.5204,
        '5': 0.9096,
        '6': 0.9518,
        '7': 0.9149,
        '8': 0.7429,
        '9': 0.8653,
      },
      2022,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, CIV, BB:16197, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      { B: 0, C: 0, D: 0, G: 0, I: 0, K: 0, O: 0.629, P: 0.5501, Q: 0.3249, R: 0, T: 0 },
      2022,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, CIV, BB:16197, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.CIV,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 2 }, 2019, {
      at: words(
        "Panel 2003-2019, EW2020, Côte d'Ivoire, Notice period for redundancy dismissal, ",
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 4.33',
          y10: '10 years of tenure: 8.67',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.3, y5: 1.5, y10: 3.25 }, 2019, {
      at: words(
        "Panel 2003-2019, EW2020, Côte d'Ivoire, Severance pay for redundancy dismissal, ",
        {
          y1: '1 year of tenure: 1.3',
          y5: '5 years of tenure: 6.5',
          y10: '10 years of tenure: 14.08',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.6877, 2019, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:7345, 2019: 1182.891 with an end date, 537.173 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.162, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.003, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.128098, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 12.36% of GDP; over IMF WoRLD revenue G1 2024 (16.41% of GDP): 75.3% of the state income; times the state income of the WEO, 17.01% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.19980865, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0140123832, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.0297241, 2025),
    debt: by.state.debt.imfOutlook.of(0.57147843, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.619067, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.048465, 2025, {
      note: "Interest bill 2.8% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (4.46% in 2023)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0, 2024),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.6191, banks: 0.2257, central_bank: 0.1125, funds: 0, others: 0.04279 },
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
    invests: by.state.invests.wbInvestmentByOwner.of(0.07374, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.51476, own: 0.48524 },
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
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, cotedivoire, 2021',
      note: note.budgetRuleState4,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0161215,
        consumption: 0.0514065,
        income: 0.000573504,
        profit: 0.0234195,
        property: 0.00477014,
        social: 0,
        trade: 0.031807,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 12.36% of GDP; this kind is ',
          {
            other: '12.6%',
            consumption: '40.1%',
            income: '0.4%',
            profit: '18.3%',
            property: '3.7%',
            social: '0.0%',
            trade: '24.8%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 25.16 billion XOF in 2024 for the central government, published by the OECD under heading 1300. That is 0.39% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: westAfricanFranc,

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Côte d’Ivoire, row "Conventional peg", column "Exchange rate anchor, euro", WAEMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.022, 2026, {
      note: 'From December to December: 2.3%',
    }),
    aim: by.money.aim.bdfFrancs.of({ law: 1 }, 2026),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(16_570_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty CI',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.03029,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.2185, 2022),
    fuel: by.abroad.fuel.of(-0.0186, 2025, {
      note: 'Exports of fuel 2.5% of GDP, imports 4.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0001, 2025, {
      note: 'Exports of ores and metals 0.2% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.1129, 2025, {
      note: 'Exports of food 15.7% of GDP, imports 4.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00542647, 2024),
    travellersSpend: by.abroad.travellersSpend.of(0.00511785, 2024),
    sentHome: by.abroad.sentHome.of(0.0203272, 2024),
    sentAway: by.abroad.sentAway.of(0.0235, 2024),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0002368, EUR: 0.7987, USD: 0.2011 },
      2023,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 1.907e-8, EUR: 0.8697, USD: 0.1303 },
      2023,
      { note: note.importsBilledIn6 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.4369, fuel: 0.1579, metals: 0.009 },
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
      { food: 0.1569, fuel: 0.2258, metals: 0.0078 },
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
        all: 0.2494,
        bonds: 0.0348,
        derivatives: 0.000001563,
        direct: 0.04061,
        loans: 0.05145,
        reserves: 0.1203,
        shares: 0.002192,
      },
      2024,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.7456,
        bonds: 0.1649,
        derivatives: 0,
        direct: 0.2125,
        loans: 0.367,
        shares: 0.001143,
      },
      2024,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.007753,
        bonds: 0.003356,
        direct: 0.00371,
        loans: 0.0005899,
        reserves: 0,
        shares: 0.00009771,
      },
      2024,
    ),
    pays: by.abroad.pays.of(
      { all: 0.05263, bonds: 0.008781, direct: 0.0319, loans: 0.01185, shares: 0.0001079 },
      2024,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1242, EUR: 0.5753, USD: 0.3005 },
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
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_cote_d_ivoire: 2016 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_cote_d_ivoire: 2021 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.CIV,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 726_600_000 }, 2025, {
        note: 'All pairs come to 3.8 billion dollars, and the total of direct investment abroad in the record by kind to 4.1 billion dollars (2024), a difference of -0.2 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BEN: 109_000_000,
          BFA: 535_100_000,
          CAN: 296_100_000,
          CMR: 228_900_000,
          FRA: 234_500_000,
          GIN: 273_100_000,
          LBR: 131_600_000,
          MLI: 273_700_000,
          NGA: 202_700_000,
          SEN: 652_600_000,
          TGO: 146_300_000,
        },
        2025,
        { at: 'IMF DIP, CIV, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025', note: '' },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(99_773_555_670, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(268_526_112_100, 2025),
    growth: by.economy.growth.of(0.065, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.068, 2031, {
      note: 'Middle of the last three years of the forecast: 7.0, 6.8, 6.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02, 2031),
    inflation: by.economy.inflation.of(0.001250387726, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0204964, 2031, {
      note: 'Yearly projections: 2026 2.2%, 2027 2.5%, 2028 1.6%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.022 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.025 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.016 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6697615361, 2025),
    investment: by.economy.investment.worldBank.of(0.2004443413, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.08709047412, 2025),
    exports: by.economy.exports.worldBank.of(0.2978539571, 2025),
    imports: by.economy.imports.worldBank.of(0.2477251123, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.30955, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.4837, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0571, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0474, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.225, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.CIV, estimatedBy(method.tivaSplit)),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.CIV,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.CIV,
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
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0306, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0211 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6905 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0028, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.11632, 2020, {
      note: 'Newest year published is 2020',
    }),
    pricePerProfit: by.companies.pricePerProfit.of(11.83, 2026, {
      at: 'Damodaran, Country Averages (data as of January 2026), column median(Trailing PE), row Ivory Coast',
      note: 'Median of the trailing price-to-earnings ratios of 26 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0813, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.6443, employees: 0.09051, employers: 0.01233, helping: 0.2529 },
      2019,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:7345, ECO_AGGREGATE_AGR, 2019',
        note: '1% had no clear status and are spread like the rest. The newer survey of 2022 has too many people without a clear status, or is of another kind',
      },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.169, 2019),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0315,
        d2: 0.0441,
        d3: 0.0536,
        d4: 0.0628,
        d5: 0.0727,
        d6: 0.084,
        d7: 0.0983,
        d8: 0.1197,
        d9: 0.155,
        d10: 0.2784,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey EHCVM 2021.75, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3528, 2021, {
      at: 'PIP pip endpoint, survey EHCVM 2021.75, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0315,
        d2: 0.0441,
        d3: 0.0536,
        d4: 0.0628,
        d5: 0.0727,
        d6: 0.084,
        d7: 0.0983,
        d8: 0.1197,
        d9: 0.155,
        d10: 0.2784,
      },
      2021,
      {
        at: words(
          'PIP pip endpoint, survey EHCVM 2021.75, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(661.2, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.882 international dollars of 2021 a day',
      note: '3.88 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3078, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.06551,
        couple_children: 0.4169,
        couple: 0.04406,
        parent_alone: 0.0426,
        wider: 0.4309,
      },
      2022,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:16197, ',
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
          alone: 0.9727,
          couple_children: 0.9805,
          couple: 0.9864,
          parent_alone: 0.9895,
          wider: 0.8675,
        },
        women: {
          alone: 0.7366,
          couple_children: 0.6971,
          couple: 0.7433,
          parent_alone: 0.8255,
          wider: 0.739,
        },
      },
      2022,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:16197, ',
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
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.4143, 2024),
    electricity: by.households.electricity.of(0.729, 2024),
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

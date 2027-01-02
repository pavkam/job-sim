import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const uganda = countryModel({
  name: 'Uganda',
  code: 'UGA',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(51_384_894, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.431111622, '15_64': 0.5466033558, '65_plus': 0.02228502213 },
      2025,
    ),
    births: by.population.births.of(0.034436, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.029, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.032, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0397, 2024),
    yearsOfLife: by.population.yearsOfLife.of(68.487, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(31.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(41.7, 2026, {
      note: 'At the age of 31.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(5.5, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.016, christian: 0.844, muslim: 0.137, unaffiliated: 0.002 },
      2014,
      {
        at: 'The World Factbook, edition of January 2026, africa/ug, People and Society: Religions',
        note: 'The Factbook lists: Protestant 45.1% (Anglican 32.0%, Pentecostal/Born Again/Evangelical 11.1%, Seventh Day Adventist 1.7%, Baptist .3%), Roman Catholic 39.3%, Muslim 13.7%, other 1.6%, none 0.2% (2014 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        BDI: 0.0205,
        COD: 0.3097,
        ERI: 0.0203,
        ETH: 0.0049,
        KEN: 0.0114,
        RWA: 0.0385,
        SDN: 0.069,
        SOM: 0.0316,
        SSD: 0.4489,
        TZA: 0.0111,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.0001, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(23_048_152, 2025),
    employed: by.work.employed.of(22_441_436, 2025),
    unemployed: by.work.unemployed.of(0.026324, 2025),
    outForAYear: by.work.outForAYear.of(0.500349, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey AA:1745',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.78845, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.033784, 2021, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:13047',
    }),
    selfEmployed: by.work.selfEmployed.of(0.795465, 2025),
    informal: by.work.informal.of(0.94479, 2021, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:13047',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.85958, 2021, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:13047',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.354, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.4155, 2021, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:13047',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00208,
        d2: 0.0049,
        d3: 0.0076,
        d4: 0.01076,
        d5: 0.01734,
        d6: 0.02905,
        d7: 0.04931,
        d8: 0.08398,
        d9: 0.1748,
        d10: 0.6202,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0043, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey BA:13047, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0051, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey BA:13047, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.302, 2019, {
      at: 'ILR_CBCT_NOC_RT_A (XX:16060), 2019',
    }),
    workplaces: withRest(
      by.work.workplaces.iloWorkplaceSize.of({ large: 0.05472 }, 2021, {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:13047, making, building, mines and power, and market services, 2021',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 3,668,450 in places with 1–4 people, 998,646 with 5–49 and 270,185 with 50 or more. Only the large share is observed. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 74.30% and 94.53%, and 10–49 between 0% and 20.23%. We exclude 60,257 with unknown size. The shares cover 4,937,281 with a known size. ILO flags unknown size in manufacturing as unreliable (U). In mining and utilities the total differs from the counts shown by 1,357 people and the unknown group is blank. We leave that difference unassigned.',
      }),
      estimatedBy(method.workplaceSizeSplit),
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.010466 }, 2017, {
        at: 'SE.PRM.TCHR 2017 + SE.PRE.TCHR 2017 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: '207,238 primary teachers in 2017 and 27,641 pre-primary teachers in 2017, divided by all workers. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.UGA, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 146_552,
        '2': 678_683,
        '3': 402_836,
        '4': 91_478,
        '5': 3_616_333,
        '7': 1_445_750,
        '8': 839_643,
        '96': 15_220_161,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.2879,
        '1': 0.3785,
        '2': 0.3983,
        '3': 0.5125,
        '4': 0.4721,
        '5': 0.7927,
        '6': 0.9852,
        '7': 0.9533,
        '8': 0.8846,
        '9': 0.9658,
      },
      2021,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, UGA, BA:13047, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        B: 0,
        C: 0,
        H: 0,
        I: 0,
        K: 0,
        L: 0,
        N: 0.0864,
        O: 0.9026,
        P: 0.6144,
        Q: 0.3704,
        S: 0,
        T: 0,
      },
      2021,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, UGA, BA:13047, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.UGA,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Uganda, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.3165, 2021, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:13047, 2021: 1053.489 with an end date, 2275.346 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.183, 2022),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.132284, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 12.76% of GDP; over IMF WoRLD revenue G1 2024 (14.50% of GDP): 88.0% of the state income; times the state income of the WEO, 15.04% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.21641763, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0092339057, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.06603086, 2025),
    debt: by.state.debt.imfOutlook.of(0.53209889, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.504697, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.075867, 2025, {
      note: "Interest bill 4.0% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (5.60% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025.of(0.001287, 2023, {
      at: 'section 6, Sovereign Wealth Funds, UGA: "the PF had a balance of $67 million"',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.5047, banks: 0.153, central_bank: 0.09211, funds: 0, others: 0.2502 },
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
    invests: by.state.invests.wbInvestmentByOwner.of(0.09039, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.43572, own: 0.56428 },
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
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0010471,
        consumption: 0.0502197,
        income: 0.0403366,
        profit: 0.0113991,
        property: 0.000994786,
        social: 0,
        trade: 0.0282864,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 12.76% of GDP; this kind is ',
          {
            consumption: '38.0%',
            income: '30.5%',
            profit: '8.6%',
            social: '0.0%',
            trade: '21.4%',
            rest: '0.8%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 174.03 billion UGX in 2024 for the central government, published by the OECD under heading 1300. That is 0.67% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Ugandan shilling',
    bank: {
      rate: measured(
        share(0.12),
        from.bouStatement202611.at(
          '“at its meeting held on 9 November 2026, maintained the Central Bank Rate (CBR) at 12 percent”',
          2026,
        ),
      ),
      target: measured(
        share(0.05),
        from.cbTargetUga.at(
          'Central bank page: "quantified through an inflation target, which is set in consultation with government at 5.0% core inflation over the medium term"',
          2026,
          'CORE inflation, not headline; medium term (2-3 years). PDF, August 2026 report.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Uganda, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    inflationThisYear: by.money.inflationThisYear.of(0.04173, 2026, {
      note: 'From December to December: 5.9%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.1549, 2023),
    capitalForRisk: by.banks.capitalForRisk.of(0.2215, 2020),
    badLoans: by.banks.badLoans.of(0.03861305708, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(5_063_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty UG',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.009644, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0335, 2025, {
      note: 'Exports of fuel 0.3% of GDP, imports 3.7%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0028, 2025, { note: note.netMetalExportsGdp3 }),
    food: by.abroad.food.of(0.0436, 2025, {
      note: 'Exports of food 7.5% of GDP, imports 3.2%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0286807, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00718474, 2025),
    sentHome: by.abroad.sentHome.of(0.0451399, 2025),
    sentAway: by.abroad.sentAway.of(0.00791373, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.2713, EUR: 0.03939, own: 0.002519, USD: 0.6867 },
      2024,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.2808, fuel: 0.0165, metals: 0.0058 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0931, fuel: 0.1334, metals: 0.012 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.1865,
        bonds: 0.03297,
        derivatives: 0,
        direct: 0.002642,
        loans: 0.05431,
        reserves: 0.09016,
        shares: 0.006465,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.7139,
        bonds: 0.04358,
        derivatives: 0,
        direct: 0.3927,
        loans: 0.277,
        shares: 0.0006221,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.00131,
        bonds: 0,
        direct: 0.000006283,
        loans: 0.00003399,
        reserves: 0.00127,
        shares: 0,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.02014, bonds: 0.003076, direct: 0.01097, loans: 0.006091, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1915, EUR: 0.171, USD: 0.6375 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 1% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: table.links.sellsTo.UGA,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 138_500_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart UGA, sum of 68 small pairs',
        note: 'All pairs come to 0.3 billion dollars, and the total of direct investment abroad in the record by kind to 0.2 billion dollars (2025), a difference of 0.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ LUX: 76_690_000 }, 2023, {
        at: 'IMF DIP, LUX, reported, INWD_D_NETLA_FALL_ALL, counterpart UGA, 2023',
        note: 'UGA does not report, so this is what LUX reports. Many companies there only pass the money on to other countries.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ MUS: 79_590_000 }, 2025, {
        at: 'IMF DIP, MUS, reported, INWD_D_NETLA_FALL_ALL, counterpart UGA, 2025',
        note: 'UGA does not report, so this is what MUS reports. Many companies there only pass the money on to other countries.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(61_985_829_290, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(179_214_990_800, 2025),
    growth: by.economy.growth.of(0.06331811577, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.06028, 2031, {
      note: 'Middle of the last three years of the forecast: 6.3, 6.0, 5.7%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.04756, 2031, {
      note: 'Middle of the last three years of the forecast: 4.6, 4.8, 4.9%',
    }),
    inflation: by.economy.inflation.of(0.03580827844, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0483438, 2031, {
      note: 'Yearly projections: 2026 4.2%, 2027 5.3%, 2028 4.6%, 2029 5.0%, 2030 5.0%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.041731 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.052864 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.045506 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.05 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.05 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.05 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6521317146, 2025),
    investment: by.economy.investment.worldBank.of(0.2185643201, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1166737282, 2025),
    exports: by.economy.exports.worldBank.of(0.2143959809, 2025),
    imports: by.economy.imports.worldBank.of(0.2875941952, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.37571, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.9268, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0386, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0748, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.25965,
          mining: 0.011059,
          utilities: 0.031838,
          construction: 0.05609,
          info_comms: 0.01857,
          real_estate: 0.056404,
          admin_support: 0.019692,
          public_admin: 0.027003,
          education: 0.037971,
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
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.UGA,
      estimatedBy(method.kindPayGroup),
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1985, 2018),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0231, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0144 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6243 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.126, 2026),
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
      { alone: 0.8082, employees: 0.06236, employers: 0.04571, helping: 0.08376 },
      2021,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:13047, ECO_AGGREGATE_AGR, 2021' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.026,
        d2: 0.0399,
        d3: 0.05,
        d4: 0.0596,
        d5: 0.0701,
        d6: 0.0823,
        d7: 0.0978,
        d8: 0.1213,
        d9: 0.1598,
        d10: 0.2931,
      },
      2023,
      {
        at: words('PIP pip endpoint, survey UNHS 2023.17, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3815, 2023, {
      at: 'PIP pip endpoint, survey UNHS 2023.17, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.026,
        d2: 0.0399,
        d3: 0.05,
        d4: 0.0596,
        d5: 0.0701,
        d6: 0.0823,
        d7: 0.0978,
        d8: 0.1213,
        d9: 0.1598,
        d10: 0.2931,
      },
      2023,
      {
        at: words(
          'PIP pip endpoint, survey UNHS 2023.17, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(483.1, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.5181, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.09841,
        couple_children: 0.3193,
        couple: 0.05502,
        parent_alone: 0.09642,
        wider: 0.4308,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, AA:1745, ',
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
          alone: 0.7072,
          couple_children: 0.7371,
          couple: 0.743,
          parent_alone: 0.6878,
          wider: 0.6727,
        },
        women: {
          alone: 0.6175,
          couple_children: 0.5067,
          couple: 0.4986,
          parent_alone: 0.5834,
          wider: 0.5257,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, AA:1745, ',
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
    online: by.households.online.of(0.0895, 2024),
    electricity: by.households.electricity.of(0.553, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1456 }, 2002),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(8.973, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

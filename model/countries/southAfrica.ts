import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { rand } from '../money/rand';

export const southAfrica = countryModel({
  name: 'South Africa',
  code: 'ZAF',
  region: 'Africa',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(64_747_319, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2572338458, '15_64': 0.6739158445, '65_plus': 0.0688503097 },
      2025,
    ),
    births: by.population.births.of(0.01848, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.04, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0222, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0261, 2024),
    yearsOfLife: by.population.yearsOfLife.of(66.312, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(38.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(33.5, 2026, {
      note: 'At the age of 38.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(22.3, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.069, christian: 0.86, muslim: 0.019, unaffiliated: 0.052 },
      2015,
      {
        at: 'The World Factbook, edition of January 2026, africa/sf, People and Society: Religions',
        note: 'The Factbook lists: Christian 86%, ancestral, tribal, animist, or other traditional African religions 5.4%, Muslim 1.9%, other 1.5%, nothing in particular 5.2% (2015 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.ZAF,
    netMigration: by.population.netMigration.of(0.00368, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(26_752_702, 2025),
    employed: by.work.employed.of(18_100_904, 2025),
    unemployed: by.work.unemployed.of(0.323399, 2025),
    outForAYear: by.work.outForAYear.of(0.778684, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:595',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.55628, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.187648, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:595',
    }),
    selfEmployed: by.work.selfEmployed.of(0.173125, 2025),
    informal: by.work.informal.of(0.4233, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:595',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.38503, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:595',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.497, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.5263, 2020, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16198',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00801,
        d2: 0.02194,
        d3: 0.03367,
        d4: 0.04478,
        d5: 0.05575,
        d6: 0.06608,
        d7: 0.07986,
        d8: 0.1096,
        d9: 0.1676,
        d10: 0.4127,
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
    bornAbroad: by.work.bornAbroad.of(0.0889, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BA:595, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.301, 2019, {
      at: 'ILR_CBCT_NOC_RT_A (BA:595), 2019',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.3306, middle: 0.2851, small: 0.3843 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:595, making, building, mines and power, and market services, 2025',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 1,001,399 with unknown size. The shares cover 10,141,943 with a known size. ILO flags 2–4 in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: estimatedBy(
      method.occupationSplitCluster,
      method.detailPublishedLowered,
      method.detailPublishedNurses,
      method.detailSplitUs,
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 1_581_233,
        '2': 1_005_108,
        '3': 1_650_757,
        '4': 1_955_254,
        '5': 3_124_045,
        '7': 2_103_917,
        '8': 1_515_517,
        '96': 5_165_073,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateStaffEnds, method.fillMedian),
    byIsic: table.jobs.byIsic.ZAF,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: estimatedBy(method.benefitLaws),
    benefitMonths: estimatedBy(method.benefitLaws),
    benefitPaidMonths: estimatedBy(method.lastPayment),
    benefitReaches: by.jobLoss.benefitReaches.of(0.119, 2019, {
      note: 'ILO also has 2020 (14.1%), a pandemic year, not used',
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: withRest(
      measured(
        share({ m13: 0 }),
        from.benefitLawZaf.at(
          '"The maximum IRR is fixed 40 at 60%. The minimum IRR is currently set at 38%"; "shall receive benefits payable at this threshold level"; "IRR = 29.2 + (99779.68 / (3239.6 + Yi))"; benefit_law_zaf_change: "the first 238 days of benefits is paid at the income replacement rate"; benefit_law_zaf_ceiling: "on remuneration not exceeding R 17 712 per month"',
          2021,
          'The share falls from 60% to 38% as pay rises to 17,712 rand, then 20% after 238 days. The curve of the act with this limit. Average pay of 2020, the newest that we have. A full year after five years of work, so the same at five years',
        ),
        method.benefitLaws,
      ),
      estimatedBy(method.benefitLaws),
    ),
    notice: by.jobLoss.notice.of({ y1: 0.923, y5: 0.923, y10: 0.923 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, South Africa, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.231, y5: 1.154, y10: 2.308 }, 2019, {
      at: words('Panel 2003-2019, EW2020, South Africa, Severance pay for redundancy dismissal, ', {
        y1: '1 year of tenure: 1 week',
        y5: '5 years of tenure: 5 weeks',
        y10: '10 years of tenure: 10 weeks',
      }),
    }),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.1508, 2025, {
      at: 'EES_XTMP_SEX_RT_A, survey BA:595, 2025',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(60, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 60, women 60',
    }),
    pension: by.leavingWork.pension.of(0.078, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.815, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.568, 2015),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.278611, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 27.08% of GDP; over IMF WoRLD revenue G1 2024 (27.75% of GDP): 97.6% of the state income; times the state income of the WEO, 28.55% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.34122821, 2025),
    onWelfare: by.state.onWelfare.of(0.0525593, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00259896, 2024),
    onHealth: by.state.onHealth.of(0.0548956871, 2023),
    onPolice: by.state.onPolice.of(0.0194472, 2024),
    onPrisons: by.state.onPrisons.of(0.00367986, 2024),
    balance: by.state.balance.imfOutlook.of(-0.05573367, 2025),
    debt: by.state.debt.imfOutlook.of(0.78436151, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.250839, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.GG.CD / (DP.DOD.DECX.CR.GG.CD + DP.DOD.DECD.CR.GG.CD), general government, 2026Q1',
    }),
    interestPaid: by.state.interestPaid.worldBank.of(0.070441, 2024, {
      note: "Interest paid by the central government, 5.4% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (6.90% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(10.6, 2026),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.102342, 2025),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.2508, banks: 0.2564, central_bank: 0.02161, funds: 0, others: 0.4711 },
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
    invests: by.state.invests.oecdGovernmentAccounts.of(0.02299, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.0896, own: 0.9104 },
      2026,
      { at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.GG.CD and DP.DOD.DECF.CR.GG.CD, 2026Q1' },
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00854333,
        consumption: 0.096211,
        income: 0.0991383,
        profit: 0.0436462,
        property: 0.0170792,
        social: 0.00354934,
        trade: 0.0104438,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 27.08% of GDP; this kind is ',
          {
            other: '3.1%',
            consumption: '34.5%',
            income: '35.6%',
            profit: '15.7%',
            property: '6.1%',
            social: '1.3%',
            trade: '3.7%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 37.17 billion ZAR in 2024 for the whole state, published by the OECD under heading 1300. That is 1.87% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxLaws),
    incomeTaxTakes: estimatedBy(method.taxLaws),
    workerPaysFrom: estimatedBy(method.contributionSteps),
    workerPays: measured(
      share({ s1: 0.01, s2: 0 }),
      from.taxGuideZaf.at(
        'Budget tax guide, unemployment insurance and skills development. Gazette 44641, notice 475(b), page 3. R17712 a month over R351336 a year',
        2025,
        'Unemployment insurance takes 1% up to R17712 each month. Pay is spread evenly over the year.',
      ),
      method.contributionSteps,
    ),
    companyPaysFrom: estimatedBy(method.contributionSteps),
    companyPays: estimatedBy(method.contributionSteps),
  },

  // Money and banks

  currency: rand,

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.04402, 2026, {
      note: 'From December to December: 5.4%',
    }),
    aim: by.money.aim.bisPaper73.of({ calm: 1 }, 2013, {
      at: '“stands ready to become involved in the foreign exchange market to smooth out abrupt adjustments”',
      note: 'Written in 2013 for the Bank for International Settlements, page 323. The bank may see it in another way today',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0742, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    capital: by.banks.capital.of(0.0781, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1658, 2020),
    badLoans: by.banks.badLoans.of(0.04535551124, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(40_580_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty ZA',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.1095, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.2418, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest ZA, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 14.5% is imported as it is or bought abroad and 9.7% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0295, 2025, {
      note: 'Exports of fuel 2.1% of GDP, imports 5.0%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0707, 2025, {
      note: 'Exports of ores and metals 7.8% of GDP, imports 0.7%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0124, 2025, {
      note: 'Exports of food 3.3% of GDP, imports 2.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0152368, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00629981, 2025),
    sentHome: by.abroad.sentHome.of(0.00223446, 2025),
    sentAway: by.abroad.sentAway.of(0.00250492, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.01079, EUR: 0.05887, own: 0.5366, USD: 0.3938 },
      2024,
    ),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1068, fuel: 0.0827, metals: 0.2575 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0692, fuel: 0.1935, metals: 0.0242 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.451,
        bonds: 0.04119,
        derivatives: 0.02052,
        direct: 0.4308,
        loans: 0.1247,
        reserves: 0.1776,
        shares: 0.6557,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.187,
        bonds: 0.2236,
        derivatives: 0.02116,
        direct: 0.3061,
        loans: 0.2042,
        shares: 0.4316,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.02619, bonds: 0.006727, direct: 0.01481, shares: 0.004651 },
      2025,
      {
        at: words(
          'IMF BOP, ZAF, CD_T, ',
          { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', shares: 'P_F5_D4S,' },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.04494, bonds: 0.02538, direct: 0.0126, shares: 0.006965 },
      2025,
      {
        at: words(
          'IMF BOP, ZAF, DB_T, ',
          { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', shares: 'P_F5_D4S,' },
          ' US dollars, 2025',
        ),
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.000709, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=ZA; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.04061, EUR: 0.0279, USD: 0.9315 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_sadc: 2016 }, 2026, {
        note: note.inTradeAgreement40,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_sacu_and_mozambique: 2021 }, 2026, {
        note: note.inTradeAgreement56,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.ZAF,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 12_260_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, South Africa, 2025-12: 12260 million dollars',
    }),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 5_585_000_000 }, 2025, {
        at: 'Sum of 82 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of ZAF, 82 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        {
          EGY: 1_440_000_000,
          FRA: 463_600_000,
          GBR: 1_742_000_000,
          NAM: 1_589_000_000,
          NGA: 1_087_000_000,
          USA: 5_523_000_000,
        },
        2025,
        {
          note: 'Bonds of the state, banks and companies of {cell} held by residents of ZAF as portfolio (stakes under 10%), end of 2025.',
        },
      ),
    ),
    holdsSharesOf: table.links.holdsSharesOf.ZAF,
    ownsCompaniesIn: table.links.ownsCompaniesIn.ZAF,
    banksLendTo: table.links.banksLendTo.ZAF,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(449_658_292_700, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_070_892_365_000, 2025),
    growth: by.economy.growth.of(0.009460950161, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01793, 2031, {
      note: 'Middle of the last three years of the forecast: 1.7, 1.8, 1.8%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02985, 2031, {
      note: note.trendGrowthPrices3,
    }),
    inflation: by.economy.inflation.of(0.03205504741, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0343516, 2031, {
      note: 'Yearly projections: 2026 4.4%, 2027 3.9%, 2028 3.3%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.044017 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.039167 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.03301 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.03 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.03 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.03 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6724358133, 2025),
    investment: by.economy.investment.worldBank.of(0.1334687246, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.176288661, 2025),
    exports: by.economy.exports.worldBank.of(0.2985375162, 2025),
    imports: by.economy.imports.worldBank.of(0.2774677405, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.52636, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.7782, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0513, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0733, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.164, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.ZAF,
      estimatedBy(method.foodFactories, method.sectorSplit),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.ZAF, estimatedBy(method.kindPayGroup)),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster, method.timSplit),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldToTheState: table.industries.soldToTheState.ZAF,
    soldAsInvestment: table.industries.soldAsInvestment.ZAF,
    soldAbroad: table.industries.soldAbroad.ZAF,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    householdsBuy: table.industries.householdsBuy.ZAF,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.ZAF,
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.3315, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.1919, 2024),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1069, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0456, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0216 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4736 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0177, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.5034, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=ZA; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.31, C26 0.86, C28 0.52)',
    }),
    marketValue: by.companies.marketValue.of(3.10887, 2025, {
      note: 'Includes large companies listed in Johannesburg that earn most of their profit abroad',
    }),
    pricePerProfit: by.companies.pricePerProfit.of(10.17, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 158 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0813, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.27, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.1308, 2025),
    lossesEnd: estimatedBy(method.lossLawSilent),
    lossesCount: measured(
      share(0.8),
      from.companyLossesZaf.at(
        '"the higher of R1 million and 80% of the amount of taxable income"',
        2024,
        'The first million rand of profit in full',
      ),
    ),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.02942, employees: 0.9249, employers: 0.04138, helping: 0.00433 },
      2024,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:595, ECO_AGGREGATE_AGR, 2024',
        note: note.farmWorkersByStatus5,
      },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.86, 2015),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.014,
        d2: 0.0227,
        d3: 0.0302,
        d4: 0.0383,
        d5: 0.0481,
        d6: 0.0602,
        d7: 0.0793,
        d8: 0.1117,
        d9: 0.1742,
        d10: 0.4213,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey IES 2022.85, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.5405, 2022, {
      at: 'PIP pip endpoint, survey IES 2022.85, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.014,
        d2: 0.0227,
        d3: 0.0302,
        d4: 0.0383,
        d5: 0.0481,
        d6: 0.0602,
        d7: 0.0793,
        d8: 0.1117,
        d9: 0.1742,
        d10: 0.4213,
      },
      2022,
      {
        at: words(
          'PIP pip endpoint, survey IES 2022.85, welfare_type=consumption; ',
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
    mortgages: estimatedBy(method.householdSplit),
    otherDebt: estimatedBy(method.householdSplit),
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
    povertyLine: by.households.povertyLine.of(854.2, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.561 international dollars of 2021 a day',
      note: '4.56 a day in international dollars of 2021. The newest survey is of 2022, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3391, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.135,
        couple_children: 0.2482,
        couple: 0.09105,
        parent_alone: 0.06933,
        wider: 0.4564,
      },
      2011,
      {
        at: words(
          'GED_TWAP_HHT_NB, AA:1810, ',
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
          alone: 0.6753,
          couple_children: 0.7507,
          couple: 0.7614,
          parent_alone: 0.6417,
          wider: 0.4786,
        },
        women: {
          alone: 0.6828,
          couple_children: 0.4726,
          couple: 0.5458,
          parent_alone: 0.4411,
          wider: 0.3665,
        },
      },
      2011,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, AA:1810, ',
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
    online: by.households.online.of(0.7836, 2024),
    electricity: by.households.electricity.of(0.902, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.2498 }, 2011),
    taxOfGdp: by.homes.taxOfGdp.of(0.01376, 2024),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(43.72, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { calendarYear, joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { shekel } from '../money/shekel';

export const israel = countryModel({
  name: 'Israel',
  code: 'ISR',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(10_122_800, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2716393264, '15_64': 0.6014444089, '65_plus': 0.1269162647 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(83.198, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(43.2, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(40.7, 2026, {
      note: 'At the age of 43.2, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.37, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.065, christian: 0.019, jewish: 0.735, muslim: 0.181 },
      2022,
      {
        at: 'The World Factbook, edition of January 2026, middle-east/is, People and Society: Religions',
        note: 'The Factbook lists: Jewish 73.5%, Muslim 18.1%, Christian 1.9%, Druze 1.6%, other 4.9% (2022 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.ISR,
    netMigration: by.population.netMigration.of(0.00223, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(4_367_080, 2025),
    employed: by.work.employed.of(4_236_068, 2025),
    unemployed: by.work.unemployed.of(0.03, 2025),
    outForAYear: by.work.outForAYear.of(0.165278, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:706',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 27% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.62999, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.304115, 2023, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:706',
    }),
    selfEmployed: by.work.selfEmployed.of(0.126861, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(40596.888, 2021, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:711 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.725, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: estimatedBy(method.payMedianDecile),
    bestPaidTenthFrom: estimatedBy(method.payMedianDecile),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02204,
        d2: 0.04298,
        d3: 0.05727,
        d4: 0.06915,
        d5: 0.08003,
        d6: 0.09148,
        d7: 0.1044,
        d8: 0.1227,
        d9: 0.1529,
        d10: 0.257,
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
    bornAbroad: by.work.bornAbroad.of(0.2068, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:706, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.507, 2025),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.435, 2025),
    workplaces: by.work.workplaces.oecdCompanySize.of(
      { large: 0.5407, middle: 0.2392, small: 0.2201 },
      2023,
      {
        at: 'SDBS by size class, EMPE, BTNXK, 2023',
        note: 'Employees, by the size of the whole company. Without farms, banks and the state',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.008828 }, 2023),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.11, nurses: 1.3 }, 2024),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.ISR, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 308_406,
        '2': 1_397_866,
        '3': 648_544,
        '4': 273_741,
        '5': 831_198,
        '7': 313_491,
        '8': 234_923,
        '96': 227_898,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.ISR,
    byIsic: table.jobs.byIsic.ISR,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.59, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(6, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.428, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.14, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.59, m7: 0 }, 2025),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Israel, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.2554, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:706, 2025: 834.074 with an end date, 2431.214 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pension: by.leavingWork.pension.of(0.428, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.328928, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 30.74% of GDP; over IMF WoRLD revenue G1 2024 (35.53% of GDP): 86.5% of the state income; times the state income of the WEO, 38.02% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.43188572, 2025),
    onWelfare: by.state.onWelfare.of(0.117539, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00366579, 2024),
    onHealth: by.state.onHealth.of(0.0463090897, 2023),
    onPolice: by.state.onPolice.of(0.00880052, 2024),
    onPrisons: by.state.onPrisons.of(0.00222487, 2024),
    balance: by.state.balance.imfOutlook.of(-0.05170236, 2025),
    debt: by.state.debt.imfOutlook.of(0.67868722, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.161039, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.worldBank.of(0.046087, 2024, {
      note: "Interest paid by the central government, 3.1% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (4.59% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7.5, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Israel',
      note: note.debtMaturity,
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0424333, 2025),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025.of(0.003325, 2025, {
      at: 'section 6, Sovereign Wealth Funds, ISR: "The fund held $2.05 billion as of January 2025"',
      note: "Israel Citizens' Fund. As the US State Department reports it.",
    }),
    fundAbroad: measured(
      share(1),
      from.usIcs2025.at(
        'section 6, Sovereign Wealth Funds, ISR: "By law, the funds can only be invested in assets outside Israel"',
        2025,
        "Israel Citizens' Fund.",
      ),
    ),
    assetsAbroad: by.state.assetsAbroad.of(0.02909, 2025, {
      at: 'IMF IIP, assets, ISR, 2025: O_FL1_S13 + P_F3_S13_MV',
      note: 'End of 2025. loans and deposits 17.9, bonds 0.0 billion dollars. Not reported: shares, so the whole may be larger. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.161, banks: 0.2064, central_bank: 0.05121, funds: 0, others: 0.5814 },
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
    invests: by.state.invests.oecdGovernmentAccounts.of(0.0549, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.13883, own: 0.86117 },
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
      note: note.budgetRuleState6,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0199695,
        consumption: 0.111303,
        income: 0.0721317,
        profit: 0.0397304,
        property: 0.0320064,
        social: 0.0528521,
        trade: 0.000934927,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 30.74% of GDP; this kind is ',
          {
            other: '6.1%',
            consumption: '33.8%',
            income: '21.9%',
            profit: '12.1%',
            property: '9.7%',
            social: '16.1%',
            trade: '0.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 17.83 billion ILS in 2024 for the whole state, published by the OECD under heading 1300. That is 2.89% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsLaw),
    incomeTaxTakes: estimatedBy(method.taxStepsLaw),
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 0.4304, s3: 2.9005 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, ISR, 2025, over the average wage 209735',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.0427, s2: 0.1217, s3: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, ISR, 2025, over the average wage 209735',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0, s2: 0.4304, s3: 2.9005 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, ISR, 2025, over the average wage 209735',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.045, s2: 0.076, s3: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, ISR, 2025, over the average wage 209735',
    }),
  },

  // Money and banks

  currency: shekel,

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.01804, 2026, {
      note: 'From December to December: 1.8%',
    }),
    aim: measured(
      share({ level: 1 }),
      from.boiFx.at(
        '“in order to moderate the negative impact of an appreciation of the shekel on inflation and economic activity”',
        2026,
        'The bank buys by itself',
      ),
      method.moneyAim,
    ),
    heldDown: measured(
      share({ yes: 1 }),
      from.boiWords.at(
        'Press releases on the effect of the purchases and of 14 January 2021: "monetary instrument aimed at moderating the trend of shekel appreciation"; "in order to moderate the negative effect of the shekel’s appreciation"',
        2022,
        'From 2014-07 to 2022-01, with its rate at 0.5% at most. It had bought since 2009, also while its rate was higher. A part of the purchases was to make up for the gas it no longer had to import',
      ),
      method.moneyHeldDown,
    ),
    heldDownIn: joined(
      measured(
        calendarYear({ from: 2014 }),
        from.boiWords.at(
          'Press releases on the effect of the purchases and of 14 January 2021',
          2014,
          'Month: 2014-07',
        ),
      ),
      measured(
        calendarYear({ to: 2022 }),
        from.boiWords.at(
          'Press releases on the effect of the purchases and of 14 January 2021',
          2022,
          'Month: 2022-01',
        ),
      ),
    ),
    heldDownBought: by.money.heldDownBought.of(0.03158, 2022, {
      at: 'WPFXI, FXI_SPOT_PUB_GDP, months from 2014-07 to 2022-01',
    }),
  },

  banks: {
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.674, 2025, {
      note: 'Of companies’ money 65%, of people’s 70%',
    }),
    capital: by.banks.capital.of(0.0731, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1444, 2020),
    badLoans: by.banks.badLoans.of(0.007213499525, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(32_330_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty IL',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.09081, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.2413, 2022),
    fuel: by.abroad.fuel.of(-0.0206, 2022, {
      note: 'Exports of fuel 0.7% of GDP, imports 2.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.001, 2025, {
      note: 'Exports of ores and metals 0.1% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0134, 2025, {
      note: 'Exports of food 0.4% of GDP, imports 1.8%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00523975, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0183454, 2025),
    sentHome: by.abroad.sentHome.of(0.00185178, 2025),
    sentAway: by.abroad.sentAway.of(0.00286217, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.04, EUR: 0.14, own: 0.01, USD: 0.81 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.04, EUR: 0.24, own: 0.05, USD: 0.67 },
      2023,
      { note: note.importsBilledIn5 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0152, fuel: 0.0156, metals: 0.0061 },
      2022,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2018, 2019, 2022',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0673, fuel: 0.0642, metals: 0.0092 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.498,
        bonds: 0.1951,
        derivatives: 0.001759,
        direct: 0.1994,
        loans: 0.3527,
        reserves: 0.3722,
        shares: 0.3768,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.057, bonds: 0.1271, derivatives: 0, direct: 0.4826, loans: 0.1242, shares: 0.3232 },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.04015, bonds: 0.00652, direct: 0.01687, loans: 0.006785, shares: 0.009975 },
      2025,
      {
        at: words(
          'IMF BOP, ISR, CD_T, ',
          {
            all: '_T_F_D4P,',
            bonds: 'P_F3_D41,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            shares: 'P_F5_D4S,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.05249, bonds: 0.004545, direct: 0.04051, loans: 0.003348, shares: 0.004091 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_israel: 2000 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_israel: 2021 }, 2026),
      by.abroad.agreements.usaCustomsAgreements.of({ usa_israel: 1985 }, 2026, {
        at: 'www.cbp.gov/trade/free-trade-agreements/Israel, "went into effect on September 1, 1985"',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.ISR,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 105_700_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Israel, 2025-12: 105666 million dollars',
    }),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 3_732_000_000 }, 2025, {
        at: 'Sum of 56 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of ISR, 56 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        {
          CAN: 770_000_000,
          CYM: 625_000_000,
          DEU: 1_383_000_000,
          FRA: 1_135_000_000,
          GBR: 1_228_000_000,
          NLD: 713_000_000,
          USA: 74_860_000_000,
        },
        2025,
        {
          note: words('Bonds of the state, banks and companies of ', {
            CAN: 'CAN held by residents of ISR as portfolio (stakes under 10%), end of 2025.',
            CYM: 'CYM held by residents of ISR as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CYM only pass the money on to other countries.',
            DEU: 'DEU held by residents of ISR as portfolio (stakes under 10%), end of 2025.',
            FRA: 'FRA held by residents of ISR as portfolio (stakes under 10%), end of 2025.',
            GBR: 'GBR held by residents of ISR as portfolio (stakes under 10%), end of 2025.',
            NLD: 'NLD held by residents of ISR as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of NLD only pass the money on to other countries.',
            USA: 'USA held by residents of ISR as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 2_243_000_000 }, 2025, {
        at: 'Sum of 26 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of ISR, 26 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        {
          CAN: 1_104_000_000,
          CHE: 869_000_000,
          CYM: 1_398_000_000,
          DEU: 6_394_000_000,
          FRA: 7_194_000_000,
          GBR: 30_640_000_000,
          IRL: 7_924_000_000,
          JPN: 2_691_000_000,
          LUX: 9_165_000_000,
          NLD: 6_587_000_000,
          USA: 148_500_000_000,
        },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            CAN: 'CAN held by residents of ISR as portfolio (stakes under 10%), end of 2025.',
            CHE: 'CHE held by residents of ISR as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CHE only pass the money on to other countries.',
            CYM: 'CYM held by residents of ISR as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CYM only pass the money on to other countries.',
            DEU: 'DEU held by residents of ISR as portfolio (stakes under 10%), end of 2025.',
            FRA: 'FRA held by residents of ISR as portfolio (stakes under 10%), end of 2025.',
            GBR: 'GBR held by residents of ISR as portfolio (stakes under 10%), end of 2025.',
            IRL: 'IRL held by residents of ISR as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of IRL only pass the money on to other countries.',
            JPN: 'JPN held by residents of ISR as portfolio (stakes under 10%), end of 2025.',
            LUX: 'LUX held by residents of ISR as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            NLD: 'NLD held by residents of ISR as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of NLD only pass the money on to other countries.',
            USA: 'USA held by residents of ISR as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: table.links.ownsCompaniesIn.ISR,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(616_594_871_600, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(610_260_246_800, 2025),
    growth: by.economy.growth.of(0.03485962273, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03552, 2031, {
      note: 'Middle of the last three years of the forecast: 3.6, 3.6, 3.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0218, 2031, {
      note: 'Middle of the last three years of the forecast: 2.2, 2.2, 2.2%',
    }),
    inflation: by.economy.inflation.of(0.03041413216, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0196909, 2031, {
      note: 'Yearly projections: 2026 1.8%, 2027 2.0%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.018044 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.019826 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.019723 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.020184 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.020184 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.020184 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4792663683, 2025),
    investment: by.economy.investment.worldBank.of(0.2406708324, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2481314416, 2025),
    exports: by.economy.exports.worldBank.of(0.281679587, 2025),
    imports: by.economy.imports.worldBank.of(0.2553083189, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.49436, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.6064, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.047, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0044, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.202, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.01285130408480826,
          utilities: 0.015547689153169973,
          construction: 0.04469009225765171,
          info_comms: 0.10693633060670232,
          real_estate: 0.11979012672564156,
          admin_support: 0.027700991102952603,
          public_admin: 0.08148872966489025,
          education: 0.055847664240297884,
          arts_sport: 0.011790489719877215,
          personal_household: 0.014279407918660681,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2024, ISIC Rev. 4 ',
            {
              agri: 'A',
              utilities: 'E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              admin_support: 'N',
              public_admin: 'O',
              education: 'P',
              arts_sport: 'R',
              personal_household: 'S and T',
            },
            ' over B.1*g.',
          ),
          note: { utilities: 'Water and waste include electricity and gas.', rest: '' },
        },
      ),
      estimatedBy(method.industryAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.3669,
          construction: 0.4868,
          info_comms: 0.5191,
          real_estate: 0.02533,
          admin_support: 0.5575,
          public_admin: 0.6913,
          education: 0.7674,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
            {
              agri: 'A,',
              construction: 'F,',
              info_comms: 'J,',
              real_estate: 'L,',
              admin_support: 'N,',
              public_admin: 'O,',
              education: 'P,',
            },
            ' 2024',
          ),
        },
      ),
      estimatedBy(method.fillMedian, method.kindPayGroup),
    ),
    workForThemselves: table.industries.workForThemselves.ISR,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.ISR,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.695, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.4244, 2025),
    loanRate: estimatedBy(method.loanRateOwnGap),
    cash: by.companies.cash.oecdFinBs.of(0.4261, 2025),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0542, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0274 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5056 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0233, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.610163, 2024),
    pricePerProfit: by.companies.pricePerProfit.of(18.28, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 541 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.063, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: by.companies.borrowed.of(0.287, 2025),
    profitTax: by.companies.profitTax.of(0.23, 2025),
    newCapitalTax: by.companies.newCapitalTax.of(0.16629, 2025),
    employersClose: table.companies.employersClose.ISR,
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
    employersOpen: table.companies.employersOpen.ISR,
    employersLeftAfter1: table.companies.employersLeftAfter1.ISR,
    employersLeftAfter3: table.companies.employersLeftAfter3.ISR,
    employersLeftAfter5: table.companies.employersLeftAfter5.ISR,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ alone: 0.1257, employees: 0.6621, employers: 0.2122 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:706, ECO_AGGREGATE_AGR, 2025',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0183,
        d2: 0.0341,
        d3: 0.0472,
        d4: 0.0607,
        d5: 0.075,
        d6: 0.0912,
        d7: 0.1087,
        d8: 0.13,
        d9: 0.1648,
        d10: 0.2701,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey HES-LIS 2022, welfare_type=income; ', {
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
        note: note.incomeShareByBand3,
      },
    ),
    inequality: by.households.inequality.of(0.3831, 2022, {
      at: 'PIP pip endpoint, survey HES-LIS 2022, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.gapMedianPeers),
    mortgages: by.households.mortgages.of(0.26948, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.42309 of GDP, times the share of home loans',
      note: 'Loans for homes are 63.7% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.15361, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.42309 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 63.7% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: estimatedBy(method.wealthLargeHomes),
    holds: estimatedBy(method.wealthLargeHomes),
    rent: by.households.rent.oecdRentsPaid.of(0.052, 2025),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(12, 2023),
    povertyLine: by.households.povertyLine.of(9517, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 19.417 international dollars of 2021 a day',
      note: '19.42 a day in international dollars of 2021. The newest survey is of 2022, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2361, 2025, {
      note: note.belowPovertyLine7,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.8818, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.3249 }, 2022),
    regularRises: by.homes.regularRises.of(0, 2023),
    land: estimatedBy(method.homeLandMedian),
    rentYield: estimatedBy(method.homeWorth),
    tax: estimatedBy(method.homeTaxSplit),
    upkeep: estimatedBy(method.homeUpkeepMedian),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: estimatedBy(method.homeLendingMedian),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.626, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

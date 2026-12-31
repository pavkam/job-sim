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

export const armenia = countryModel({
  name: 'Armenia',
  code: 'ARM',
  region: 'Europe and Central Asia',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(3_086_600, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1898756065, '15_64': 0.66569575, '65_plus': 0.1444286435 },
      2025,
    ),
    births: by.population.births.of(0.0111, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.083, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0077, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0093, 2024),
    yearsOfLife: by.population.yearsOfLife.of(78.32, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(45.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(32.9, 2026, {
      note: 'At the age of 45.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(2.46, 2021),
    beliefs: by.population.beliefs.of({ other: 0.017, christian: 0.957 }, 2022, {
      at: 'The World Factbook, edition of January 2026, central-asia/am, People and Society: Religions',
      note: "The Factbook lists: Armenian Apostolic 95.2%, not stated 1.7%; less than 1%: Catholic, no religion, Evangelical, Shar-fadinian, other, Armenian Orthodox, Jehovah's Witness, Pagan, Molokan (2022 est.). We add up the groups it names into seven.",
    }),
    cameFrom: by.population.cameFrom.of(
      {
        AZE: 0.6824,
        DEU: 0.0019,
        GEO: 0.1128,
        IRN: 0.0247,
        IRQ: 0.0049,
        KAZ: 0.0026,
        LBN: 0.0025,
        RUS: 0.0704,
        SYR: 0.0255,
        TKM: 0.0026,
        UKR: 0.0097,
        UZB: 0.0029,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00071, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(1_431_061, 2025),
    employed: by.work.employed.of(1_239_053, 2025),
    unemployed: by.work.unemployed.of(0.134172, 2025),
    outForAYear: by.work.outForAYear.of(0.223784, 2023, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BB:173',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.59832, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.189149, 2023, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:173',
    }),
    selfEmployed: by.work.selfEmployed.of(0.338071, 2025),
    informal: by.work.informal.of(0.76143, 2017, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:867',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.65436, 2017, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:867',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.493, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8801, 2023, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:173',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01619,
        d2: 0.026,
        d3: 0.03332,
        d4: 0.04107,
        d5: 0.05249,
        d6: 0.06934,
        d7: 0.09498,
        d8: 0.115,
        d9: 0.1838,
        d10: 0.3678,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0649, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:867, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0057, 2017, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2017, survey BA:867, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.194, 2019, {
      at: 'ILR_CBCT_NOC_RT_A (FI:171), 2019',
    }),
    workplaces: withRest(
      by.work.workplaces.iloWorkplaceSize.of({ large: 0.3016 }, 2017, {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:867, making, building, mines and power, and market services, 2017',
        note: note.peopleByWorkplaceSize4,
      }),
      estimatedBy(method.workplaceSizeSplit),
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.012684 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 7,540 primary teachers in 2024 and 8,176 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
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
        '1': 77_751,
        '2': 191_821,
        '3': 104_303,
        '4': 42_552,
        '5': 189_588,
        '7': 128_845,
        '8': 74_726,
        '96': 429_467,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.5435,
        '2': 0.4807,
        '3': 0.7604,
        '4': 0.7017,
        '5': 0.6853,
        '7': 0.8643,
        '8': 0.8372,
        '9': 0.7854,
      },
      2017,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, ARM, BA:867, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.ARM,
    byIsic: table.jobs.byIsic.ARM,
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
    notice: by.jobLoss.notice.of({ y1: 2, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Armenia, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 8.67 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 1, y10: 1 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Armenia, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.33 weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.0696, 2023, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BB:173, 2023: 55.349 with an end date, 739.448 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.819, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.217772, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 21.65% of GDP; over IMF WoRLD revenue G1 2024 (25.30% of GDP): 85.6% of the state income; times the state income of the WEO, 25.45% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.29176314, 2025),
    onWelfare: by.state.onWelfare.of(0.0670258, 2025),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.000178015, 2025),
    onHealth: by.state.onHealth.of(0.0146441019, 2023),
    onPolice: by.state.onPolice.of(0.013816, 2025),
    onPrisons: by.state.onPrisons.of(0.000807871, 2025),
    balance: by.state.balance.imfOutlook.of(-0.03728438, 2025),
    debt: by.state.debt.imfOutlook.of(0.46942557, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.478881, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.065565, 2025, {
      note: "Interest bill 3.1% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (6.56% in 2025)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(2.454e-7, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.4789, banks: 0.3342, central_bank: 0.001466, funds: 0.02575, others: 0.1597 },
      2025,
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.4597, own: 0.5403 },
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
      at: 'LU_Fiscal_Rules_Thru_2022.dta, armenia, 2021',
      note: note.budgetRuleState4,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00801996,
        consumption: 0.104966,
        income: 0.0641453,
        profit: 0.0331255,
        property: 0,
        social: 0,
        trade: 0.00751542,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 21.65% of GDP; this kind is ',
          {
            other: '3.7%',
            consumption: '48.2%',
            income: '29.5%',
            profit: '15.2%',
            trade: '3.5%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Armenian dram',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.0675, 2026),
      target: measured(
        share(0.03),
        from.cbTargetArm.at(
          'Central bank page: "a year-over-year CPI inflation target of 3%, with a variation band of ±1.0 percentage points"',
          2026,
          'Band 2% to 4%. CPI. Target cut from 4% to 3% in 2025.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Armenia, row "Stabilized arrangement", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Armenia, row "Stabilized arrangement", column "Inflation-targeting framework"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ EUR: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Armenia, row "Stabilized arrangement", column "Inflation-targeting framework"',
      note: note.managedAgainst2,
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.04583, 2026, {
      note: note.inflationThisYear8,
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0803, 2025),
    capital: by.banks.capital.of(0.1409, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1693, 2020),
    badLoans: by.banks.badLoans.of(0.01125600074, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_427_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty AM',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.168, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0365, 2025, {
      note: 'Exports of fuel 0.3% of GDP, imports 3.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0415, 2025, {
      note: 'Exports of ores and metals 5.3% of GDP, imports 1.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0084, 2025, {
      note: 'Exports of food 5.3% of GDP, imports 6.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0993121, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.079173, 2025),
    sentHome: by.abroad.sentHome.of(0.0536927, 2025),
    sentAway: by.abroad.sentAway.of(0.0215143, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.2715, EUR: 0.06639, own: 0.04904, USD: 0.6131 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.2925, EUR: 0.1688, own: 0.006133, USD: 0.5325 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0824, fuel: 0.0053, metals: 0.1009 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0871, fuel: 0.0651, metals: 0.0314 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.4185,
        bonds: 0.03374,
        derivatives: 0.00006485,
        direct: 0.03305,
        loans: 0.1348,
        reserves: 0.1736,
        shares: 0.04323,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.8582,
        bonds: 0.07288,
        derivatives: 0.0001027,
        direct: 0.2768,
        loans: 0.5076,
        shares: 0.0007627,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.007849,
        bonds: 0.002479,
        direct: 0.000253,
        loans: 0.004681,
        reserves: 0,
        shares: 0.0004356,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.05647, bonds: 0.005073, direct: 0.03537, loans: 0.01592, shares: 0.000113 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.08117, EUR: 0.2032, USD: 0.7156 },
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
    agreements: by.abroad.agreements.wtoRta.of(
      {
        armenia_kazakhstan: 2002,
        armenia_moldova: 1995,
        armenia_turkmenistan: 1996,
        armenia_ukraine: 1996,
        cis_free_trade: 2012,
        eaeu_iran: 2025,
        eaeu_serbia: 2021,
        eaeu_vietnam: 2016,
        eaeu: 2015,
        georgia_armenia: 1998,
        kyrgyzstan_armenia: 1995,
      },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          {
            armenia_kazakhstan: '50,',
            armenia_moldova: '49,',
            armenia_turkmenistan: '47,',
            armenia_ukraine: '51,',
            cis_free_trade: '762,',
            eaeu_iran: '1316,',
            eaeu_serbia: '1149,',
            eaeu_vietnam: '973,',
            eaeu: '909,',
            georgia_armenia: '82,',
            kyrgyzstan_armenia: '90,',
          },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          armenia_kazakhstan: 'Armenia - Kazakhstan: free trade in goods.',
          armenia_moldova: 'Armenia - Moldova, Republic of: free trade in goods.',
          armenia_turkmenistan: 'Armenia - Turkmenistan: free trade in goods.',
          armenia_ukraine: 'Armenia - Ukraine: free trade in goods.',
          cis_free_trade:
            'Treaty on a Free Trade Area between members of the Commonwealth of Independent States (CIS): free trade in goods.',
          eaeu_iran: 'EAEU - Iran: free trade in goods.',
          eaeu_serbia: 'EAEU - Serbia: free trade in goods.',
          eaeu_vietnam: 'EAEU - Viet Nam: free trade in goods.',
          eaeu: 'Eurasian Economic Union (EAEU): a customs union.',
          georgia_armenia: 'Georgia - Armenia: free trade in goods.',
          kyrgyzstan_armenia: 'Kyrgyz Republic - Armenia: free trade in goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 138_200_000 }, 2025, {
        note: 'All pairs come to 0.6 billion dollars, and the total of direct investment abroad in the record by kind to 1 billion dollars (2025), a difference of -0.4 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { BGR: 36_250_000, CHE: 128_800_000, GEO: 197_800_000, LVA: 56_300_000, RUS: 34_340_000 },
        2025,
        {
          at: 'IMF DIP, ARM, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: {
            CHE: 'Many companies there only pass the money on to other countries.',
            rest: '',
          },
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(29_308_526_140, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(76_337_548_770, 2025),
    growth: by.economy.growth.of(0.071, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.04955, 2031, { note: note.trendGrowthReal5 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0298, 2031, {
      note: note.trendGrowthPrices3,
    }),
    inflation: by.economy.inflation.of(0.03306933411, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0337724, 2031, {
      note: 'Yearly projections: 2026 4.6%, 2027 3.6%, 2028 3.2%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.045832 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.035541 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.031742 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.029659 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.030405 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.029552 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.727549923, 2025),
    investment: by.economy.investment.worldBank.of(0.2136933235, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1021583173, 2025),
    exports: by.economy.exports.worldBank.of(0.494271012, 2025),
    imports: by.economy.imports.worldBank.of(0.5646374075, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.44206, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.1962, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.038, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0705, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.077034,
          mining: 0.03079,
          utilities: 0.025333,
          construction: 0.065702,
          info_comms: 0.058322,
          real_estate: 0.088378,
          admin_support: 0.010383,
          public_admin: 0.038151,
          education: 0.023665,
        },
        2025,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.2013,
          mining: 0.4881,
          construction: 0.3948,
          info_comms: 0.4545,
          real_estate: 0.04558,
          admin_support: 0.4846,
          public_admin: 0.9851,
          education: 0.854,
          arts_sport: 0.2414,
          personal_household: 0.7403,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.ARM,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1378, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0542, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0302 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5579 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0002, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.185719, 2024),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0889, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.18, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.18609, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.8961, employees: 0.03443, employers: 0.001691, helping: 0.0678 },
      2017,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:867, ECO_AGGREGATE_AGR, 2017',
        note: note.farmWorkersByStatus4,
      },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.077, 2013),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0403,
        d2: 0.0552,
        d3: 0.065,
        d4: 0.0738,
        d5: 0.0826,
        d6: 0.0919,
        d7: 0.1026,
        d8: 0.1165,
        d9: 0.1387,
        d10: 0.2334,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey ILCS 2024, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.2744, 2024, {
      at: 'PIP pip endpoint, survey ILCS 2024, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0403,
        d2: 0.0552,
        d3: 0.065,
        d4: 0.0738,
        d5: 0.0826,
        d6: 0.0919,
        d7: 0.1026,
        d8: 0.1165,
        d9: 0.1387,
        d10: 0.2334,
      },
      2024,
      {
        at: words(
          'PIP pip endpoint, survey ILCS 2024, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(1018, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 5.725 international dollars of 2021 a day',
      note: '5.72 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1585, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.01941,
        couple_children: 0.294,
        couple: 0.04101,
        parent_alone: 0.0246,
        wider: 0.621,
      },
      2023,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:173, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2023',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.7675,
          couple_children: 0.8918,
          couple: 0.8742,
          parent_alone: 0.7511,
          wider: 0.8474,
        },
        women: {
          alone: 0.9091,
          couple_children: 0.621,
          couple: 0.7032,
          parent_alone: 0.668,
          wider: 0.6199,
        },
      },
      2023,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:173, ',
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
          ' 2023',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.8343, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0322 }, 2011),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(2.208, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

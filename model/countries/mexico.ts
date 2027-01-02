import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, ofGdp, share, words, years } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const mexico = countryModel({
  name: 'Mexico',
  code: 'MEX',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(131_946_900, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2409106087, '15_64': 0.6738750475, '65_plus': 0.0852143438 },
      2025,
    ),
    births: by.population.births.of(0.015464, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.039, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0108, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0133, 2024),
    yearsOfLife: by.population.yearsOfLife.of(75.264, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(40.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.2, 2026, {
      note: 'At the age of 40.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(6.95, 2021),
    beliefs: by.population.beliefs.of({ christian: 0.864, unaffiliated: 0.106 }, 2020, {
      at: 'The World Factbook, edition of January 2026, north-america/mx, People and Society: Religions',
      note: 'The Factbook lists: Catholic 77.7%, no religion 10.6%, other Evangelical Churches 7.5%, Jehovah Witness 1.2%; less than 1 percent: Pentecostal, Seventh Day Adventist, Historics, not specified, Latter Day Saints, other religions (2020 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.MEX,
    netMigration: by.population.netMigration.of(-0.00139, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(61_947_457, 2025),
    employed: by.work.employed.of(60_372_753, 2025),
    unemployed: by.work.unemployed.of(0.02542, 2025),
    outForAYear: by.work.outForAYear.of(0.022278, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:463',
      note: note.longTermUnemployedShare7,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.61849, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.096349, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:463',
    }),
    selfEmployed: by.work.selfEmployed.of(0.309772, 2025),
    informal: by.work.informal.of(0.56878, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:463',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.52821, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:463',
    }),
    averagePay: by.work.averagePay.of(6617.64, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:463 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.532, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8261, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:463',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01357,
        d2: 0.03049,
        d3: 0.04629,
        d4: 0.06196,
        d5: 0.077,
        d6: 0.09162,
        d7: 0.1067,
        d8: 0.1291,
        d9: 0.1621,
        d10: 0.2812,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0061, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:463, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.749, 2025),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.107, 2025),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.tenureBands),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.005513 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.013419 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 571,986 primary teachers in 2024 and 238,153 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.825, nurses: 1.76 }, 2024),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.MEX, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      measured(
        years({ teachers: 0, doctors: 0, primary_teach: 0 }),
        from.mexProfessions.at(
          'Second transitional article of the decree published on 2 January 1974: list of professions that need a title',
          2026,
          words(
            '',
            {
              teachers: 'Teachers of the early years, of primary and of secondary schools.',
              rest: 'The law closes the work.',
            },
            ' It names no number of years. It is the law of Mexico City; the states have their own',
          ),
        ),
        method.trainingByLaw,
      ),
      measured(
        years({ nurses: 0 }),
        from.mexNursingNorm.at(
          'Sections 4.6, 4.13.1 and 5.5, PDF pages 6 to 8: a nurse has a degree and a licence that the state has registered',
          2026,
          'The rule for the whole country. It names no number of years. Technicians of nursing do part of the work with a diploma of upper secondary school',
        ),
        method.trainingByLaw,
      ),
    ),
    openByLaw: measured(
      share({ health_carers: 1 }),
      from.mexCareNorm.at(
        'NOM-031-SSA3-2012, section 6.4, PDF page 7: homes train their staff, “preferably once a year”',
        2012,
        'The norm for the whole country asks for no diploma of carers. The states may have rules of their own, which we have not read',
      ),
      method.openByLaw,
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 1_989_861,
        '2': 6_378_797,
        '3': 4_763_453,
        '4': 3_771_059,
        '5': 12_642_733,
        '7': 8_328_226,
        '8': 6_303_974,
        '96': 16_194_651,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.0343,
        '1': 0.101,
        '2': 0.165,
        '3': 0.2298,
        '4': 0.1802,
        '5': 0.4939,
        '6': 0.757,
        '7': 0.5349,
        '8': 0.2799,
        '9': 0.7574,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, MEX, BA:463, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.MEX,
    byIsic: table.jobs.byIsic.MEX,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.083, 2022, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Mexico Mexico City, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 3.363, y5: 4.945, y10: 6.923 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Mexico Mexico City, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 14.57',
          y5: '5 years of tenure: 21.43',
          y10: '10 years of tenure: 30',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.1287, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:463, 2025: 2974.836 with an end date, 20133.39 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(65, 2024),
    pension: by.leavingWork.pension.of(0.696, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.541, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.16259, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 14.82% of GDP; over IMF WoRLD revenue G1 2024 (22.77% of GDP): 65.1% of the state income; times the state income of the WEO, 24.98% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.29838371, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0267641234, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.04859683, 2025),
    debt: by.state.debt.imfOutlook.of(0.61669735, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.253699, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.098945, 2025, {
      note: "Interest bill 6.1% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (6.57% in 2024)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(8.2, 2026),
    rateOnNewDebt: measured(
      share(0.0914778),
      from.oecdFinmark.at(
        'OECD DSD_STES@DF_FINMARK IRLT quarterly, mean of 2025-Q2 2025-Q3 2025-Q4, divided by 100',
        2025,
        "Yearly average of the market yield on the state's bonds of about 10 years, the rate it would pay on new long-term debt; the OECD publishes 3 of 4 quarters of 2025",
      ),
      method.yieldFromQuarters,
    ),
    trusted: by.state.trusted.of(0.536, 2023),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.2537, banks: 0.3274, central_bank: 0, funds: 0.2466, others: 0.1724 },
      2025,
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.0181, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.15901, own: 0.84099 },
      2026,
    ),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, mexico, 2021',
      note: note.budgetRuleState6,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00521411,
        consumption: 0.0676039,
        income: 0.0435836,
        profit: 0.0416059,
        property: 0,
        social: 0,
        trade: 0.00458225,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 14.82% of GDP; this kind is ',
          {
            other: '3.2%',
            consumption: '41.6%',
            income: '26.8%',
            profit: '25.6%',
            trade: '2.8%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 87.99 billion MXN in 2024 for the central government, published by the OECD under heading 1300. That is 1.77% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsLaw),
    incomeTaxTakes: estimatedBy(method.taxStepsLaw),
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 0.5641, s3: 4.7011 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, MEX, 2025, over the average wage 219608',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.0125, s2: 0.0165, s3: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, MEX, 2025, over the average wage 219608',
    }),
    companyPaysFrom: estimatedBy(method.taxStepsPaid),
    companyPays: estimatedBy(method.taxStepsPaid),
  },

  // Money and banks

  currency: floatingCurrency({
    name: 'Mexican peso',
    bank: {
      rate: by.currency.rate.policyRates.of(0.0625, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, MX Mexico',
      }),
      target: measured(
        share(0.03),
        from.cbTargetMex.at(
          'Central bank page: "Since 2003, a permanent target for inflation has been set at 3%, with a variability range of +/- 1%"',
          2026,
          'Band 2% to 4%. Headline CPI, since 2003. PDF slides with data to September 2026.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Mexico, row "Free floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Mexico, row "Free floating", column "Inflation-targeting framework"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.03844, 2026),
    aim: measured(
      share({ market: 1 }),
      from.banxicoSpeech.at(
        '“a free-floating exchange rate regime was adopted”',
        2025,
        'Since the 1990s',
      ),
      method.moneyAim,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0255, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.357, 2025, {
      note: 'Of companies’ money 38%, of people’s 35%',
    }),
    capital: by.banks.capital.of(0.105, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.177, 2020),
    badLoans: by.banks.badLoans.of(0.02170609515, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(103_200_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty MX',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.03383, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.232, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest MX, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 8.7% is imported as it is or bought abroad and 14.5% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0093, 2025, {
      note: 'Exports of fuel 1.1% of GDP, imports 2.0%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0004, 2025, {
      note: 'Exports of ores and metals 0.9% of GDP, imports 0.9%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0038, 2025, {
      note: 'Exports of food 2.7% of GDP, imports 2.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0190396, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0074701, 2025),
    sentHome: by.abroad.sentHome.of(0.0354689, 2025),
    sentAway: by.abroad.sentAway.of(0.000645255, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0741, fuel: 0.0392, metals: 0.0196 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0583, fuel: 0.0602, metals: 0.0227 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.5185,
        bonds: 0.01717,
        derivatives: 0.01169,
        direct: 0.1961,
        loans: 0.0862,
        reserves: 0.1396,
        shares: 0.06773,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.8565,
        bonds: 0.2046,
        derivatives: 0.01369,
        direct: 0.4727,
        loans: 0.06842,
        shares: 0.09711,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01044,
        bonds: 0.0007193,
        direct: 0.003514,
        loans: 0.002652,
        reserves: 0.003455,
        shares: 0.00009807,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.04414, bonds: 0.01471, direct: 0.0255, loans: 0.003929 },
      2025,
      {
        at: words(
          'IMF BOP, MEX, DB_T, ',
          { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
          ' US dollars, 2025',
        ),
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.031096, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=MX; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.3409, EUR: 0.06134, own: 0.2049, USD: 0.3929 },
      2025,
      {
        note: words(
          'Debt that the state, banks and companies owe abroad. Stakes in companies are not in ',
          { other: 'it. 25% of the debt is in money that the country does not name.', rest: 'it.' },
        ),
      },
    ),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.0135, EUR: 0.104, USD: 0.8825 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.nzTradeAgreements.of({ cptpp: 2018 }, 2026),
      by.abroad.agreements.ecTradeAgreements.of({ eu_mexico: 2000 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_mexico: 2021 }, 2026),
      by.abroad.agreements.usaCustomsAgreements.of({ usmca: 2020 }, 2026, {
        note: 'United States-Mexico-Canada Agreement (USMCA/CUSMA/T-MEC): free trade in goods.',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.MEX,
    holdsStateBondsOf: joined(
      by.links.holdsStateBondsOf.imfHoldings.of({ other: 132_800_000 }, 2025),
      by.links.holdsStateBondsOf.imfHoldingsMeasured.of({ BRA: 4_725_000_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), MEX on BRA, debt securities, issuer general government (S13), end of 2025',
        note: 'Bonds of the state of BRA held by residents of MEX, end of 2025, as MEX reports them.',
      }),
      by.links.holdsStateBondsOf.usTicHolders.of({ USA: 85_410_000_000 }, 2025, {
        at: 'US Treasury TIC, table 3, column for_treas_pos, Mexico, 2025-12: 85409 million dollars',
      }),
    ),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 2_804_000_000 }, 2025, {
        at: 'Sum of 224 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of MEX, 224 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        { BRA: 4_740_000_000, USA: 18_820_000_000 },
        2025,
        {
          note: 'Bonds of the state, banks and companies of {cell} held by residents of MEX as portfolio (stakes under 10%), end of 2025.',
        },
      ),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 4_799_000_000 }, 2025, {
        at: 'Sum of 223 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of MEX, 223 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        { IRL: 39_250_000_000, LUX: 7_812_000_000, USA: 66_220_000_000 },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            IRL: 'IRL held by residents of MEX as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of IRL only pass the money on to other countries.',
            LUX: 'LUX held by residents of MEX as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            USA: 'USA held by residents of MEX as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 22_730_000_000 }, 2025, {
        note: 'All pairs come to 304.6 billion dollars, and the total of direct investment abroad in the record by kind to 359.9 billion dollars (2025), a difference of -55.3 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          ARG: 6_197_000_000,
          BRA: 12_460_000_000,
          COL: 5_225_000_000,
          CRI: 3_063_000_000,
          ECU: 2_602_000_000,
          ESP: 28_320_000_000,
          GBR: 24_720_000_000,
          GTM: 3_114_000_000,
          NLD: 19_140_000_000,
          PER: 3_627_000_000,
          USA: 173_300_000_000,
        },
        2025,
        {
          at: 'IMF DIP, MEX, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: {
            NLD: 'Many companies there only pass the money on to other countries.',
            rest: '',
          },
        },
      ),
    ),
    banksLendTo: joined(
      by.links.banksLendTo.bisLbs.of({ other: 7_581_000_000 }, 2025, {
        at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting MX, all countries (5J) less the pairs shown',
        note: 'All pairs come to 38.5 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 158.2 billion dollars in the record by kind (2025).',
      }),
      by.links.banksLendTo.bisLbsMeasured.of({ BRA: 3_390_000_000, USA: 27_500_000_000 }, 2025, {
        at: words(
          'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all currencies, reporting MX, counterparty ',
          { BRA: 'BR,', USA: 'US,' },
          ' all sectors, cross-border',
        ),
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_835_039_399_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(3_417_731_880_000, 2025),
    growth: by.economy.growth.of(0.004970277029, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02092, 2031, {
      note: 'Middle of the last three years of the forecast: 2.1, 2.1, 2.1%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03503, 2031, {
      note: 'Middle of the last three years of the forecast: 3.5, 3.5, 3.5%',
    }),
    inflation: by.economy.inflation.of(0.038095795, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0324952, 2031, {
      note: 'Yearly projections: 2026 3.8%, 2027 3.6%, 2028 3.1%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.03844 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.035719 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.030872 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.029991 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.029991 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.029991 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7036507, 2025),
    investment: by.economy.investment.worldBank.of(0.2247951811, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1181439101, 2025),
    exports: by.economy.exports.worldBank.of(0.3960465427, 2025),
    imports: by.economy.imports.worldBank.of(0.4107429008, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.37985, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.0078, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0383, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0364, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.572, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        { agri: 0.038694, construction: 0.065008, info_comms: 0.015348, real_estate: 0.082713 },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
            { agri: 'A', construction: 'F', info_comms: 'J', real_estate: 'L' },
            ' over B.1*g, 2024',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts, method.foodFactories),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.2749,
          mining: 0.08904,
          construction: 0.2435,
          info_comms: 0.2242,
          real_estate: 0.02425,
          admin_support: 0.418,
          public_admin: 0.9731,
          education: 0.8899,
          arts_sport: 0.3753,
          personal_household: 0.2259,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workForThemselves: table.industries.workForThemselves.MEX,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.MEX,
    soldToHouseholds: table.industries.soldToHouseholds.MEX,
    soldToTheState: table.industries.soldToTheState.MEX,
    soldAsInvestment: table.industries.soldAsInvestment.MEX,
    soldAbroad: table.industries.soldAbroad.MEX,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    householdsBuy: table.industries.householdsBuy.MEX,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.MEX,
  },

  companies: {
    debt: by.companies.debt.of(0.2233, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.1299, 2025, {
      note: 'Each country says for itself what a small or medium-sized company is, some by staff or sales, some by the size of the loan. So countries can’t be held against each other. Counted in another way since 2022',
    }),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0879, 2025),
    cash: by.companies.cash.oecdFinBs.of(0.1064, 2025),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0295, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0183 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6202 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0052, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.8254, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=MX; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.73, C26 0.85, C28 0.81)',
    }),
    marketValue: by.companies.marketValue.of(0.305393, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(11.55, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 91 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0669, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: by.companies.borrowed.of(0.307, 2025),
    profitTax: by.companies.profitTax.of(0.3, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.20292, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3525, employees: 0.4789, employers: 0.06848, helping: 0.1002 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:463, ECO_AGGREGATE_AGR, 2025' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.524, 2022),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0214,
        d2: 0.0351,
        d3: 0.0451,
        d4: 0.055,
        d5: 0.0654,
        d6: 0.078,
        d7: 0.0942,
        d8: 0.1167,
        d9: 0.1549,
        d10: 0.3342,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey ENIGHNS 2024, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.4263, 2024, {
      at: 'PIP pip endpoint, survey ENIGHNS 2024, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.oecdDna.of(
      {
        d1: 0.03911,
        d2: 0.06414,
        d3: 0.06006,
        d4: 0.07324,
        d5: 0.07472,
        d6: 0.08911,
        d7: 0.09328,
        d8: 0.11556,
        d9: 0.12376,
        d10: 0.26702,
      },
      2022,
    ),
    save: by.households.save.of(
      {
        d1: -0.462,
        d2: -0.462,
        d3: -0.2164,
        d4: -0.2164,
        d5: -0.1325,
        d6: -0.1325,
        d7: -0.0403,
        d8: -0.0403,
        d9: 0.3002,
        d10: 0.3002,
      },
      2022,
    ),
    payTaxes: by.households.payTaxes.of(
      {
        d1: 0.0037443,
        d2: 0.0061414,
        d3: 0.018462,
        d4: 0.022514,
        d5: 0.041684,
        d6: 0.049714,
        d7: 0.084788,
        d8: 0.10504,
        d9: 0.21153,
        d10: 0.45638,
      },
      2022,
    ),
    savingsLast: estimatedBy(method.savingsMonthsFindex),
    mortgages: by.households.mortgages.of(0.081397, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.16713 of GDP, times the share of home loans',
      note: 'Loans for homes are 48.7% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.085733, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.16713 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 48.7% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    shortOfMoney: measured(
      share(0.847),
      from.inegiEnfih.at(
        'ENFIH 2019, tconcentradora, weight FAC_HOG, V_CTACHQS + V_NOMPEN + V_CTAGOB + V_PRVINVR + V_OTROAF below ING_TOTAL / 12',
        2019,
        'Counted by us over the 17,765 rows of the survey. Pension savings are left out',
      ),
      method.shortOfMoney,
    ),
    shortOfMoneyOweHomeLoans: measured(
      share(0.786),
      from.inegiEnfih.at(
        'ENFIH 2019, tconcentradora, weight FAC_HOG, V_CTACHQS + V_NOMPEN + V_CTAGOB + V_PRVINVR + V_OTROAF below ING_TOTAL / 12',
        2019,
        'Counted by us. They are 85% of households',
      ),
      method.shortOfMoney,
    ),
    shortOfMoneyOweOtherLoans: measured(
      share(0.755),
      from.inegiEnfih.at(
        'ENFIH 2019, tconcentradora, weight FAC_HOG, V_CTACHQS + V_NOMPEN + V_CTAGOB + V_PRVINVR + V_OTROAF below ING_TOTAL / 12',
        2019,
        'Counted by us. They are 85% of households',
      ),
      method.shortOfMoney,
    ),
    shortOfMoneyIncome: measured(
      share(0.83),
      from.inegiEnfih.at(
        'ENFIH 2019, tconcentradora, weight FAC_HOG, V_CTACHQS + V_NOMPEN + V_CTAGOB + V_PRVINVR + V_OTROAF below ING_TOTAL / 12',
        2019,
        'Counted by us. They are 85% of households',
      ),
      method.shortOfMoney,
    ),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: measured(
      share(0.712),
      from.inegiEnfih.at(
        'ENFIH 2019, tconcentradora, weight FAC_HOG, V_CTACHQS + V_NOMPEN + V_CTAGOB + V_PRVINVR + V_OTROAF below ING_TOTAL / 12; owned: these and V_AFORE + V_SEGVID + VAL_VPAL + VAL_VSEC + VAL_NGCIO + VAL_BPROD',
        2019,
        'Counted by us, before debts, without cars and furniture. They are 85% of households',
      ),
      method.shortOfMoney,
    ),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: measured(
      ofGdp(2.98),
      from.oecdHouseholdSheets.at(
        'DSD_NASEC20@DF_T710R_A, MEX, S1M, assets, 2025, with homes as in wealth_by_asset, over World Bank NY.GDP.MKTP.CN, 2025',
        2025,
        note.householdWealth,
      ),
      method.householdWealth,
    ),
    holds: measured(
      share({
        bonds: 0.0001466,
        business_unlisted: 0.01018,
        deposits: 0.07567,
        equity_listed: 0.1059,
        housing: 0.6519,
        pensions: 0.1562,
      }),
      from.oecdHouseholdSheets.at(
        'DSD_NASEC20@DF_T710R_A, MEX, S1M, assets, 2025; homes: DSD_NASEC10@DF_TABLE9B, N111N and N211N, 2025',
        2025,
        {
          equity_listed: 'Investment funds are counted here although some hold bonds',
          housing: 'With all land of households, also a little that is not under homes',
          rest: '',
        },
      ),
      method.wealthMore,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0275, 2025, {
      at: 'Actual rentals for housing (CP041, COICOP 1999), over final consumption of households and those that serve them (P3, S1M), current prices, 2025',
    }),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: table.households.homes.MEX,
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRunningRule),
    povertyLine: by.households.povertyLine.of(2166, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 8.457 international dollars of 2021 a day',
      note: '8.46 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2208, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.04384,
        couple_children: 0.4552,
        couple: 0.08151,
        parent_alone: 0.06843,
        wider: 0.351,
      },
      2026,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:463, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2026',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9216,
          couple_children: 0.9634,
          couple: 0.9458,
          parent_alone: 0.9433,
          wider: 0.9034,
        },
        women: {
          alone: 0.8461,
          couple_children: 0.4914,
          couple: 0.623,
          parent_alone: 0.7739,
          wider: 0.6172,
        },
      },
      2026,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:463, ',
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
          ' 2026',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.8312, 2024),
    electricity: by.households.electricity.of(0.998, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      { other: 0.1543, own_mortgage: 0.07773, own_outright: 0.6181, rent_market: 0.1499 },
      2022,
      {
        note: {
          rent_market:
            'Share of households. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
          rest: 'Share of households.',
        },
      },
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "Rent increases can be freely negotiated in all segments of the private rental market. The increases are usually aligned with the annual inflation rate."',
    }),
    land: by.homes.land.of(0.1256, 2025),
    rentYield: by.homes.rentYield.of(0.04208, 2025),
    tax: estimatedBy(method.homeTaxSplit),
    upkeep: estimatedBy(method.homeUpkeepMedian),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: estimatedBy(method.homeLendingMedian),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: table.baskets.incomeFrom.MEX,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(24.859, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

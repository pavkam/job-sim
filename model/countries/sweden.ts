import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, ofGdp, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const sweden = countryModel({
  name: 'Sweden',
  code: 'SWE',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(10_596_620, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1670649163, '15_64': 0.6238071162, '65_plus': 0.2091279675 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(84.063, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(49.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.2, 2026, {
      note: 'At the age of 49.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(13.84, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.089, christian: 0.539, unaffiliated: 0.372 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, europe/sw, People and Society: Religions',
        note: 'The Factbook lists: Church of Sweden (Lutheran) 53.9%, other (includes Roman Catholic, Orthodox, Baptist, Muslim, Jewish, and Buddhist) 8.9%, none or unspecified 37.2% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.SWE,
    netMigration: by.population.netMigration.of(0.00698, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(5_911_616, 2025),
    employed: by.work.employed.of(5_391_394, 2025),
    unemployed: by.work.unemployed.of(0.088, 2025),
    outForAYear: by.work.outForAYear.of(0.208063, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2519',
      note: note.longTermUnemployedShare4,
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0935, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 25.5%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(1.12, 2026, {
      note: '0.651 months in 2015, the shortest year, and 1.58 in 2023, the longest. Open places in all kinds of business.',
    }),
    takePart: by.work.takePart.of(0.666, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.2888, 2025),
    selfEmployed: by.work.selfEmployed.of(0.100764, 2025),
    informal: by.work.informal.of(0.03227, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:3063',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.03204, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:3063',
    }),
    averagePay: by.work.averagePay.of(57392.904, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:3063 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.748, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.12, 2026),
    payMedian: by.work.payMedian.of(0.9182, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3063',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.03058,
        d2: 0.05609,
        d3: 0.06781,
        d4: 0.07674,
        d5: 0.08516,
        d6: 0.09451,
        d7: 0.1046,
        d8: 0.1184,
        d9: 0.1405,
        d10: 0.2257,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.239, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2519, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0756, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2519, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.eurostatMinimumWageNotes.of(0, 2026),
    fullTimeHours: by.work.fullTimeHours.of(1.094, 2025, {
      at: 'lfsa_ewhuis, SE, 2025, employees, all occupations: full-time 40.9 over all 37.4 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.882, 2025),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.5935, middle: 0.1592, small: 0.2473 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, SE, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(8.313, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.008516 }, 2021),
        by.jobs.workers.of({ primary_teach: 0.028629 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 71,551 primary teachers in 2024 and 82,797 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.215, nurses: 0.99 }, 2024),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.SWE, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { teachers: 3, lawyers: 4, primary_teach: 3 },
        2026,
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 342_794,
        '2': 1_806_351,
        '3': 985_413,
        '4': 300_796,
        '5': 882_396,
        '7': 460_090,
        '8': 297_862,
        '96': 315_693,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.SWE,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.52, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(5, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.596, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.44, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.52, m6: 0.44 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m6: '6' },
      ),
      note: { m1: '', m6: 'Holds to month 60, the last in the table' },
    }),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 3, y10: 6 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Sweden, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 13',
          y10: '10 years of tenure: 26',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.1334, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 635.7 of 4765.7 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(6.22, 2025, {
      at: 'lfsa_etgadc, SE, 2025, 15 to 64 years, both sexes; 65% of them said how long',
    }),
    shortTimeMonths: estimatedBy(method.shortTime),
    shortTimePay: estimatedBy(method.shortTime),
    shortTimeCompanyPays: estimatedBy(method.shortTime),
    shortTimeContributions: estimatedBy(method.shortTime),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(66, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 66, women 66',
    }),
    pension: by.leavingWork.pension.of(0.637, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.404244, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 40.80% of GDP; over IMF WoRLD revenue G1 2024 (48.08% of GDP): 84.9% of the state income; times the state income of the WEO, 47.64% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.48924595, 2025),
    onWelfare: by.state.onWelfare.of(0.189898, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.0107254, 2024),
    onHealth: by.state.onHealth.of(0.0960061646, 2023),
    onPolice: by.state.onPolice.of(0.00803301, 2024),
    onPrisons: by.state.onPrisons.of(0.00301116, 2024),
    balance: by.state.balance.imfOutlook.of(-0.01289444, 2025),
    debt: by.state.debt.imfOutlook.of(0.34547601, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.150319, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.010522, 2024, {
      note: "Interest paid by the central government, 0.4% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (0.18% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(3.7, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Sweden',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.28159, 2025),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0247675, 2025),
    trusted: by.state.trusted.of(0.429, 2023),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, SWE: "Sweden does not maintain a sovereign wealth fund or similar entity."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.2608, 2025, {
      note: 'End of 2025. loans and deposits 9.5, bonds 39.2, shares 127.8 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.2287, banks: 0.3997, central_bank: 0.03659, funds: 0.2527, others: 0.08233 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, SE, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.05795, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of(
      { other: 0.01603, EUR: 0.01439, own: 0.96723, USD: 0.00235 },
      2025,
      { at: 'gov_10dd_dcur, S13, GD, SE, 2025, currency of issue NAC, FOR, EUR, USD' },
    ),
    budgetRule: by.state.budgetRule.euProtocol12.of({ number: 1 }, 2026),
    ruleLimits: joined(
      measured(
        ofGdp({ national: { debt: 0.35 } }),
        from.sweFramework.at(
          'Summary: "The debt anchor of 35% of GDP is a benchmark"',
          2026,
          'A benchmark, not a ceiling',
        ),
        method.budgetRules,
      ),
      measured(
        ofGdp({ national: { structural_deficit: 0 } }),
        from.sweFramework.at(
          'Summary: "From 2027 onwards, the target is to achieve balance over a business cycle"',
          2027,
          'Balance over the business cycle from 2027. Until 2026 a surplus of a third of 1% of GDP',
        ),
        method.budgetRules,
      ),
      by.state.ruleLimits.eu20241263.of(
        { union: { debt_fall_high: 0.01, debt_fall: 0.005 } },
        2026,
      ),
      by.state.ruleLimits.euProtocol12.of({ union: { debt: 0.6, deficit: 0.03 } }, 2026),
      by.state.ruleLimits.eu20241264.of({ union: { deficit_cut: 0.005 } }, 2026),
    ),
    ruleYears: by.state.ruleYears.of({ union: { plan_longest: 7, plan: 4 } }, 2026),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0524677,
        consumption: 0.108359,
        income: 0.110207,
        profit: 0.0359664,
        property: 0.00812331,
        social: 0.0878164,
        trade: 0.00130389,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 40.80% of GDP; this kind is ',
          {
            other: '13.0%',
            consumption: '26.8%',
            income: '27.3%',
            profit: '8.9%',
            property: '2.0%',
            social: '21.7%',
            trade: '0.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsPaid),
    incomeTaxTakes: estimatedBy(method.taxStepsPaid),
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 1.1676 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, SWE, 2025, over the average wage 557053',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.07, s2: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, SWE, 2025, over the average wage 557053',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, SWE, 2025, over the average wage 557053',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.3142 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, SWE, 2025, over the average wage 557053',
    }),
  },

  // Money and banks

  currency: floatingCurrency({
    name: 'Swedish krona',
    bank: {
      rate: by.currency.rate.policyRates.of(0.02, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, SE Sweden',
      }),
      target: measured(
        share(0.02),
        from.cbTargetSwe.at(
          'Central bank page: "The target is specified as an annual rate of increase of 2 per cent for the CPIF"',
          2026,
          'CPIF (consumer price index with a fixed interest rate).',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Sweden, row "Free floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Sweden, row "Free floating", column "Inflation-targeting framework"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.011, 2026, {
      note: 'From December to December: 1.7%',
    }),
    aim: measured(
      share({ market: 1 }),
      from.riksbankFloating.at(
        '“a floating exchange rate means that its value is freely determined on the market”',
        2019,
        'In January 2016 it made ready to step in, because a dearer krona would have held prices down',
      ),
      method.moneyAim,
    ),
    heldDown: by.money.heldDown.imfInterventionsMoneyHeldDown.of({ no: 1 }, 2022, {
      note: 'Its rate was near zero from 2009-04 to 2010-08 and from 2014-07 to 2022-06. It bought 0.9% and -0.3% of GDP a year. In January 2016 it took the decision that would have let it buy',
    }),
  },

  banks: {
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.0276, 2025, {
      note: 'Of companies’ money 6%, of people’s 1%',
    }),
    capital: by.banks.capital.of(0.0583, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2349, 2020),
    badLoans: by.banks.badLoans.of(0.004255437906, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(206_400_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SE',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.09601, households: 0.0008546 },
      2026,
      {
        at: {
          companies:
            'BSI.M.SE.N.A.A20.A.1.U6.2240.Z41.E / BSI.M.SE.N.A.A20.A.1.U6.2240.Z01.E, 2026-10',
          households:
            'BSI.M.SE.N.A.A20.A.1.U6.2250.Z41.E / BSI.M.SE.N.A.A20.A.1.U6.2250.Z01.E, 2026-10',
        },
        note: note.loansInForeignCurrencyByBorrower,
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.541, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.3466, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SE, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 18.7% is imported as it is or bought abroad and 16.0% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0062, 2025, {
      note: 'Exports of fuel 1.8% of GDP, imports 2.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0064, 2025, {
      note: 'Exports of ores and metals 1.8% of GDP, imports 1.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0131, 2025, {
      note: 'Exports of food 2.2% of GDP, imports 3.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0185334, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0232089, 2025),
    sentHome: by.abroad.sentHome.of(0.00735461, 2025),
    sentAway: by.abroad.sentAway.of(0.0061801, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.1377, EUR: 0.577, USD: 0.2853 },
      2023,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.1069, EUR: 0.5874, USD: 0.3057 },
      2023,
      {
        note: 'Trade in goods. The share of its own money is not reported and sits inside other. The Chinese yuan has 1%, inside other.',
      },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0402, fuel: 0.0403, metals: 0.0321 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0686, fuel: 0.0607, metals: 0.0223 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 3.819,
        bonds: 0.295,
        derivatives: 0.127,
        direct: 1.163,
        loans: 0.5718,
        reserves: 0.1109,
        shares: 1.551,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 3.181,
        bonds: 0.7792,
        derivatives: 0.1229,
        direct: 1.035,
        loans: 0.5349,
        shares: 0.7091,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.1406,
        bonds: 0.006337,
        direct: 0.08492,
        loans: 0.009863,
        reserves: 0.0031,
        shares: 0.03639,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.1107, bonds: 0.0139, direct: 0.06191, loans: 0.01808, shares: 0.01675 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.010784, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=SE; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.SWE,
  },

  links: {
    sellsTo: table.links.sellsTo.SWE,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 50_070_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Sweden, 2025-12: 50069 million dollars',
    }),
    holdsBondsOf: table.links.holdsBondsOf.SWE,
    holdsSharesOf: table.links.holdsSharesOf.SWE,
    ownsCompaniesIn: table.links.ownsCompaniesIn.SWE,
    profitsControlledFrom: table.links.profitsControlledFrom.SWE,
    banksLendTo: table.links.banksLendTo.SWE,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(676_540_484_600, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(777_225_295_700, 2025),
    growth: by.economy.growth.of(0.01396834051, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01795, 2031, {
      note: 'Middle of the last three years of the forecast: 1.9, 1.8, 1.8%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02258, 2031, {
      note: 'Middle of the last three years of the forecast: 2.1, 2.3, 2.3%',
    }),
    inflation: by.economy.inflation.of(0.006790152593, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0193809, 2031, {
      note: 'Yearly projections: 2026 1.1%, 2027 1.9%, 2028 2.7%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.010996 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.018717 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.026633 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.459777803, 2025),
    investment: by.economy.investment.worldBank.of(0.2496009621, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.261191688, 2025),
    exports: by.economy.exports.worldBank.of(0.527095222, 2025),
    imports: by.economy.imports.worldBank.of(0.501740716, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.53686, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.895, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0461, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.154, 2024, {
      note: 'Everything that wears out is 18.4% of GDP, homes 2.9%',
    }),
    homes: by.economy.homes.of(1.1827, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.0247, 2024, {
      at: 'Eurostat nama_10_nfa_st (N111N, all industries, CLV15_MNAC) and nama_10_a64_p5 (N111G, P51G, CLV15_MNAC), 13 years to 2024',
    }),
    resourceRents: by.economy.resourceRents.of(0.0121, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.SWE,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.SWE, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.6151,
            construction: 0.2136,
            info_comms: 0.1151,
            real_estate: 0.1263,
            admin_support: 0.087,
            education: 0.01892,
            arts_sport: 0.2051,
            personal_household: 0.232,
          },
          2025,
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { mining: 0, utilities: 0.002801 },
          2025,
        ),
        by.industries.workForThemselves.eurostatNamaEmp.of({ public_admin: 0 }, 2025, {
          at: 'Eurostat nama_10_a64_e, THS_PER, EMP_DC, SAL_DC and SELF_DC, NACE O, 2025',
          note: 'Employment and pay both cover public administration alone. The domestic accounts count 265,000 people at work and 265,000 employees in 2025. They report 0 people working for themselves. The labour survey gives 0.00% for O in 2025. It uses a different way of counting workers.',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.SWE,
    salesOfLarge: table.industries.salesOfLarge.SWE,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.SWE,
    soldToHouseholds: table.industries.soldToHouseholds.SWE,
    soldToTheState: table.industries.soldToTheState.SWE,
    childCareByState: estimatedBy(method.childCareEurope),
    soldAsInvestment: table.industries.soldAsInvestment.SWE,
    soldAbroad: table.industries.soldAbroad.SWE,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.543, state: 0.11 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: withRest(table.industries.capital.SWE, estimatedBy(method.capitalFill)),
    householdsBuy: table.industries.householdsBuy.SWE,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.SWE,
  },

  companies: {
    debt: by.companies.debt.of(1.6387, 2024),
    bankLoans: by.companies.bankLoans.of(0.463, 2025, {
      at: 'ECB BSI.M.SE.N.A.A20.A.1.U6.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.2652940457353344,
      2024,
      {
        at: 'Eurostat, SWE, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 793129 and bonds 130388.9. Local monetary institutions lent 245003.8 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.2801317657188886, 2024, {
      at: 'Eurostat, SWE, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 793129 and bonds 130388.9. Deduct loans of 613548.6 and bonds of 51262.6 held here from the combined total.',
    }),
    bankLoansWithMovingRate: estimatedBy(method.loansFollowNordic),
    bankLoansSetAnew: estimatedBy(method.loansSetAnewDue),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.2806, 2024, {
      note: 'Each country says for itself what a small or medium-sized company is, some by staff or sales, some by the size of the loan. So countries can’t be held against each other. Counted in another way since 2022',
    }),
    loanRate: estimatedBy(method.loanRateUsualGap),
    cash: by.companies.cash.eurostatFinAccounts.of(0.2849, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1351, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0626 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4631 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.246 of GDP) it would be 0.2544.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.1077, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.4211, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=SE; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.27, C26 0.75, C28 0.56)',
    }),
    pricePerProfit: by.companies.pricePerProfit.of(22.99, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 782 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0423, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(2.1933, 2023),
    borrowed: by.companies.borrowed.of(0.264, 2025),
    profitTax: by.companies.profitTax.of(0.206, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.17121, 2025),
    debtService: by.companies.debtService.of(0.417, 2026),
    lossesEnd: measured(
      share({ no: 1 }),
      from.companyLossesSwe.at(
        '"Underskottet rullas vidare så länge aktiebolaget finns kvar"',
        2026,
        'Limits when the owner changes',
      ),
    ),
    lossesCount: measured(
      share(1),
      from.companyLossesSwe.at(
        '"Normalt ska ett års underskott av näringsverksamhet i sin helhet dras av följande år"',
        2026,
        'Limits when the owner changes',
      ),
    ),
    businessesClose: table.companies.businessesClose.SWE,
    businessesOpen: table.companies.businessesOpen.SWE,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.SWE,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.SWE,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.SWE,
    employersClose: table.companies.employersClose.SWE,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.1153, '5_9': 0.02698, '10_plus': 0.0144, all: 0.0928 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.1019, '5_9': 0.02653, '10_plus': 0.004537, all: 0.01753 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.SWE,
    employersLeftAfter1: table.companies.employersLeftAfter1.SWE,
    employersLeftAfter3: table.companies.employersLeftAfter3.SWE,
    employersLeftAfter5: table.companies.employersLeftAfter5.SWE,
    peoplePerPlace: table.companies.peoplePerPlace.SWE,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3737, employees: 0.3849, employers: 0.1225, helping: 0.1189 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2519, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.5637, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, SE, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0276,
        d2: 0.0509,
        d3: 0.0642,
        d4: 0.0738,
        d5: 0.0838,
        d6: 0.0942,
        d7: 0.1079,
        d8: 0.1255,
        d9: 0.1487,
        d10: 0.2233,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.2928, 2023, { note: note.gini3 }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.oecdDna.of(
      {
        d1: 0.04262,
        d2: 0.0786,
        d3: 0.06832,
        d4: 0.07854,
        d5: 0.09212,
        d6: 0.10355,
        d7: 0.1112,
        d8: 0.12933,
        d9: 0.11821,
        d10: 0.17751,
      },
      2015,
    ),
    save: by.households.save.of(
      {
        d1: -0.8656,
        d2: -0.8656,
        d3: -0.041,
        d4: -0.041,
        d5: 0.0725,
        d6: 0.0725,
        d7: 0.1607,
        d8: 0.1607,
        d9: 0.3753,
        d10: 0.3753,
      },
      2015,
    ),
    payTaxes: by.households.payTaxes.of(
      {
        d1: 0.031697,
        d2: 0.058455,
        d3: 0.042651,
        d4: 0.049029,
        d5: 0.072625,
        d6: 0.081638,
        d7: 0.10026,
        d8: 0.11661,
        d9: 0.1787,
        d10: 0.26834,
      },
      2021,
    ),
    savingsLast: estimatedBy(method.gapMedianPeers),
    mortgages: by.households.mortgages.of(0.64148, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.82688 of GDP, times the share of home loans',
      note: 'Loans for homes are 77.6% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.1854, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.82688 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 77.6% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    loansWithMovingRate: estimatedBy(method.loansFollowNordic),
    loansSetAnew: estimatedBy(method.loansSetAnewDue),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.23, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.002, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    debtService: by.households.debtService.of(0.115, 2026),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(4.979, 2025),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.0031923,
        business_unlisted: 0.19669,
        deposits: 0.088512,
        equity_listed: 0.13505,
        housing: 0.30256,
        pensions: 0.27399,
      },
      2025,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0538, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.226, q2: 0.179, q3: 0.124, q4: 0.074, q5: 0.042 },
      2015,
    ),
    homes: table.households.homes.SWE,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    povertyLine: by.households.povertyLine.of(11_620, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 29.218 international dollars of 2021 a day',
      note: '29.22 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1235, 2025),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9577, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      { other: 0.02921, own_mortgage: 0.404, own_outright: 0.1779, rent_market: 0.3888 },
      2024,
      {
        note: {
          rent_market:
            'Share of households. Homes of the towns are in it, as their rents are not reduced.',
          rest: 'Share of households.',
        },
      },
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "Rent can be freely negotiated but shall not exceed rent of comparable units by too far (5 percent difference is considered reasonable). Rent increases are primarily collectively bargained. The outcomes can be contested at the Rent Tribunal."',
    }),
    land: by.homes.land.of(0.5511, 2025),
    rentYield: by.homes.rentYield.of(0.03291, 2025),
    tax: by.homes.tax.of(0.001166, 2025),
    upkeep: by.homes.upkeep.of(0.009918, 2025, {
      at: 'Table 5, CP043, 2025; Eurostat naio_10_cp16, CPA_F bought by L68A and L68B, 2023',
      note: 'People living in the homes 0.09%, owners 0.90%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: by.homes.taxOfGdp.of(0.003125, 2025),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: estimatedBy(method.homeLendingMedian),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.8876, 2026, {
      at: 'RAI.M.SE.SVLHPHH.U1.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 81.9 to 92.1% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.SWE,
    byIndustry: table.baskets.byIndustry.SWE,
    incomeFrom: table.baskets.incomeFrom.SWE,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.147, 2023),
    thefts: by.crime.thefts.of(3156.3, 2024),
    police: by.crime.police.of(226, 2024),
  },
});

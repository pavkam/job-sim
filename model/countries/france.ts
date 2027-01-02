import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words, years } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { euro } from '../money/euro';

export const france = countryModel({
  name: 'France',
  code: 'FRA',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(68_997_455, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1622487467, '15_64': 0.6123323463, '65_plus': 0.225418907 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(82.98, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(51.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34, 2026, {
      note: 'At the age of 51.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(16.58, 2021),
    beliefs: by.population.beliefs.of(
      {
        other: 0.1,
        buddhist: 0.02,
        christian: 0.5,
        jewish: 0.01,
        muslim: 0.04,
        unaffiliated: 0.33,
      },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, europe/fr, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 47%, Muslim 4%, Protestant 2%, Buddhist 2%, Orthodox 1%, Jewish 1%, other 1%, none 33%, unspecified 9% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.FRA,
    netMigration: by.population.netMigration.of(0.00142, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(31_966_268, 2025),
    employed: by.work.employed.of(29_504_865, 2025),
    unemployed: by.work.unemployed.of(0.077, 2025),
    outForAYear: by.work.outForAYear.of(0.231562, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:148',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0956, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 26%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(0.991, 2026, {
      at: 'jvs_q_r21, JOBVAC, NACE B-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 46 quarters, 2015 to 2026',
      note: '0.494 months in 2015, the shortest year, and 1.38 in 2022, the longest. Open places in all kinds of business but farms.',
    }),
    takePart: by.work.takePart.of(0.5573, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.195537, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:148',
    }),
    selfEmployed: by.work.selfEmployed.of(0.134729, 2025),
    informal: by.work.informal.of(0.03394, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:3067',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.03213, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:3067',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.698, 2023, {
      at: 'IMF AI_HUB_AI_INFRASTRUCTURE, indicator AIPI, 2023',
    }),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.343, 2026),
    payMedian: by.work.payMedian.of(0.8855, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:148',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.0198,
        d2: 0.04289,
        d3: 0.05616,
        d4: 0.06641,
        d5: 0.07631,
        d6: 0.08755,
        d7: 0.1007,
        d8: 0.1195,
        d9: 0.152,
        d10: 0.2787,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.1294, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:148, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0745, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:148, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.625, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.075, 2025, {
      at: 'lfsa_ewhuis, FR, 2025, employees, all occupations: full-time 38.8 over all 36.1 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.98, 2025),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.5839, middle: 0.149, small: 0.2671 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, FR, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(10.248, 2025),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.007591 }, 2022),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.29, nurses: 0.96 }, 2023, {
        at: words('OECD DF_REMUN, factor of average annual wage, employees: ', {
          doctors: 'specialists',
          nurses: 'hospital nurses',
        }),
      }),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.FRA, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of({ elec_trades: 0, lawyers: 3 }, 2026, {
        at: words(
          'Search by profession: ',
          {
            elec_trades: 'Electrician / Senior electrician / Specialised electrician;',
            lawyers: 'Lawyer/Barrister/Solicitor;',
          },
          ' column Qualification level',
        ),
        note: {
          elec_trades:
            'A few countries close only some work of electricians, such as signing off a new installation',
          lawyers: '',
        },
      }),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 2_228_599,
        '2': 7_651_051,
        '3': 5_284_701,
        '4': 2_331_136,
        '5': 4_208_984,
        '7': 2_761_536,
        '8': 1_837_296,
        '96': 3_201_562,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.FRA,
    byIsic: table.jobs.byIsic.FRA,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.68, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(24, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(1, 2019, {
      note: 'ILO also has 2021 (100.0%), a pandemic year, not used',
    }),
    assistance: by.jobLoss.assistance.of(0.33, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.68, m25: 0.21 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m25: '25' },
      ),
      note: { m1: '', m25: 'Holds to month 60, the last in the table' },
    }),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, France, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 8.67',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.25, y5: 1.25, y10: 2.5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, France, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1.08',
          y5: '5 years of tenure: 5.42',
          y10: '10 years of tenure: 10.83',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.1535, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 3895.8 of 25384.3 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(3.71, 2025, {
      at: 'lfsa_etgadc, FR, 2025, 15 to 64 years, both sexes; 94% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(6, 2026, {
      at: '"maximum 3 months renewable within 6 months over a reference period of 12 consecutive months"',
    }),
    shortTimePay: by.jobLoss.shortTimePay.of(0.6, 2026, { at: '"60% of previous gross earnings"' }),
    shortTimeCompanyPays: estimatedBy(method.shortTime),
    shortTimeContributions: by.jobLoss.shortTimeContributions.ecShortTime.of(0, 2026, {
      at: '"while in France employers pay pension and unemployment insurance contributions only for hours worked"',
    }),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(64.3, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 64.3, women 64.3',
    }),
    pension: by.leavingWork.pension.of(0.566, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.440044, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 43.35% of GDP; over IMF WoRLD revenue G1 2024 (51.39% of GDP): 84.4% of the state income; times the state income of the WEO, 52.17% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.57232486, 2025),
    onWelfare: by.state.onWelfare.of(0.232468, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.0162015, 2023),
    onHealth: by.state.onHealth.of(0.0789331961, 2024),
    onPolice: by.state.onPolice.of(0.00930152, 2023),
    onPrisons: by.state.onPrisons.of(0.00174182, 2023),
    balance: by.state.balance.imfOutlook.of(-0.05064854, 2025),
    debt: by.state.debt.imfOutlook.of(1.1553407, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.eurostatGov10ddGgd.of(0.543475, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.017988, 2025, {
      note: "Interest bill 2.1% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (1.57% in 2024)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(8.2, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), France',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.163739, 2025),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0336981, 2025),
    trusted: by.state.trusted.of(0.343, 2023),
    assetsAbroad: by.state.assetsAbroad.of(0.03453, 2025, {
      note: 'End of 2025. loans and deposits 71.4, bonds 11.0, shares 34.4 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.5435, banks: 0.1667, central_bank: 0.1653, funds: 0.113, others: 0.01153 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, FR, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.0442, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of({ EUR: 1 }, 2025, {
      at: 'gov_10dd_dcur, S13, GD, FR, 2025, currency of issue NAC, FOR, EUR, USD',
    }),
    budgetRule: by.state.budgetRule.euProtocol12.of({ number: 1 }, 2026),
    ruleLimits: joined(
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
        other: 0.0281829,
        consumption: 0.111117,
        income: 0.0937388,
        profit: 0.0228905,
        property: 0.0342699,
        social: 0.148701,
        trade: 0.00114339,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 43.35% of GDP; this kind is ',
          {
            other: '6.4%',
            consumption: '25.3%',
            income: '21.3%',
            profit: '5.2%',
            property: '7.8%',
            social: '33.8%',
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
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 1.0247, s3: 3.0741 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, FRA, 2025, over the average wage 45964',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.1131, s2: 0.1012, s3: 0.004 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, FRA, 2025, over the average wage 45964',
    }),
    companyPaysFrom: estimatedBy(method.taxStepsPaid),
    companyPays: estimatedBy(method.taxStepsPaid),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: France, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.02409, 2026, {
      note: 'From December to December: 3.4%',
    }),
    targetSince: by.money.targetSince.of(1999, 1999),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0273, 2026, {
      at: 'MIR.M.FR.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.FR.N.A.L22.A.1.U2, 2026-10',
    }),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.581, 2025, {
      note: 'Of companies’ money 34%, of people’s 69%',
    }),
    capital: by.banks.capital.of(0.0556, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1987, 2020),
    badLoans: by.banks.badLoans.of(0.0208727389, 2024),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_890_000_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty FR',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.01497, households: 0.008615 },
      2026,
      {
        at: {
          companies:
            'BSI.M.FR.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.FR.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.FR.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.FR.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(1.216, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.304, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest FR, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 17.2% is imported as it is or bought abroad and 13.2% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0171, 2025, {
      note: 'Exports of fuel 0.8% of GDP, imports 2.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0009, 2025, {
      note: 'Exports of ores and metals 0.5% of GDP, imports 0.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0002, 2025, {
      note: 'Exports of food 2.7% of GDP, imports 2.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0260315, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.019271, 2025),
    sentHome: by.abroad.sentHome.of(0.0131769, 2025),
    sentAway: by.abroad.sentAway.of(0.00672299, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.07563, EUR: 0.7429, USD: 0.1815 },
      2023,
      { note: note.exportsBilledIn3 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.006918, EUR: 0.7879, USD: 0.2051 },
      2023,
      { note: note.importsBilledIn3 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0803, fuel: 0.0269, metals: 0.0139 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0744, fuel: 0.0884, metals: 0.0161 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 3.962,
        bonds: 0.8223,
        derivatives: 0.5957,
        direct: 0.7068,
        loans: 1.206,
        reserves: 0.1253,
        shares: 0.5062,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 4.27,
        bonds: 1.132,
        derivatives: 0.6521,
        direct: 0.5217,
        loans: 1.377,
        shares: 0.5867,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.106,
        bonds: 0.02068,
        direct: 0.04632,
        loans: 0.03096,
        reserves: 0.000765,
        shares: 0.007256,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.1028, bonds: 0.02844, direct: 0.0206, loans: 0.03765, shares: 0.01611 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.019312, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=FR; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of({ other: 0.2845, EUR: 0.7155 }, 2025, {
      at: words(
        'IMF IIPCC, FRA, L_P, DLNRES_DIC, ',
        { other: '_T less the others', EUR: 'XDC' },
        ' over _T, USD, 2025',
      ),
      note: words(
        'Debt that the state, banks and companies owe abroad. Stakes in companies are not in it. ',
        {
          other: 'The country does not tell USD apart, so they are in here.',
          EUR: 'This is its own money.',
        },
      ),
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.FRA,
  },

  links: {
    sellsTo: table.links.sellsTo.FRA,
    holdsStateBondsOf: table.links.holdsStateBondsOf.FRA,
    holdsBondsOf: table.links.holdsBondsOf.FRA,
    holdsSharesOf: table.links.holdsSharesOf.FRA,
    ownsCompaniesIn: table.links.ownsCompaniesIn.FRA,
    profitsControlledFrom: table.links.profitsControlledFrom.FRA,
    banksLendTo: table.links.banksLendTo.FRA,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(3_379_842_730_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(4_414_073_859_000, 2025),
    growth: by.economy.growth.of(0.00804517939, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01109, 2031, {
      note: 'Middle of the last three years of the forecast: 1.1, 1.1, 1.1%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01868, 2031, {
      note: 'Middle of the last three years of the forecast: 1.9, 1.9, 1.8%',
    }),
    inflation: by.economy.inflation.of(0.009438247615, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0202, 2031, {
      note: 'Yearly projections: 2026 2.4%, 2027 2.2%, 2028 1.9%, 2029 1.9%, 2030 1.9%, 2031 1.8%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.024092 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.022434 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.018787 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.018662 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.019104 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.018135 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5400824505, 2025),
    investment: by.economy.investment.worldBank.of(0.2218563016, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2405937649, 2025),
    exports: by.economy.exports.worldBank.of(0.3374635359, 2025),
    imports: by.economy.imports.worldBank.of(0.3422838069, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.59996, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.9898, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0379, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.149, 2024, {
      note: 'Everything that wears out is 18.4% of GDP, homes 3.5%',
    }),
    homes: by.economy.homes.of(2.0276, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.0171, 2024),
    resourceRents: by.economy.resourceRents.of(0.0003, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.031, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.FRA,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: table.industries.paysEmployees.FRA,
    workForThemselves: table.industries.workForThemselves.FRA,
    peopleInLarge: table.industries.peopleInLarge.FRA,
    salesOfLarge: table.industries.salesOfLarge.FRA,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.FRA,
    soldToHouseholds: table.industries.soldToHouseholds.FRA,
    soldToTheState: table.industries.soldToTheState.FRA,
    childCareByState: estimatedBy(method.childCareEurope),
    soldAsInvestment: table.industries.soldAsInvestment.FRA,
    soldAbroad: table.industries.soldAbroad.FRA,
    groups: estimatedBy(method.groupBySector),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.33, state: 0.162 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.FRA,
    householdsBuy: table.industries.householdsBuy.FRA,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.FRA,
  },

  companies: {
    debt: by.companies.debt.of(1.5494, 2024),
    bankLoans: by.companies.bankLoans.of(0.4839, 2025, {
      at: 'ECB BSI.M.FR.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.2998260684691112,
      2024,
      {
        at: 'Eurostat, FRA, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 3805431 and bonds 691166. Local monetary institutions lent 1348197 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.2001384602622828, 2024, {
      at: 'Eurostat, FRA, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 3805431 and bonds 691166. Deduct loans of 3293737 and bonds of 302918 held here from the combined total.',
    }),
    bankLoansWithMovingRate: estimatedBy(method.loansMovingRate),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.3437, 2025),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0359, 2025, {
      at: 'ECB MIR.M.FR.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.3089, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0751, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0301 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.1731 of GDP) it would be 0.1736.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0512, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.3986, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=FR; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.19, C26 0.83, C28 0.77)',
    }),
    marketValue: by.companies.marketValue.of(0.850579, 2018, { note: note.stockMarketCapShareGdp }),
    pricePerProfit: by.companies.pricePerProfit.of(16.44, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 534 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0501, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.4276, 2023),
    borrowed: by.companies.borrowed.of(0.348, 2025),
    profitTax: by.companies.profitTax.of(0.3613, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.1497, 2025),
    debtService: by.companies.debtService.of(0.594, 2026),
    lossesEnd: measured(
      share({ no: 1 }),
      from.companyLossesFra.at(
        '"peut être reporté sans limitation de durée"',
        2026,
        'The first million euros of profit in full',
      ),
    ),
    lossesCount: measured(
      share(0.5),
      from.companyLossesFra.at(
        '"majoré d\'un montant de 50 % du bénéfice imposable"',
        2026,
        'The first million euros of profit in full',
      ),
    ),
    businessesClose: table.companies.businessesClose.FRA,
    businessesOpen: table.companies.businessesOpen.FRA,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.FRA,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.FRA,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.FRA,
    employersClose: table.companies.employersClose.FRA,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.115, '5_9': 0.01494, '10_plus': 0.006337, all: 0.08554 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.05986, '5_9': 0.01363, '10_plus': 0.002096, all: 0.009657 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.FRA,
    employersLeftAfter1: table.companies.employersLeftAfter1.FRA,
    employersLeftAfter3: table.companies.employersLeftAfter3.FRA,
    employersLeftAfter5: table.companies.employersLeftAfter5.FRA,
    leaseYears: estimatedBy(method.leaseByLaw),
    peoplePerPlace: table.companies.peoplePerPlace.FRA,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.2394, employees: 0.4502, employers: 0.3041, helping: 0.006364 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:148, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.446, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, FR, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.03,
        d2: 0.0469,
        d3: 0.0592,
        d4: 0.0699,
        d5: 0.0803,
        d6: 0.0914,
        d7: 0.1041,
        d8: 0.1208,
        d9: 0.1473,
        d10: 0.25,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.3181, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.49935 }, 2020),
      estimatedBy(method.wealthDeciles),
    ),
    spend: by.households.spend.oecdDna.of(
      {
        d1: 0.04982,
        d2: 0.07789,
        d3: 0.07349,
        d4: 0.08677,
        d5: 0.08783,
        d6: 0.09997,
        d7: 0.10289,
        d8: 0.11939,
        d9: 0.11195,
        d10: 0.19001,
      },
      2022,
    ),
    save: by.households.save.of(
      {
        d1: -0.2185,
        d2: -0.2185,
        d3: 0.0689,
        d4: 0.0689,
        d5: 0.1336,
        d6: 0.1336,
        d7: 0.1672,
        d8: 0.1672,
        d9: 0.312,
        d10: 0.312,
      },
      2022,
    ),
    payTaxes: by.households.payTaxes.of(
      {
        d1: 0.011885,
        d2: 0.01858,
        d3: 0.029871,
        d4: 0.03527,
        d5: 0.053173,
        d6: 0.060524,
        d7: 0.089818,
        d8: 0.10423,
        d9: 0.22121,
        d10: 0.37544,
      },
      2022,
    ),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.43239, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.60515 of GDP, times the share of home loans',
      note: 'Loans for homes are 71.5% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.17276, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.60515 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 71.5% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansSetAnew: estimatedBy(method.loansSetAnew),
    loansGrew: by.households.loansGrew.of(0.0137, 2026, {
      at: 'BSI.M.FR.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.288, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.018, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    debtService: by.households.debtService.of(0.06, 2026),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(5.489, 2025),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.0035378,
        business_unlisted: 0.1003,
        deposits: 0.12976,
        equity_listed: 0.046082,
        housing: 0.58754,
        pensions: 0.13278,
      },
      2025,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0496, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.175, q2: 0.112, q3: 0.071, q4: 0.041, q5: 0.025 },
      2020,
    ),
    homes: table.households.homes.FRA,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(36, 2023, { note: note.rentContractMonths2 }),
    povertyLine: by.households.povertyLine.of(11_060, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 30.283 international dollars of 2021 a day',
      note: '30.28 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1318, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.2063,
        couple_children: 0.5008,
        couple: 0.1707,
        parent_alone: 0.09131,
        wider: 0.03095,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:148, ',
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
          alone: 0.8253,
          couple_children: 0.9213,
          couple: 0.8958,
          parent_alone: 0.8926,
          wider: 0.6771,
        },
        women: {
          alone: 0.8412,
          couple_children: 0.8155,
          couple: 0.8377,
          parent_alone: 0.7454,
          wider: 0.5642,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:148, ',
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
    online: by.households.online.of(0.8959, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.02271,
        own_mortgage: 0.2394,
        own_outright: 0.3463,
        rent_market: 0.1923,
        rent_reduced: 0.1993,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "Rent regulation applies to about 40% of the rental sector, depending on location. Regulation implies that if the landlord did not make any improvements in the dwelling, the last rent paid by the previous tenant can only be increased based on CPI."',
    }),
    land: by.homes.land.of(0.5012, 2025),
    rentYield: by.homes.rentYield.of(0.02532, 2025),
    tax: by.homes.tax.of(0.003402, 2025),
    upkeep: by.homes.upkeep.of(0.003777, 2025, {
      note: 'People living in the homes 0.28%, owners 0.10%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: by.homes.taxOfGdp.of(0.01378, 2025),
    sold: by.homes.sold.of(0.02764, 2025, {
      at: 'prc_hpi_hsna, all homes, number, 2025 (1023714), over cens_21dwop_r3, conventional dwellings, 2021 (37042023)',
    }),
    loanYears: measured(
      years(22.41),
      from.acprHomeLoans2025.at(
        'Table of key figures: "Durée moyenne 22,25 ans 22,41 ans"',
        2025,
        'Of new loans, when they were granted.',
      ),
    ),
    loanToPrice: measured(
      share(0.799),
      from.acprHomeLoans2025.at(
        'Table of key figures: "LTV moyenne 77,7% 79,9%"',
        2025,
        'Of new loans, when they were granted.',
      ),
    ),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.03086, 2026, {
      at: 'RAI.M.FR.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 2.6 to 4.5% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.FRA,
    byIndustry: table.baskets.byIndustry.FRA,
    incomeFrom: table.baskets.incomeFrom.FRA,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.335, 2023),
    thefts: by.crime.thefts.of(2438.3, 2024),
    police: by.crime.police.of(361.3, 2022),
  },
});

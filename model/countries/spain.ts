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

export const spain = countryModel({
  name: 'Spain',
  code: 'ESP',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(49_359_198, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1261913197, '15_64': 0.6573878703, '65_plus': 0.21642081 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(83.888, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(52, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(33.3, 2026, {
      note: 'At the age of 52.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.72, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.044, christian: 0.582, unaffiliated: 0.375 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, europe/sp, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 58.2%, atheist 16.2%, agnostic 10.8%, other 2.7%, non-believer 10.5%, unspecified 1.7% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.ESP,
    netMigration: by.population.netMigration.of(0.00427, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(24_047_929, 2025),
    employed: by.work.employed.of(21_522_897, 2025),
    unemployed: by.work.unemployed.of(0.105, 2025),
    outForAYear: by.work.outForAYear.of(0.321237, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2244',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0972, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 26.4%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(0.273, 2026, {
      at: 'jvs_q_r21, JOBVAC, NACE B-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 47 quarters, 2015 to 2026',
      note: '0.158 months in 2015, the shortest year, and 0.364 in 2026, the longest. Open places in all kinds of business but farms.',
    }),
    takePart: by.work.takePart.of(0.57467, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.159703, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:246',
    }),
    selfEmployed: by.work.selfEmployed.of(0.147513, 2025),
    informal: by.work.informal.of(0.03799, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:3071',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.03797, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:3071',
    }),
    averagePay: by.work.averagePay.of(42889.656, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:3071 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.648, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.2, 2026),
    payMedian: by.work.payMedian.of(0.8374, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3071',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02266,
        d2: 0.04409,
        d3: 0.05597,
        d4: 0.06636,
        d5: 0.07672,
        d6: 0.08929,
        d7: 0.1052,
        d8: 0.1271,
        d9: 0.1575,
        d10: 0.2552,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.236, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2244, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.157, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2244, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.553, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.074, 2025, {
      at: 'lfsa_ewhuis, ES, 2025, employees, all occupations: full-time 39.2 over all 36.5 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.924, 2025),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.4936, middle: 0.192, small: 0.3145 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, ES, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(9.501, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.009534 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.016078 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 248,253 primary teachers in 2024 and 97,784 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.525, nurses: 1.34 }, 2024),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.ESP, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { teachers: 3, lawyers: 4, primary_teach: 3 },
        2026,
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 916_578,
        '2': 4_386_882,
        '3': 2_657_005,
        '4': 2_119_628,
        '5': 4_459_412,
        '7': 2_351_616,
        '8': 1_599_796,
        '96': 3_031_978,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.ESP,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.52, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(24, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.572, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.44, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.52, m25: 0.27, m31: 0 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m25: '25', m31: '31' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 0.495, y5: 0.495, y10: 0.495 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Spain, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 2.14 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.659, y5: 3.297, y10: 6.593 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Spain, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.86',
          y5: '5 years of tenure: 14.29',
          y10: '10 years of tenure: 28.57',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.1531, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 2898.1 of 18933 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(3.97, 2025, {
      at: 'lfsa_etgadc, ES, 2025, 15 to 64 years, both sexes; 47% of them said how long',
    }),
    shortTimeMonths: estimatedBy(method.shortTime),
    shortTimePay: estimatedBy(method.shortTime),
    shortTimeCompanyPays: by.jobLoss.shortTimeCompanyPays.of(0, 2026, {
      at: '"the benefit paid is calculated in the same way as for full unemployment insurance benefits"',
    }),
    shortTimeContributions: estimatedBy(method.shortTime),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(65, 2024),
    pension: by.leavingWork.pension.of(0.804, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.889, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.372769, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 36.68% of GDP; over IMF WoRLD revenue G1 2024 (42.19% of GDP): 86.9% of the state income; times the state income of the WEO, 42.87% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.45259087, 2025),
    onWelfare: by.state.onWelfare.of(0.186594, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.0151004, 2024),
    onHealth: by.state.onHealth.of(0.0674802351, 2023),
    onPolice: by.state.onPolice.of(0.0109827, 2024),
    onPrisons: by.state.onPrisons.of(0.00146143, 2024),
    balance: by.state.balance.imfOutlook.of(-0.02386374, 2025),
    debt: by.state.debt.imfOutlook.of(1.005129, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.468771, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.020412, 2024, {
      note: "Interest paid by the central government, 2.1% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.85% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7.6, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Spain',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.141122, 2025, {
      at: '2025 Q4, ECB GD.TS, provisional (P). Consolidated general government debt at face value, all original terms. Original and longer debt with at most a year left, as a share of the total.',
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0321964, 2025),
    trusted: by.state.trusted.of(0.368, 2023),
    assetsAbroad: by.state.assetsAbroad.of(0.03582, 2025, {
      note: 'End of 2025. loans and deposits 56.7, bonds 10.0, shares 1.6 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.4893, banks: 0.2018, central_bank: 0.2041, funds: 0.08828, others: 0.01654 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, ES, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.02996, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of(
      { EUR: 0.99982, USD: 0.00005 },
      2025,
      { at: 'gov_10dd_dcur, S13, GD, ES, 2025, currency of issue NAC, FOR, EUR, USD' },
    ),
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
        other: 0.00011154,
        consumption: 0.0967617,
        income: 0.0920554,
        profit: 0.0302171,
        property: 0.0228695,
        social: 0.128971,
        trade: 0.00178272,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 36.68% of GDP; this kind is ',
          {
            other: '0.0%',
            consumption: '26.0%',
            income: '24.7%',
            profit: '8.1%',
            property: '6.1%',
            social: '34.6%',
            trade: '0.5%',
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
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 1.8028 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, ESP, 2025, over the average wage 32678',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.0648, s2: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, ESP, 2025, over the average wage 32678',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0, s2: 1.8028 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, ESP, 2025, over the average wage 32678',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.3057, s2: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, ESP, 2025, over the average wage 32678',
    }),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Spain, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03689, 2026, {
      note: 'From December to December: 3.9%',
    }),
    targetSince: by.money.targetSince.of(1999, 1999),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0193, 2026, {
      at: 'MIR.M.ES.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.ES.N.A.L22.A.1.U2, 2026-10',
    }),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.177, 2025, {
      note: 'Of companies’ money 22%, of people’s 16%',
    }),
    capital: by.banks.capital.of(0.0574, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1698, 2020),
    badLoans: by.banks.badLoans.of(0.02584414579, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(442_400_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty ES',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.01734, households: 0.0005938 },
      2026,
      {
        at: {
          companies:
            'BSI.M.ES.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.ES.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.ES.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.ES.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.6291, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.2793, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest ES, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 16.7% is imported as it is or bought abroad and 11.2% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0204, 2025, {
      note: 'Exports of fuel 1.2% of GDP, imports 3.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0014, 2025, {
      note: 'Exports of ores and metals 0.9% of GDP, imports 1.0%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0103, 2025, {
      note: 'Exports of food 4.5% of GDP, imports 3.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0626549, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0197916, 2025),
    sentHome: by.abroad.sentHome.of(0.00382104, 2025),
    sentAway: by.abroad.sentAway.of(0.00056144, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0616, EUR: 0.7153, USD: 0.2231 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.05505, EUR: 0.6115, USD: 0.3334 },
      2023,
      { note: note.importsBilledIn3 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1225, fuel: 0.0391, metals: 0.0229 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1057, fuel: 0.1119, metals: 0.0298 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 2.19,
        bonds: 0.4221,
        derivatives: 0.05719,
        direct: 0.6216,
        loans: 0.6346,
        reserves: 0.06711,
        shares: 0.3874,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 2.634,
        bonds: 0.678,
        derivatives: 0.05449,
        direct: 0.7548,
        loans: 0.8132,
        shares: 0.3335,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.07039,
        bonds: 0.008732,
        direct: 0.03872,
        loans: 0.0147,
        reserves: 0.001233,
        shares: 0.007006,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.07307, bonds: 0.01866, direct: 0.02927, loans: 0.0168, shares: 0.008338 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.008581, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=ES; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.03109, EUR: 0.8875, USD: 0.08136 },
      2025,
      {
        at: words(
          'IMF IIPCC, ESP, L_P, DLNRES_DIC, ',
          { other: '_T less the others', EUR: 'XDC', USD: 'USD' },
          ' over _T, USD, 2025',
        ),
        note: words(
          'Debt that the state, banks and companies owe abroad. Stakes in companies are not in ',
          { EUR: 'it. This is its own money.', rest: 'it.' },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: by.abroad.countryOwesAbroadIn.of(
      { other: 0.02267, EUR: 0.9171, USD: 0.06018 },
      2025,
      {
        note: words(
          'Shares and stakes 35%: its own money, in which they are priced; bonds and loans 65%: the IMF by currency, ',
          { EUR: '2026-Q2. This is its own money', rest: '2026-Q2' },
        ),
      },
    ),
    agreements: table.abroad.agreements.ESP,
  },

  links: {
    sellsTo: table.links.sellsTo.ESP,
    holdsStateBondsOf: joined(
      by.links.holdsStateBondsOf.imfHoldings.of({ other: 9_168_000_000 }, 2025, {
        at: 'Sum of 192 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of ESP, 192 of them, added up.',
      }),
      by.links.holdsStateBondsOf.imfHoldingsMeasured.of(
        {
          AUT: 4_873_000_000,
          BEL: 7_242_000_000,
          COL: 4_330_000_000,
          DEU: 13_920_000_000,
          FIN: 2_217_000_000,
          FRA: 77_540_000_000,
          ITA: 142_400_000_000,
          NLD: 4_604_000_000,
          PRT: 3_936_000_000,
        },
        2025,
      ),
      by.links.holdsStateBondsOf.usTicHolders.of({ USA: 73_620_000_000 }, 2025, {
        at: 'US Treasury TIC, table 3, column for_treas_pos, Spain, 2025-12: 73618 million dollars',
      }),
    ),
    holdsBondsOf: table.links.holdsBondsOf.ESP,
    holdsSharesOf: table.links.holdsSharesOf.ESP,
    ownsCompaniesIn: table.links.ownsCompaniesIn.ESP,
    profitsControlledFrom: table.links.profitsControlledFrom.ESP,
    banksLendTo: table.links.banksLendTo.ESP,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_909_685_062_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(2_959_787_457_000, 2025),
    growth: by.economy.growth.of(0.02592018991, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01702, 2031, {
      note: 'Middle of the last three years of the forecast: 1.7, 1.7, 1.7%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02345, 2031, {
      note: 'Middle of the last three years of the forecast: 2.3, 2.4, 2.3%',
    }),
    inflation: by.economy.inflation.of(0.02673267411, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0247206, 2031, {
      note: 'Yearly projections: 2026 3.7%, 2027 2.7%, 2028 2.5%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.036895 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.026535 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.025 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5520345418, 2025),
    investment: by.economy.investment.worldBank.of(0.2096630083, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1920187549, 2025),
    exports: by.economy.exports.worldBank.of(0.3647832086, 2025),
    imports: by.economy.imports.worldBank.of(0.3262615887, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.59684, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(6.1617, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0376, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.127, 2024, {
      note: 'Everything that wears out is 15.5% of GDP, homes 2.8%',
    }),
    homes: by.economy.homes.of(1.6187, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.0172, 2024),
    resourceRents: by.economy.resourceRents.of(0.0012, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.389, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.ESP,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.ESP, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.3622,
            utilities: 0.03836,
            construction: 0.2493,
            info_comms: 0.1223,
            real_estate: 0.4016,
            admin_support: 0.09284,
            education: 0.0532,
            arts_sport: 0.1786,
          },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                agri: 'A,',
                utilities: 'D E,',
                construction: 'F,',
                info_comms: 'J,',
                real_estate: 'L,',
                admin_support: 'N,',
                education: 'P,',
                arts_sport: 'R,',
              },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { mining: 0.02677, personal_household: 0.174 },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { mining: 'B,', personal_household: 'S T,' },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.eurostatNamaEmp.of({ public_admin: 0 }, 2025, {
          note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 1,745,300 people at work and 1,745,300 employees in 2025. They report 0 people working for themselves. These figures are provisional. The labour survey gives 0.00% for O in 2025. It uses a different way of counting workers.',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.ESP,
    salesOfLarge: table.industries.salesOfLarge.ESP,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.ESP,
    soldToHouseholds: table.industries.soldToHouseholds.ESP,
    soldToTheState: table.industries.soldToTheState.ESP,
    soldAsInvestment: table.industries.soldAsInvestment.ESP,
    soldAbroad: table.industries.soldAbroad.ESP,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.336, state: 0.116 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.ESP,
    householdsBuy: table.industries.householdsBuy.ESP,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.ESP,
  },

  companies: {
    debt: by.companies.debt.of(0.8028, 2024),
    bankLoans: by.companies.bankLoans.of(0.2894, 2025, {
      at: 'ECB BSI.M.ES.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.3293834445320844,
      2024,
      {
        at: 'Eurostat, ESP, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 1223513 and bonds 144458. Local monetary institutions lent 450587 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.3014098983092478, 2024, {
      at: 'Eurostat, ESP, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 1223513 and bonds 144458. Deduct loans of 908844 and bonds of 46807 held here from the combined total.',
    }),
    bankLoansWithMovingRate: estimatedBy(method.loansMovingRate),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.4428, 2025),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0346, 2025, {
      at: 'ECB MIR.M.ES.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.243, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0691, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0278 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4032 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2309 of GDP) it would be 0.1206.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0387, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.4542, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=ES; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.23, C26 0.79, C28 0.57)',
    }),
    marketValue: by.companies.marketValue.of(0.679498, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(17.04, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 178 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0578, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(2.0716, 2023),
    borrowed: by.companies.borrowed.of(0.317, 2025),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.18171, 2025),
    debtService: by.companies.debtService.of(0.318, 2026),
    lossesEnd: measured(
      share({ no: 1 }),
      from.companyLossesEsp.at(
        '"Unlimited compensation over time is therefore permitted"',
        2026,
        'With sales of 20 million euros or more it is 50%, with 60 million or more 25% (Ley 27/2014, additional provision 15)',
      ),
    ),
    lossesCount: measured(
      share(0.7),
      from.companyLossesEsp.at(
        '"subject to a limit of 70 per cent of the taxable base"',
        2026,
        'With sales of 20 million euros or more it is 50%, with 60 million or more 25% (Ley 27/2014, additional provision 15)',
      ),
    ),
    businessesClose: table.companies.businessesClose.ESP,
    businessesOpen: table.companies.businessesOpen.ESP,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.ESP,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.ESP,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.ESP,
    employersClose: table.companies.employersClose.ESP,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.1036, '5_9': 0.03151, '10_plus': 0.01574, all: 0.08564 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.09025, '5_9': 0.03055, '10_plus': 0.005429, all: 0.02316 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.ESP,
    employersLeftAfter1: table.companies.employersLeftAfter1.ESP,
    employersLeftAfter3: table.companies.employersLeftAfter3.ESP,
    employersLeftAfter5: table.companies.employersLeftAfter5.ESP,
    peoplePerPlace: table.companies.peoplePerPlace.ESP,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.2703, employees: 0.6378, employers: 0.08035, helping: 0.01151 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2244, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.5999, 2020, {
      at: 'ef_m_farmleg, standard output in euro, legal form, ES, 2020',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0223,
        d2: 0.0431,
        d3: 0.0569,
        d4: 0.0689,
        d5: 0.0803,
        d6: 0.0927,
        d7: 0.1077,
        d8: 0.1265,
        d9: 0.1565,
        d10: 0.245,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.3341, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.5322 }, 2021),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.30926, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.43705 of GDP, times the share of home loans',
      note: 'Loans for homes are 70.8% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.12779, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.43705 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 70.8% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansSetAnew: estimatedBy(method.loansSetAnew),
    loansGrew: by.households.loansGrew.of(0.0517, 2026, {
      at: 'BSI.M.ES.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.364, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.018, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    debtService: by.households.debtService.of(0.05, 2026),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(5.999, 2024),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.0042047,
        business_unlisted: 0.083132,
        deposits: 0.11435,
        equity_listed: 0.069079,
        housing: 0.69059,
        pensions: 0.038638,
      },
      2024,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0299, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.129, q2: 0.045, q3: 0.043, q4: 0.033, q5: 0.018 },
      2020,
    ),
    homes: table.households.homes.ESP,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    povertyLine: by.households.povertyLine.of(8350, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 25.903 international dollars of 2021 a day',
      note: '25.90 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.165, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1404,
        couple_children: 0.4767,
        couple: 0.1532,
        parent_alone: 0.03981,
        wider: 0.1899,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:2244, ',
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
          alone: 0.8278,
          couple_children: 0.9005,
          couple: 0.8893,
          parent_alone: 0.8541,
          wider: 0.7501,
        },
        women: {
          alone: 0.83,
          couple_children: 0.7271,
          couple: 0.791,
          parent_alone: 0.764,
          wider: 0.6879,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:2244, ',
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
    online: by.households.online.of(0.9631, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.06124,
        own_mortgage: 0.245,
        own_outright: 0.4914,
        rent_market: 0.1685,
        rent_reduced: 0.03383,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(0, 2023, {
      note: 'The OECD adds: "The rent can be freely determined by a landlord and tenant; however, for a period of 5 years (or 7 years if the landlord is a legal entity), the rent cannot be increased annually above the variation of the general price index."',
    }),
    land: by.homes.land.of(0.7408, 2024),
    rentYield: by.homes.rentYield.of(0.01373, 2024),
    tax: estimatedBy(method.homeTaxSplit),
    upkeep: by.homes.upkeep.of(0.001557, 2024, {
      at: 'Table 5, CP043, 2024; Eurostat naio_10_cp16, CPA_F bought by L68A and L68B, 2024',
      note: 'People living in the homes 0.08%, owners 0.07%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: measured(
      years(25),
      from.ineMortgages202512.at(
        'Text of the press release: "y el plazo medio de 25 años"',
        2025,
        'December 2025, in whole years. In October it was 26.',
      ),
    ),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.07518, 2026, {
      at: 'RAI.M.ES.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 6.0 to 8.3% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.ESP,
    byIndustry: table.baskets.byIndustry.ESP,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.691, 2023),
    thefts: by.crime.thefts.of(873.7, 2024),
    police: by.crime.police.of(379, 2024),
  },
});

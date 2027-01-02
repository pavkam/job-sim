import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { euro } from '../money/euro';

export const belgium = countryModel({
  name: 'Belgium',
  code: 'BEL',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(11_919_402, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1570384679, '15_64': 0.6333527035, '65_plus': 0.2096088285 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(82.3, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(50.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(33.5, 2026, {
      note: note.yearsLeftAtMiddleAge4,
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(18.36, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.017, christian: 0.622, muslim: 0.068, unaffiliated: 0.293 },
      2018,
      {
        at: 'The World Factbook, edition of January 2026, europe/be, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 57.1%, Protestant 2.3%, other Christian, 2.8%, Muslim 6.8%, other 1.7%, atheist 9.1%, nonbeliever/agnostic 20.2% (2018 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.BEL,
    netMigration: by.population.netMigration.of(0.00436, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(5_465_716, 2025),
    employed: by.work.employed.of(5_126_842, 2025),
    unemployed: by.work.unemployed.of(0.062, 2025),
    outForAYear: by.work.outForAYear.of(0.318992, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2257',
      note: note.longTermUnemployedShare9,
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0859, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 23.6%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(2.46, 2026, {
      at: 'jvs_q_r21, JOBVAC, NACE B-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 46 quarters, 2015 to 2026',
      note: '1.6 months in 2015, the shortest year, and 3.34 in 2023, the longest. Open places in all kinds of business but farms.',
    }),
    takePart: by.work.takePart.of(0.55142, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.1854, 2025),
    selfEmployed: by.work.selfEmployed.of(0.150527, 2025),
    informal: by.work.informal.of(0.02449, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:276',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.02385, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:276',
    }),
    averagePay: by.work.averagePay.of(84528.732, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:276 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.672, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.067, 2026),
    payMedian: by.work.payMedian.of(0.9272, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:276',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02828,
        d2: 0.05024,
        d3: 0.062,
        d4: 0.07183,
        d5: 0.08113,
        d6: 0.09128,
        d7: 0.1024,
        d8: 0.1189,
        d9: 0.1495,
        d10: 0.2444,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.2124, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2257, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.1226, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2257, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.475, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.121, 2025, {
      at: 'lfsa_ewhuis, BE, 2025, employees, all occupations: full-time 38.9 over all 34.7 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(1, 2025),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.5377, middle: 0.1423, small: 0.32 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, BE, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(10.389, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.008142 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.021758 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 75,387 primary teachers in 2024 and 36,162 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 1.95, nurses: 1.19 }, 2024, {
        at: words('OECD DF_REMUN, factor of average annual wage, employees: ', {
          doctors: 'specialists',
          nurses: 'hospital nurses',
        }),
      }),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.BEL, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { teachers: 3, lawyers: 4, primary_teach: 3 },
        2026,
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 416_606,
        '2': 1_496_635,
        '3': 779_359,
        '4': 533_700,
        '5': 686_151,
        '7': 447_393,
        '8': 273_575,
        '96': 493_423,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.BEL,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.61, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(12, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(1, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.46, 2025, {
      note: 'Belgian unemployment insurance has no end, so month 60 still counts it',
    }),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of(
      { m1: 0.61, m4: 0.58, m7: 0.56, m13: 0.51, m25: 0.49, m31: 0.47, m37: 0.46 },
      2025,
      {
        at: words(
          'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
          { m1: '1', m4: '4', m7: '7', m13: '13', m25: '25', m31: '31', m37: '37' },
        ),
        note: { m37: 'Holds to month 60, the last in the table', rest: '' },
      },
    ),
    notice: by.jobLoss.notice.of({ y1: 1.846, y5: 4.154, y10: 7.615 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Belgium, Notice period for redundancy dismissal, ',
        { y1: '1 year of tenure: 8', y5: '5 years of tenure: 18', y10: '10 years of tenure: 33' },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.113, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 493.6 of 4369.9 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(2.94, 2025, {
      at: 'lfsa_etgadc, BE, 2025, 15 to 64 years, both sexes; 100% of them said how long',
    }),
    shortTimeMonths: measured(
      months(12),
      from.ecShortTime.at(
        '"between 3 and 12 months if partial suspension"',
        2026,
        'Longer the more is still worked. We take the longest',
      ),
    ),
    shortTimePay: estimatedBy(method.shortTime),
    shortTimeCompanyPays: by.jobLoss.shortTimeCompanyPays.of(0, 2026, {
      at: '"60% of the reference salary"',
      note: 'A small sum a day that companies add is left out',
    }),
    shortTimeContributions: by.jobLoss.shortTimeContributions.ecShortTime.of(0, 2026),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(65, 2024),
    pension: by.leavingWork.pension.of(0.435, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.41343, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 42.12% of GDP; over IMF WoRLD revenue G1 2024 (49.95% of GDP): 84.3% of the state income; times the state income of the WEO, 49.02% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.54197403, 2025),
    onWelfare: by.state.onWelfare.of(0.204127, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.0106061, 2024),
    onHealth: by.state.onHealth.of(0.0795761585, 2023),
    onPolice: by.state.onPolice.of(0.0100537, 2024),
    onPrisons: by.state.onPrisons.of(0.00145181, 2024),
    balance: by.state.balance.imfOutlook.of(-0.05174264, 2025),
    debt: by.state.debt.imfOutlook.of(1.0785728, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.eurostatGov10ddGgd.of(0.633561, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.01649, 2024, {
      note: "Interest paid by the central government, 1.7% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.65% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(10.1, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Belgium',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.137972, 2025, {
      at: '2025 Q4, ECB GD.TS, provisional (P). Consolidated general government debt at face value, all original terms. Original and longer debt with at most a year left, as a share of the total.',
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0318417, 2025),
    trusted: by.state.trusted.of(0.472, 2023),
    assetsAbroad: by.state.assetsAbroad.of(0.07165, 2025, {
      note: 'End of 2025. loans and deposits 32.7, bonds 4.9, shares 14.3 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.6336, banks: 0.1151, central_bank: 0.1496, funds: 0.07155, others: 0.03024 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, BE, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.03158, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of({ EUR: 1 }, 2025, {
      at: 'gov_10dd_dcur, S13, GD, BE, 2025, currency of issue NAC, FOR, EUR, USD',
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
        other: 0.000206627,
        consumption: 0.0922484,
        income: 0.116703,
        profit: 0.0427929,
        property: 0.0310332,
        social: 0.1276,
        trade: 0.0028456,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 42.12% of GDP; this kind is ',
          {
            other: '0.0%',
            consumption: '22.3%',
            income: '28.2%',
            profit: '10.4%',
            property: '7.5%',
            social: '30.9%',
            trade: '0.7%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 124.8 million EUR in 2024 for the whole state, published by the OECD under heading 1300. That is 0.05% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsLaw),
    incomeTaxTakes: estimatedBy(method.taxStepsLaw),
    workerPaysFrom: estimatedBy(method.taxStepsPaid),
    workerPays: estimatedBy(method.taxStepsPaid),
    companyPaysFrom: estimatedBy(method.taxStepsPaid),
    companyPays: estimatedBy(method.taxStepsPaid),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Belgium, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03787, 2026, {
      note: note.inflationThisYear7,
    }),
    targetSince: by.money.targetSince.of(1999, 1999),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0252, 2026, {
      at: 'MIR.M.BE.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.BE.N.A.L22.A.1.U2, 2026-10',
    }),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.722, 2025, {
      note: 'Of companies’ money 54%, of people’s 80%',
    }),
    capital: by.banks.capital.of(0.0592, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2034, 2020),
    badLoans: by.banks.badLoans.of(0.01995782901, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(291_800_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BE',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.01673, households: 0.0001244 },
      2026,
      {
        at: {
          companies:
            'BSI.M.BE.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.BE.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.BE.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.BE.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(1.11, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.3861, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BE, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 22.1% is imported as it is or bought abroad and 16.6% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0283, 2025, {
      note: 'Exports of fuel 8.0% of GDP, imports 10.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0053, 2025, {
      note: 'Exports of ores and metals 3.2% of GDP, imports 3.7%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0129, 2025, {
      note: 'Exports of food 10.8% of GDP, imports 9.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0141045, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0359838, 2025),
    sentHome: by.abroad.sentHome.of(0.0228644, 2025),
    sentAway: by.abroad.sentAway.of(0.0141313, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.1753, EUR: 0.5606, USD: 0.2641 },
      2023,
      { note: note.exportsBilledIn3 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.005412, EUR: 0.7115, USD: 0.2831 },
      2023,
      { note: note.importsBilledIn3 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1307, fuel: 0.1166, metals: 0.0389 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1154, fuel: 0.1566, metals: 0.046 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 4.329,
        bonds: 0.6756,
        derivatives: 0.01233,
        direct: 1.437,
        loans: 1.1,
        reserves: 0.07721,
        shares: 1.028,
      },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 3.772,
        bonds: 0.9374,
        derivatives: 0.0117,
        direct: 1.275,
        loans: 1.168,
        shares: 0.3794,
      },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.137,
        bonds: 0.01548,
        direct: 0.08179,
        loans: 0.02467,
        reserves: 0.001085,
        shares: 0.01397,
      },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.1348, bonds: 0.02247, direct: 0.08476, loans: 0.01923, shares: 0.008375 },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.004738, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=BE; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.BEL,
  },

  links: {
    sellsTo: table.links.sellsTo.BEL,
    holdsStateBondsOf: table.links.holdsStateBondsOf.BEL,
    holdsBondsOf: table.links.holdsBondsOf.BEL,
    holdsSharesOf: table.links.holdsSharesOf.BEL,
    ownsCompaniesIn: table.links.ownsCompaniesIn.BEL,
    profitsControlledFrom: table.links.profitsControlledFrom.BEL,
    banksLendTo: table.links.banksLendTo.BEL,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(725_466_462_900, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(891_759_752_900, 2025),
    growth: by.economy.growth.of(0.009831179671, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01305, 2031, {
      note: 'Middle of the last three years of the forecast: 1.3, 1.3, 1.3%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01645, 2031, {
      note: 'Middle of the last three years of the forecast: 1.8, 1.6, 1.6%',
    }),
    inflation: by.economy.inflation.of(0.02466057553, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0238066, 2031, {
      note: 'Yearly projections: 2026 3.8%, 2027 2.9%, 2028 2.1%, 2029 2.0%, 2030 1.8%, 2031 1.8%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.037874 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.029005 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.020815 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.020028 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.017752 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.017523 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5231767841, 2025),
    investment: by.economy.investment.worldBank.of(0.2389457074, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2395322978, 2025),
    exports: by.economy.exports.worldBank.of(0.7545007105, 2025),
    imports: by.economy.imports.worldBank.of(0.7746771767, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.63345, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.8629, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.045, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.157, 2024, {
      note: 'Everything that wears out is 19.4% of GDP, homes 3.8%',
    }),
    homes: by.economy.homes.of(1.4072, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.0267, 2024),
    resourceRents: by.economy.resourceRents.of(0.0004, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.BEL,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.BEL, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.7099,
            construction: 0.3172,
            info_comms: 0.2146,
            real_estate: 0.2731,
            admin_support: 0.1108,
            education: 0.02041,
            arts_sport: 0.2126,
          },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                agri: 'A,',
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
          {
            mining: 0.06622,
            utilities: 0.04093,
            public_admin: 0.004319,
            personal_household: 0.3819,
          },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { mining: 'B,', utilities: 'D E,', public_admin: 'O U,', personal_household: 'S T,' },
              ' 2025',
            ),
            note: words(
              'So few are in one of the two that the survey leaves the number out. It is the total less the ',
              {
                public_admin:
                  'others. The domestic accounts count 465,300 people at work and 465,300 employees in 2025. They report 0 people working for themselves. These figures are provisional. These counts cover administration alone. Pay includes international bodies, whose headcounts are missing. We retain the survey share.',
                rest: 'others',
              },
            ),
          },
        ),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.BEL,
    salesOfLarge: table.industries.salesOfLarge.BEL,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.BEL,
    soldToHouseholds: table.industries.soldToHouseholds.BEL,
    soldToTheState: table.industries.soldToTheState.BEL,
    childCareByState: estimatedBy(method.childCareEurope),
    soldAsInvestment: table.industries.soldAsInvestment.BEL,
    soldAbroad: table.industries.soldAbroad.BEL,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.376, state: 0.119 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.BEL,
    householdsBuy: table.industries.householdsBuy.BEL,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.BEL,
  },

  companies: {
    debt: by.companies.debt.of(1.2248, 2024),
    bankLoans: by.companies.bankLoans.of(0.2992, 2025, {
      at: 'ECB BSI.M.BE.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.19965328431407925,
      2024,
      {
        at: 'Eurostat, BEL, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 720361 and bonds 55606.2. Local monetary institutions lent 154924.4 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.34990976422714776, 2024, {
      at: 'Eurostat, BEL, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 720361 and bonds 55606.2. Deduct loans of 489702.1 and bonds of 14746.6 held here from the combined total.',
    }),
    bankLoansWithMovingRate: estimatedBy(method.loansMovingRate),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.6818, 2025, {
      note: 'Each country says for itself what a small or medium-sized company is, some by staff or sales, some by the size of the loan. So countries can’t be held against each other. Provisional',
    }),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0367, 2025, {
      at: 'ECB MIR.M.BE.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.2887, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.2197, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0805 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.3666 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2744 of GDP) it would be 0.2935.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0819, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.4541, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=BE; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.27, C26 0.77, C28 0.62)',
    }),
    marketValue: by.companies.marketValue.of(0.591726, 2018, { note: note.stockMarketCapShareGdp }),
    pricePerProfit: by.companies.pricePerProfit.of(16.7, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 109 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0501, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.7519, 2023),
    borrowed: by.companies.borrowed.of(0.394, 2025),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.1905, 2025),
    debtService: by.companies.debtService.of(0.342, 2026),
    businessesClose: table.companies.businessesClose.BEL,
    businessesOpen: table.companies.businessesOpen.BEL,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.BEL,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.BEL,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.BEL,
    employersClose: table.companies.employersClose.BEL,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.01704, '5_9': 0.005376, '10_plus': 0.004269, all: 0.01302 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.01585, '5_9': 0.005487, '10_plus': 0.002996, all: 0.004321 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.BEL,
    employersLeftAfter1: table.companies.employersLeftAfter1.BEL,
    employersLeftAfter3: table.companies.employersLeftAfter3.BEL,
    employersLeftAfter5: by.companies.employersLeftAfter5.of(
      {
        mfg_food: 0.6789,
        construction: 0.5182,
        wholesale: 0.5058,
        retail: 0.5091,
        transport: 0.5094,
        food_service: 0.4038,
        info_comms: 0.5462,
        banking: 0.6149,
        real_estate: 0.6121,
        legal_account: 0.7352,
        prof_other: 0.5978,
        admin_support: 0.5573,
      },
      2019,
      {
        note: words(
          'Only those with employees: opening is the first employee, closing is the end of the last one, with or without the end of the business. Those that opened in 2014, counted in ',
          { rest: '2019', banking: '2019. Marked by Eurostat: estimated by the statistics office' },
        ),
      },
    ),
    peoplePerPlace: table.companies.peoplePerPlace.BEL,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.4897, employees: 0.2901, employers: 0.09877, helping: 0.1215 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2257, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.6404, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, BE, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0371,
        d2: 0.0544,
        d3: 0.0665,
        d4: 0.077,
        d5: 0.086,
        d6: 0.0941,
        d7: 0.1041,
        d8: 0.1176,
        d9: 0.141,
        d10: 0.2221,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.2682, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.45936 }, 2020),
      estimatedBy(method.wealthDeciles),
    ),
    spend: by.households.spend.oecdDna.of(
      {
        d1: 0.0579,
        d2: 0.08489,
        d3: 0.07932,
        d4: 0.09184,
        d5: 0.09546,
        d6: 0.10445,
        d7: 0.10858,
        d8: 0.12266,
        d9: 0.09898,
        d10: 0.15592,
      },
      2022,
    ),
    save: by.households.save.of(
      {
        d1: -0.618,
        d2: -0.618,
        d3: -0.1359,
        d4: -0.1359,
        d5: -0.0196,
        d6: -0.0196,
        d7: 0.1074,
        d8: 0.1074,
        d9: 0.4269,
        d10: 0.4269,
      },
      2022,
    ),
    payTaxes: by.households.payTaxes.of(
      {
        d1: 0.0061355,
        d2: 0.0089965,
        d3: 0.030091,
        d4: 0.034842,
        d5: 0.061436,
        d6: 0.067223,
        d7: 0.11328,
        d8: 0.12797,
        d9: 0.21359,
        d10: 0.33644,
      },
      2022,
    ),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.50516, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.57346 of GDP, times the share of home loans',
      note: 'Loans for homes are 88.1% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2026-Q2',
    }),
    otherDebt: by.households.otherDebt.of(0.068296, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.57346 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 88.1% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2026-Q2',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansSetAnew: estimatedBy(method.loansSetAnew),
    loansGrew: by.households.loansGrew.of(0.0361, 2026, {
      at: 'BSI.M.BE.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.221, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.006, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    debtService: by.households.debtService.of(0.07, 2026),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(5.799, 2025),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.014108,
        business_unlisted: 0.11063,
        deposits: 0.13503,
        equity_listed: 0.11736,
        housing: 0.5458,
        pensions: 0.077066,
      },
      2025,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0572, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.217, q2: 0.075, q3: 0.047, q4: 0.029, q5: 0.02 },
      2020,
    ),
    homes: table.households.homes.BEL,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(108, 2023, {
      note: 'In the words of the OECD: "9 years or below 3 years".',
    }),
    povertyLine: by.households.povertyLine.of(12_880, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 33.071 international dollars of 2021 a day',
      note: '33.07 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.09455, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1737,
        couple_children: 0.5412,
        couple: 0.1549,
        parent_alone: 0.07872,
        wider: 0.05145,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:2257, ',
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
          alone: 0.7684,
          couple_children: 0.9194,
          couple: 0.9117,
          parent_alone: 0.8313,
          wider: 0.8209,
        },
        women: {
          alone: 0.7641,
          couple_children: 0.794,
          couple: 0.8408,
          parent_alone: 0.686,
          wider: 0.627,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:2257, ',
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
    online: by.households.online.of(0.9646, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.01864,
        own_mortgage: 0.3376,
        own_outright: 0.3206,
        rent_market: 0.2379,
        rent_reduced: 0.08529,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "Rent usually increases with health index, but rent can be revised if value increased or decreased by at least 20% or there has been a 10% improvement in energy efficiency."',
    }),
    land: by.homes.land.of(0.599, 2025),
    rentYield: by.homes.rentYield.of(0.02574, 2025),
    tax: by.homes.tax.of(0.002488, 2025),
    upkeep: by.homes.upkeep.of(0.001622, 2025, {
      note: 'People living in the homes 0.04%, owners 0.12%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: by.homes.taxOfGdp.of(0.008605, 2025),
    sold: by.homes.sold.of(0.02626, 2025, {
      at: 'prc_hpi_hsna, all homes, number, 2025 (151796), over cens_21dwop_r3, conventional dwellings, 2021 (5781088)',
    }),
    loanYears: estimatedBy(method.homeLendingMedian),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.06501, 2026, {
      at: 'RAI.M.BE.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 5.6 to 7.5% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.BEL,
    byIndustry: table.baskets.byIndustry.BEL,
    incomeFrom: table.baskets.incomeFrom.BEL,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.08, 2021),
    thefts: by.crime.thefts.of(2181.4, 2024),
    police: by.crime.police.of(342.8, 2024),
  },
});

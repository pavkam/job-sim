import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, ofGdp, ratio, share, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { euro } from '../money/euro';

export const cyprus = countryModel({
  name: 'Cyprus',
  code: 'CYP',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(1_370_754, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1608096712, '15_64': 0.6898670367, '65_plus': 0.1493232921 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(81.821, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(45.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.5, 2026, {
      note: 'At the age of 45.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(3.02, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.025, buddhist: 0.01, christian: 0.94, muslim: 0.018, unaffiliated: 0.006 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, europe/cy, People and Society: Religions',
        note: 'The Factbook lists: Eastern Orthodox Christian 89.1%, Roman Catholic 2.9%, Protestant/Anglican 2%, Muslim 1.8%, Buddhist 1%, other (includes Maronite Catholic, Armenian Apostolic, Hindu) 1.4%, unknown 1.1%, none/atheist 0.6% (2011 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.CYP,
    netMigration: by.population.netMigration.of(0.00758, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(775_231, 2025),
    employed: by.work.employed.of(741_120, 2025),
    unemployed: by.work.unemployed.of(0.044001, 2025),
    outForAYear: by.work.outForAYear.of(0.207548, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:36',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0802, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 22.2%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(1.29, 2026, {
      at: 'jvs_q_r21, JOBVAC, NACE B-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 47 quarters, 2015 to 2026',
      note: '0.444 months in 2015, the shortest year, and 2.39 in 2026, the longest. Open places in all kinds of business but farms.',
    }),
    takePart: by.work.takePart.of(0.67392, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.098011, 2025),
    informal: by.work.informal.of(0.02909, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:459',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.02807, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:459',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.632, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.164, 2026),
    payMedian: by.work.payMedian.of(0.7842, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:459',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02332,
        d2: 0.04237,
        d3: 0.05362,
        d4: 0.06311,
        d5: 0.07291,
        d6: 0.08507,
        d7: 0.1015,
        d8: 0.1245,
        d9: 0.1606,
        d10: 0.273,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.3397, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:36, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.2756, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:36, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: by.work.fullTimeHours.of(1.035, 2025, {
      at: 'lfsa_ewhuis, CY, 2025, employees, all occupations: full-time 41.3 over all 39.9 hours',
    }),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.433, 2016, {
      at: 'ILR_CBCT_NOC_RT_A (XX:8251), 2016',
    }),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.3711, middle: 0.2374, small: 0.3915 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, CY, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(9.297, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.006388 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.010085 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 5,811 primary teachers in 2024 and 1,663 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.CYP, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { teachers: 3, lawyers: 4, primary_teach: 3 },
        2026,
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 33_295,
        '2': 178_865,
        '3': 112_285,
        '4': 71_106,
        '5': 124_448,
        '7': 73_625,
        '8': 36_894,
        '96': 110_602,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.fillMedian),
    byIsic: table.jobs.byIsic.CYP,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.63, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(6, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.216, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.34, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.63, m7: 0 }, 2025),
    notice: by.jobLoss.notice.of({ y1: 0.462, y5: 1.615, y10: 1.846 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Cyprus, Notice period for redundancy dismissal, ',
        { y1: '1 year of tenure: 2', y5: '5 years of tenure: 7', y10: '10 years of tenure: 8' },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.1444, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 65.5 of 453.6 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(14.8, 2025, {
      at: 'lfsa_etgadc, CY, 2025, 15 to 64 years, both sexes; 100% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(0, 2026),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(65, 2024),
    pension: by.leavingWork.pension.of(0.643, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.927, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.186, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: measured(
      ofGdp(0.323472),
      from.eurostatGov10aTaxag.at(
        'Eurostat gov_10a_taxag, general government (S13), 2024, taxes and compulsory social contributions without imputed ones, 34.6% of GDP; over IMF WoRLD revenue G1 2024 (44.18% of GDP): 78.3% of the state income; times the state income of the WEO, 41.30% of GDP (2025)',
        2025,
        note.taxRevenue3,
      ),
      method.stateTaxCoverage,
    ),
    spends: by.state.spends.eurostatEdp.of(0.379, 2025),
    onWelfare: by.state.onWelfare.of(0.151388, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00440332, 2023),
    onHealth: by.state.onHealth.of(0.0623445129, 2023),
    onPolice: by.state.onPolice.of(0.0130345, 2023),
    onPrisons: by.state.onPrisons.of(0.00078813, 2023),
    balance: by.state.balance.imfOutlook.of(0.03403447, 2025),
    debt: by.state.debt.eurostatEdp.of(0.523, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.eurostatGov10ddGgd.of(0.899382, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.019529, 2025, {
      note: "Interest bill 1.1% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (1.83% in 2024)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(6.2, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Cyprus',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.114755, 2025),
    rateOnNewDebt: measured(
      share(0.0292614),
      from.eurostatIrtLtMcbyA.at(
        'Eurostat irt_lt_mcby_a (EMU convergence criterion bond yields), 2025, divided by 100',
        2025,
        note.governmentBondYield10y,
      ),
    ),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.03276, 2025, {
      at: 'IMF IIP, assets, CYP, 2025: O_FL1_S13 + P_F3_S13_MV',
      note: 'End of 2025. loans and deposits 1.2, bonds 0.2 billion dollars. Not reported: shares, so the whole may be larger. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.8994, banks: 0.08334, central_bank: 0.008866, funds: 0, others: 0.008408 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, CY, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of({ EUR: 1 }, 2025, {
      at: 'gov_10dd_dcur, S13, GD, CY, 2025, currency of issue NAC, FOR, EUR, USD',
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
    brings: measured(
      ofGdp({
        other: 0.0110838,
        consumption: 0.108709,
        income: 0.0330944,
        profit: 0.0617397,
        property: 0.00373322,
        social: 0.104942,
        trade: 0.000169926,
      }),
      from.eurostatGov10aTaxag.at(
        words(
          'Eurostat gov_10a_taxag, general government (S13), 2024; this kind is ',
          {
            other: '3.4%',
            consumption: '33.6%',
            income: '10.2%',
            profit: '19.1%',
            property: '1.2%',
            social: '32.4%',
            trade: '0.1%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        2025,
      ),
      method.stateTaxCoverage,
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxLaws),
    incomeTaxTakes: estimatedBy(method.taxLaws),
    workerPaysFrom: measured(
      ratio({ s1: 0, s2: 1.920097, s3: 5.188516 }),
      from.taxCeilingsCyp.at(
        'Social Insurance Services notice of 2 January 2025. Business in Cyprus for contribution rates, EURES for health rates and the annual GHS ceiling in the payroll note; over average pay 34692, Eurostat earn_nt_net',
        2025,
        'Social insurance 8.8% up to €5,551 a month and health 2.65% up to €180,000 a year, with the same pay each month',
      ),
      method.contributionSteps,
    ),
    workerPays: measured(
      share({ s1: 0.1145, s2: 0.0265, s3: 0 }),
      from.taxCeilingsCyp.at(
        'Social Insurance Services notice of 2 January 2025. Business in Cyprus for contribution rates, EURES for health rates and the annual GHS ceiling in the payroll note; over average pay 34692, Eurostat earn_nt_net',
        2025,
        'Social insurance 8.8% up to €5,551 a month and health 2.65% up to €180,000 a year, with the same pay each month',
      ),
      method.contributionSteps,
    ),
    companyPaysFrom: measured(
      ratio({ s1: 0, s2: 1.920097, s3: 5.188516 }),
      from.taxCeilingsCyp.at(
        'Social Insurance Services notice of 2 January 2025. Business in Cyprus for contribution rates, EURES for health rates and the annual GHS ceiling in the payroll note; over average pay 34692, Eurostat earn_nt_net',
        2025,
        'Social insurance 8.8%, redundancy 1.2% and training 0.5% up to €5,551 a month, health 2.9% up to €180,000 a year, cohesion 2% without a ceiling. The employer gives paid leave itself and is exempt from the 8% for the central holiday fund',
      ),
      method.contributionSteps,
    ),
    companyPays: measured(
      share({ s1: 0.154, s2: 0.049, s3: 0.02 }),
      from.taxCeilingsCyp.at(
        'Social Insurance Services notice of 2 January 2025. Business in Cyprus for contribution rates, EURES for health rates and the annual GHS ceiling in the payroll note; over average pay 34692, Eurostat earn_nt_net',
        2025,
        'Social insurance 8.8%, redundancy 1.2% and training 0.5% up to €5,551 a month, health 2.9% up to €180,000 a year, cohesion 2% without a ceiling. The employer gives paid leave itself and is exempt from the 8% for the central holiday fund',
      ),
      method.contributionSteps,
    ),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Cyprus, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.0369, 2026, {
      note: 'From December to December: 5.0%',
    }),
    targetSince: by.money.targetSince.of(2008, 2008),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.00997, 2026, {
      at: 'MIR.M.CY.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.CY.N.A.L22.A.1.U2, 2026-10',
    }),
    capital: by.banks.capital.of(0.0954, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2027, 2020),
    badLoans: by.banks.badLoans.of(0.02134939937, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(19_620_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty CY',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.05828, households: 0.00378 },
      2026,
      {
        at: {
          companies:
            'BSI.M.CY.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.CY.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.CY.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.CY.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(1.651, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.4887, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest CY, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 33.4% is imported as it is or bought abroad and 15.5% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.002, 2025, {
      note: 'Exports of fuel 9.1% of GDP, imports 9.3%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0016, 2025, {
      note: 'Exports of ores and metals 0.4% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0314, 2025, {
      note: 'Exports of food 2.3% of GDP, imports 5.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.113375, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0582915, 2025),
    sentHome: by.abroad.sentHome.of(0.019165, 2025),
    sentAway: by.abroad.sentAway.of(0.0340977, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0855, EUR: 0.3416, USD: 0.5729 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.1068, EUR: 0.4968, USD: 0.3963 },
      2023,
      { note: note.importsBilledIn2 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0287, fuel: 0.0771, metals: 0.0055 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0581, fuel: 0.0922, metals: 0.0029 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 16.74,
        bonds: 0.6411,
        derivatives: 0.01436,
        direct: 12.32,
        loans: 2.352,
        reserves: 0.07099,
        shares: 1.34,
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
        all: 17.64,
        bonds: 0.2029,
        derivatives: 0.01805,
        direct: 13.6,
        loans: 3.453,
        shares: 0.358,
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
        all: 0.6323,
        bonds: 0.01705,
        direct: 0.5556,
        loans: 0.05207,
        reserves: 0.0001362,
        shares: 0.007519,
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
      { all: 0.7773, bonds: 0.008798, direct: 0.7006, loans: 0.0658, shares: 0.002117 },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.001263, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=CY; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.CYP,
  },

  links: {
    sellsTo: table.links.sellsTo.CYP,
    holdsStateBondsOf: table.links.holdsStateBondsOf.CYP,
    holdsBondsOf: table.links.holdsBondsOf.CYP,
    holdsSharesOf: table.links.holdsSharesOf.CYP,
    ownsCompaniesIn: table.links.ownsCompaniesIn.CYP,
    profitsControlledFrom: table.links.profitsControlledFrom.CYP,
    banksLendTo: by.links.banksLendTo.bisLbs.of({ other: 16_410_000_000 }, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting CY, all countries (5J)',
      note: 'This country publishes only the total, not the borrowers. All pairs come to 16.4 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 101.8 billion dollars in the record by kind (2025).',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(43_294_241_720, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(66_910_065_500, 2025),
    growth: by.economy.growth.of(0.04785584269, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03016, 2031, { note: note.trendGrowthReal3 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0231, 2031, {
      note: 'Middle of the last three years of the forecast: 2.6, 2.3, 2.2%',
    }),
    inflation: by.economy.inflation.of(0.001265288519, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0226211, 2031, {
      note: 'Yearly projections: 2026 3.7%, 2027 1.9%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.036896 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.018949 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5576258428, 2025),
    investment: by.economy.investment.worldBank.of(0.1962997396, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.174027498, 2025),
    exports: by.economy.exports.worldBank.of(0.9934556661, 2025),
    imports: by.economy.imports.worldBank.of(0.9225657631, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.4885, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(6.7605, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0355, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: by.economy.homes.of(1.25, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.0239, 2024, {
      at: 'Eurostat nama_10_nfa_st (N111N, all industries, CLV15_MNAC) and nama_10_a64_p5 (N111G, P51G, CLV15_MNAC), 13 years to 2024',
    }),
    resourceRents: by.economy.resourceRents.of(0.0001, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.258, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.CYP,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.CYP, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      table.industries.workForThemselves.CYP,
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: joined(
      by.industries.peopleInLarge.of(
        {
          mfg_light: 0,
          hotels: 0.3814,
          food_service: 0.1599,
          banking: 0.355,
          insurance: 0,
          real_estate: 0,
          legal_account: 0.2003,
          education: 0.1736,
          social_care: 0,
          personal_household: 0,
        },
        2024,
        {
          at: words(
            'sbs_sc_ovw, CY, EMP_NR, ',
            {
              mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
              hotels: 'I55,',
              food_service: 'I56,',
              banking: 'K64 K66,',
              insurance: 'K65,',
              real_estate: 'L68,',
              legal_account: 'M69,',
              education: 'P85,',
              social_care: 'Q87 Q88,',
              personal_household: 'S95 S96,',
            },
            ' GE250 over TOTAL, 2024',
          ),
          note: words('Companies with 250 people or ', {
            personal_household: 'more. Clubs, unions and home help are not in the survey',
            rest: 'more',
          }),
        },
      ),
      by.industries.peopleInLarge.of({ health: 0.1384 }, 2023, {
        at: 'sbs_sc_ovw, CY, EMP_NR, Q86, GE250 over TOTAL, 2023',
      }),
    ),
    salesOfLarge: joined(
      by.industries.salesOfLarge.of(
        {
          mfg_light: 0,
          hotels: 0.4025,
          food_service: 0.164,
          banking: 0.2539,
          insurance: 0,
          real_estate: 0,
          legal_account: 0.1998,
          education: 0.2256,
          social_care: 0,
          personal_household: 0,
        },
        2024,
        {
          at: words(
            'sbs_sc_ovw, CY, NETTUR_MEUR, ',
            {
              mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
              hotels: 'I55,',
              food_service: 'I56,',
              banking: 'K64 K66,',
              insurance: 'K65,',
              real_estate: 'L68,',
              legal_account: 'M69,',
              education: 'P85,',
              social_care: 'Q87 Q88,',
              personal_household: 'S95 S96,',
            },
            ' GE250 over TOTAL, 2024',
          ),
          note: words('Companies with 250 people or ', {
            personal_household: 'more. Clubs, unions and home help are not in the survey',
            rest: 'more',
          }),
        },
      ),
      by.industries.salesOfLarge.of({ health: 0.1896 }, 2023, {
        at: 'sbs_sc_ovw, CY, NETTUR_MEUR, Q86, GE250 over TOTAL, 2023',
      }),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.CYP,
    soldToHouseholds: table.industries.soldToHouseholds.CYP,
    soldToTheState: table.industries.soldToTheState.CYP,
    soldAsInvestment: table.industries.soldAsInvestment.CYP,
    soldAbroad: table.industries.soldAbroad.CYP,
    groups: estimatedBy(method.groupBySector),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.241, state: 0.108 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.CYP,
    householdsBuy: table.industries.householdsBuy.CYP,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.CYP,
  },

  companies: {
    debt: by.companies.debt.of(1.2544, 2024),
    bankLoans: by.companies.bankLoans.of(0.284, 2025, {
      at: 'ECB BSI.M.CY.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.20919463228732113,
      2024,
      {
        at: 'Eurostat, CYP, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 42602.3 and bonds 90. Local monetary institutions lent 8931 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.5668164985254953, 2024, {
      at: 'Eurostat, CYP, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 42602.3 and bonds 90. Deduct loans of 18457 and bonds of 36.6 held here from the combined total.',
    }),
    bankLoansWithMovingRate: estimatedBy(method.loansMovingRate),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0416, 2025, {
      at: 'ECB MIR.M.CY.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.3953, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(1, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 1.0048 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5115 of GDP)',
      note: 'Capped at 1. A financial centre: much of this income only passes through holding companies on its way to owners elsewhere, so it is larger than the profit of the firms that work there. All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2418 of GDP) it would be 1.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.9062, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.7678, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=CY; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.73, C26 0.93, C28 0.95)',
    }),
    marketValue: by.companies.marketValue.of(0.645008, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(9.24, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 44 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0578, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.2403, 2023),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: estimatedBy(method.fillMedian),
    newCapitalTax: by.companies.newCapitalTax.of(0.05916, 2025),
    businessesClose: table.companies.businessesClose.CYP,
    businessesOpen: table.companies.businessesOpen.CYP,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.CYP,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.CYP,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.CYP,
    employersClose: table.companies.employersClose.CYP,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.03932, '5_9': 0.003627, '10_plus': 0.001283, all: 0.031 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.01919, '5_9': 0.003414, '10_plus': 0.0004859, all: 0.004985 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.CYP,
    employersLeftAfter1: table.companies.employersLeftAfter1.CYP,
    employersLeftAfter3: table.companies.employersLeftAfter3.CYP,
    employersLeftAfter5: by.companies.employersLeftAfter5.of(
      {
        construction: 0.3632,
        wholesale: 0.5517,
        retail: 0.4253,
        food_service: 0.3236,
        info_comms: 0.402,
        banking: 0.1554,
        prof_other: 0.3489,
        admin_support: 0.2052,
        education: 0.1038,
        health: 0.0282,
        arts_sport: 0.2095,
        personal_household: 0.1055,
      },
      2019,
      {
        at: words(
          'bd_9fh_sz_cl_r2, ',
          {
            construction: 'F,',
            wholesale: 'G46,',
            retail: 'G45 + G47,',
            food_service: 'I56,',
            info_comms: 'J,',
            banking: 'K64_X_K642 + K66,',
            prof_other: 'M70 + M71 + M72 + M73 + M74 + M75,',
            admin_support: 'N,',
            education: 'P85,',
            health: 'Q86,',
            arts_sport: 'R,',
            personal_household: 'S95 + S96,',
          },
          ' CY, opened 2014, counted 2019',
        ),
      },
    ),
    peoplePerPlace: table.companies.peoplePerPlace.CYP,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.2052, employees: 0.613, employers: 0.1074, helping: 0.07446 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:36, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.4698, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, CY, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0357,
        d2: 0.0502,
        d3: 0.0592,
        d4: 0.0675,
        d5: 0.0769,
        d6: 0.0879,
        d7: 0.1,
        d8: 0.1166,
        d9: 0.1429,
        d10: 0.2631,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.3184, 2023, { note: note.gini3 }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.gapMedianPeers),
    mortgages: by.households.mortgages.of(0.48632, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.59606 of GDP, times the share of home loans',
      note: 'Loans for homes are 81.6% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    otherDebt: by.households.otherDebt.of(0.10974, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.59606 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 81.6% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansSetAnew: estimatedBy(method.loansSetAnew),
    loansGrew: by.households.loansGrew.of(0.0522, 2026, {
      at: 'BSI.M.CY.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.32, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.015, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(4.519, 2024),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.013122,
        business_unlisted: 0.058065,
        deposits: 0.20126,
        equity_listed: 0.034134,
        housing: 0.64559,
        pensions: 0.047827,
      },
      2024,
    ),
    rent: by.households.rent.eurostatRentsPaid.of(0.0212, 2022),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.069, q2: 0.055, q3: 0.031, q4: 0.025, q5: 0.027 },
      2020,
    ),
    homes: table.households.homes.CYP,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(8511, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 28.602 international dollars of 2021 a day',
      note: '28.60 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.08665, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.136,
        couple_children: 0.5551,
        couple: 0.1839,
        parent_alone: 0.05615,
        wider: 0.06889,
      },
      2020,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:36, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2020',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8483,
          couple_children: 0.9313,
          couple: 0.8593,
          parent_alone: 0.9127,
          wider: 0.8322,
        },
        women: {
          alone: 0.8478,
          couple_children: 0.7242,
          couple: 0.7759,
          parent_alone: 0.6308,
          wider: 0.7225,
        },
      },
      2020,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:36, ',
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
          ' 2020',
        ),
        note: {
          'men.parent_alone': 'Aged 25 to 54. The ILO marks it as unreliable (U)',
          rest: 'Aged 25 to 54',
        },
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.896, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.1901,
        own_mortgage: 0.1536,
        own_outright: 0.4805,
        rent_market: 0.1674,
        rent_reduced: 0.008374,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(1, 2023),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.1298, 2026, {
      at: 'RAI.M.CY.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 9.8 to 17.8% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.CYP,
    byIndustry: table.baskets.byIndustry.CYP,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.818, 2023),
    thefts: by.crime.thefts.of(177, 2024),
    police: by.crime.police.of(564.9, 2024),
  },
});

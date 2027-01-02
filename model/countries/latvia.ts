import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, ofGdp, share, words, years } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { euro } from '../money/euro';

export const latvia = countryModel({
  name: 'Latvia',
  code: 'LVA',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(1_852_831, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1518724249, '15_64': 0.6261769925, '65_plus': 0.2219505826 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(76.429, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(51.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(28.1, 2026, {
      note: 'At the age of 51.7, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(15.21, 2021),
    beliefs: by.population.beliefs.of({ other: 0.236, christian: 0.764 }, 2017, {
      at: 'The World Factbook, edition of January 2026, europe/lg, People and Society: Religions',
      note: 'The Factbook lists: Lutheran 36.2%, Roman Catholic 19.5%, Orthodox 19.1%, other Christian 1.6%, other 0.1%, unspecified/none 23.5% (2017 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.LVA,
    netMigration: by.population.netMigration.of(-0.00079, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(963_387, 2025),
    employed: by.work.employed.of(896_914, 2025),
    unemployed: by.work.unemployed.of(0.068999, 2025),
    outForAYear: by.work.outForAYear.of(0.3393, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2246',
      note: note.longTermUnemployedShare9,
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0943, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 25.7%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(1.73, 2026, {
      note: '0.958 months in 2015, the shortest year, and 2.32 in 2022, the longest. Open places in all kinds of business.',
    }),
    takePart: by.work.takePart.of(0.61282, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.2331, 2025),
    selfEmployed: by.work.selfEmployed.of(0.14515, 2025),
    informal: by.work.informal.of(0.08906, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:3074',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.0784, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:3074',
    }),
    averagePay: by.work.averagePay.of(31492.404, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:3074 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.632, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.157, 2026),
    payMedian: by.work.payMedian.of(0.8279, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3074',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02164,
        d2: 0.03659,
        d3: 0.04701,
        d4: 0.05745,
        d5: 0.06825,
        d6: 0.08013,
        d7: 0.09448,
        d8: 0.1159,
        d9: 0.1535,
        d10: 0.3251,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0919, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2246, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.1147, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2246, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.448, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.031, 2025, {
      at: 'lfsa_ewhuis, LV, 2025, employees, all occupations: full-time 40 over all 38.8 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.316, 2022),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.4318, middle: 0.2371, small: 0.3311 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, LV, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(9.103, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.007137 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.020836 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 9,965 primary teachers in 2024 and 8,723 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 1.89, nurses: 1.19 }, 2022),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.LVA, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of({ teachers: 4, lawyers: 4 }, 2026, {
        at: words(
          'Search by profession: ',
          {
            teachers: 'Primary school teacher; Secondary school teacher;',
            lawyers: 'Lawyer/Barrister/Solicitor;',
          },
          ' column Qualification level',
        ),
        note: {
          teachers: 'The shorter of the two ways in. Teachers at universities are not in the list',
          lawyers: '',
        },
      }),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 91_745,
        '2': 190_048,
        '3': 125_971,
        '4': 47_342,
        '5': 137_922,
        '7': 98_277,
        '8': 72_854,
        '96': 132_755,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.LVA,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.81, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(2, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.461, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.4, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of(
      { m1: 0.81, m3: 0.61, m5: 0.4, m7: 0.36, m9: 0 },
      2025,
      {
        at: words(
          'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
          { m1: '1', m3: '3', m5: '5', m7: '7', m9: '9' },
        ),
      },
    ),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Latvia, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.0266, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 20.1 of 755.1 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(6.74, 2025, {
      at: 'lfsa_etgadc, LV, 2025, 15 to 64 years, both sexes; 66% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(0, 2026),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(64.8, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 64.8, women 64.8',
    }),
    pension: by.leavingWork.pension.of(0.387, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.3482, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 34.64% of GDP; over IMF WoRLD revenue G1 2024 (42.64% of GDP): 81.2% of the state income; times the state income of the WEO, 42.86% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.45364053, 2025),
    onWelfare: by.state.onWelfare.of(0.13522, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00433092, 2023),
    onHealth: by.state.onHealth.of(0.0432704115, 2023),
    onPolice: by.state.onPolice.of(0.0140793, 2023),
    onPrisons: by.state.onPrisons.of(0.00223044, 2023),
    balance: measured(
      ofGdp(-0.025),
      from.eurostatEdp.at(
        'Eurostat gov_10dd_edpt1 B9, general government (S13), percent of GDP, 2025',
        2025,
        'Taken from Eurostat because it holds the value notified by the country, where the IMF figure for this year is an estimate (found by the review)',
      ),
    ),
    debt: by.state.debt.imfOutlook.of(0.46887489, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.669082, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.02101, 2025, {
      note: "Interest bill 1.0% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (2.08% in 2024)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(6.3, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Latvia',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.128146, 2025),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.033025, 2025),
    trusted: by.state.trusted.of(0.287, 2023),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    assetsAbroad: by.state.assetsAbroad.of(0.05134, 2025, {
      note: 'End of 2025. loans and deposits 2.1, bonds 0.4, shares 0.1 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.7426, banks: 0.04349, central_bank: 0.1555, funds: 0.02348, others: 0.03493 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, LV, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.06879, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of({ EUR: 1 }, 2025, {
      at: 'gov_10dd_dcur, S13, GD, LV, 2025, currency of issue NAC, FOR, EUR, USD',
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
        other: 0.0000788244,
        consumption: 0.139403,
        income: 0.0709607,
        profit: 0.0195606,
        property: 0.00734702,
        social: 0.109301,
        trade: 0.00154935,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 34.64% of GDP; this kind is ',
          {
            other: '0.0%',
            consumption: '40.0%',
            income: '20.4%',
            profit: '5.6%',
            property: '2.1%',
            social: '31.4%',
            trade: '0.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsLaw),
    incomeTaxTakes: estimatedBy(method.taxStepsLaw),
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 4.9388 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, LVA, 2025, over the average wage 21321',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.105, s2: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, LVA, 2025, over the average wage 21321',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0, s2: 4.9388 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, LVA, 2025, over the average wage 21321',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.2359, s2: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, LVA, 2025, over the average wage 21321',
    }),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Latvia, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03558, 2026, {
      note: 'From December to December: 4.7%',
    }),
    targetSince: by.money.targetSince.of(2014, 2014),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0257, 2026, {
      at: 'MIR.M.LV.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.LV.N.A.L22.A.1.U2, 2026-10',
    }),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.21, 2025, {
      note: 'Of companies’ money 21%, of people’s 21%',
    }),
    capital: by.banks.capital.of(0.0889, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2682, 2020),
    badLoans: by.banks.badLoans.of(0.02472799328, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_915_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty LV',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.004617, households: 0.004094 },
      2026,
      {
        at: {
          companies:
            'BSI.M.LV.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.LV.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.LV.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.LV.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.4595, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest LV, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 32.6% is imported as it is or bought abroad and 13.4% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0176, 2025, {
      note: 'Exports of fuel 3.9% of GDP, imports 5.6%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0012, 2025, {
      note: 'Exports of ores and metals 0.8% of GDP, imports 0.6%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0035, 2025, {
      note: 'Exports of food 10.1% of GDP, imports 9.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0323707, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0348608, 2025),
    sentHome: by.abroad.sentHome.of(0.0292541, 2025),
    sentAway: by.abroad.sentAway.of(0.0136267, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0005014, EUR: 0.941, USD: 0.05854 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.01658, EUR: 0.9216, USD: 0.06186 },
      2023,
      { note: note.importsBilledIn2 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1727, fuel: 0.0586, metals: 0.0135 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1575, fuel: 0.0942, metals: 0.0105 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.449,
        bonds: 0.3221,
        derivatives: 0.001378,
        direct: 0.202,
        loans: 0.5018,
        reserves: 0.1253,
        shares: 0.2965,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.638,
        bonds: 0.3651,
        derivatives: 0.002249,
        direct: 0.6939,
        loans: 0.5632,
        shares: 0.01357,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.0436,
        bonds: 0.005854,
        direct: 0.01942,
        loans: 0.009383,
        reserves: 0.003906,
        shares: 0.005061,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.07016, bonds: 0.009373, direct: 0.04841, loans: 0.01196, shares: 0.0004417 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.000453, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=LV; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.LVA,
  },

  links: {
    sellsTo: table.links.sellsTo.LVA,
    holdsStateBondsOf: table.links.holdsStateBondsOf.LVA,
    holdsBondsOf: table.links.holdsBondsOf.LVA,
    holdsSharesOf: table.links.holdsSharesOf.LVA,
    ownsCompaniesIn: table.links.ownsCompaniesIn.LVA,
    profitsControlledFrom: table.links.profitsControlledFrom.LVA,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(49_328_176_530, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(86_494_416_510, 2025),
    growth: by.economy.growth.of(0.02442622048, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02004, 2031, {
      note: 'Middle of the last three years of the forecast: 2.0, 2.0, 2.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02689, 2031, {
      note: 'Middle of the last three years of the forecast: 3.0, 2.7, 2.6%',
    }),
    inflation: by.economy.inflation.of(0.03745772965, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0297928, 2031, {
      note: 'Yearly projections: 2026 3.6%, 2027 3.9%, 2028 3.3%, 2029 2.6%, 2030 2.3%, 2031 2.2%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.035584 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.039241 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.033128 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.025742 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.023185 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.022 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5793529582, 2025),
    investment: by.economy.investment.worldBank.of(0.2403276408, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2138849434, 2025),
    exports: by.economy.exports.worldBank.of(0.606681487, 2025),
    imports: by.economy.imports.worldBank.of(0.6626202169, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.66504, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(7.8772, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0317, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.164, 2024, {
      note: 'Everything that wears out is 19.2% of GDP, homes 2.8%',
    }),
    homes: by.economy.homes.of(0.9283, 2023),
    wearOfHomes: by.economy.wearOfHomes.of(0.0303, 2024, {
      at: 'Eurostat nama_10_nfa_st (N111N, all industries, CLV15_MNAC) and nama_10_a64_p5 (N111G, P51G, CLV15_MNAC), 13 years to 2024',
    }),
    resourceRents: by.economy.resourceRents.of(0.0117, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.LVA,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.LVA, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.4594,
            construction: 0.1886,
            info_comms: 0.1269,
            real_estate: 0.2287,
            admin_support: 0.1085,
            education: 0.03309,
            arts_sport: 0.228,
            personal_household: 0.6518,
          },
          2025,
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { mining: 0.04041, utilities: 0.03272 },
          2025,
        ),
        by.industries.workForThemselves.eurostatNamaEmp.of({ public_admin: 0.0004613 }, 2025, {
          at: 'Eurostat nama_10_a64_e, THS_PER, EMP_DC, SAL_DC and SELF_DC, NACE O, 2025',
          note: 'Employment and pay both cover public administration alone. The domestic accounts count 65,030 people at work and 65,000 employees in 2025. They report 30 people working for themselves. The labour survey gives 0.26% for O in 2025. It uses a different way of counting workers.',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.LVA,
    salesOfLarge: by.industries.salesOfLarge.of(
      {
        wholesale: 0.1176,
        retail: 0.4708,
        hotels: 0.2352,
        food_service: 0.2466,
        arts_sport: 0.1746,
        personal_household: 0,
      },
      2024,
      {
        at: words(
          'sbs_sc_ovw, LV, NETTUR_MEUR, ',
          {
            wholesale: 'G46,',
            retail: 'G45 G47,',
            hotels: 'I55,',
            food_service: 'I56,',
            arts_sport: 'R90 R91 R92 R93,',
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
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.LVA,
    soldToHouseholds: table.industries.soldToHouseholds.LVA,
    soldToTheState: table.industries.soldToTheState.LVA,
    childCareByState: estimatedBy(method.childCareEurope),
    soldAsInvestment: table.industries.soldAsInvestment.LVA,
    soldAbroad: table.industries.soldAbroad.LVA,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.448, state: 0.321 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.LVA,
    householdsBuy: table.industries.householdsBuy.LVA,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.LVA,
  },

  companies: {
    debt: by.companies.debt.of(0.4893, 2024),
    bankLoans: by.companies.bankLoans.of(0.1664, 2025, {
      at: 'ECB BSI.M.LV.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.2851031098866847,
      2024,
      {
        at: 'Eurostat, LVA, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 19008.7 and bonds 882.7. Local monetary institutions lent 5671.1 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.2630181887649939, 2024, {
      at: 'Eurostat, LVA, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 19008.7 and bonds 882.7. Deduct loans of 14401.2 and bonds of 258.4 held here from the combined total.',
    }),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.8518, 2025, {
      note: 'Each country says for itself what a small or medium-sized company is, some by staff or sales, some by the size of the loan. So countries can’t be held against each other. Counted in another way since 2018',
    }),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0491, 2025, {
      at: 'ECB MIR.M.LV.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.2108, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1705, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0571 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.335 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2717 of GDP) it would be 0.2102.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0194, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.6321, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=LV; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.31, C26 0.80, C28 0.91)',
    }),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0578, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.9958, 2023),
    borrowed: by.companies.borrowed.of(0.284, 2025),
    profitTax: by.companies.profitTax.of(0.2, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0, 2025),
    businessesClose: table.companies.businessesClose.LVA,
    businessesOpen: table.companies.businessesOpen.LVA,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.LVA,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.LVA,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.LVA,
    employersClose: table.companies.employersClose.LVA,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.0483, '5_9': 0.01138, '10_plus': 0.005305, all: 0.03842 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.04122, '5_9': 0.01361, '10_plus': 0.002359, all: 0.009957 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.LVA,
    employersLeftAfter1: table.companies.employersLeftAfter1.LVA,
    employersLeftAfter3: table.companies.employersLeftAfter3.LVA,
    employersLeftAfter5: table.companies.employersLeftAfter5.LVA,
    peoplePerPlace: table.companies.peoplePerPlace.LVA,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.2809, employees: 0.5406, employers: 0.09153, helping: 0.08694 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2246, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.8715, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, LV, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0259,
        d2: 0.0456,
        d3: 0.0571,
        d4: 0.067,
        d5: 0.0768,
        d6: 0.0886,
        d7: 0.1027,
        d8: 0.1217,
        d9: 0.1523,
        d10: 0.2623,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.3397, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.5508 }, 2020),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.12547, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.19364 of GDP, times the share of home loans',
      note: 'Loans for homes are 64.8% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.068171, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.19364 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 64.8% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansGrew: by.households.loansGrew.of(0.11, 2026, {
      at: 'BSI.M.LV.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.437, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.004, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(1.705, 2023, {
      note: note.householdWealth2,
    }),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.0060333,
        business_unlisted: 0.22531,
        deposits: 0.20335,
        equity_listed: 0.013671,
        housing: 0.42492,
        pensions: 0.12671,
      },
      2023,
      {
        note: {
          equity_listed: 'Investment fund shares are counted here although some funds hold bonds',
          housing:
            'Dwellings only: the value of the land under them is not published for this country, so housing is understated',
          rest: '',
        },
      },
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0089, 2024),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.02, q2: 0.022, q3: 0.019, q4: 0.014, q5: 0.011 },
      2020,
    ),
    homes: table.households.homes.LVA,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(5514, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 18.127 international dollars of 2021 a day',
      note: '18.13 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1396, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1922,
        couple_children: 0.423,
        couple: 0.1013,
        parent_alone: 0.1037,
        wider: 0.1799,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:2246, ',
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
          alone: 0.8589,
          couple_children: 0.9132,
          couple: 0.8228,
          parent_alone: 0.9241,
          wider: 0.7694,
        },
        women: {
          alone: 0.8414,
          couple_children: 0.7871,
          couple: 0.8169,
          parent_alone: 0.853,
          wider: 0.7397,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:2246, ',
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
    online: by.households.online.of(0.9443, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.0787,
        own_mortgage: 0.1085,
        own_outright: 0.6984,
        rent_market: 0.06749,
        rent_reduced: 0.04698,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(0, 2023),
    land: estimatedBy(method.homeLandMedian),
    rentYield: estimatedBy(method.homeWorth),
    tax: estimatedBy(method.homeWorth),
    upkeep: estimatedBy(method.homeUpkeep),
    taxOfGdp: by.homes.taxOfGdp.of(0.001021, 2025),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: measured(
      years(21.9),
      from.latvijasBankaStability2026.at(
        'Chapter 4: "In 2025, the average maturity of new housing loans was 21.9 years"',
        2025,
      ),
    ),
    loanToPrice: measured(
      share(0.799),
      from.latvijasBankaStability2026.at(
        'Chapter 4: "In 2025, the average LTV value for new housing loans was 79.9%"',
        2025,
      ),
    ),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.9437, 2026, {
      at: 'RAI.M.LV.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 93.3 to 96.1% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.LVA,
    byIndustry: table.baskets.byIndustry.LVA,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(2.497, 2023),
    thefts: by.crime.thefts.of(788, 2024),
    police: by.crime.police.of(206.1, 2024),
  },
});

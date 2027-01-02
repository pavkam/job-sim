import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, share, words, years } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { euro } from '../money/euro';

export const ireland = countryModel({
  name: 'Ireland',
  code: 'IRL',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(5_475_422, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1809592017, '15_64': 0.6569597548, '65_plus': 0.1620810435 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(83.01, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(47.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.5, 2026, {
      note: 'At the age of 47.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.55, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.081, christian: 0.758, muslim: 0.016, unaffiliated: 0.146 },
      2022,
      {
        at: 'The World Factbook, edition of January 2026, europe/ei, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 69.2% (includes lapsed), Protestant 3.7% (Church of Ireland/England/Anglican/Episcopalian 2.5%, other Protestant 1.2%), Orthodox 2%, other Christian 0.9%, Muslim 1.6%, other 1.4%, agnostic/atheist 0.1%, none 14.5%, unspecified 6.7% (2022 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.IRL,
    netMigration: by.population.netMigration.of(0.00685, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(2_846_837, 2025),
    employed: by.work.employed.of(2_713_036, 2025),
    unemployed: by.work.unemployed.of(0.047, 2025),
    outForAYear: by.work.outForAYear.of(0.24217, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:772',
      note: note.longTermUnemployedShare6,
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.1251, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 33%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(0.629, 2026, {
      at: 'jvs_q_r21, JOBVAC, NACE B-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 47 quarters, 2015 to 2026',
      note: '0.523 months in 2018, the shortest year, and 0.769 in 2026, the longest. Open places in all kinds of business but farms.',
    }),
    takePart: by.work.takePart.of(0.65482, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.2054, 2025),
    selfEmployed: by.work.selfEmployed.of(0.136779, 2025),
    informal: by.work.informal.of(0.03419, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:3073',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.03434, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:3073',
    }),
    averagePay: by.work.averagePay.of(68359.524, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:3073 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.693, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.246, 2026),
    payMedian: by.work.payMedian.of(0.7932, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3073',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01544,
        d2: 0.03316,
        d3: 0.04644,
        d4: 0.05833,
        d5: 0.07056,
        d6: 0.08309,
        d7: 0.1007,
        d8: 0.1262,
        d9: 0.1601,
        d10: 0.306,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.3048, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:772, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.2103, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:772, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: measured(
      months(6),
      from.irlRedundancy.at(
        'Employment permits, redundancy: up to 6 months',
        2026,
        'After that the immigration office decides',
      ),
      method.mustLeave,
    ),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.511, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.118, 2025, {
      at: 'lfsa_ewhuis, IE, 2025, employees, all occupations: full-time 38.8 over all 34.7 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.4, 2025),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.5253, middle: 0.2102, small: 0.2645 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, IE, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(8.115, 2025),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.007586 }, 2023),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 4.24, nurses: 1.16 }, 2024, {
        at: words('OECD DF_REMUN, factor of average annual wage, employees: ', {
          doctors: 'specialists',
          nurses: 'hospital nurses',
        }),
      }),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.IRL, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { elec_trades: 3, teachers: 4, lawyers: 4, primary_teach: 4 },
        2026,
        {
          at: words(
            'Search by profession: ',
            {
              elec_trades: 'Electrician / Senior electrician / Specialised electrician;',
              teachers: 'Primary school teacher; Secondary school teacher;',
              lawyers: 'Lawyer/Barrister/Solicitor;',
              primary_teach: 'Primary school teacher;',
            },
            ' column Qualification level',
          ),
          note: {
            elec_trades:
              'A few countries close only some work of electricians, such as signing off a new installation',
            teachers:
              'The shorter of the two ways in. Teachers at universities are not in the list',
            lawyers: '',
            primary_teach:
              'Teachers of the early years are listed apart. Nine countries let them begin with less',
          },
        },
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 260_549,
        '2': 792_475,
        '3': 326_176,
        '4': 224_354,
        '5': 458_724,
        '7': 228_042,
        '8': 135_982,
        '96': 286_734,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.IRL,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.28, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(60, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(1, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.42, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.28 }, 2025, {
      at: 'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month 1',
      note: note.benefitSteps,
    }),
    notice: by.jobLoss.notice.of({ y1: 0.231, y5: 0.923, y10: 1.385 }, 2019, {
      at: words('Panel 2003-2019, EW2020, Ireland, Notice period for redundancy dismissal, ', {
        y1: '1 year of tenure: 1 week',
        y5: '5 years of tenure: 4 weeks',
        y10: '10 years of tenure: 6 weeks',
      }),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 2.538, y10: 4.846 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Ireland, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 0', y5: '5 years of tenure: 11', y10: '10 years of tenure: 21' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.0734, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 178.2 of 2427.7 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(4.72, 2025, {
      at: 'lfsa_etgadc, IE, 2025, 15 to 64 years, both sexes; 83% of them said how long',
    }),
    shortTimeMonths: estimatedBy(method.shortTime),
    shortTimePay: estimatedBy(method.shortTime),
    shortTimeCompanyPays: by.jobLoss.shortTimeCompanyPays.of(0, 2026, {
      at: '"the employee is entitled to claim Jobseeker\'s Benefit for the days not working"',
    }),
    shortTimeContributions: by.jobLoss.shortTimeContributions.missoc.of(0, 2026, {
      at: '"One fifth of the weekly Jobseeker’s Benefit rate for each day of unemployment"',
    }),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(66, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 66, women 66',
    }),
    pension: by.leavingWork.pension.of(0.243, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.958, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.199527, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 21.75% of GDP; over IMF WoRLD revenue G1 2024 (26.34% of GDP): 82.5% of the state income; times the state income of the WEO, 24.17% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.22264952, 2025),
    onWelfare: by.state.onWelfare.of(0.0784435, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00796082, 2023),
    onHealth: by.state.onHealth.of(0.0503631401, 2023),
    onPolice: by.state.onPolice.of(0.00440295, 2023),
    onPrisons: by.state.onPrisons.of(0.000509301, 2023),
    balance: by.state.balance.imfOutlook.of(0.01906133, 2025),
    debt: by.state.debt.imfOutlook.of(0.34841968, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.459102, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.015513, 2024, {
      note: "Interest paid by the central government, 0.6% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (0.83% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(9.4, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Ireland',
      note: note.debtMaturity,
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0289873, 2025, {
      at: 'OECD DSD_STES@DF_FINMARK IRLT, 2025, percent a year divided by 100',
    }),
    trusted: by.state.trusted.of(0.466, 2023),
    assetsAbroad: by.state.assetsAbroad.of(0.08901, 2025, {
      note: 'End of 2025. loans and deposits 36.5, bonds 18.7, shares 5.4 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.5503, banks: 0.07192, central_bank: 0.2347, funds: 0.01815, others: 0.125 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, IE, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.02794, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of({ EUR: 1 }, 2025, {
      at: 'gov_10dd_dcur, S13, GD, IE, 2025, currency of issue NAC, FOR, EUR, USD',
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
        other: 0.00192376,
        consumption: 0.0505867,
        income: 0.0604631,
        profit: 0.0460676,
        property: 0.00859026,
        social: 0.0309351,
        trade: 0.00096005,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 21.75% of GDP; this kind is ',
          {
            other: '1.0%',
            consumption: '25.4%',
            income: '30.3%',
            profit: '23.1%',
            property: '4.3%',
            social: '15.5%',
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
    workerPaysFrom: estimatedBy(method.taxStepsPaid),
    workerPays: estimatedBy(method.taxStepsPaid),
    companyPaysFrom: estimatedBy(method.taxStepsPaid),
    companyPays: estimatedBy(method.taxStepsPaid),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Ireland, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03415, 2026, {
      note: note.inflationThisYear4,
    }),
    targetSince: by.money.targetSince.of(1999, 1999),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0219, 2026, {
      at: 'MIR.M.IE.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.IE.N.A.L22.A.1.U2, 2026-10',
    }),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.294, 2025, {
      note: 'Of companies’ money 37%, of people’s 25%',
    }),
    capital: by.banks.capital.of(0.0951, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.2547, 2020),
    badLoans: by.banks.badLoans.of(0.0122765501, 2024),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(744_100_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty IE',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.08758, households: 0.0002873 },
      2026,
      {
        at: {
          companies:
            'BSI.M.IE.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.IE.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.IE.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.IE.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(2.45, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.4513, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IE, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 28.6% is imported as it is or bought abroad and 16.5% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0111, 2025, {
      note: 'Exports of fuel 0.1% of GDP, imports 1.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0003, 2025, {
      note: 'Exports of ores and metals 0.2% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0097, 2025, {
      note: 'Exports of food 3.2% of GDP, imports 2.2%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0116518, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0183203, 2025),
    sentHome: by.abroad.sentHome.of(0.00106655, 2025),
    sentAway: by.abroad.sentAway.of(0.00558546, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.1487, EUR: 0.4332, USD: 0.4181 },
      2023,
      { note: note.exportsBilledIn3 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.1815, EUR: 0.4337, USD: 0.3848 },
      2023,
      { note: note.importsBilledIn2 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.022, fuel: 0.001, metals: 0.0016 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0212, fuel: 0.0147, metals: 0.0025 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 17.74,
        bonds: 4.906,
        derivatives: 0.4275,
        direct: 3.042,
        loans: 4.006,
        reserves: 0.01997,
        shares: 5.343,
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
      { all: 18.31, bonds: 1.51, derivatives: 0.3899, direct: 2.726, loans: 3.354, shares: 10.33 },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.513, bonds: 0.1774, direct: 0.1415, loans: 0.1187, reserves: 0, shares: 0.07538 },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.7966, bonds: 0.05241, direct: 0.4327, loans: 0.08069, shares: 0.2308 },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.056561, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=IE; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.IRL,
  },

  links: {
    sellsTo: table.links.sellsTo.IRL,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 341_000_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Ireland, 2025-12: 341040 million dollars',
      note: 'US Treasury securities held in Ireland, by households, companies, banks, funds and the central bank, end of 2025. Counted for all countries by where they are kept, not by who owns them. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries.',
    }),
    holdsBondsOf: table.links.holdsBondsOf.IRL,
    holdsSharesOf: table.links.holdsSharesOf.IRL,
    ownsCompaniesIn: table.links.ownsCompaniesIn.IRL,
    profitsControlledFrom: table.links.profitsControlledFrom.IRL,
    banksLendTo: table.links.banksLendTo.IRL,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(680_748_080_800, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(802_301_425_900, 2025),
    growth: by.economy.growth.of(0.07970457841, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02292, 2031, {
      note: 'Middle of the last three years of the forecast: 2.4, 2.3, 2.3%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0188, 2031, {
      note: 'Middle of the last three years of the forecast: 1.9, 2.0, 1.7%',
    }),
    inflation: by.economy.inflation.of(0.02210447885, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0236627, 2031, {
      note: 'Yearly projections: 2026 3.4%, 2027 2.8%, 2028 1.9%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.034148 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.028457 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.018883 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.01989 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.020346 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.020346 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.256317456, 2025),
    investment: by.economy.investment.worldBank.of(0.2411208588, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.121583738, 2025),
    exports: by.economy.exports.worldBank.of(1.468614881, 2025),
    imports: by.economy.imports.worldBank.of(1.093451952, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.29228, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.4198, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0747, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.23, 2024, {
      note: 'Everything that wears out is 24.7% of GDP, homes 1.7%',
    }),
    homes: by.economy.homes.of(0.8424, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.0201, 2024),
    resourceRents: by.economy.resourceRents.of(0.001, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.152, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        { agri: 0.01057, construction: 0.025001, info_comms: 0.19414, real_estate: 0.052582 },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
            { agri: 'A', construction: 'F', info_comms: 'J', real_estate: 'L' },
            ' over B.1*g, 2025',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts, method.foodFactories),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.IRL, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.719,
            construction: 0.2994,
            info_comms: 0.1007,
            admin_support: 0.1413,
            education: 0.04085,
            arts_sport: 0.2535,
            personal_household: 0.3335,
          },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                agri: 'A,',
                construction: 'F,',
                info_comms: 'J,',
                admin_support: 'N,',
                education: 'P,',
                arts_sport: 'R,',
                personal_household: 'S,',
              },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { mining: 0.02863 },
          2024,
          {
            at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { utilities: 0.05052, real_estate: 0.3225 },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { utilities: 'D E,', real_estate: 'L,' },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.eurostatNamaEmp.of({ public_admin: 0.0112 }, 2025, {
          at: 'Eurostat nama_10_a64_e, THS_PER, EMP_DC, SAL_DC and SELF_DC, NACE O, 2025',
          note: 'Employment and pay both cover public administration alone. The domestic accounts count 148,160 people at work and 146,500 employees in 2025. They report 1,660 people working for themselves. The labour survey gives 1.12% for O in 2025. It uses a different way of counting workers.',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.IRL,
    salesOfLarge: table.industries.salesOfLarge.IRL,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.IRL,
    soldToHouseholds: table.industries.soldToHouseholds.IRL,
    soldToTheState: table.industries.soldToTheState.IRL,
    soldAsInvestment: table.industries.soldAsInvestment.IRL,
    soldAbroad: table.industries.soldAbroad.IRL,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.337, state: 0.127 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.IRL,
    householdsBuy: table.industries.householdsBuy.IRL,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.IRL,
  },

  companies: {
    debt: by.companies.debt.of(1.2004, 2024),
    bankLoans: by.companies.bankLoans.of(0.095, 2025, {
      at: 'ECB BSI.M.IE.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.4484, 2025),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.048, 2025, {
      at: 'ECB MIR.M.IE.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.239, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.6889, 2022, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 0.4875 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.7077 of GDP)',
      note: 'A financial centre: much of this income only passes through holding companies on its way to owners elsewhere, so it is larger than the profit of the firms that work there. All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.5967 of GDP) it would be 0.817.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.1343, 2022, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, over World Bank NY.GDP.MKTP.CD of the same years',
    }),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.7165, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=IE; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.67, C26 0.71, C28 0.95)',
    }),
    marketValue: by.companies.marketValue.of(0.278485, 2018, { note: note.stockMarketCapShareGdp }),
    pricePerProfit: by.companies.pricePerProfit.of(23.1, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 61 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0501, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.6858, 2023),
    borrowed: by.companies.borrowed.of(0.226, 2025),
    profitTax: by.companies.profitTax.of(0.125, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.13206, 2025),
    businessesClose: table.companies.businessesClose.IRL,
    businessesOpen: table.companies.businessesOpen.IRL,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.IRL,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.IRL,
    employersClose: table.companies.employersClose.IRL,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.1048, '5_9': 0.02744, '10_plus': 0.01159, all: 0.08376 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.09361, '5_9': 0.02734, '10_plus': 0.004464, all: 0.01821 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.IRL,
    employersLeftAfter1: table.companies.employersLeftAfter1.IRL,
    employersLeftAfter3: table.companies.employersLeftAfter3.IRL,
    peoplePerPlace: table.companies.peoplePerPlace.IRL,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.5175, employees: 0.281, employers: 0.1052, helping: 0.09633 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:772, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.8635, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, IE, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0372,
        d2: 0.0545,
        d3: 0.0637,
        d4: 0.0707,
        d5: 0.0799,
        d6: 0.0907,
        d7: 0.1019,
        d8: 0.1183,
        d9: 0.1424,
        d10: 0.2406,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.2897, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.49765 }, 2020),
      estimatedBy(method.wealthDeciles),
    ),
    spend: by.households.spend.oecdDna.of(
      {
        d1: 0.05134,
        d2: 0.07522,
        d3: 0.07675,
        d4: 0.08518,
        d5: 0.0977,
        d6: 0.1109,
        d7: 0.11004,
        d8: 0.12775,
        d9: 0.09857,
        d10: 0.16655,
      },
      2022,
    ),
    save: by.households.save.of(
      {
        d1: -0.2648,
        d2: -0.2648,
        d3: -0.0555,
        d4: -0.0555,
        d5: -0.013,
        d6: -0.013,
        d7: 0.1056,
        d8: 0.1056,
        d9: 0.3928,
        d10: 0.3928,
      },
      2022,
    ),
    payTaxes: by.households.payTaxes.of(
      {
        d1: 0.019985,
        d2: 0.02928,
        d3: 0.034887,
        d4: 0.03872,
        d5: 0.070094,
        d6: 0.079568,
        d7: 0.12497,
        d8: 0.14508,
        d9: 0.17007,
        d10: 0.28735,
      },
      2022,
    ),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.24666, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.29626 of GDP, times the share of home loans',
      note: 'Loans for homes are 83.3% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    otherDebt: by.households.otherDebt.of(0.049596, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.29626 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 83.3% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansSetAnew: estimatedBy(method.loansSetAnew),
    loansGrew: by.households.loansGrew.of(0.0521, 2026, {
      at: 'BSI.M.IE.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.306, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.014, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: estimatedBy(method.wealthLargeHomes),
    holds: estimatedBy(method.wealthLargeHomes),
    rent: by.households.rent.oecdRentsPaid.of(0.0514, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.183, q2: 0.071, q3: 0.067, q4: 0.035, q5: 0.02 },
      2020,
    ),
    homes: table.households.homes.IRL,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(6, 2023, {
      note: 'In the words of the OECD: "6 months".',
    }),
    povertyLine: by.households.povertyLine.of(13_680, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 28.77 international dollars of 2021 a day',
      note: '28.77 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.0844, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1321,
        couple_children: 0.5288,
        couple: 0.1796,
        parent_alone: 0.0958,
        wider: 0.06374,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:772, ',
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
          alone: 0.8318,
          couple_children: 0.9305,
          couple: 0.9315,
          parent_alone: 0.8776,
          wider: 0.825,
        },
        women: {
          alone: 0.8213,
          couple_children: 0.7995,
          couple: 0.8803,
          parent_alone: 0.7043,
          wider: 0.7028,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:772, ',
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
    online: by.households.online.of(0.9719, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.01842,
        own_mortgage: 0.2872,
        own_outright: 0.3946,
        rent_market: 0.1345,
        rent_reduced: 0.1653,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "Rent increases cannot exceed general inflation rate in Rent Pressure Zones (RPZ), or are capped at 2% per annum pro rata in RPZs with higher inflation. Outside the scope of RPZ, until 2025 rent reviews cannot happen more frequently than bi-annually."',
    }),
    land: estimatedBy(method.homeLandMedian),
    rentYield: estimatedBy(method.homeWorth),
    tax: estimatedBy(method.homeTaxSplit),
    upkeep: estimatedBy(method.homeUpkeep),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
    sold: by.homes.sold.of(0.02396, 2025, {
      at: 'prc_hpi_hsna, all homes, number, 2025 (50507), over cens_21dwop_r3, conventional dwellings, 2021 (2108065)',
    }),
    loanYears: measured(
      years(28.2),
      from.centralBankIrelandLoans.at(
        'New Mortgage Lending Statistics 2025, Average Loan Term: first buyers 30 (30472 loans), buying again 24 (13026 loans)',
        2025,
        'Loans for homes to let are not in it.',
      ),
      method.homeLoanGroups,
    ),
    loanToPrice: measured(
      share(0.7558),
      from.centralBankIrelandLoans.at(
        'New Mortgage Lending Statistics 2025, Average Loan-to-Value: first buyers 79.8 (30472 loans), buying again 65.71 (13026 loans)',
        2025,
        'Loans for homes to let are not in it.',
      ),
      method.homeLoanGroups,
    ),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.09481, 2026, {
      at: 'RAI.M.IE.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 5.6 to 17.9% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.IRL,
    byIndustry: table.baskets.byIndustry.IRL,
    incomeFrom: table.baskets.incomeFrom.IRL,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.654, 2023),
    thefts: by.crime.thefts.of(1537.9, 2024),
    police: by.crime.police.of(331.3, 2024),
  },
});

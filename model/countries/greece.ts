import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { euro } from '../money/euro';

export const greece = countryModel({
  name: 'Greece',
  code: 'GRC',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(10_369_461, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1285145874, '15_64': 0.6274868271, '65_plus': 0.2439985855 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(81.839, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(53.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(30.6, 2026, {
      note: 'At the age of 53.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.68, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.04, christian: 0.855, muslim: 0.02, unaffiliated: 0.095 },
      2015,
      {
        at: 'The World Factbook, edition of January 2026, europe/gr, People and Society: Religions',
        note: 'The Factbook lists: Greek Orthodox 81-90%, Muslim 2%, other 3%, none 4-15%, unspecified 1% (2015 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.GRC,
    netMigration: by.population.netMigration.of(-0.00433, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(4_543_026, 2025),
    employed: by.work.employed.of(4_141_513, 2025),
    unemployed: by.work.unemployed.of(0.08838, 2025),
    outForAYear: by.work.outForAYear.of(0.569752, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:317',
      note: note.longTermUnemployedShare5,
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0436, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 12.5%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(0.745, 2026, {
      at: 'jvs_q_r21, JOBVAC, NACE B-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 47 quarters, 2015 to 2026',
      note: '0.278 months in 2020, the shortest year, and 1.82 in 2026, the longest. Open places in all kinds of business but farms.',
    }),
    takePart: by.work.takePart.of(0.5245, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.222439, 2020, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:317',
    }),
    selfEmployed: by.work.selfEmployed.of(0.27844, 2025),
    informal: by.work.informal.of(0.04199, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:319',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.03558, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:319',
    }),
    averagePay: by.work.averagePay.of(26220.576, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:319 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.582, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.195, 2026),
    payMedian: by.work.payMedian.of(0.8995, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:319',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadFill),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.03537,
        d2: 0.05698,
        d3: 0.06761,
        d4: 0.07524,
        d5: 0.08349,
        d6: 0.09212,
        d7: 0.1027,
        d8: 0.1157,
        d9: 0.1395,
        d10: 0.2312,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsPermits),
    withoutCitizenship: estimatedBy(method.migrantsPermits),
    bornAbroadByGroup: estimatedBy(method.migrantsPermits),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsPermits),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.501, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.023, 2025, {
      at: 'lfsa_ewhuis, EL, 2025, employees, all occupations: full-time 40 over all 39.1 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.247, 2024),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.3101, middle: 0.2492, small: 0.4407 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, EL, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(10.801, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.016564 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.022347 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 77,598 primary teachers in 2024 and 14,951 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.55, nurses: 1.33 }, 2024, {
        at: words('OECD DF_REMUN, factor of average annual wage, employees: ', {
          doctors: 'specialists',
          nurses: 'hospital nurses',
        }),
      }),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.GRC, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { elec_trades: 0, teachers: 3, lawyers: 3, primary_teach: 4 },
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
        '1': 125_413,
        '2': 948_846,
        '3': 290_817,
        '4': 477_853,
        '5': 957_965,
        '7': 403_837,
        '8': 294_261,
        '96': 642_523,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.GRC,
    byIsic: table.jobs.byIsic.GRC,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.35, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(12, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.223, 2023, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.18, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.35, m13: 0.12, m25: 0 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m13: '13', m25: '25' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Greece, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 2, y5: 3, y10: 6 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Greece, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 8.67',
          y5: '5 years of tenure: 13',
          y10: '10 years of tenure: 26',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.0957, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 299.4 of 3126.9 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(6.41, 2025, {
      at: 'lfsa_etgadc, EL, 2025, 15 to 64 years, both sexes; 100% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(3, 2026, {
      at: '"can temporarily lay-off employees for a total period of three months per year"',
    }),
    shortTimePay: estimatedBy(method.shortTime),
    shortTimeCompanyPays: by.jobLoss.shortTimeCompanyPays.of(0.5, 2026, {
      at: '"receives from the employer half the amount of the average salary of the two last months"',
    }),
    shortTimeContributions: by.jobLoss.shortTimeContributions.missoc.of(0, 2026),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(62, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 62, women 62',
    }),
    pension: by.leavingWork.pension.of(0.796, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.992, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2019),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.406544, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 40.05% of GDP; over IMF WoRLD revenue G1 2024 (49.25% of GDP): 81.3% of the state income; times the state income of the WEO, 50.00% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.48267853, 2025),
    onWelfare: by.state.onWelfare.of(0.176859, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00682195, 2024),
    onHealth: by.state.onHealth.of(0.0424943686, 2023),
    onPolice: by.state.onPolice.of(0.0116797, 2024),
    onPrisons: by.state.onPrisons.of(0.000751892, 2024),
    balance: by.state.balance.imfOutlook.of(0.01727375, 2025),
    debt: by.state.debt.eurostatEdp.of(1.454, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.eurostatGov10ddGgd.of(0.707815, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.022796, 2024, {
      note: "Interest paid by the central government, 3.5% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (2.15% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.03375, 2025),
    trusted: by.state.trusted.of(0.317, 2023),
    assetsAbroad: by.state.assetsAbroad.of(0.01047, 2025, {
      note: 'End of 2025. loans and deposits 0.2, bonds 2.2, shares 0.5 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.7078, banks: 0.09427, central_bank: 0.1001, funds: 0.01004, others: 0.08774 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, EL, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.04786, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of(
      { other: 0.00185, EUR: 0.99814, USD: 0.00001 },
      2025,
      { at: 'gov_10dd_dcur, S13, GD, EL, 2025, currency of issue NAC, FOR, EUR, USD' },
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
        other: 0.00460554,
        consumption: 0.157746,
        income: 0.0681826,
        profit: 0.0304935,
        property: 0.0256435,
        social: 0.118303,
        trade: 0.00156949,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 40.05% of GDP; this kind is ',
          {
            other: '1.1%',
            consumption: '38.8%',
            income: '16.8%',
            profit: '7.5%',
            property: '6.3%',
            social: '29.1%',
            trade: '0.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 1.07 billion EUR in 2024 for the whole state, published by the OECD under heading 1300. That is 1.13% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsLaw),
    incomeTaxTakes: estimatedBy(method.taxStepsLaw),
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 3.421 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, GRC, 2025, over the average wage 26563',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.1337, s2: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, GRC, 2025, over the average wage 26563',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0, s2: 3.421 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, GRC, 2025, over the average wage 26563',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.2179, s2: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, GRC, 2025, over the average wage 26563',
    }),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Greece, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.0418, 2026, {
      note: note.inflationThisYear8,
    }),
    targetSince: by.money.targetSince.of(2001, 2001),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.306, 2025, {
      note: 'Of companies’ money 32%, of people’s 30%',
    }),
    capital: by.banks.capital.of(0.0761, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1666, 2020),
    badLoans: by.banks.badLoans.of(0.02950955433, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(38_550_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty GR',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.007074, households: 0.02726 },
      2026,
      {
        at: {
          companies:
            'BSI.M.GR.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.GR.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.GR.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.GR.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.7662, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.3235, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest EL, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 20.6% is imported as it is or bought abroad and 11.8% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0159, 2025, {
      note: 'Exports of fuel 5.2% of GDP, imports 6.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0036, 2025, {
      note: 'Exports of ores and metals 1.9% of GDP, imports 1.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0023, 2025, {
      note: 'Exports of food 4.7% of GDP, imports 4.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0970491, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0134897, 2025),
    sentHome: by.abroad.sentHome.of(0.00207721, 2025),
    sentAway: by.abroad.sentAway.of(0.012289, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.01598, EUR: 0.7527, USD: 0.2313 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.005663, EUR: 0.6588, USD: 0.3356 },
      2023,
      { note: note.importsBilledIn2 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.11, fuel: 0.149, metals: 0.0427 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1004, fuel: 0.1863, metals: 0.0308 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.612,
        bonds: 0.8326,
        derivatives: 0.03264,
        direct: 0.1365,
        loans: 0.4003,
        reserves: 0.08499,
        shares: 0.1248,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 3.06,
        bonds: 0.1931,
        derivatives: 0.00421,
        direct: 0.411,
        loans: 2.236,
        shares: 0.2158,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.03279,
        bonds: 0.0122,
        direct: 0.01178,
        loans: 0.007112,
        reserves: 0.0002142,
        shares: 0.00148,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.05679, bonds: 0.003343, direct: 0.01803, loans: 0.03054, shares: 0.004876 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.000344, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=EL; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.GRC,
  },

  links: {
    sellsTo: table.links.sellsTo.GRC,
    holdsBondsOf: table.links.holdsBondsOf.GRC,
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 857_800_000 }, 2025, {
        at: 'Sum of 71 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of GRC, 71 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        {
          BEL: 2_016_000_000,
          CHE: 761_400_000,
          CYP: 826_000_000,
          DEU: 681_500_000,
          FRA: 1_106_000_000,
          GBR: 2_764_000_000,
          IRL: 4_665_000_000,
          LUX: 17_620_000_000,
          NLD: 923_600_000,
          USA: 2_777_000_000,
        },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            BEL: 'BEL held by residents of GRC as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of BEL only pass the money on to other countries.',
            CHE: 'CHE held by residents of GRC as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CHE only pass the money on to other countries.',
            CYP: 'CYP held by residents of GRC as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CYP only pass the money on to other countries.',
            DEU: 'DEU held by residents of GRC as portfolio (stakes under 10%), end of 2025.',
            FRA: 'FRA held by residents of GRC as portfolio (stakes under 10%), end of 2025.',
            GBR: 'GBR held by residents of GRC as portfolio (stakes under 10%), end of 2025.',
            IRL: 'IRL held by residents of GRC as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of IRL only pass the money on to other countries.',
            LUX: 'LUX held by residents of GRC as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            NLD: 'NLD held by residents of GRC as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of NLD only pass the money on to other countries.',
            USA: 'USA held by residents of GRC as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: table.links.ownsCompaniesIn.GRC,
    profitsControlledFrom: table.links.profitsControlledFrom.GRC,
    banksLendTo: joined(
      by.links.banksLendTo.bisLbs.of({ other: 16_820_000_000 }, 2025, {
        at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting GR, all countries (5J) less the pairs shown',
        note: 'All pairs come to 43.2 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 112.3 billion dollars in the record by kind (2025).',
      }),
      by.links.banksLendTo.bisLbsMeasured.of(
        {
          BGR: 990_900_000,
          CYP: 3_062_000_000,
          DEU: 7_627_000_000,
          FRA: 2_195_000_000,
          GBR: 2_403_000_000,
          IRL: 3_313_000_000,
          ITA: 620_800_000,
          LUX: 5_643_000_000,
          ROU: 545_700_000,
        },
        2025,
        {
          at: words(
            'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all currencies, reporting GR, counterparty ',
            {
              BGR: 'BG,',
              CYP: 'CY,',
              DEU: 'DE,',
              FRA: 'FR,',
              GBR: 'GB,',
              IRL: 'IE,',
              ITA: 'IT,',
              LUX: 'LU,',
              ROU: 'RO,',
            },
            ' all sectors, cross-border',
          ),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(280_635_521_300, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(471_373_929_500, 2025),
    growth: by.economy.growth.of(0.02073068825, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01624, 2031, {
      note: 'Middle of the last three years of the forecast: 1.6, 1.6, 1.6%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02126, 2031, {
      note: 'Middle of the last three years of the forecast: 2.1, 2.1, 2.1%',
    }),
    inflation: by.economy.inflation.of(0.02481626944, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0271563, 2031, {
      note: 'Yearly projections: 2026 4.2%, 2027 3.6%, 2028 2.2%, 2029 2.1%, 2030 2.1%, 2031 2.1%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.0418 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.035709 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.022387 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.021246 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.021 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.021 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6904859873, 2025),
    investment: by.economy.investment.worldBank.of(0.1688120281, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1823587788, 2025),
    exports: by.economy.exports.worldBank.of(0.394617693, 2025),
    imports: by.economy.imports.worldBank.of(0.4398985358, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.51299, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(7.4925, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0317, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.0961, 2024, {
      note: 'Everything that wears out is 13.4% of GDP, homes 3.8%',
    }),
    homes: by.economy.homes.of(1.1974, 2023),
    wearOfHomes: by.economy.wearOfHomes.of(0.0318, 2024, {
      at: 'Eurostat nama_10_nfa_st (N111N, all industries, CLV15_MNAC) and nama_10_a64_p5 (N111G, P51G, CLV15_MNAC), 13 years to 2024',
    }),
    resourceRents: by.economy.resourceRents.of(0.0009, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.506, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.GRC,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.GRC, estimatedBy(method.kindPayGroup)),
    workForThemselves: table.industries.workForThemselves.GRC,
    peopleInLarge: table.industries.peopleInLarge.GRC,
    salesOfLarge: table.industries.salesOfLarge.GRC,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.GRC,
    soldToHouseholds: table.industries.soldToHouseholds.GRC,
    soldToTheState: table.industries.soldToTheState.GRC,
    soldAsInvestment: table.industries.soldAsInvestment.GRC,
    soldAbroad: table.industries.soldAbroad.GRC,
    groups: estimatedBy(method.groupBySector),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.336, state: 0.301 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.GRC,
    householdsBuy: table.industries.householdsBuy.GRC,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.GRC,
  },

  companies: {
    debt: by.companies.debt.of(0.5572, 2024),
    bankLoans: by.companies.bankLoans.of(0.3278, 2025, {
      at: 'ECB BSI.M.GR.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.5386508784672924,
      2024,
      {
        at: 'Eurostat, GRC, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 129854.9 and bonds 6854.8. Local monetary institutions lent 73638.8 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.31259596063776013, 2024, {
      at: 'Eurostat, GRC, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 129854.9 and bonds 6854.8. Deduct loans of 88725 and bonds of 5249.8 held here from the combined total.',
    }),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.4389, 2021),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0417, 2025, {
      at: 'ECB MIR.M.GR.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.2307, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0327, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0159 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.487 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.1671 of GDP) it would be 0.0952.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0099, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.5405, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=EL; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.25, C26 0.75, C28 0.77)',
    }),
    marketValue: by.companies.marketValue.of(0.459587, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(12.93, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 140 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0708, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.2109, 2023),
    borrowed: by.companies.borrowed.of(0.363, 2025),
    profitTax: by.companies.profitTax.of(0.22, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.2007, 2025),
    businessesClose: table.companies.businessesClose.GRC,
    businessesOpen: table.companies.businessesOpen.GRC,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.GRC,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.GRC,
    employersClose: table.companies.employersClose.GRC,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.02134, '5_9': 0.01088, '10_plus': 0.005229, all: 0.01781 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.01911, '5_9': 0.01089, '10_plus': 0.002773, all: 0.007679 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.GRC,
    employersLeftAfter1: table.companies.employersLeftAfter1.GRC,
    employersLeftAfter3: table.companies.employersLeftAfter3.GRC,
    peoplePerPlace: table.companies.peoplePerPlace.GRC,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.682, employees: 0.1279, employers: 0.07919, helping: 0.111 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:317, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.9471, 2020, {
      at: 'ef_m_farmleg, standard output in euro, legal form, EL, 2020',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0268,
        d2: 0.0448,
        d3: 0.0574,
        d4: 0.0686,
        d5: 0.079,
        d6: 0.0904,
        d7: 0.1037,
        d8: 0.1214,
        d9: 0.148,
        d10: 0.2598,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.3344, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.41282 }, 2021),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.21642, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.38833 of GDP, times the share of home loans',
      note: 'Loans for homes are 55.7% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.17191, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.38833 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 55.7% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansSetAnew: estimatedBy(method.loansSetAnew),
    loansGrew: by.households.loansGrew.of(0.0262, 2026, {
      at: 'BSI.M.GR.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.505, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.074, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(2.626, 2023, {
      note: note.householdWealth2,
    }),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.015168,
        business_unlisted: 0.15922,
        deposits: 0.29791,
        equity_listed: 0.046996,
        housing: 0.45328,
        pensions: 0.027425,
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
    rent: by.households.rent.oecdRentsPaid.of(0.0444, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.087, q2: 0.051, q3: 0.034, q4: 0.029, q5: 0.013 },
      2020,
    ),
    homes: table.households.homes.GRC,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(36, 2023, { note: note.rentContractMonths2 }),
    povertyLine: by.households.povertyLine.of(4895, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 16.38 international dollars of 2021 a day',
      note: '16.38 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1573, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.08005,
        couple_children: 0.6268,
        couple: 0.1358,
        parent_alone: 0.02545,
        wider: 0.1319,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:317, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2025',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8788,
          couple_children: 0.9448,
          couple: 0.9453,
          parent_alone: 0.9464,
          wider: 0.8122,
        },
        women: {
          alone: 0.801,
          couple_children: 0.6805,
          couple: 0.7521,
          parent_alone: 0.7574,
          wider: 0.6566,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:317, ',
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
          ' 2025',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.8915, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.07277,
        own_mortgage: 0.06433,
        own_outright: 0.6174,
        rent_market: 0.2356,
        rent_reduced: 0.009891,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(0, 2023),
    land: estimatedBy(method.homeLandMedian),
    rentYield: estimatedBy(method.homeWorth),
    tax: estimatedBy(method.homeTaxSplit),
    upkeep: estimatedBy(method.homeUpkeep),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: estimatedBy(method.homeLendingMedian),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.2674, 2026, {
      at: 'RAI.M.GR.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of 11 of the last twelve months, the others are withheld, from 16.0 to 38.1% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.GRC,
    byIndustry: table.baskets.byIndustry.GRC,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.84, 2023),
    thefts: by.crime.thefts.of(755.2, 2024),
    police: by.crime.police.of(559.2, 2024),
  },
});

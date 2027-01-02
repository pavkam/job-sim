import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { euro } from '../money/euro';

export const luxembourg = countryModel({
  name: 'Luxembourg',
  code: 'LUX',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(686_466, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1574589594, '15_64': 0.6844170836, '65_plus': 0.158123957 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(83.195, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(47.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.8, 2026, {
      note: 'At the age of 47.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.22, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.004, christian: 0.706, muslim: 0.023, unaffiliated: 0.267 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, europe/lu, People and Society: Religions',
        note: 'The Factbook lists: Christian (predominantly Roman Catholic) 70.6%, Muslim 2.3%, other (includes Buddhist, folk religions, Hindu, Jewish) 0.4%, unaffiliated 26.7% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.LUX,
    netMigration: by.population.netMigration.of(0.0152, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(349_376, 2025),
    employed: by.work.employed.of(326_666, 2025, {
      note: 'Aged 15 and over. ILO modelled estimate. It counts the people who live in Luxembourg: Eurostat counts 522 thousand jobs in the country in 2025, also of those who live across the border, so numbers of people are on the low side, while its shares by kind of business count every job.',
    }),
    unemployed: by.work.unemployed.of(0.065002, 2025),
    outForAYear: by.work.outForAYear.of(0.306092, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / (DUR_AGGREGATE_TOTAL - DUR_AGGREGATE_X); survey BA:2261',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0837, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 23.1%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(1.98, 2026, {
      at: 'jvs_q_r21, JOBVAC, NACE A-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 46 quarters, 2015 to 2026',
      note: '1.41 months in 2015, the shortest year, and 2.82 in 2022, the longest. Open places in all kinds of business. They come from the list of the employment office, where a filled place may stay, so this may be too long.',
    }),
    takePart: by.work.takePart.of(0.6094, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.1569, 2025),
    selfEmployed: by.work.selfEmployed.of(0.103173, 2025),
    informal: by.work.informal.of(0.04435, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:6341',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.04408, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:6341',
    }),
    averagePay: by.work.averagePay.of(109795.896, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:6341 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.735, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.348, 2026),
    payMedian: by.work.payMedian.of(0.8193, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:6341',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.0227,
        d2: 0.04072,
        d3: 0.05065,
        d4: 0.06308,
        d5: 0.0767,
        d6: 0.09146,
        d7: 0.1085,
        d8: 0.1294,
        d9: 0.1604,
        d10: 0.2565,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.6042, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2261, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.5388, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2261, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.564, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.071, 2025, {
      at: 'lfsa_ewhuis, LU, 2025, employees, all occupations: full-time 40.5 over all 37.8 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.573, 2022),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.6189, middle: 0.2179, small: 0.1631 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, LU, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(10.066, 2025),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.021346 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 5,266 primary teachers in 2024 and 1,707 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: withRest(
      joined(
        by.jobs.pay.of({ doctors: 4.74 }, 2015, {
          at: 'OECD DF_REMUN, factor of average annual wage, employees: mean of general practitioners and specialists',
          note: note.payByOccupation2,
        }),
        by.jobs.pay.of({ nurses: 1.38 }, 2024, {
          at: 'OECD DF_REMUN, factor of average annual wage, employees: hospital nurses',
          note: note.payByOccupation3,
        }),
      ),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.LUX, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { elec_trades: 0, teachers: 3, lawyers: 4, primary_teach: 3 },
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
        '1': 15_979,
        '2': 159_454,
        '3': 50_478,
        '4': 18_662,
        '5': 29_696,
        '7': 11_133,
        '8': 11_846,
        '96': 29_417,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.LUX,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.86, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(12, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.574, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.5, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.86, m13: 0 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m13: '13' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 2, y5: 4, y10: 6 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Luxembourg, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 8.67',
          y5: '5 years of tenure: 17.33',
          y10: '10 years of tenure: 26',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 1, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Luxembourg, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 0',
          y5: '5 years of tenure: 4.33',
          y10: '10 years of tenure: 8.67',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.0919, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 26.9 of 292.7 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(11, 2025, {
      at: 'lfsa_etgadc, LU, 2025, 15 to 64 years, both sexes; 82% of them said how long',
    }),
    shortTimeMonths: estimatedBy(method.shortTime),
    shortTimePay: by.jobLoss.shortTimePay.of(0.8, 2026, {
      at: '"Salary compensatory allowance set at 80% of the gross hourly earnings"',
    }),
    shortTimeCompanyPays: by.jobLoss.shortTimeCompanyPays.of(0, 2026, {
      at: '"The compensation is paid by the Employment Fund."',
    }),
    shortTimeContributions: by.jobLoss.shortTimeContributions.missoc.of(0, 2026, {
      at: '"The compensation is paid by the Employment Fund."',
    }),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(62, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 62, women 62',
    }),
    pension: by.leavingWork.pension.of(0.756, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.405838, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 41.26% of GDP; over IMF WoRLD revenue G1 2024 (47.89% of GDP): 86.2% of the state income; times the state income of the WEO, 47.11% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.49068995, 2025),
    onWelfare: by.state.onWelfare.of(0.199185, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.0111991, 2024),
    onHealth: by.state.onHealth.of(0.0512085199, 2024),
    onPolice: by.state.onPolice.of(0.00599035, 2024),
    onPrisons: by.state.onPrisons.of(0.00176421, 2024),
    balance: by.state.balance.imfOutlook.of(-0.01961428, 2025),
    debt: by.state.debt.imfOutlook.of(0.26468614, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.eurostatGov10ddGgd.of(0.596516, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.010765, 2024),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7.3, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Luxembourg',
      note: note.debtMaturity,
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0291675, 2025),
    trusted: by.state.trusted.of(0.556, 2023),
    assetsAbroad: by.state.assetsAbroad.of(0.3628, 2025, {
      note: 'End of 2025. loans and deposits 1.9, bonds 15.6, shares 19.2 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.04935, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of({ EUR: 1 }, 2025, {
      at: 'gov_10dd_dcur, S13, GD, LU, 2025, currency of issue NAC, FOR, EUR, USD',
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
        other: 0.000392616,
        consumption: 0.0927883,
        income: 0.111041,
        profit: 0.0635715,
        property: 0.032214,
        social: 0.105615,
        trade: 0.000215698,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 41.26% of GDP; this kind is ',
          {
            consumption: '22.9%',
            income: '27.4%',
            profit: '15.7%',
            property: '7.9%',
            social: '26.0%',
            rest: '0.1%',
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
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 0.1034, s3: 2.067 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, LUX, 2025, over the average wage 77844',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.1105, s2: 0.1245, s3: 0.014 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, LUX, 2025, over the average wage 77844',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0, s2: 2.067 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, LUX, 2025, over the average wage 77844',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.1365, s2: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, LUX, 2025, over the average wage 77844',
    }),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Luxembourg, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03012, 2026, {
      note: 'From December to December: 1.4%',
    }),
    targetSince: by.money.targetSince.of(1999, 1999),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0221, 2026, {
      at: 'MIR.M.LU.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.LU.N.A.L22.A.1.U2, 2026-10',
    }),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.285, 2025, {
      note: 'Of companies’ money 21%, of people’s 33%',
    }),
    capital: by.banks.capital.of(0.0925, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2432, 2020),
    badLoans: by.banks.badLoans.of(0.02233323526, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(900_100_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty LU',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.1306, households: 0.003985 },
      2026,
      {
        at: {
          companies:
            'BSI.M.LU.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.LU.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.LU.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.LU.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(11.05, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.6426, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest LU, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 47.9% is imported as it is or bought abroad and 16.4% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0158, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 1.6%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0061, 2025, {
      note: 'Exports of ores and metals 0.8% of GDP, imports 1.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.019, 2025, {
      note: 'Exports of food 2.3% of GDP, imports 4.2%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0707443, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0530711, 2025),
    sentHome: by.abroad.sentHome.of(0.0270194, 2025),
    sentAway: by.abroad.sentAway.of(0.192038, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.01057, EUR: 0.9387, USD: 0.05071 },
      2022,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.005695, EUR: 0.9526, USD: 0.04168 },
      2022,
      { note: note.importsBilledIn2 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.01, fuel: 0.0001, metals: 0.0038 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0226, fuel: 0.0109, metals: 0.0084 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 159.2,
        bonds: 36.86,
        derivatives: 3.518,
        direct: 61.43,
        loans: 19.3,
        reserves: 0.03026,
        shares: 38.09,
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
      { all: 159, bonds: 11.65, derivatives: 3.269, direct: 43.29, loans: 16.72, shares: 84.02 },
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
        all: 3.797,
        bonds: 1.018,
        direct: 1.715,
        loans: 0.4063,
        reserves: 0.0007841,
        shares: 0.6571,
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
      { all: 3.928, bonds: 0.3096, direct: 1.466, loans: 0.3569, shares: 1.795 },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.00626, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=LU; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.LUX,
  },

  links: {
    sellsTo: table.links.sellsTo.LUX,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 434_900_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Luxembourg, 2025-12: 434922 million dollars',
      note: 'US Treasury securities held in Luxembourg, by households, companies, banks, funds and the central bank, end of 2025. Counted for all countries by where they are kept, not by who owns them. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries.',
    }),
    holdsBondsOf: table.links.holdsBondsOf.LUX,
    holdsSharesOf: table.links.holdsSharesOf.LUX,
    ownsCompaniesIn: table.links.ownsCompaniesIn.LUX,
    profitsControlledFrom: table.links.profitsControlledFrom.LUX,
    banksLendTo: table.links.banksLendTo.LUX,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(101_157_829_500, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(107_539_709_800, 2025),
    growth: by.economy.growth.of(0.006378781882, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02015, 2031, {
      note: 'Middle of the last three years of the forecast: 2.1, 2.0, 2.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02161, 2031, {
      note: 'Middle of the last three years of the forecast: 2.2, 2.2, 2.2%',
    }),
    inflation: by.economy.inflation.of(0.02255587842, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0228775, 2031, {
      note: 'Yearly projections: 2026 3.0%, 2027 2.6%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.030124 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.026314 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.01979 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.020361 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.020361 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.020361 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.3349298095, 2025),
    investment: by.economy.investment.worldBank.of(0.1497457724, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1984760003, 2025),
    exports: by.economy.exports.worldBank.of(1.905221357, 2025),
    imports: by.economy.imports.worldBank.of(1.593647435, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.5308, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.9378, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0449, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.11, 2024, {
      note: 'Everything that wears out is 13.2% of GDP, homes 2.2%',
    }),
    homes: by.economy.homes.of(0.7044, 2023),
    wearOfHomes: by.economy.wearOfHomes.of(0.0314, 2024, {
      at: 'Eurostat nama_10_nfa_st (N111N, all industries, CLV15_MNAC) and nama_10_a64_p5 (N111G, P51G, CLV15_MNAC), 13 years to 2024',
    }),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        { agri: 0.0023235, construction: 0.042861, info_comms: 0.044972, real_estate: 0.065582 },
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
    paysEmployees: withRest(table.industries.paysEmployees.LUX, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          { agri: 0.7326, real_estate: 0.3741, arts_sport: 0.2269, personal_household: 0.2782 },
          2024,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { agri: 'A,', real_estate: 'L,', arts_sport: 'R,', personal_household: 'S T,' },
              ' 2024',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of({ utilities: 0 }, 2024, {
          at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
        }),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { construction: 0.08154, info_comms: 0.1758, admin_support: 0.1319, education: 0.04909 },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { construction: 'F,', info_comms: 'J,', admin_support: 'N,', education: 'P,' },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.eurostatNamaEmp.of({ public_admin: 0 }, 2025, {
          note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 33,560 people at work and 33,560 employees in 2025. They report 0 people working for themselves. These figures are provisional. The labour survey gives 1.37% for O + U in 2025. It uses a different way of counting workers.',
        }),
      ),
      estimatedBy(method.fillMedian, method.kindPayGroup),
    ),
    peopleInLarge: by.industries.peopleInLarge.of(
      {
        mining: 0,
        construction: 0.1859,
        food_service: 0.2694,
        real_estate: 0,
        social_care: 0.6243,
        personal_household: 0,
      },
      2024,
      {
        at: words(
          'sbs_sc_ovw, LU, EMP_NR, ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            construction: 'F41 F42 F43,',
            food_service: 'I56,',
            real_estate: 'L68,',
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
    salesOfLarge: by.industries.salesOfLarge.of(
      {
        mining: 0,
        construction: 0.1919,
        food_service: 0.2343,
        real_estate: 0,
        social_care: 0.6771,
        personal_household: 0,
      },
      2024,
      {
        at: words(
          'sbs_sc_ovw, LU, NETTUR_MEUR, ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            construction: 'F41 F42 F43,',
            food_service: 'I56,',
            real_estate: 'L68,',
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
    workers: withRest(table.industries.workers.LUX, estimatedBy(method.jobsWorkplaceSplit)),
    soldToHouseholds: table.industries.soldToHouseholds.LUX,
    soldToTheState: table.industries.soldToTheState.LUX,
    soldAsInvestment: table.industries.soldAsInvestment.LUX,
    soldAbroad: table.industries.soldAbroad.LUX,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.317, state: 0.307 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.LUX,
    householdsBuy: table.industries.householdsBuy.LUX,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.LUX,
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(3.7818, 2024),
    bankLoans: by.companies.bankLoans.of(0.708, 2025, {
      at: 'ECB BSI.M.LU.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.0649442792014651,
      2024,
      {
        at: 'Eurostat, LUX, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 333660 and bonds 35896.8. Local monetary institutions lent 24000.6 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.4549628095058729, 2024, {
      at: 'Eurostat, LUX, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 333660 and bonds 35896.8. Deduct loans of 166246.7 and bonds of 35175.5 held here from the combined total.',
    }),
    bankLoansWithMovingRate: estimatedBy(method.loansMovingRate),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.379, 2025),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0329, 2025, {
      at: 'ECB MIR.M.LU.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.4813, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(1, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 2.7775 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4692 of GDP)',
      note: 'Capped at 1. A financial centre: much of this income only passes through holding companies on its way to owners elsewhere, so it is larger than the profit of the firms that work there. All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2983 of GDP) it would be 1.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(2.0278, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.6462, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=LU; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.64, C26 0.85, C28 0.61)',
    }),
    marketValue: by.companies.marketValue.of(0.68613, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(11.75, 2026),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0423, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.7529, 2023),
    borrowed: by.companies.borrowed.of(0.583, 2025),
    profitTax: by.companies.profitTax.of(0.2387, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.19737, 2025),
    businessesClose: table.companies.businessesClose.LUX,
    businessesOpen: table.companies.businessesOpen.LUX,
    businessesLeftAfter1: joined(
      measured(
        share({
          construction: 0.9026,
          wholesale: 0.8841,
          retail: 0.8549,
          food_service: 0.956,
          info_comms: 0.9107,
          real_estate: 0.8215,
          prof_other: 0.8829,
          admin_support: 0.9194,
          education: 0.8571,
          health: 0.942,
          personal_household: 0.9247,
        }),
        from.eurostatBdSize.at(
          words(
            'bd_size, ',
            {
              construction: 'F,',
              wholesale: 'G46,',
              retail: 'G45 + G47,',
              food_service: 'I56,',
              info_comms: 'J,',
              real_estate: 'L,',
              prof_other: 'M70 + M71 + M72 + M73 + M74 + M75,',
              admin_support: 'N,',
              education: 'P85,',
              health: 'Q86,',
              personal_household: 'S95 + S96,',
            },
            ' LU, opened 2021, counted 2022',
          ),
          2022,
          note.businessesAliveAfter12,
        ),
        method.businessSurvival,
      ),
      measured(
        share({ banking: 0.7315 }),
        from.eurostatBd9bdSzClR2.at(
          'bd_9bd_sz_cl_r2, K64_X_K642 + K66, LU, opened 2018, counted 2019',
          2019,
          note.businessesAliveAfter1,
        ),
        method.businessSurvival,
      ),
    ),
    businessesLeftAfter3: measured(
      share({
        construction: 0.7262,
        wholesale: 0.7039,
        retail: 0.6517,
        food_service: 0.7296,
        info_comms: 0.7024,
        real_estate: 0.6657,
        prof_other: 0.7101,
        admin_support: 0.7796,
        education: 0.6571,
        health: 0.8188,
        personal_household: 0.726,
      }),
      from.eurostatBdSize.at(
        words(
          'bd_size, ',
          {
            construction: 'F,',
            wholesale: 'G46,',
            retail: 'G45 + G47,',
            food_service: 'I56,',
            info_comms: 'J,',
            real_estate: 'L,',
            prof_other: 'M70 + M71 + M72 + M73 + M74 + M75,',
            admin_support: 'N,',
            education: 'P85,',
            health: 'Q86,',
            personal_household: 'S95 + S96,',
          },
          ' LU, opened 2021, counted 2024',
        ),
        2024,
        note.businessesAliveAfter32,
      ),
      method.businessSurvival,
    ),
    businessesLeftAfter5: by.companies.businessesLeftAfter5.of(
      {
        construction: 0.5657,
        wholesale: 0.489,
        retail: 0.4619,
        food_service: 0.5112,
        info_comms: 0.5754,
        banking: 0.709,
        real_estate: 0.6198,
        prof_other: 0.5516,
        admin_support: 0.5159,
        health: 0.6346,
      },
      2019,
      {
        at: words(
          'bd_9bd_sz_cl_r2, ',
          {
            construction: 'F,',
            wholesale: 'G46,',
            retail: 'G45 + G47,',
            food_service: 'I56,',
            info_comms: 'J,',
            banking: 'K64_X_K642 + K66,',
            real_estate: 'L,',
            prof_other: 'M70 + M71 + M72 + M73 + M74 + M75,',
            admin_support: 'N,',
            health: 'Q86,',
          },
          ' LU, opened 2014, counted 2019',
        ),
      },
    ),
    employersClose: table.companies.employersClose.LUX,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.1162, '5_9': 0.0137, '10_plus': 0.003088, all: 0.07422 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.06869, '5_9': 0.01251, '10_plus': 0.000878, all: 0.007494 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.LUX,
    employersLeftAfter1: measured(
      share({
        construction: 0.9369,
        wholesale: 0.8958,
        retail: 0.9029,
        food_service: 0.9557,
        info_comms: 0.9176,
        real_estate: 0.8707,
        prof_other: 0.8903,
        admin_support: 0.9153,
      }),
      from.eurostatBdSalge1Size.at(
        words(
          'bd_salge1_size, ',
          {
            construction: 'F,',
            wholesale: 'G46,',
            retail: 'G45 + G47,',
            food_service: 'I56,',
            info_comms: 'J,',
            real_estate: 'L,',
            prof_other: 'M70 + M71 + M72 + M73 + M74 + M75,',
            admin_support: 'N,',
          },
          ' LU, opened 2021, counted 2022',
        ),
        2022,
        note.employersAliveAfter12,
      ),
      method.businessSurvival,
    ),
    employersLeftAfter3: by.companies.employersLeftAfter3.of(
      {
        construction: 0.6877,
        wholesale: 0.7153,
        retail: 0.6456,
        food_service: 0.6709,
        info_comms: 0.6412,
        real_estate: 0.5986,
        prof_other: 0.7085,
        admin_support: 0.7542,
      },
      2024,
    ),
    employersLeftAfter5: by.companies.employersLeftAfter5.of(
      {
        construction: 0.532,
        wholesale: 0.4777,
        retail: 0.5081,
        food_service: 0.5096,
        info_comms: 0.526,
        real_estate: 0.5407,
        prof_other: 0.5427,
        admin_support: 0.5032,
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
            real_estate: 'L,',
            prof_other: 'M70 + M71 + M72 + M73 + M74 + M75,',
            admin_support: 'N,',
          },
          ' LU, opened 2014, counted 2019',
        ),
      },
    ),
    peoplePerPlace: table.companies.peoplePerPlace.LUX,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ alone: 0.4726, employees: 0.2675, helping: 0.2599 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2261, ECO_AGGREGATE_AGR, 2024',
      note: note.farmWorkersByStatus2,
    }),
    familiesMake: by.farms.familiesMake.of(0.9858, 2020, {
      at: 'ef_m_farmleg, standard output in euro, legal form, LU, 2020',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0278,
        d2: 0.0431,
        d3: 0.0547,
        d4: 0.0656,
        d5: 0.0779,
        d6: 0.0917,
        d7: 0.1064,
        d8: 0.1254,
        d9: 0.1572,
        d10: 0.2502,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.3359, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.47851 }, 2021),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.48148, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.61867 of GDP, times the share of home loans',
    }),
    otherDebt: by.households.otherDebt.of(0.13719, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.61867 of GDP, times one minus the share of home loans',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansGrew: by.households.loansGrew.of(0.0575, 2026, {
      at: 'BSI.M.LU.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.218, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.016, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(3.75, 2023),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.014375,
        business_unlisted: 0.077173,
        deposits: 0.17168,
        equity_listed: 0.070241,
        housing: 0.61729,
        pensions: 0.04924,
      },
      2023,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0457, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.248, q2: 0.097, q3: 0.098, q4: 0.03, q5: 0.014 },
      2020,
    ),
    homes: table.households.homes.LUX,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(20_740, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 45.145 international dollars of 2021 a day',
      note: '45.15 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1502, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1956,
        couple_children: 0.5282,
        couple: 0.1699,
        parent_alone: 0.04428,
        wider: 0.06192,
      },
      2014,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:2261, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2014',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9199,
          couple_children: 0.9359,
          couple: 0.9223,
          parent_alone: 0.8357,
          wider: 0.8156,
        },
        women: {
          alone: 0.8592,
          couple_children: 0.7151,
          couple: 0.8068,
          parent_alone: 0.8638,
          wider: 0.7983,
        },
      },
      2014,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:2261, ',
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
          ' 2014',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.9913, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.01725,
        own_mortgage: 0.3246,
        own_outright: 0.2984,
        rent_market: 0.297,
        rent_reduced: 0.06272,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(0, 2023, {
      note: 'The OECD adds: "According to the law, the yearly rent level can not exceed 5% of the invested capital in the rental dwelling (cf. Law of September 21, 2006 regarding the rental contracts)."',
    }),
    land: by.homes.land.of(0.7212, 2023),
    rentYield: by.homes.rentYield.of(0.0202, 2023),
    tax: estimatedBy(method.homeTaxSplit),
    upkeep: estimatedBy(method.homeUpkeepMedian),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: estimatedBy(method.homeLendingMedian),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.5047, 2026, {
      at: 'RAI.M.LU.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of 8 of the last twelve months, the others are withheld, from 46.5 to 52.7% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.LUX,
    byIndustry: table.baskets.byIndustry.LUX,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.531, 2022),
    thefts: by.crime.thefts.of(3473, 2023),
    police: by.crime.police.of(395.5, 2024),
  },
});

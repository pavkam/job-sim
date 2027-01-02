import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { euro } from '../money/euro';

export const estonia = countryModel({
  name: 'Estonia',
  code: 'EST',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(1_365_370, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1525376572, '15_64': 0.6294460331, '65_plus': 0.2180163097 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(79.295, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(50.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(30.9, 2026, {
      note: 'At the age of 50.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(14.94, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.159, christian: 0.257, unaffiliated: 0.584 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, europe/en, People and Society: Religions',
        note: "The Factbook lists: Orthodox 16.5%, Protestant 9.2% (Lutheran 7.7%, other Protestant 1.5%), other 3% (includes Roman Catholic, Muslim, Jehovah's Witness, Pentecostal, Buddhist, and Taara Believer), none 58.4%, unspecified 12.9% (2021 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.EST,
    netMigration: by.population.netMigration.of(0.00536, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(744_844, 2025),
    employed: by.work.employed.of(688_981, 2025),
    unemployed: by.work.unemployed.of(0.075, 2025),
    outForAYear: by.work.outForAYear.of(0.238121, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:42',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.1034, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 27.9%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(0.912, 2025, {
      at: 'jvs_q_r21, JOBVAC, NACE A-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 44 quarters, 2015 to 2025',
      note: '0.82 months in 2025, the shortest year, and 1.06 in 2023, the longest. Open places in all kinds of business.',
    }),
    takePart: by.work.takePart.of(0.65384, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.2348, 2025),
    selfEmployed: by.work.selfEmployed.of(0.12025, 2025),
    informal: by.work.informal.of(0.06104, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:44',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.05861, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:44',
    }),
    averagePay: by.work.averagePay.of(38610.612, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:44 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.764, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.411, 2026),
    payMedian: by.work.payMedian.of(0.8539, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:44',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.0177,
        d2: 0.03684,
        d3: 0.04875,
        d4: 0.06086,
        d5: 0.07351,
        d6: 0.08609,
        d7: 0.1018,
        d8: 0.1214,
        d9: 0.1549,
        d10: 0.2981,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.1441, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:42, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.1752, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:42, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.427, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.067, 2025, {
      at: 'lfsa_ewhuis, EE, 2025, employees, all occupations: full-time 40 over all 37.5 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.191, 2021),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.3731, middle: 0.216, small: 0.411 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, EE, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(8.186, 2025),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.006791 }, 2022),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.17, nurses: 1.17 }, 2024),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.EST, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { teachers: 4, lawyers: 4, primary_teach: 4 },
        2026,
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 51_171,
        '2': 168_926,
        '3': 93_933,
        '4': 46_199,
        '5': 93_160,
        '7': 95_241,
        '8': 68_331,
        '96': 72_018,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.EST,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.69, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(3, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.44, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.28, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.69, m4: 0.5, m11: 0 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m4: '4', m11: '11' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 1.978, y10: 2.967 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Estonia, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.29',
          y5: '5 years of tenure: 8.57',
          y10: '10 years of tenure: 12.86',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 1, y10: 1 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Estonia, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.33 weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.0343, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 21.1 of 615.5 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(4.14, 2025, {
      at: 'lfsa_etgadc, EE, 2025, 15 to 64 years, both sexes; 71% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(0, 2026),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(64.8, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 64.8, women 64.8',
    }),
    pension: by.leavingWork.pension.of(0.293, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.360491, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 35.20% of GDP; over IMF WoRLD revenue G1 2024 (42.16% of GDP): 83.5% of the state income; times the state income of the WEO, 43.18% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.45147604, 2025),
    onWelfare: by.state.onWelfare.of(0.134772, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00862775, 2023),
    onHealth: by.state.onHealth.of(0.0566041517, 2023),
    onPolice: by.state.onPolice.of(0.0102443, 2023),
    onPrisons: by.state.onPrisons.of(0.00144187, 2023),
    balance: by.state.balance.imfOutlook.of(-0.01970246, 2025),
    debt: by.state.debt.imfOutlook.of(0.23964783, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.eurostatGov10ddGgd.of(0.782641, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.024142, 2024, {
      note: "Interest paid by the central government, 0.6% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (0.77% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(5.4, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Estonia',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.007943, 2025),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0331917, 2025),
    trusted: by.state.trusted.of(0.378, 2023),
    assetsAbroad: by.state.assetsAbroad.of(0.1154, 2025, {
      note: 'End of 2025. loans and deposits 3.3, bonds 2.0, shares 0.1 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.7826, banks: 0.1436, central_bank: 0.02426, funds: 0.008948, others: 0.04058 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, EE, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.06577, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of({ EUR: 1 }, 2025, {
      at: 'gov_10dd_dcur, S13, GD, EE, 2025, currency of issue NAC, FOR, EUR, USD',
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
        other: 0,
        consumption: 0.141325,
        income: 0.0666484,
        profit: 0.0247235,
        property: 0.00148933,
        social: 0.125154,
        trade: 0.00115115,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 35.20% of GDP; this kind is ',
          {
            other: '0.0%',
            consumption: '39.2%',
            income: '18.5%',
            profit: '6.9%',
            property: '0.4%',
            social: '34.7%',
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
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, EST, 2025, over the average wage 25603',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.016 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, EST, 2025, over the average wage 25603',
    }),
    companyPaysFrom: estimatedBy(method.taxStepsPaid),
    companyPays: estimatedBy(method.taxStepsPaid),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Estonia, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.02993, 2026, {
      note: note.inflationThisYear6,
    }),
    targetSince: by.money.targetSince.of(2011, 2011),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0239, 2026, {
      at: 'MIR.M.EE.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.EE.N.A.L22.A.1.U2, 2026-10',
    }),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.357, 2025, {
      note: 'Of companies’ money 36%, of people’s 36%',
    }),
    capital: by.banks.capital.of(0.0852, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2653, 2020),
    badLoans: by.banks.badLoans.of(0.01332300763, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(4_356_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty EE',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.00107, households: 0.000312 },
      2026,
      {
        at: {
          companies:
            'BSI.M.EE.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.EE.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.EE.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.EE.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.3018, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.4601, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest EE, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 29.8% is imported as it is or bought abroad and 16.2% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.014, 2025, {
      note: 'Exports of fuel 3.4% of GDP, imports 4.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0009, 2025, {
      note: 'Exports of ores and metals 0.8% of GDP, imports 0.7%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0161, 2025, {
      note: 'Exports of food 5.5% of GDP, imports 7.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0399286, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0360639, 2025),
    sentHome: by.abroad.sentHome.of(0.0113343, 2025),
    sentAway: by.abroad.sentAway.of(0.00615021, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0181, EUR: 0.9166, USD: 0.0653 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of({ other: 0.012, EUR: 0.923, USD: 0.065 }, 2023, {
      note: note.importsBilledIn2,
    }),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0733, fuel: 0.0463, metals: 0.0114 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0934, fuel: 0.0668, metals: 0.0103 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.868,
        bonds: 0.2826,
        derivatives: 0.008202,
        direct: 0.5208,
        loans: 0.5936,
        reserves: 0.05162,
        shares: 0.4116,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.903,
        bonds: 0.234,
        derivatives: 0.00382,
        direct: 1.034,
        loans: 0.5932,
        shares: 0.03783,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.04902,
        bonds: 0.004481,
        direct: 0.03017,
        loans: 0.008474,
        reserves: 0.001534,
        shares: 0.00436,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.0747, bonds: 0.006739, direct: 0.05677, loans: 0.01017, shares: 0.001026 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.001449, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=EE; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.EST,
  },

  links: {
    sellsTo: table.links.sellsTo.EST,
    holdsStateBondsOf: joined(
      by.links.holdsStateBondsOf.imfHoldings.of({ other: 179_700_000 }, 2025, {
        at: 'Sum of 211 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of EST, 211 of them, added up.',
      }),
      by.links.holdsStateBondsOf.imfHoldingsMeasured.of(
        {
          AUT: 149_400_000,
          BEL: 234_500_000,
          DEU: 200_200_000,
          ESP: 48_050_000,
          FIN: 211_200_000,
          FRA: 547_400_000,
          LTU: 488_700_000,
          LVA: 130_400_000,
          NLD: 96_370_000,
        },
        2025,
      ),
    ),
    holdsBondsOf: table.links.holdsBondsOf.EST,
    holdsSharesOf: table.links.holdsSharesOf.EST,
    ownsCompaniesIn: table.links.ownsCompaniesIn.EST,
    profitsControlledFrom: table.links.profitsControlledFrom.EST,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(47_317_799_800, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(71_635_319_170, 2025),
    growth: by.economy.growth.of(0.01282437402, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0166, 2031, {
      note: 'Middle of the last three years of the forecast: 1.7, 1.7, 1.7%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02514, 2031, {
      note: note.trendGrowthPrices2,
    }),
    inflation: by.economy.inflation.of(0.04828945824, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0262582, 2031, {
      note: 'Yearly projections: 2026 3.0%, 2027 3.3%, 2028 2.4%, 2029 2.3%, 2030 2.3%, 2031 2.3%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.029927 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.033155 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.024048 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.023487 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.023487 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.023487 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5234037267, 2025),
    investment: by.economy.investment.worldBank.of(0.2364645033, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2134966953, 2025),
    exports: by.economy.exports.worldBank.of(0.7820374906, 2025),
    imports: by.economy.imports.worldBank.of(0.7712432379, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.58755, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.6779, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0441, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.146, 2024, {
      note: 'Everything that wears out is 17.1% of GDP, homes 2.4%',
    }),
    homes: by.economy.homes.of(0.9795, 2023),
    wearOfHomes: by.economy.wearOfHomes.of(0.0248, 2024, {
      at: 'Eurostat nama_10_nfa_st (N111N, all industries, CLV15_MNAC) and nama_10_a64_p5 (N111G, P51G, CLV15_MNAC), 13 years to 2024',
    }),
    resourceRents: by.economy.resourceRents.of(0.0172, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.778, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.EST,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.EST, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.2706,
            construction: 0.2517,
            info_comms: 0.1339,
            real_estate: 0.2446,
            admin_support: 0.102,
            arts_sport: 0.1836,
            personal_household: 0.3448,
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
                arts_sport: 'R,',
                personal_household: 'S,',
              },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { mining: 0.04941 },
          2024,
          {
            at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { utilities: 0.0107, public_admin: 0.001075, education: 0.02273 },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { utilities: 'D E,', public_admin: 'O,', education: 'P,' },
              ' 2025',
            ),
            note: words(
              'So few are in one of the two that the survey leaves the number out. It is the total less the ',
              {
                public_admin:
                  'others. The domestic accounts count 42,700 people at work and 42,660 employees in 2025. The self-employed count is blank. The difference gives an estimated 40 people at published precision. These counts cover administration alone. Pay includes international bodies, whose headcounts are missing. We retain the survey share.',
                rest: 'others',
              },
            ),
          },
        ),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: by.industries.peopleInLarge.of(
      {
        mining: 0.2317,
        wholesale: 0.04531,
        retail: 0.3572,
        banking: 0.4943,
        insurance: 0.2901,
        real_estate: 0,
        legal_account: 0,
        education: 0,
        personal_household: 0,
      },
      2024,
      {
        at: words(
          'sbs_sc_ovw, EE, EMP_NR, ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            education: 'P85,',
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
        mining: 0.2303,
        wholesale: 0.0461,
        retail: 0.3638,
        banking: 0.5362,
        insurance: 0.0513,
        real_estate: 0,
        legal_account: 0,
        education: 0,
        personal_household: 0,
      },
      2024,
      {
        at: words(
          'sbs_sc_ovw, EE, NETTUR_MEUR, ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            education: 'P85,',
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
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    buysFrom: table.industries.buysFrom.EST,
    soldToHouseholds: table.industries.soldToHouseholds.EST,
    soldToTheState: table.industries.soldToTheState.EST,
    soldAsInvestment: table.industries.soldAsInvestment.EST,
    soldAbroad: table.industries.soldAbroad.EST,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.471, state: 0.196 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.EST,
    householdsBuy: table.industries.householdsBuy.EST,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.EST,
  },

  companies: {
    debt: by.companies.debt.of(0.8435, 2024),
    bankLoans: by.companies.bankLoans.of(0.2937, 2025, {
      at: 'ECB BSI.M.EE.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.3125561461575883,
      2024,
      {
        at: 'Eurostat, EST, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 32778.2 and bonds 728.1. Local monetary institutions lent 10472.6 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.26210294780384574, 2024, {
      at: 'Eurostat, EST, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 32778.2 and bonds 728.1. Deduct loans of 24557.9 and bonds of 166.3 held here from the combined total.',
    }),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.1829, 2025),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0493, 2025, {
      at: 'ECB MIR.M.EE.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.3721, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1576, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.065 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4125 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2993 of GDP) it would be 0.2171.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0214, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.7021, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=EE; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.41, C26 1.64, C28 0.90)',
    }),
    pricePerProfit: by.companies.pricePerProfit.of(14.83, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 27 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0514, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: by.companies.capital.eurostatNfaIndustry.of(2.1478, 2023),
    borrowed: by.companies.borrowed.of(0.278, 2025),
    profitTax: by.companies.profitTax.of(0.22, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0, 2025),
    businessesClose: table.companies.businessesClose.EST,
    businessesOpen: table.companies.businessesOpen.EST,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.EST,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.EST,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.EST,
    employersClose: table.companies.employersClose.EST,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.08026, '5_9': 0.01388, '10_plus': 0.01347, all: 0.0692 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.07495, '5_9': 0.01366, '10_plus': 0.005155, all: 0.02178 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.EST,
    employersLeftAfter1: table.companies.employersLeftAfter1.EST,
    employersLeftAfter3: table.companies.employersLeftAfter3.EST,
    employersLeftAfter5: table.companies.employersLeftAfter5.EST,
    peoplePerPlace: table.companies.peoplePerPlace.EST,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ alone: 0.2587, employees: 0.7413 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:42, ECO_AGGREGATE_AGR, 2024',
      note: 'Employers are not told apart and stand among those on their own. 1% had no clear status and are spread like the rest. The newer survey of 2025 has too many people without a clear status, or is of another kind',
    }),
    familiesMake: by.farms.familiesMake.of(0.1622, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, EE, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0311,
        d2: 0.0515,
        d3: 0.0611,
        d4: 0.0684,
        d5: 0.0777,
        d6: 0.0895,
        d7: 0.104,
        d8: 0.1241,
        d9: 0.1561,
        d10: 0.2365,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.3071, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.59051 }, 2021),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.30608, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.38399 of GDP, times the share of home loans',
      note: 'Loans for homes are 79.7% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.077906, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.38399 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 79.7% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansGrew: by.households.loansGrew.of(0.106, 2026, {
      at: 'BSI.M.EE.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.36, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.007, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(2.582, 2023),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.0018603,
        business_unlisted: 0.30673,
        deposits: 0.14274,
        equity_listed: 0.078597,
        housing: 0.46585,
        pensions: 0.0042332,
      },
      2023,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0178, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.027, q2: 0.025, q3: 0.028, q4: 0.02, q5: 0.013 },
      2020,
    ),
    homes: table.households.homes.EST,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(7021, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 19.586 international dollars of 2021 a day',
      note: '19.59 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1032, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.2646,
        couple_children: 0.4085,
        couple: 0.1283,
        parent_alone: 0.1359,
        wider: 0.06272,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:42, ',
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
          alone: 0.835,
          couple_children: 0.9346,
          couple: 0.912,
          parent_alone: 0.9028,
          wider: 0.7891,
        },
        women: {
          alone: 0.8893,
          couple_children: 0.837,
          couple: 0.8609,
          parent_alone: 0.8108,
          wider: 0.8243,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:42, ',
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
    online: by.households.online.of(0.9224, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.1239,
        own_mortgage: 0.1896,
        own_outright: 0.5602,
        rent_market: 0.08855,
        rent_reduced: 0.03785,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(0, 2023),
    land: by.homes.land.of(0.2543, 2023),
    rentYield: by.homes.rentYield.of(0.06328, 2023),
    tax: estimatedBy(method.homeTaxSplit),
    upkeep: by.homes.upkeep.of(0.006729, 2023, {
      note: 'People living in the homes 0.09%, owners 0.59%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: estimatedBy(method.homeLendingMedian),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.9794, 2026, {
      at: 'RAI.M.EE.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 97.5 to 98.6% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.EST,
    byIndustry: table.baskets.byIndustry.EST,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.536, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
    police: by.crime.police.of(271.2, 2024),
  },
});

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

export const finland = countryModel({
  name: 'Finland',
  code: 'FIN',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(5_644_426, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.143301135, '15_64': 0.6146799685, '65_plus': 0.2420188965 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(82.337, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(51.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(32.6, 2026, {
      note: 'At the age of 51.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(14.57, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.017, christian: 0.677, unaffiliated: 0.306 },
      2022,
      {
        at: 'The World Factbook, edition of January 2026, europe/fi, People and Society: Religions',
        note: 'The Factbook lists: Lutheran 66.6%, Greek Orthodox 1.1%, other 1.7%, none 30.6% (2022 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.FIN,
    netMigration: by.population.netMigration.of(0.00427, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(2_877_748, 2025),
    employed: by.work.employed.of(2_598_607, 2025),
    unemployed: by.work.unemployed.of(0.097, 2025),
    outForAYear: by.work.outForAYear.of(0.255159, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2486',
      note: note.longTermUnemployedShare5,
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0767, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 21.3%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(0.793, 2026, {
      at: 'jvs_q_r21, JOBVAC, NACE B-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 47 quarters, 2015 to 2026',
      note: '0.572 months in 2015, the shortest year, and 1.04 in 2022, the longest. Open places in all kinds of business but farms.',
    }),
    takePart: by.work.takePart.of(0.59735, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.2569, 2024),
    selfEmployed: by.work.selfEmployed.of(0.12604, 2025),
    informal: by.work.informal.of(0.0154, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:6210',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.01454, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:6210',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.758, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.226, 2026),
    payMedian: by.work.payMedian.of(0.8727, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:6210',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.03223,
        d2: 0.05371,
        d3: 0.06625,
        d4: 0.07545,
        d5: 0.08338,
        d6: 0.09222,
        d7: 0.1036,
        d8: 0.1188,
        d9: 0.1425,
        d10: 0.2318,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.1151, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2486, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.07, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2486, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.eurostatMinimumWageNotes.of(0, 2026),
    fullTimeHours: by.work.fullTimeHours.of(1.091, 2025, {
      at: 'lfsa_ewhuis, FI, 2025, employees, all occupations: full-time 38.3 over all 35.1 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.888, 2022),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.5634, middle: 0.2058, small: 0.2308 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, FI, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(8.183, 2025),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.019255 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 30,824 primary teachers in 2024 and 19,212 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.carersOwnCount,
        method.detailSplitUs,
      ),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.37, nurses: 0.95 }, 2024),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.FIN, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { teachers: 4, lawyers: 4, primary_teach: 4 },
        2026,
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 94_656,
        '2': 699_632,
        '3': 480_116,
        '4': 127_439,
        '5': 488_516,
        '7': 248_305,
        '8': 199_201,
        '96': 260_742,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.FIN,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.43, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(18, 2025),
    benefitReaches: estimatedBy(method.decemberInsurance),
    assistance: by.jobLoss.assistance.of(0.41, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverageSplit),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.53, m2: 0.43, m8: 0.41, m19: 0.22 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m2: '2', m8: '8', m19: '19' },
      ),
      note: { m19: 'Holds to month 60, the last in the table', rest: '' },
    }),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 4 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Finland, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 17.33',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.1445, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 328.8 of 2275.7 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(4.02, 2025, {
      at: 'lfsa_etgadc, FI, 2025, 15 to 64 years, both sexes; 97% of them said how long',
    }),
    shortTimeMonths: estimatedBy(method.shortTime),
    shortTimePay: estimatedBy(method.shortTime),
    shortTimeCompanyPays: measured(
      share(0),
      from.lawFin.at('"the employer may suspend work and payment of wages"', 2026),
    ),
    shortTimeContributions: measured(
      share(0),
      from.lawFin.at(
        '"the employer may suspend work and payment of wages"',
        2026,
        'Contributions are due on pay, and there is none',
      ),
    ),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(65, 2024),
    pension: by.leavingWork.pension.of(0.578, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.425469, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 42.22% of GDP; over IMF WoRLD revenue G1 2024 (53.25% of GDP): 79.3% of the state income; times the state income of the WEO, 53.66% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.5749992, 2025),
    onWelfare: by.state.onWelfare.of(0.257152, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.0157509, 2023),
    onHealth: by.state.onHealth.of(0.0849943733, 2023),
    onPolice: by.state.onPolice.of(0.00566562, 2023),
    onPrisons: by.state.onPrisons.of(0.00101146, 2023),
    balance: by.state.balance.imfOutlook.of(-0.03837705, 2025),
    debt: by.state.debt.imfOutlook.of(0.88417928, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.605055, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.015029, 2024, {
      note: "Interest paid by the central government, 1.2% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (0.36% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7.2, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Finland',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.137683, 2025),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0300923, 2025, {
      at: 'OECD DSD_STES@DF_FINMARK IRLT, 2025, percent a year divided by 100',
    }),
    trusted: by.state.trusted.of(0.47, 2023),
    assetsAbroad: by.state.assetsAbroad.of(0.9324, 2025, {
      note: 'End of 2025. loans and deposits 27.8, bonds 30.5, shares 238.5 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.6167, banks: 0.187, central_bank: 0.1656, funds: 0.01826, others: 0.01251 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, FI, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.04528, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of({ EUR: 1 }, 2025, {
      at: 'gov_10dd_dcur, S13, GD, FI, 2025, currency of issue NAC, FOR, EUR, USD',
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
        other: 0.000375904,
        consumption: 0.13334,
        income: 0.131603,
        profit: 0.0258425,
        property: 0.0150435,
        social: 0.118596,
        trade: 0.000667869,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 42.22% of GDP; this kind is ',
          {
            other: '0.1%',
            consumption: '31.3%',
            income: '30.9%',
            profit: '6.1%',
            property: '3.5%',
            social: '27.9%',
            trade: '0.2%',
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
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, FIN, 2025, over the average wage 55462',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.2046 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, FIN, 2025, over the average wage 55462',
    }),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Finland, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.02353, 2026, {
      note: 'From December to December: 2.5%',
    }),
    targetSince: by.money.targetSince.of(1999, 1999),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.024, 2026, {
      at: 'MIR.M.FI.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.FI.N.A.L22.A.1.U2, 2026-10',
    }),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.282, 2025, {
      note: 'Of companies’ money 8%, of people’s 38%',
    }),
    capital: by.banks.capital.of(0.0634, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1998, 2020),
    badLoans: by.banks.badLoans.of(0.01413710173, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(84_830_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty FI',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.006096, households: 0.0002101 },
      2026,
      {
        at: {
          companies:
            'BSI.M.FI.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.FI.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.FI.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.FI.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.6347, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.3034, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest FI, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 16.7% is imported as it is or bought abroad and 13.7% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0113, 2025, {
      note: 'Exports of fuel 2.2% of GDP, imports 3.3%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.002, 2025, {
      note: 'Exports of ores and metals 1.9% of GDP, imports 2.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0163, 2025, {
      note: 'Exports of food 0.8% of GDP, imports 2.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0132259, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0189494, 2025),
    sentHome: by.abroad.sentHome.of(0.0027525, 2025),
    sentAway: by.abroad.sentAway.of(0.00555301, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.1075, EUR: 0.652, USD: 0.2406 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.07584, EUR: 0.5756, USD: 0.3486 },
      2023,
      { note: note.importsBilledIn2 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0189, fuel: 0.0533, metals: 0.0469 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0578, fuel: 0.0869, metals: 0.0469 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 3.621,
        bonds: 0.631,
        derivatives: 0.101,
        direct: 0.7217,
        loans: 0.6351,
        reserves: 0.07032,
        shares: 1.462,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 3.464,
        bonds: 1.276,
        derivatives: 0.1298,
        direct: 0.5314,
        loans: 0.6712,
        shares: 0.8553,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.1018,
        bonds: 0.01698,
        direct: 0.05083,
        loans: 0.0101,
        reserves: 0.0007674,
        shares: 0.02312,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.1009, bonds: 0.03049, direct: 0.03289, loans: 0.009362, shares: 0.02813 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.006086, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=FI; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.FIN,
  },

  links: {
    sellsTo: table.links.sellsTo.FIN,
    holdsStateBondsOf: table.links.holdsStateBondsOf.FIN,
    holdsBondsOf: table.links.holdsBondsOf.FIN,
    holdsSharesOf: table.links.holdsSharesOf.FIN,
    ownsCompaniesIn: table.links.ownsCompaniesIn.FIN,
    profitsControlledFrom: table.links.profitsControlledFrom.FIN,
    banksLendTo: joined(
      by.links.banksLendTo.bisLbs.of({ other: 25_210_000_000 }, 2025, {
        at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting FI, all countries (5J) less the pairs shown',
        note: 'All pairs come to 99.8 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 202.2 billion dollars in the record by kind (2025).',
      }),
      by.links.banksLendTo.bisLbsMeasured.of(
        {
          CHN: 349_300_000,
          DEU: 1_012_000_000,
          DNK: 17_760_000_000,
          EST: 446_500_000,
          FRA: 5_316_000_000,
          GBR: 1_477_000_000,
          LUX: 4_030_000_000,
          NOR: 21_710_000_000,
          SWE: 19_700_000_000,
          USA: 2_815_000_000,
        },
        2025,
        {
          at: words(
            'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all currencies, reporting FI, counterparty ',
            {
              CHN: 'CN,',
              DEU: 'DE,',
              DNK: 'DK,',
              EST: 'EE,',
              FRA: 'FR,',
              GBR: 'GB,',
              LUX: 'LU,',
              NOR: 'NO,',
              SWE: 'SE,',
              USA: 'US,',
            },
            ' all sectors, cross-border',
          ),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(318_410_038_400, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(373_620_880_500, 2025),
    growth: by.economy.growth.of(0.008428410333, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0119, 2031, {
      note: 'Middle of the last three years of the forecast: 1.2, 1.2, 1.2%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02397, 2031, {
      note: 'Middle of the last three years of the forecast: 2.1, 2.5, 2.4%',
    }),
    inflation: by.economy.inflation.of(0.003327870497, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0196673, 2031, {
      note: 'Yearly projections: 2026 2.4%, 2027 1.6%, 2028 1.8%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.023533 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.016484 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.018 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.504711072, 2025),
    investment: by.economy.investment.worldBank.of(0.2191012233, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2584258099, 2025),
    exports: by.economy.exports.worldBank.of(0.4284857497, 2025),
    imports: by.economy.imports.worldBank.of(0.4134387099, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.54077, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(6.3041, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.036, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.159, 2024, {
      note: 'Everything that wears out is 20.6% of GDP, homes 4.7%',
    }),
    homes: by.economy.homes.of(1.6687, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.0281, 2024),
    resourceRents: by.economy.resourceRents.of(0.0045, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.FIN,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.FIN, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.6709,
            construction: 0.2212,
            info_comms: 0.09638,
            real_estate: 0.2005,
            admin_support: 0.09674,
            education: 0.04366,
            arts_sport: 0.2223,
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
          { mining: 0.06645, utilities: 0.03704, personal_household: 0.2561 },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { mining: 'B,', utilities: 'D E,', personal_household: 'S T,' },
              ' 2025',
            ),
          },
        ),
      ),
      estimatedBy(method.kindPayGroup, method.domesticStatusResidual),
    ),
    peopleInLarge: table.industries.peopleInLarge.FIN,
    salesOfLarge: table.industries.salesOfLarge.FIN,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.FIN,
    soldToHouseholds: table.industries.soldToHouseholds.FIN,
    soldToTheState: table.industries.soldToTheState.FIN,
    childCareByState: estimatedBy(method.childCareEurope),
    soldAsInvestment: table.industries.soldAsInvestment.FIN,
    soldAbroad: table.industries.soldAbroad.FIN,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.374, state: 0.165 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.FIN,
    householdsBuy: table.industries.householdsBuy.FIN,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.FIN,
  },

  companies: {
    debt: by.companies.debt.of(1.174, 2024),
    bankLoans: by.companies.bankLoans.of(0.3909, 2025, {
      at: 'ECB BSI.M.FI.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.21508243512224434,
      2024,
      {
        at: 'Eurostat, FIN, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 283808 and bonds 35716. Local monetary institutions lent 68724 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.293761970931761, 2024, {
      at: 'Eurostat, FIN, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 283808 and bonds 35716. Deduct loans of 212711 and bonds of 12949 held here from the combined total.',
    }),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.5732, 2025, {
      note: 'Each country says for itself what a small or medium-sized company is, some by staff or sales, some by the size of the loan. So countries can’t be held against each other. Counted in another way since 2020',
    }),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0373, 2025, {
      at: 'ECB MIR.M.FI.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.2173, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1185, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0544 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4592 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2375 of GDP) it would be 0.229.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0711, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.4174, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=FI; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.35, C26 0.49, C28 0.45)',
    }),
    pricePerProfit: by.companies.pricePerProfit.of(20.2, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 162 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0459, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.9524, 2023),
    borrowed: by.companies.borrowed.of(0.353, 2025),
    profitTax: by.companies.profitTax.of(0.2, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.23316, 2025),
    debtService: by.companies.debtService.of(0.416, 2026),
    businessesClose: table.companies.businessesClose.FIN,
    businessesOpen: table.companies.businessesOpen.FIN,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.FIN,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.FIN,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.FIN,
    employersClose: table.companies.employersClose.FIN,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.1831, '5_9': 0.02853, '10_plus': 0.01974, all: 0.1346 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.1004, '5_9': 0.02687, '10_plus': 0.01251, all: 0.02297 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.FIN,
    employersLeftAfter1: table.companies.employersLeftAfter1.FIN,
    employersLeftAfter3: table.companies.employersLeftAfter3.FIN,
    employersLeftAfter5: table.companies.employersLeftAfter5.FIN,
    peoplePerPlace: table.companies.peoplePerPlace.FIN,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.4859, employees: 0.3291, employers: 0.1119, helping: 0.07306 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2486, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.7601, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, FI, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0369,
        d2: 0.055,
        d3: 0.0657,
        d4: 0.0746,
        d5: 0.0832,
        d6: 0.0929,
        d7: 0.1044,
        d8: 0.1204,
        d9: 0.1421,
        d10: 0.2248,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.274, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.49618 }, 2019),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.46905, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.63305 of GDP, times the share of home loans',
      note: 'Loans for homes are 74.1% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    otherDebt: by.households.otherDebt.of(0.164, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.63305 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 74.1% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansGrew: by.households.loansGrew.of(0.00312, 2026, {
      at: 'BSI.M.FI.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.28, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.009, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    debtService: by.households.debtService.of(0.075, 2026),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(3.426, 2024),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.0032556,
        business_unlisted: 0.10733,
        deposits: 0.13661,
        equity_listed: 0.12667,
        housing: 0.56032,
        pensions: 0.065807,
      },
      2024,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0596, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.267, q2: 0.131, q3: 0.07, q4: 0.064, q5: 0.012 },
      2020,
    ),
    homes: table.households.homes.FIN,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(12, 2023),
    povertyLine: by.households.povertyLine.of(12_170, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 29.578 international dollars of 2021 a day',
      note: '29.58 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.0872, 2025),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9413, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.009274,
        own_mortgage: 0.2829,
        own_outright: 0.3272,
        rent_market: 0.2473,
        rent_reduced: 0.1334,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(1, 2023),
    land: by.homes.land.of(0.2491, 2024),
    rentYield: by.homes.rentYield.of(0.05209, 2024),
    tax: by.homes.tax.of(0.001733, 2024),
    upkeep: by.homes.upkeep.of(0.004262, 2024, {
      at: 'Table 5, CP043, 2024; Eurostat naio_10_cp16, CPA_F bought by L68A and L68B, 2023',
      note: 'People living in the homes 0.04%, owners 0.38%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: by.homes.taxOfGdp.of(0.003932, 2025),
    sold: by.homes.sold.of(0.02295, 2025, {
      at: 'prc_hpi_hsna, all homes, number, 2025 (71689), over cens_21dwop_r3, conventional dwellings, 2021 (3124286)',
    }),
    loanYears: measured(
      years(23.33),
      from.suomenPankkiMaturities2026.at(
        'Text of the release: "for owner-occupied housing was 23 years and 4 months"',
        2026,
        'February 2026, homes to live in.',
      ),
    ),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.9495, 2026, {
      at: 'RAI.M.FI.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 93.6 to 96.1% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.FIN,
    byIndustry: table.baskets.byIndustry.FIN,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.982, 2023),
    thefts: by.crime.thefts.of(2434.1, 2024),
    police: by.crime.police.of(139.4, 2024),
  },
});

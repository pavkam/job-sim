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

export const portugal = countryModel({
  name: 'Portugal',
  code: 'PRT',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(11_405_627, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1271399029, '15_64': 0.6234339034, '65_plus': 0.2494261938 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(82.383, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(53.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31.3, 2026, {
      note: 'At the age of 53.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(11.52, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.161, christian: 0.704, unaffiliated: 0.12 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, europe/po, People and Society: Religions',
        note: 'The Factbook lists: Catholic 68.1%, not applicable 12.9%, no religion 12.0%, no response 2.2%, Protestant 1.8%, other 1.0%; less than 1%: other Christians, Orthodox, Muslim (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.PRT,
    netMigration: by.population.netMigration.of(0.0032, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(5_332_968, 2025),
    employed: by.work.employed.of(5_012_990, 2025),
    unemployed: by.work.unemployed.of(0.06, 2025),
    outForAYear: by.work.outForAYear.of(0.368167, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2252',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.1, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 27.1%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(0.502, 2025, {
      at: 'jvs_q_r21, JOBVAC, NACE A-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 45 quarters, 2015 to 2025',
      note: '0.255 months in 2015, the shortest year, and 0.776 in 2025, the longest. Open places in all kinds of business.',
    }),
    takePart: by.work.takePart.of(0.58681, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.1484, 2025),
    selfEmployed: by.work.selfEmployed.of(0.151988, 2025),
    informal: by.work.informal.of(0.02328, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:201',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.02166, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:201',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.646, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.247, 2026),
    payMedian: by.work.payMedian.of(0.8319, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:199',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadFill),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02219,
        d2: 0.04147,
        d3: 0.05124,
        d4: 0.05847,
        d5: 0.06739,
        d6: 0.07915,
        d7: 0.09872,
        d8: 0.1238,
        d9: 0.1589,
        d10: 0.2988,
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
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.589, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.033, 2025, {
      at: 'lfsa_ewhuis, PT, 2025, employees, all occupations: full-time 40.4 over all 39.1 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.828, 2024),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.3865, middle: 0.1912, small: 0.4223 },
      2023,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, PT, 2023' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(11.226, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.012564 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.013375 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 51,747 primary teachers in 2024 and 15,304 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.07, nurses: 0.94 }, 2024),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.PRT, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { teachers: 3, lawyers: 3, primary_teach: 3 },
        2026,
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 304_438,
        '2': 1_182_796,
        '3': 591_568,
        '4': 463_525,
        '5': 939_486,
        '7': 633_517,
        '8': 374_506,
        '96': 523_154,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.PRT,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.87, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(24, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.623, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.28, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of(
      { m1: 0.87, m25: 0.28, m37: 0, m49: 0.22, m55: 0 },
      2025,
      {
        at: words(
          'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
          { m1: '1', m25: '25', m37: '37', m49: '49', m55: '55' },
        ),
      },
    ),
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 1.978, y10: 2.473 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Portugal, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.29',
          y5: '5 years of tenure: 8.57',
          y10: '10 years of tenure: 10.71',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.396, y5: 1.978, y10: 3.956 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Portugal, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1.71',
          y5: '5 years of tenure: 8.57',
          y10: '10 years of tenure: 17.14',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.1506, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 672.9 of 4468.1 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(6.49, 2025, {
      at: 'lfsa_etgadc, PT, 2025, 15 to 64 years, both sexes; 77% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(6, 2026, {
      at: '"may not, as a rule, exceed six months"',
    }),
    shortTimePay: by.jobLoss.shortTimePay.of(0.6667, 2026, {
      at: '"equivalent to 2/3 of their normal gross remuneration"',
    }),
    shortTimeCompanyPays: estimatedBy(method.shortTime),
    shortTimeContributions: estimatedBy(method.shortTime),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(65.3, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 65.3, women 65.3',
    }),
    pension: by.leavingWork.pension.of(0.724, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.967, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.350399, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 35.13% of GDP; over IMF WoRLD revenue G1 2024 (43.47% of GDP): 80.8% of the state income; times the state income of the WEO, 43.36% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.42686729, 2025),
    onWelfare: by.state.onWelfare.of(0.174098, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00541207, 2024),
    onHealth: by.state.onHealth.of(0.0616079521, 2023),
    onPolice: by.state.onPolice.of(0.00951477, 2024),
    onPrisons: by.state.onPrisons.of(0.00126759, 2024),
    balance: by.state.balance.imfOutlook.of(0.00671114, 2025),
    debt: by.state.debt.imfOutlook.of(0.89670141, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.466181, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.022301, 2024, {
      note: "Interest paid by the central government, 2.1% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.93% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7.7, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Portugal',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.27362200000000003, 2025),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0307833, 2025),
    trusted: by.state.trusted.of(0.315, 2023),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, PRT: "Portugal has no sovereign wealth fund."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.08435, 2025, {
      note: 'End of 2025. loans and deposits 3.0, bonds 12.0, shares 14.2 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.4716, banks: 0.1029, central_bank: 0.2182, funds: 0.02199, others: 0.1853 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, PT, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.02866, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of({ EUR: 1 }, 2025, {
      at: 'gov_10dd_dcur, S13, GD, PT, 2025, currency of issue NAC, FOR, EUR, USD',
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
        other: 0.00107726,
        consumption: 0.131726,
        income: 0.0607506,
        profit: 0.0378408,
        property: 0.0130529,
        social: 0.104819,
        trade: 0.0011322,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 35.13% of GDP; this kind is ',
          {
            consumption: '37.6%',
            income: '17.3%',
            profit: '10.8%',
            property: '3.7%',
            social: '29.9%',
            rest: '0.3%',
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
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, PRT, 2025, over the average wage 24254',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.11 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, PRT, 2025, over the average wage 24254',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, PRT, 2025, over the average wage 24254',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.2375 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, PRT, 2025, over the average wage 24254',
    }),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Portugal, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.032, 2026, {
      note: 'From December to December: 6.4%',
    }),
    targetSince: by.money.targetSince.of(1999, 1999),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0143, 2026, {
      at: 'MIR.M.PT.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.PT.N.A.L22.A.1.U2, 2026-10',
    }),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.567, 2025, {
      note: 'Of companies’ money 38%, of people’s 63%',
    }),
    capital: by.banks.capital.of(0.0753, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1811, 2020),
    badLoans: by.banks.badLoans.of(0.02344119777, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(54_720_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty PT',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.0028, households: 0.0003165 },
      2026,
      {
        at: {
          companies:
            'BSI.M.PT.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.PT.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.PT.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.PT.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.639, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.3383, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest PT, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 20.4% is imported as it is or bought abroad and 13.4% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0176, 2025, {
      note: 'Exports of fuel 1.3% of GDP, imports 3.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0022, 2025, {
      note: 'Exports of ores and metals 0.7% of GDP, imports 0.9%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0205, 2025),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0950996, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0234135, 2025),
    sentHome: by.abroad.sentHome.of(0.00777046, 2025),
    sentAway: by.abroad.sentAway.of(0.00150566, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.01687, EUR: 0.8513, USD: 0.1318 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.0112, EUR: 0.8134, USD: 0.1754 },
      2023,
      { note: note.importsBilledIn2 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0838, fuel: 0.0368, metals: 0.0155 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.131, fuel: 0.0875, metals: 0.0218 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.816,
        bonds: 0.5651,
        derivatives: 0.005159,
        direct: 0.3502,
        loans: 0.4436,
        reserves: 0.1968,
        shares: 0.2547,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 2.335,
        bonds: 0.4038,
        derivatives: 0.0003629,
        direct: 0.8122,
        loans: 0.9515,
        shares: 0.1667,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.04596,
        bonds: 0.01165,
        direct: 0.01869,
        loans: 0.009412,
        reserves: 0.0007365,
        shares: 0.005464,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.07257, bonds: 0.01055, direct: 0.04342, loans: 0.01336, shares: 0.005251 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.002202, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=PT; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.PRT,
  },

  links: {
    sellsTo: table.links.sellsTo.PRT,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 1_683_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Portugal, 2025-12: 1683 million dollars',
    }),
    holdsBondsOf: table.links.holdsBondsOf.PRT,
    holdsSharesOf: table.links.holdsSharesOf.PRT,
    ownsCompaniesIn: table.links.ownsCompaniesIn.PRT,
    profitsControlledFrom: table.links.profitsControlledFrom.PRT,
    banksLendTo: by.links.banksLendTo.bisLbs.of({ other: 33_080_000_000 }, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting PT, all countries (5J)',
      note: 'This country publishes only the total, not the borrowers. All pairs come to 33.1 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 154.7 billion dollars in the record by kind (2025).',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(348_643_001_600, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(577_551_175_700, 2025),
    growth: by.economy.growth.of(0.01883970223, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0165, 2031, {
      note: 'Middle of the last three years of the forecast: 1.7, 1.6, 1.6%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02284, 2031, {
      note: 'Middle of the last three years of the forecast: 2.4, 2.3, 2.3%',
    }),
    inflation: by.economy.inflation.of(0.02336016203, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0238962, 2031, {
      note: 'Yearly projections: 2026 3.2%, 2027 3.0%, 2028 2.1%, 2029 2.1%, 2030 1.9%, 2031 1.9%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.032 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.030367 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.021164 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.021371 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.019287 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.019269 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6094415287, 2025),
    investment: by.economy.investment.worldBank.of(0.2097438854, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1704377422, 2025),
    exports: by.economy.exports.worldBank.of(0.4339876367, 2025),
    imports: by.economy.imports.worldBank.of(0.4265816178, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.57587, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(7.3572, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0336, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.125, 2024, {
      note: 'Everything that wears out is 17.7% of GDP, homes 5.2%',
    }),
    homes: by.economy.homes.of(1.3643, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.0379, 2024, {
      at: 'Eurostat nama_10_nfa_st (N111N, all industries, CLV15_MNAC) and nama_10_a64_p5 (N111G, P51G, CLV15_MNAC), 13 years to 2024',
    }),
    resourceRents: by.economy.resourceRents.of(0.0029, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.PRT,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.PRT, estimatedBy(method.kindPayGroup)),
    workForThemselves: table.industries.workForThemselves.PRT,
    peopleInLarge: table.industries.peopleInLarge.PRT,
    salesOfLarge: table.industries.salesOfLarge.PRT,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.PRT,
    soldToHouseholds: table.industries.soldToHouseholds.PRT,
    soldToTheState: table.industries.soldToTheState.PRT,
    soldAsInvestment: table.industries.soldAsInvestment.PRT,
    soldAbroad: table.industries.soldAbroad.PRT,
    groups: estimatedBy(method.groupBySector),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.523, state: 0.106 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.PRT,
    householdsBuy: table.industries.householdsBuy.PRT,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.PRT,
  },

  companies: {
    debt: by.companies.debt.of(0.7722, 2024),
    bankLoans: by.companies.bankLoans.of(0.2451, 2025, {
      at: 'ECB BSI.M.PT.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.32223896634283145,
      2024,
      {
        at: 'Eurostat, PRT, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 180249.3 and bonds 44041.7. Local monetary institutions lent 72275.3 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.27388571097369036, 2024, {
      at: 'Eurostat, PRT, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 180249.3 and bonds 44041.7. Deduct loans of 139331 and bonds of 23529.9 held here from the combined total.',
    }),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.7914, 2025),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0394, 2025, {
      at: 'ECB MIR.M.PT.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.2625, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0976, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0414 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4241 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2103 of GDP) it would be 0.1969.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.024, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.5466, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=PT; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.25, C26 0.90, C28 0.81)',
    }),
    marketValue: by.companies.marketValue.of(0.255826, 2018, { note: note.stockMarketCapShareGdp }),
    pricePerProfit: by.companies.pricePerProfit.of(12.84, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 31 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0578, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.6002, 2023),
    borrowed: by.companies.borrowed.of(0.332, 2025),
    profitTax: by.companies.profitTax.of(0.295, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.15399, 2025),
    debtService: by.companies.debtService.of(0.353, 2026),
    businessesClose: table.companies.businessesClose.PRT,
    businessesOpen: table.companies.businessesOpen.PRT,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.PRT,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.PRT,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.PRT,
    employersClose: table.companies.employersClose.PRT,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.09069, '5_9': 0.02273, '10_plus': 0.01734, all: 0.07095 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.07017, '5_9': 0.02229, '10_plus': 0.01223, all: 0.0222 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.PRT,
    employersLeftAfter1: table.companies.employersLeftAfter1.PRT,
    employersLeftAfter3: table.companies.employersLeftAfter3.PRT,
    employersLeftAfter5: table.companies.employersLeftAfter5.PRT,
    peoplePerPlace: table.companies.peoplePerPlace.PRT,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.2858, employees: 0.5693, employers: 0.1034, helping: 0.04149 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2252, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.495, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, PT, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0273,
        d2: 0.0465,
        d3: 0.0579,
        d4: 0.0674,
        d5: 0.0774,
        d6: 0.0877,
        d7: 0.1,
        d8: 0.1175,
        d9: 0.1489,
        d10: 0.2694,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.3385, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.50876 }, 2020),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: by.households.payTaxes.of(
      {
        d1: 0.0066575,
        d2: 0.01134,
        d3: 0.014801,
        d4: 0.017229,
        d5: 0.037201,
        d6: 0.042152,
        d7: 0.088655,
        d8: 0.10417,
        d9: 0.24127,
        d10: 0.43652,
      },
      2017,
    ),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.40944, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.53323 of GDP, times the share of home loans',
      note: 'Loans for homes are 76.8% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    otherDebt: by.households.otherDebt.of(0.12379, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.53323 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 76.8% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-11',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansSetAnew: estimatedBy(method.loansSetAnew),
    loansGrew: by.households.loansGrew.of(0.104, 2026, {
      at: 'BSI.M.PT.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.292, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.008, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    debtService: by.households.debtService.of(0.061, 2026),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(3.787, 2024),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.0063869,
        business_unlisted: 0.16702,
        deposits: 0.23162,
        equity_listed: 0.044265,
        housing: 0.49939,
        pensions: 0.051318,
      },
      2024,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0377, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.092, q2: 0.044, q3: 0.025, q4: 0.016, q5: 0.008 },
      2015,
    ),
    homes: table.households.homes.PRT,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(12, 2023),
    povertyLine: by.households.povertyLine.of(5560, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 18.51 international dollars of 2021 a day',
      note: '18.51 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1303, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.06942,
        couple_children: 0.5978,
        couple: 0.1181,
        parent_alone: 0.07063,
        wider: 0.144,
      },
      2020,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:199, ',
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
          alone: 0.8513,
          couple_children: 0.9397,
          couple: 0.9117,
          parent_alone: 0.9465,
          wider: 0.7944,
        },
        women: {
          alone: 0.8893,
          couple_children: 0.8408,
          couple: 0.856,
          parent_alone: 0.8075,
          wider: 0.7442,
        },
      },
      2020,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:199, ',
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
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.8945, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.09331,
        own_mortgage: 0.2623,
        own_outright: 0.4591,
        rent_market: 0.1461,
        rent_reduced: 0.03914,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "In the Affordable Rent Program (PAA) the rents are limited by law. General rents are increased with national price index, though a few units are not."',
    }),
    land: by.homes.land.of(0.3073, 2024),
    rentYield: by.homes.rentYield.of(0.04227, 2024),
    tax: estimatedBy(method.homeTaxSplit),
    upkeep: by.homes.upkeep.of(0.001944, 2024, {
      at: 'Table 5, CP043, 2024; Eurostat naio_10_cp16, CPA_F bought by L68A and L68B, 2024',
      note: 'People living in the homes 0.05%, owners 0.15%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
    sold: by.homes.sold.of(0.02489, 2025, {
      at: 'prc_hpi_hsna, all homes, number, 2025 (148632), over cens_21dwop_r3, conventional dwellings, 2021 (5970677)',
    }),
    loanYears: measured(
      years(31),
      from.bancoPortugalLoans2025.at(
        'Executive summary: "the weighted average maturity of new credit for house purchase stood at 31 years"',
        2024,
        'December 2024, all new loans to buy a home. Larger loans weigh more.',
      ),
    ),
    loanToPrice: measured(
      share(0.69),
      from.bancoPortugalLoans2025.at(
        'Executive summary: "The weighted average LTV ratio stabilised at 69%"',
        2024,
        'All of 2024, homes to live in. Divided by the price or the appraisal, whichever is lower.',
      ),
    ),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.1918, 2026, {
      at: 'RAI.M.PT.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 13.5 to 26.4% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.PRT,
    byIndustry: table.baskets.byIndustry.PRT,
    incomeFrom: table.baskets.incomeFrom.PRT,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.72, 2022),
    thefts: by.crime.thefts.of(957.3, 2024),
    police: by.crime.police.of(437.5, 2024),
  },
});

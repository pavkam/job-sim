import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { euro } from '../money/euro';

export const austria = countryModel({
  name: 'Austria',
  code: 'AUT',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(9_206_585, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1414725441, '15_64': 0.6475803565, '65_plus': 0.2109470993 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(81.995, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(51.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(32.4, 2026, {
      note: 'At the age of 51.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(14.51, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.054, christian: 0.639, jewish: 0.001, muslim: 0.083, unaffiliated: 0.224 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, europe/au, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 55.2%, Muslim 8.3%, Orthodox 4.9%, Evangelical Christian 3.8%, Jewish 0.1%, other 5.4%, none 22.4% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.AUT,
    netMigration: by.population.netMigration.of(0.00635, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(4_753_864, 2025),
    employed: by.work.employed.of(4_479_185, 2025),
    unemployed: by.work.unemployed.of(0.05778, 2025),
    outForAYear: by.work.outForAYear.of(0.183657, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:103',
      note: note.longTermUnemployedShare5,
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.1135, 2026),
    placeStaysEmpty: by.work.placeStaysEmpty.of(2.21, 2026, {
      at: 'jvs_q_r21, JOBVAC, NACE B-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 47 quarters, 2015 to 2026',
    }),
    takePart: by.work.takePart.of(0.60758, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.173, 2025),
    selfEmployed: by.work.selfEmployed.of(0.154595, 2025),
    informal: by.work.informal.of(0.05495, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:275',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.05004, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:275',
    }),
    averagePay: by.work.averagePay.of(73860.408, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:275 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.725, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.405, 2026),
    payMedian: by.work.payMedian.of(0.8877, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:275',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02271,
        d2: 0.04281,
        d3: 0.05713,
        d4: 0.06832,
        d5: 0.07968,
        d6: 0.09062,
        d7: 0.1048,
        d8: 0.1231,
        d9: 0.152,
        d10: 0.2588,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.2552, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:103, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.2119, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:103, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.eurostatMinimumWageNotes.of(0, 2026),
    fullTimeHours: by.work.fullTimeHours.of(1.167, 2025),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.98, 2025),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.5154, middle: 0.2013, small: 0.2832 },
      2024,
      {
        at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, AT, 2024',
        note: 'Everyone who works in a company, by the size of the whole company. Without farms and the state. The comparison survey BA:103 (2025) counts workplaces. Workers by the size of their workplace, outside farming and government. A branch of a large company can be small.',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(9.697, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.011243 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.012932 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2017 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 35,752 primary teachers in 2024 and 22,173 pre-primary teachers in 2017, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.AUT, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { teachers: 4, lawyers: 3, primary_teach: 4 },
        2026,
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 246_090,
        '2': 1_021_930,
        '3': 822_771,
        '4': 421_489,
        '5': 764_719,
        '7': 513_831,
        '8': 223_927,
        '96': 464_428,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.AUT,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.55, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(60, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(1, 2019, {
      note: 'ILO also has 2021 (99.0%), a pandemic year, not used',
    }),
    assistance: by.jobLoss.assistance.of(0.51, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.55, m10: 0.51 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m10: '10' },
      ),
      note: { m1: '', m10: 'Holds to month 60, the last in the table' },
    }),
    notice: by.jobLoss.notice.of({ y1: 0.462, y5: 0.462, y10: 0.462 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Austria, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 2 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.0831, 2025),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(8.54, 2025),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(6, 2026, {
      at: '"The duration of a short-time work project may not exceed 6 months."',
      note: 'It can be done again, up to 24 months in all',
    }),
    shortTimePay: estimatedBy(method.shortTime),
    shortTimeCompanyPays: by.jobLoss.shortTimeCompanyPays.of(0, 2026, {
      note: 'The state gives back to the company what people get',
    }),
    shortTimeContributions: estimatedBy(method.shortTime),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(62.75, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 65, women 60.5',
    }),
    pension: by.leavingWork.pension.of(0.741, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.429617, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 43.34% of GDP; over IMF WoRLD revenue G1 2024 (51.36% of GDP): 84.4% of the state income; times the state income of the WEO, 50.92% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.55095742, 2025),
    onWelfare: by.state.onWelfare.of(0.227359, 2025),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.0131286, 2025),
    onHealth: by.state.onHealth.of(0.08532197, 2023),
    onPolice: by.state.onPolice.of(0.0069682, 2025),
    onPrisons: by.state.onPrisons.of(0.0014472, 2025),
    balance: by.state.balance.imfOutlookModelled.of(-0.04178427, 2025),
    debt: by.state.debt.imfOutlookModelled.of(0.81391623, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.606317, 2025, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.GG.CD / (DP.DOD.DECX.CR.GG.CD + DP.DOD.DECD.CR.GG.CD), general government, 2025Q4',
    }),
    interestPaid: by.state.interestPaid.worldBank.of(0.017567, 2024, {
      note: "Interest paid by the central government, 1.4% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.61% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(12.4, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Austria',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.149366, 2025),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0299075, 2025),
    trusted: by.state.trusted.of(0.258, 2021),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, AUT: "Austria has no sovereign wealth fund."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.03348, 2025, {
      note: 'End of 2025. loans and deposits 16.3, bonds 1.5, shares 1.6 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.6614, banks: 0.1193, central_bank: 0.1762, funds: 0.02593, others: 0.01716 },
      2025,
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.03795, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of(
      { other: 0.00129, EUR: 0.99864, USD: 0.00007 },
      2025,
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
        other: 0.0337053,
        consumption: 0.112026,
        income: 0.0943692,
        profit: 0.029726,
        property: 0.00419964,
        social: 0.154553,
        trade: 0.0010379,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 43.34% of GDP; this kind is ',
          {
            other: '7.8%',
            consumption: '26.1%',
            income: '22.0%',
            profit: '6.9%',
            property: '1.0%',
            social: '36.0%',
            trade: '0.2%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 2.37 billion EUR in 2024 for the whole state, published by the OECD under heading 1300. That is 1.11% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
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
      at: 'Appendix II.9, pp. 19-23: Austria, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03104, 2026, {
      note: 'From December to December: 3.5%',
    }),
    targetSince: by.money.targetSince.of(1999, 1999),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0181, 2026),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.369, 2025),
    capital: by.banks.capital.of(0.0854, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1916, 2020),
    badLoans: by.banks.badLoans.of(0.02933431486, 2024),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(64_630_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty AT',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.01423, households: 0.02575 },
      2026,
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.4541, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.3627, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest AT, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 22.3% is imported as it is or bought abroad and 14.0% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0163, 2025, {
      note: 'Exports of fuel 0.9% of GDP, imports 2.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0038, 2025, {
      note: 'Exports of ores and metals 1.4% of GDP, imports 1.7%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0043, 2025, {
      note: 'Exports of food 3.4% of GDP, imports 3.8%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0493415, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0310647, 2025),
    sentHome: by.abroad.sentHome.of(0.00658005, 2025),
    sentAway: by.abroad.sentAway.of(0.0188012, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.04027, EUR: 0.8957, USD: 0.064 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.0113, EUR: 0.9261, USD: 0.0626 },
      2023,
      { note: note.importsBilledIn2 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.061, fuel: 0.0209, metals: 0.0236 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0686, fuel: 0.0574, metals: 0.0322 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 2.52,
        bonds: 0.4494,
        derivatives: 0.04156,
        direct: 0.7549,
        loans: 0.6806,
        reserves: 0.09124,
        shares: 0.5026,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 2.217,
        bonds: 0.8239,
        derivatives: 0.0388,
        direct: 0.5772,
        loans: 0.5807,
        shares: 0.1968,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.08565,
        bonds: 0.0115,
        direct: 0.05324,
        loans: 0.01377,
        reserves: 0.0003323,
        shares: 0.006808,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.06618, bonds: 0.01975, direct: 0.03119, loans: 0.01066, shares: 0.004576 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.009757, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=AT; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.AUT,
  },

  links: {
    sellsTo: table.links.sellsTo.AUT,
    holdsStateBondsOf: table.links.holdsStateBondsOf.AUT,
    holdsBondsOf: table.links.holdsBondsOf.AUT,
    holdsSharesOf: table.links.holdsSharesOf.AUT,
    ownsCompaniesIn: table.links.ownsCompaniesIn.AUT,
    profitsControlledFrom: table.links.profitsControlledFrom.AUT,
    banksLendTo: table.links.banksLendTo.AUT,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(585_552_839_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(714_401_440_900, 2025),
    growth: by.economy.growth.of(0.006670555171, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.00805, 2031, {
      note: 'Middle of the last three years of the forecast: 1.0, 0.8, 0.8%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02084, 2031, {
      note: 'Middle of the last three years of the forecast: 2.1, 2.1, 2.1%',
    }),
    inflation: by.economy.inflation.of(0.035271944, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0246359, 2031, {
      note: 'Yearly projections: 2026 3.1%, 2027 3.3%, 2028 2.1%, 2029 2.1%, 2030 2.1%, 2031 2.1%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.031038 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.032647 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.020979 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.021076 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.021076 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.021076 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5175530928, 2025),
    investment: by.economy.investment.worldBank.of(0.2361370286, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2163576685, 2025),
    exports: by.economy.exports.worldBank.of(0.5487187875, 2025),
    imports: by.economy.imports.worldBank.of(0.5248557068, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.62058, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.6297, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0448, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.177, 2024),
    homes: by.economy.homes.of(1.7412, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.0183, 2024),
    resourceRents: by.economy.resourceRents.of(0.0012, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.544, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.AUT,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.AUT, estimatedBy(method.kindPayGroup)),
    workForThemselves: table.industries.workForThemselves.AUT,
    peopleInLarge: table.industries.peopleInLarge.AUT,
    salesOfLarge: table.industries.salesOfLarge.AUT,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.AUT,
    soldToHouseholds: table.industries.soldToHouseholds.AUT,
    soldToTheState: table.industries.soldToTheState.AUT,
    soldAsInvestment: table.industries.soldAsInvestment.AUT,
    soldAbroad: table.industries.soldAbroad.AUT,
    groups: estimatedBy(method.groupBySector),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.371, state: 0.096 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.AUT,
    householdsBuy: table.industries.householdsBuy.AUT,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.AUT,
  },

  companies: {
    debt: by.companies.debt.of(0.89, 2024),
    bankLoans: by.companies.bankLoans.of(0.4682, 2025),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.4907510484871342,
      2024,
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.23925726670877276, 2024),
    bankLoansWithMovingRate: estimatedBy(method.loansMovingRate),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.4566, 2025),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0367, 2025),
    cash: by.companies.cash.eurostatFinAccounts.of(0.2193, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1173, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0445 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.3794 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2486 of GDP) it would be 0.1789.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.06, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.5222, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=AT; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.32, C26 0.71, C28 0.61)',
    }),
    marketValue: by.companies.marketValue.of(0.36059, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(16.71, 2026),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0459, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(2.1481, 2023),
    borrowed: by.companies.borrowed.of(0.423, 2025),
    profitTax: by.companies.profitTax.of(0.23, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.20775, 2025),
    businessesClose: table.companies.businessesClose.AUT,
    businessesOpen: table.companies.businessesOpen.AUT,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.AUT,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.AUT,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.AUT,
    employersClose: table.companies.employersClose.AUT,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.112, '5_9': 0.01774, '10_plus': 0.005848, all: 0.07839 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.07635, '5_9': 0.01689, '10_plus': 0.001855, all: 0.01316 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.AUT,
    employersLeftAfter1: table.companies.employersLeftAfter1.AUT,
    employersLeftAfter3: table.companies.employersLeftAfter3.AUT,
    employersLeftAfter5: table.companies.employersLeftAfter5.AUT,
    peoplePerPlace: table.companies.peoplePerPlace.AUT,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3881, employees: 0.2238, employers: 0.1596, helping: 0.2286 },
      2020,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:103, ECO_AGGREGATE_AGR, 2020',
        note: note.farmWorkersByStatus5,
      },
    ),
    familiesMake: by.farms.familiesMake.of(0.9246, 2023),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0283,
        d2: 0.049,
        d3: 0.0613,
        d4: 0.071,
        d5: 0.0821,
        d6: 0.0931,
        d7: 0.1047,
        d8: 0.12,
        d9: 0.1428,
        d10: 0.2477,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.312, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.51513 }, 2021),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.32098, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.44013 of GDP, times the share of home loans',
      note: 'Loans for homes are 72.9% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2026-Q2',
    }),
    otherDebt: by.households.otherDebt.of(0.11915, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.44013 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 72.9% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2026-Q2',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansSetAnew: estimatedBy(method.loansSetAnew),
    loansGrew: by.households.loansGrew.of(0.0201, 2026),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.209, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.011, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(3.302, 2025, {
      note: note.householdWealth2,
    }),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.025031,
        business_unlisted: 0.13907,
        deposits: 0.21093,
        equity_listed: 0.1018,
        housing: 0.4418,
        pensions: 0.081372,
      },
      2025,
      {
        note: {
          equity_listed: 'Investment fund shares are counted here although some funds hold bonds',
          housing:
            'Dwellings only: the value of the land under them is not published for this country, so housing is understated',
          rest: '',
        },
      },
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.041, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.125, q2: 0.088, q3: 0.065, q4: 0.045, q5: 0.022 },
      2020,
    ),
    homes: table.households.homes.AUT,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRuleFilled),
    rentContract: by.households.rentContract.of(36, 2023, { note: note.rentContractMonths2 }),
    povertyLine: by.households.povertyLine.of(14_200, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 36.609 international dollars of 2021 a day',
      note: '36.61 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1216, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1956,
        couple_children: 0.4845,
        couple: 0.1871,
        parent_alone: 0.04421,
        wider: 0.08857,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:103, ',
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
          alone: 0.8372,
          couple_children: 0.9247,
          couple: 0.9085,
          parent_alone: 0.9311,
          wider: 0.8657,
        },
        women: {
          alone: 0.8259,
          couple_children: 0.8208,
          couple: 0.8766,
          parent_alone: 0.7922,
          wider: 0.7998,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:103, ',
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
    online: by.households.online.of(0.9193, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      { other: 0.08353, own_mortgage: 0.1648, own_outright: 0.3139, rent_market: 0.437 },
      2024,
      {
        note: {
          rent_market:
            'Share of households. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
          rest: 'Share of households.',
        },
      },
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "Rent control only applies to the housing stock built before 1945-53. In selected cases, rent increases can take place biannualy (Richtwert) or when CPI reaches a threshold of 5% (Kategorienmiete)."',
    }),
    land: by.homes.land.of(0.4675, 2024),
    rentYield: by.homes.rentYield.of(0.02366, 2025),
    tax: by.homes.tax.of(0.00009971, 2025),
    upkeep: by.homes.upkeep.of(0.006175, 2025, {
      at: 'Table 5, CP043, 2025; Eurostat naio_10_cp16, CPA_F bought by L68A and L68B, 2023',
    }),
    taxOfGdp: by.homes.taxOfGdp.of(0.0003253, 2025),
    sold: by.homes.sold.of(0.01122, 2025),
    loanYears: estimatedBy(method.homeLendingMedian),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.2021, 2026),
  },

  baskets: {
    spending: table.baskets.spending.AUT,
    byIndustry: table.baskets.byIndustry.AUT,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.876, 2023),
    thefts: by.crime.thefts.of(1912.7, 2024),
    police: by.crime.police.of(357.8, 2024),
  },
});

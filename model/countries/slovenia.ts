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

export const slovenia = countryModel({
  name: 'Slovenia',
  code: 'SVN',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(2_132_979, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1448226607, '15_64': 0.633065857, '65_plus': 0.2221114823 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(82.285, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(51.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31.5, 2026, {
      note: 'At the age of 51.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(18.85, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.05, christian: 0.74, muslim: 0.03, unaffiliated: 0.18 },
      2019,
      {
        at: 'The World Factbook, edition of January 2026, europe/si, People and Society: Religions',
        note: 'The Factbook lists: Catholic 69%, Orthodox 4%, Muslim 3%, Christian 1%, other 3%, atheist 14%, non-believer/agnostic 4%, refused to answer 2% (2019 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.SVN,
    netMigration: by.population.netMigration.of(0.00396, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(1_044_776, 2025),
    employed: by.work.employed.of(1_004_029, 2025),
    unemployed: by.work.unemployed.of(0.039001, 2025),
    outForAYear: by.work.outForAYear.of(0.287502, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:446',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0917, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 25.1%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(1.7, 2026, {
      note: '0.752 months in 2015, the shortest year, and 2.47 in 2022, the longest. Open places in all kinds of business.',
    }),
    takePart: by.work.takePart.of(0.57707, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.2312, 2025, {
      at: 'DF_TABLE3_EMP_SECTOR, SVN, EMP, persons, S13 with S11001 and S12001 over all at work, 2025',
      note: 'People who work in the government sector of the national accounts and in companies that the state owns',
    }),
    selfEmployed: by.work.selfEmployed.of(0.137943, 2025),
    informal: by.work.informal.of(0.03345, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:445',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.02603, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:445',
    }),
    averagePay: by.work.averagePay.of(44333.1, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:445 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.634, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.22, 2026),
    payMedian: by.work.payMedian.of(0.8637, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:445',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02934,
        d2: 0.05648,
        d3: 0.0656,
        d4: 0.07396,
        d5: 0.08305,
        d6: 0.09332,
        d7: 0.1062,
        d8: 0.123,
        d9: 0.1481,
        d10: 0.221,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.1529, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:446, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.1122, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:446, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.585, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.039, 2025, {
      at: 'lfsa_ewhuis, SI, 2025, employees, all occupations: full-time 40.4 over all 38.9 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.656, 2025),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.4441, middle: 0.1854, small: 0.3705 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, SI, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(11.516, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.007083 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.015361 }, 2018, {
          at: 'SE.PRM.TCHR 2017 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 8,797 primary teachers in 2017 and 6,626 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 1.84, nurses: 1.14 }, 2024),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.SVN, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { teachers: 1, lawyers: 4, primary_teach: 4 },
        2026,
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 36_592,
        '2': 238_339,
        '3': 151_840,
        '4': 81_603,
        '5': 134_690,
        '7': 137_636,
        '8': 89_780,
        '96': 133_551,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.SVN,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.42, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(9, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.297, 2018, {
      note: 'ILO also has 2021 (39.1%), a pandemic year, not used',
    }),
    assistance: by.jobLoss.assistance.of(0.35, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.42, m10: 0 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m10: '10' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 1.187, y10: 1.516 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Slovenia, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.29',
          y5: '5 years of tenure: 5.14',
          y10: '10 years of tenure: 6.57',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.2, y5: 1, y10: 2.5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Slovenia, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 0.87',
          y5: '5 years of tenure: 4.33',
          y10: '10 years of tenure: 10.83',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.0986, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 84.6 of 858.2 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(7.05, 2025, {
      at: 'lfsa_etgadc, SI, 2025, 15 to 64 years, both sexes; 98% of them said how long',
    }),
    shortTimeMonths: measured(
      months(0),
      from.lawSvn.at(
        '"Employers can use it from December 5, 2025 until March 5, 2026"',
        2026,
        'The law has shorter hours, but only when the government switches them on, so nobody can count on them in a slump',
      ),
    ),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(62, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 62, women 62',
    }),
    pension: by.leavingWork.pension.of(0.459, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.391576, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 38.28% of GDP; over IMF WoRLD revenue G1 2024 (45.58% of GDP): 84.0% of the state income; times the state income of the WEO, 46.62% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.49133562, 2025),
    onWelfare: by.state.onWelfare.of(0.170503, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00299515, 2024),
    onHealth: by.state.onHealth.of(0.0680327797, 2023),
    onPolice: by.state.onPolice.of(0.00690642, 2024),
    onPrisons: by.state.onPrisons.of(0.00122628, 2024),
    balance: by.state.balance.imfOutlook.of(-0.02510022, 2025),
    debt: by.state.debt.imfOutlook.of(0.65088021, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.eurostatGov10ddGgd.of(0.571704, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.018754, 2024, {
      note: "Interest paid by the central government, 1.2% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.25% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(9.3, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Slovenia',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.118651, 2025),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0311333, 2025),
    trusted: by.state.trusted.of(0.279, 2023),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    assetsAbroad: by.state.assetsAbroad.of(0.09959, 2025, {
      note: 'End of 2025. loans and deposits 6.5, bonds 0.9, shares 0.6 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.5717, banks: 0.1064, central_bank: 0.283, funds: 0.02292, others: 0.01591 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, SI, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.05478, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of(
      { other: 0.00064, EUR: 0.99936 },
      2025,
      {
        at: 'gov_10dd_dcur, S13, GD, SI, 2025, currency of issue NAC, FOR, EUR, USD',
        note: {
          other: 'Dollars are in here too: the country does not report them apart.',
          EUR: '',
        },
      },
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
        other: 0.000534093,
        consumption: 0.128454,
        income: 0.0543261,
        profit: 0.0272356,
        property: 0.00726256,
        social: 0.172368,
        trade: 0.00139632,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 38.28% of GDP; this kind is ',
          {
            other: '0.1%',
            consumption: '32.8%',
            income: '13.9%',
            profit: '7.0%',
            property: '1.9%',
            social: '44.0%',
            trade: '0.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 3.2 million EUR in 2024 for the whole state, published by the OECD under heading 1300. That is 0.01% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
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
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, SVN, 2025, over the average wage 30135',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.166 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, SVN, 2025, over the average wage 30135',
    }),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Slovenia, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03534, 2026, {
      note: 'From December to December: 3.9%',
    }),
    targetSince: by.money.targetSince.of(2007, 2007),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0164, 2026, {
      at: 'MIR.M.SI.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.SI.N.A.L22.A.1.U2, 2026-10',
    }),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.227, 2025, {
      note: 'Of companies’ money 22%, of people’s 23%',
    }),
    capital: by.banks.capital.of(0.1032, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1829, 2020),
    badLoans: by.banks.badLoans.of(0.02374931215, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(4_557_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SI',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.0003376, households: 0.006462 },
      2026,
      {
        at: {
          companies:
            'BSI.M.SI.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.SI.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.SI.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.SI.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.3401, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.4555, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SI, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 31.6% is imported as it is or bought abroad and 13.9% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0313, 2025, {
      note: 'Exports of fuel 4.3% of GDP, imports 7.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0049, 2025, {
      note: 'Exports of ores and metals 3.2% of GDP, imports 3.7%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0219, 2025, {
      note: 'Exports of food 4.4% of GDP, imports 6.6%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0495362, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0372601, 2025),
    sentHome: by.abroad.sentHome.of(0.0135254, 2025),
    sentAway: by.abroad.sentAway.of(0.00737935, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.01809, EUR: 0.9605, USD: 0.02138 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.03577, EUR: 0.882, USD: 0.08226 },
      2023,
      { note: note.importsBilledIn3 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0372, fuel: 0.0461, metals: 0.0296 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0579, fuel: 0.0747, metals: 0.0344 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.451,
        bonds: 0.3723,
        derivatives: 0.02933,
        direct: 0.2431,
        loans: 0.5811,
        reserves: 0.04413,
        shares: 0.1813,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.322,
        bonds: 0.3225,
        derivatives: 0.009399,
        direct: 0.4291,
        loans: 0.4894,
        shares: 0.07129,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.02963,
        bonds: 0.007679,
        direct: 0.01017,
        loans: 0.008849,
        reserves: 0.0008544,
        shares: 0.002074,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.04482, bonds: 0.005614, direct: 0.02744, loans: 0.008075, shares: 0.003692 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.000961, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=SI; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.SVN,
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    holdsStateBondsOf: table.links.holdsStateBondsOf.SVN,
    holdsBondsOf: table.links.holdsBondsOf.SVN,
    holdsSharesOf: table.links.holdsSharesOf.SVN,
    ownsCompaniesIn: table.links.ownsCompaniesIn.SVN,
    profitsControlledFrom: table.links.profitsControlledFrom.SVN,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(80_421_666_010, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(127_475_655_000, 2025),
    growth: by.economy.growth.of(0.01544722007, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.021, 2031, {
      note: 'Middle of the last three years of the forecast: 2.1, 2.1, 2.1%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02223, 2031, {
      note: 'Middle of the last three years of the forecast: 2.1, 2.3, 2.2%',
    }),
    inflation: by.economy.inflation.of(0.02374208739, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0242187, 2031, {
      note: 'Yearly projections: 2026 3.5%, 2027 2.5%, 2028 2.2%, 2029 2.2%, 2030 2.1%, 2031 2.1%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.035343 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.025132 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.021562 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.021528 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.020912 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.020912 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5090102697, 2025),
    investment: by.economy.investment.worldBank.of(0.2120443057, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2151852059, 2025),
    exports: by.economy.exports.worldBank.of(0.7795973364, 2025),
    imports: by.economy.imports.worldBank.of(0.7251645123, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.61927, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(6.4911, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0455, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.154, 2024, {
      note: 'Everything that wears out is 18.2% of GDP, homes 2.9%',
    }),
    homes: by.economy.homes.of(0.9132, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.0314, 2024),
    resourceRents: by.economy.resourceRents.of(0.0019, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.514, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.SVN,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.SVN, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.8302,
            construction: 0.2255,
            info_comms: 0.1762,
            admin_support: 0.1484,
            education: 0.04902,
            arts_sport: 0.271,
            personal_household: 0.3082,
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
          { mining: 0.02681, utilities: 0.0183, real_estate: 0.178 },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { mining: 'B,', utilities: 'D E,', real_estate: 'L,' },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.eurostatNamaEmp.of({ public_admin: 0.001555 }, 2025, {
          note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 51,450 people at work and 51,370 employees in 2025. They report 80 people working for themselves. The labour survey gives 0.41% for O in 2025. It uses a different way of counting workers.',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.SVN,
    salesOfLarge: table.industries.salesOfLarge.SVN,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.SVN,
    soldToHouseholds: table.industries.soldToHouseholds.SVN,
    soldToTheState: table.industries.soldToTheState.SVN,
    soldAsInvestment: table.industries.soldAsInvestment.SVN,
    soldAbroad: table.industries.soldAbroad.SVN,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.436, state: 0.285 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.SVN,
    householdsBuy: table.industries.householdsBuy.SVN,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.SVN,
  },

  companies: {
    debt: by.companies.debt.of(0.3763, 2024),
    bankLoans: by.companies.bankLoans.of(0.1631, 2025, {
      at: 'ECB BSI.M.SI.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.3995501178262836,
      2024,
      {
        at: 'Eurostat, SVN, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 24631.3 and bonds 575.3. Local monetary institutions lent 10071.3 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.29449429911213726, 2024, {
      at: 'Eurostat, SVN, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 24631.3 and bonds 575.3. Deduct loans of 17319.2 and bonds of 464.2 held here from the combined total.',
    }),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.5313, 2025),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0394, 2025, {
      at: 'ECB MIR.M.SI.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.1878, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0929, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0354 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.3807 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2054 of GDP) it would be 0.1722.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0119, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.574, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=SI; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.27, C26 0.79, C28 0.77)',
    }),
    marketValue: by.companies.marketValue.of(0.257831, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(13.57, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 12 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0578, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(2.0823, 2023),
    borrowed: by.companies.borrowed.of(0.286, 2025),
    profitTax: by.companies.profitTax.of(0.22, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.12204, 2025),
    businessesClose: table.companies.businessesClose.SVN,
    businessesOpen: table.companies.businessesOpen.SVN,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.SVN,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.SVN,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.SVN,
    employersClose: table.companies.employersClose.SVN,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.1038, '5_9': 0.01006, '10_plus': 0.004447, all: 0.08023 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.06604, '5_9': 0.01, '10_plus': 0.002084, all: 0.01318 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.SVN,
    employersLeftAfter1: table.companies.employersLeftAfter1.SVN,
    employersLeftAfter3: table.companies.employersLeftAfter3.SVN,
    employersLeftAfter5: table.companies.employersLeftAfter5.SVN,
    peoplePerPlace: table.companies.peoplePerPlace.SVN,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3557, employees: 0.1698, employers: 0.0397, helping: 0.4348 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:446, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.8978, 2020, {
      at: 'ef_m_farmleg, standard output in euro, legal form, SI, 2020',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0412,
        d2: 0.0592,
        d3: 0.0688,
        d4: 0.0768,
        d5: 0.0851,
        d6: 0.0949,
        d7: 0.1056,
        d8: 0.1204,
        d9: 0.1417,
        d10: 0.2063,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.2468, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.44472 }, 2021),
      estimatedBy(method.wealthDeciles),
    ),
    spend: by.households.spend.oecdDna.of(
      {
        d1: 0.05707,
        d2: 0.08201,
        d3: 0.0805,
        d4: 0.08986,
        d5: 0.09854,
        d6: 0.10989,
        d7: 0.10784,
        d8: 0.12296,
        d9: 0.10234,
        d10: 0.14899,
      },
      2022,
    ),
    save: by.households.save.of(
      {
        d1: -0.3844,
        d2: -0.3844,
        d3: -0.1228,
        d4: -0.1228,
        d5: 0.0328,
        d6: 0.0328,
        d7: 0.1753,
        d8: 0.1753,
        d9: 0.3763,
        d10: 0.3763,
      },
      2022,
    ),
    payTaxes: by.households.payTaxes.of(
      {
        d1: 0.019152,
        d2: 0.02752,
        d3: 0.03144,
        d4: 0.035096,
        d5: 0.061107,
        d6: 0.068144,
        d7: 0.10404,
        d8: 0.11863,
        d9: 0.21779,
        d10: 0.31708,
      },
      2022,
    ),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.15318, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.24307 of GDP, times the share of home loans',
      note: 'Loans for homes are 63.0% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.089892, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.24307 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 63.0% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansSetAnew: estimatedBy(method.loansSetAnew),
    loansGrew: by.households.loansGrew.of(0.0839, 2026, {
      at: 'BSI.M.SI.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.239, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.009, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(3.625, 2024),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.0028456,
        business_unlisted: 0.088779,
        deposits: 0.16012,
        equity_listed: 0.036654,
        housing: 0.67425,
        pensions: 0.037357,
      },
      2024,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0078, 2024),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.044, q2: 0.028, q3: 0.012, q4: 0.007, q5: 0.004 },
      2020,
    ),
    homes: table.households.homes.SVN,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(8024, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 26.456 international dollars of 2021 a day',
      note: '26.46 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.0697, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1365,
        couple_children: 0.5177,
        couple: 0.1014,
        parent_alone: 0.01935,
        wider: 0.2251,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:446, ',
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
          alone: 0.8977,
          couple_children: 0.9649,
          couple: 0.9448,
          parent_alone: 0.9276,
          wider: 0.8983,
        },
        women: {
          alone: 0.9,
          couple_children: 0.8984,
          couple: 0.8695,
          parent_alone: 0.8815,
          wider: 0.8566,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:446, ',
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
    online: by.households.online.of(0.9157, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.1538,
        own_mortgage: 0.1267,
        own_outright: 0.6123,
        rent_market: 0.07159,
        rent_reduced: 0.03559,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(0, 2023),
    land: by.homes.land.of(0.6586, 2024),
    rentYield: by.homes.rentYield.of(0.02014, 2024),
    tax: by.homes.tax.of(0.000504, 2024),
    upkeep: by.homes.upkeep.of(0.001851, 2024, {
      at: 'Table 5, CP043, 2024; Eurostat naio_10_cp16, CPA_F bought by L68A and L68B, 2024',
      note: 'People living in the homes 0.09%, owners 0.10%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: by.homes.taxOfGdp.of(0.001338, 2025),
    sold: by.homes.sold.of(0.01274, 2025, {
      at: 'prc_hpi_hsna, all homes, number, 2025 (11009), over cens_21dwop_r3, conventional dwellings, 2021 (864323)',
    }),
    loanYears: measured(
      years(18),
      from.bankaSlovenijeLoans2025.at(
        'Text of the page: "The average maturity of housing loans hovers around the 18-year mark"',
        2024,
        'The bank says around 18 years, for all housing loans. Not only for homes to live in.',
      ),
    ),
    loanToPrice: measured(
      share(0.63),
      from.bankaSlovenijeStability2026.at(
        'Chapter 5, text on table 5.2: "The average LTV for loans for primary residences stood at approximately 63% in the second quarter of 2026"',
        2026,
        'Homes to live in, April to June 2026 alone. It was about 67% at the end of 2024 and 65% in the spring of 2025. For second homes it is 54%.',
      ),
    ),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.01614, 2026, {
      at: 'RAI.M.SI.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 0.6 to 2.4% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.SVN,
    byIndustry: table.baskets.byIndustry.SVN,
    incomeFrom: table.baskets.incomeFrom.SVN,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.566, 2023),
    thefts: by.crime.thefts.of(1575.8, 2024),
    police: by.crime.police.of(321.1, 2024),
  },
});

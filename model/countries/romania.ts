import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, ofGdp, ratio, share, words, years } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const romania = countryModel({
  name: 'Romania',
  code: 'ROU',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(19_042_237, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1555528513, '15_64': 0.6430631049, '65_plus': 0.2013840438 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(76.459, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(50.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(28.3, 2026, {
      note: 'At the age of 50.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(9.62, 2021),
    beliefs: by.population.beliefs.of({ other: 0.047, christian: 0.953 }, 2021, {
      at: 'The World Factbook, edition of January 2026, europe/ro, People and Society: Religions',
      note: 'The Factbook lists: Romanian Orthodox 85.3%, Roman Catholic 4.5%, Reformed 3%, Pentecostal 2.5%, other 4.7% (2021 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.ROU,
    netMigration: by.population.netMigration.of(-0.00083, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(8_240_502, 2025),
    employed: by.work.employed.of(7_737_831, 2025),
    unemployed: by.work.unemployed.of(0.061, 2025),
    outForAYear: by.work.outForAYear.of(0.351305, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:436',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.047, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 13.4%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(1.12, 2026, {
      note: '0.799 months in 2024, the shortest year, and 1.64 in 2016, the longest. Open places in all kinds of business.',
    }),
    takePart: by.work.takePart.of(0.51608, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.1796, 2025),
    selfEmployed: by.work.selfEmployed.of(0.130683, 2025),
    informal: by.work.informal.of(0.03161, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:439',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.01386, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:439',
    }),
    averagePay: by.work.averagePay.of(20668.86, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:439 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.584, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.569, 2026),
    payMedian: by.work.payMedian.of(0.9013, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:439',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02443,
        d2: 0.04654,
        d3: 0.06442,
        d4: 0.07442,
        d5: 0.08835,
        d6: 0.09675,
        d7: 0.1097,
        d8: 0.1262,
        d9: 0.1498,
        d10: 0.2193,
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
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.605, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.002, 2025, {
      at: 'lfsa_ewhuis, RO, 2025, employees, all occupations: full-time 40.2 over all 40.1 hours',
    }),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.15, 2017, {
      at: 'ILR_CBCT_NOC_RT_A (XX:8279), 2017',
    }),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.4932, middle: 0.1866, small: 0.3202 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, RO, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(10.103, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.008924 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.010788 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 48,755 primary teachers in 2024 and 34,720 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.ROU, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { teachers: 0, lawyers: 4, primary_teach: 0 },
        2026,
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 212_593,
        '2': 1_427_897,
        '3': 573_323,
        '4': 393_168,
        '5': 1_431_730,
        '7': 1_322_320,
        '8': 1_079_917,
        '96': 1_296_882,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.ROU,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.28, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(12, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.099, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.07, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.28, m13: 0 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m13: '13' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 0.923, y5: 0.923, y10: 0.923 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Romania, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.0187, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 124.9 of 6687.2 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(4.21, 2025, {
      at: 'lfsa_etgadc, RO, 2025, 15 to 64 years, both sexes; 87% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(0, 2026, {
      at: '"following the declaration of a state of siege or emergency"',
      note: 'Only in an emergency',
    }),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(63.6, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 65, women 62.2',
    }),
    pension: by.leavingWork.pension.of(0.522, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.989, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.318051, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 27.78% of GDP; over IMF WoRLD revenue G1 2024 (31.25% of GDP): 88.9% of the state income; times the state income of the WEO, 35.78% of GDP (2025)',
    }),
    spends: by.state.spends.eurostatEdp.of(0.434, 2025),
    onWelfare: by.state.onWelfare.of(0.127473, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.000318948, 2023),
    onHealth: by.state.onHealth.of(0.043310914, 2023),
    onPolice: by.state.onPolice.of(0.0137875, 2023),
    onPrisons: by.state.onPrisons.of(0.00117458, 2023),
    balance: by.state.balance.imfOutlook.of(-0.07620158, 2025),
    debt: by.state.debt.eurostatEdp.of(0.589, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.429035, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.042849, 2025, {
      note: "Interest bill 2.6% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (4.08% in 2024)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(6.4, 2026),
    dueWithinYear: by.state.dueWithinYear.of(0.163553, 2025),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0693833, 2025),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.05171, 2025, {
      at: 'IMF IIP, assets, ROU, 2025: O_FL1_S13 + P_F5_S13_MV',
      note: 'End of 2025. loans and deposits 22.2, shares 0.0 billion dollars. Not reported: bonds, so the whole may be larger. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.5001, banks: 0.2462, central_bank: 0.001345, funds: 0.1662, others: 0.08617 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, RO, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.0605, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of(
      { other: 0.00177, EUR: 0.42906, own: 0.47139, USD: 0.09778 },
      2025,
      { at: 'gov_10dd_dcur, S13, GD, RO, 2025, currency of issue NAC, FOR, EUR, USD' },
    ),
    budgetRule: by.state.budgetRule.euProtocol12.of({ number: 1 }, 2026),
    ruleLimits: joined(
      measured(
        ofGdp({
          national: { debt: 0.6, freeze_pay: 0.5, freeze_social: 0.55, structural_deficit: 0.005 },
        }),
        from.rouLaw692010.at(
          {
            'national.debt':
              'Art. 9: "Datoria publică, conform metodologiei Uniunii Europene, nu va depăși 60% din produsul intern brut"',
            'national.freeze_pay':
              'Art. 13.2: "înghețarea cheltuielilor totale privind salariile din sectorul public"',
            'national.freeze_social':
              'Art. 13.3: "înghețarea cheltuielilor totale privind asistența socială din sistemul public"',
            'national.structural_deficit':
              'Art. 7: "al administrației publice de -0,5% din produsul intern brut la prețurile pieței"',
          },
          2015,
          {
            'national.debt':
              'Above it the government must bring debt down (Art. 10) and act by law within the next half-year (Art. 13.4). The government wrote in 2026 that parts of this law are being changed to fit the new European rules',
            'national.freeze_pay':
              'A step by the level of debt: above 50% of GDP a law must freeze the total pay of the public sector, at the latest in the half-year after. The law names no end: it holds while debt is above the step. It does not apply in extraordinary circumstances (Art. 13.5)',
            'national.freeze_social':
              'A step by the level of debt: above 55% of GDP a law must also freeze the total of social assistance, at the latest in the half-year after. The law names no end: it holds while debt is above the step. It does not apply in extraordinary circumstances (Art. 13.5)',
            'national.structural_deficit':
              'Leaving the business cycle out. 1% when debt is far below 60% of GDP',
          },
        ),
        method.budgetRules,
      ),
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
        other: 0.000393804,
        consumption: 0.122809,
        income: 0.0364126,
        profit: 0.0276729,
        property: 0.00580161,
        social: 0.124044,
        trade: 0.000916824,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 27.78% of GDP; this kind is ',
          {
            other: '0.1%',
            consumption: '38.6%',
            income: '11.4%',
            profit: '8.7%',
            property: '1.8%',
            social: '39.0%',
            trade: '0.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: the OECD has a small correction below zero under heading 1300 for 2024, no tax',
          rest: '',
        },
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxLaws),
    incomeTaxTakes: estimatedBy(method.taxLaws),
    workerPaysFrom: measured(
      ratio({ s1: 0 }),
      from.taxLawRou.at(
        'tax_law_rou, art. 78, 138, 156 and 220^3; tax_law_rou_free, art. 77; tax_law_rou_minimum, preamble; over average pay 119616',
        2025,
        'Pensions 25% and health 10%, without a ceiling',
      ),
      method.contributionSteps,
    ),
    workerPays: measured(
      share({ s1: 0.35 }),
      from.taxLawRou.at(
        'tax_law_rou, art. 78, 138, 156 and 220^3; tax_law_rou_free, art. 77; tax_law_rou_minimum, preamble; over average pay 119616',
        2025,
        'Pensions 25% and health 10%, without a ceiling',
      ),
      method.contributionSteps,
    ),
    companyPaysFrom: measured(
      ratio({ s1: 0 }),
      from.taxLawRou.at(
        'tax_law_rou, art. 78, 138, 156 and 220^3; tax_law_rou_free, art. 77; tax_law_rou_minimum, preamble; over average pay 119616',
        2025,
        'Labour insurance. Hard and dangerous work costs 4 or 8 points more, which is left out',
      ),
      method.contributionSteps,
    ),
    companyPays: measured(
      share({ s1: 0.0225 }),
      from.taxLawRou.at(
        'tax_law_rou, art. 78, 138, 156 and 220^3; tax_law_rou_free, art. 77; tax_law_rou_minimum, preamble; over average pay 119616',
        2025,
        'Labour insurance. Hard and dangerous work costs 4 or 8 points more, which is left out',
      ),
      method.contributionSteps,
    ),
  },

  // Money and banks

  currency: floatingCurrency({
    name: 'Romanian leu',
    bank: {
      rate: by.currency.rate.policyRates.of(0.065, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, RO Romania',
      }),
      target: measured(
        share(0.025),
        from.cbTargetRou.at(
          'Central bank page: "the 2.5 percent ±1 percentage point flat target"',
          2026,
          'Band 1.5% to 3.5%. CPI, multi-annual flat target. PDF, May 2026 Inflation Report. The HTML page on targets has no number without JavaScript.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Romania, row "Stabilized arrangement", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Romania, row "Stabilized arrangement", column "Inflation-targeting framework"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ EUR: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Romania, row "Stabilized arrangement", column "Inflation-targeting framework"',
      note: note.managedAgainst2,
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.08167, 2026, {
      note: 'From December to December: 5.6%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0523, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.459, 2025, {
      note: 'Of companies’ money 37%, of people’s 51%',
    }),
    capital: by.banks.capital.of(0.0857, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2514, 2020),
    badLoans: by.banks.badLoans.of(0.03108954405, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(17_130_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty RO',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.5517, households: 0.0627 },
      2026,
      {
        at: {
          companies:
            'BSI.M.RO.N.A.A20.A.1.U6.2240.Z41.E / BSI.M.RO.N.A.A20.A.1.U6.2240.Z01.E, 2026-10',
          households:
            'BSI.M.RO.N.A.A20.A.1.U6.2250.Z41.E / BSI.M.RO.N.A.A20.A.1.U6.2250.Z01.E, 2026-10',
        },
        note: note.loansInForeignCurrencyByBorrower,
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.05764, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.3242, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest RO, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 19.4% is imported as it is or bought abroad and 13.0% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.013, 2025, {
      note: 'Exports of fuel 1.4% of GDP, imports 2.7%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0011, 2025, {
      note: 'Exports of ores and metals 0.7% of GDP, imports 0.8%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0026, 2025, {
      note: 'Exports of food 3.3% of GDP, imports 3.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0129493, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0249274, 2025),
    sentHome: by.abroad.sentHome.of(0.0260132, 2025),
    sentAway: by.abroad.sentAway.of(0.00752718, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.039, EUR: 0.6784, own: 0.0755, USD: 0.2071 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.02474, EUR: 0.6685, own: 0.07329, USD: 0.2335 },
      2023,
      { note: note.importsBilledIn5 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0913, fuel: 0.0383, metals: 0.0192 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0901, fuel: 0.0702, metals: 0.0204 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.4549,
        bonds: 0.02211,
        derivatives: 0.0005188,
        direct: 0.07136,
        loans: 0.1299,
        reserves: 0.2107,
        shares: 0.02035,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.9073,
        bonds: 0.2636,
        derivatives: 0.0005591,
        direct: 0.4137,
        loans: 0.2223,
        shares: 0.007268,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.007163,
        bonds: 0.0005877,
        direct: 0.001687,
        loans: 0.001228,
        reserves: 0.003178,
        shares: 0.0004827,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.04792, bonds: 0.01251, direct: 0.03084, loans: 0.004218, shares: 0.0003513 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.003805, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=RO; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.ROU,
  },

  links: {
    sellsTo: table.links.sellsTo.ROU,
    holdsStateBondsOf: joined(
      by.links.holdsStateBondsOf.imfHoldings.of({ other: 689_200_000 }, 2025, {
        at: 'Sum of 46 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of ROU, 46 of them, added up.',
      }),
      by.links.holdsStateBondsOf.imfHoldingsMeasured.of(
        { BEL: 651_200_000, FRA: 2_686_000_000, ITA: 1_773_000_000 },
        2025,
      ),
    ),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 1_324_000_000 }, 2025, {
        at: 'Sum of 59 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of ROU, 59 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        {
          BEL: 658_200_000,
          ESP: 436_200_000,
          FRA: 3_080_000_000,
          ITA: 1_806_000_000,
          LUX: 434_200_000,
          USA: 1_136_000_000,
        },
        2025,
        {
          note: words('Bonds of the state, banks and companies of ', {
            BEL: 'BEL held by residents of ROU as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of BEL only pass the money on to other countries.',
            ESP: 'ESP held by residents of ROU as portfolio (stakes under 10%), end of 2025.',
            FRA: 'FRA held by residents of ROU as portfolio (stakes under 10%), end of 2025.',
            ITA: 'ITA held by residents of ROU as portfolio (stakes under 10%), end of 2025.',
            LUX: 'LUX held by residents of ROU as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            USA: 'USA held by residents of ROU as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 1_029_000_000 }, 2025, {
        at: 'Sum of 65 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of ROU, 65 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        {
          AUT: 631_600_000,
          DEU: 640_000_000,
          IRL: 1_703_000_000,
          LUX: 1_956_000_000,
          NLD: 663_200_000,
          USA: 2_118_000_000,
        },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            AUT: 'AUT held by residents of ROU as portfolio (stakes under 10%), end of 2025.',
            DEU: 'DEU held by residents of ROU as portfolio (stakes under 10%), end of 2025.',
            IRL: 'IRL held by residents of ROU as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of IRL only pass the money on to other countries.',
            LUX: 'LUX held by residents of ROU as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            NLD: 'NLD held by residents of ROU as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of NLD only pass the money on to other countries.',
            USA: 'USA held by residents of ROU as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 2_098_000_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart ROU, sum of 77 small pairs',
        note: 'All pairs come to 2.1 billion dollars, and the total of direct investment abroad in the record by kind to 30.8 billion dollars (2025), a difference of -28.8 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          AUT: -1669000000,
          BGR: 461_600_000,
          CYP: 2_087_000_000,
          CZE: -679600000,
          FRA: 486_000_000,
          MDA: 552_400_000,
          NLD: -2055000000,
          PRT: 745_500_000,
          SRB: 483_000_000,
        },
        2025,
        {
          note: words('ROU does not report, so this is what ', {
            AUT: 'AUT reports. Below zero: the companies there lent more to their owners than the stake is worth.',
            BGR: 'BGR reports.',
            CYP: 'CYP reports. Many companies there only pass the money on to other countries.',
            CZE: 'CZE reports. Below zero: the companies there lent more to their owners than the stake is worth.',
            FRA: 'FRA reports.',
            MDA: 'MDA reports.',
            NLD: 'NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
            PRT: 'PRT reports.',
            SRB: 'SRB reports.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ LUX: -458500000 }, 2023, {
        at: 'IMF DIP, LUX, reported, INWD_D_NETLA_FALL_ALL, counterpart ROU, 2023',
        note: 'ROU does not report, so this is what LUX reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
      }),
    ),
    profitsControlledFrom: table.links.profitsControlledFrom.ROU,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(431_700_170_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(974_870_211_400, 2025),
    growth: by.economy.growth.of(0.00756665999, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02867, 2031, {
      note: 'Middle of the last three years of the forecast: 2.8, 2.9, 3.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02777, 2031, {
      note: 'Middle of the last three years of the forecast: 2.9, 2.8, 2.5%',
    }),
    inflation: by.economy.inflation.of(0.07189033623, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0406112, 2031, {
      note: 'Yearly projections: 2026 8.2%, 2027 4.1%, 2028 4.3%, 2029 2.9%, 2030 2.6%, 2031 2.3%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.081667 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.041355 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.042702 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.029432 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02643 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.023179 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6014467364, 2025),
    investment: by.economy.investment.worldBank.of(0.2517373169, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.174691051, 2025),
    exports: by.economy.exports.worldBank.of(0.3520124564, 2025),
    imports: by.economy.imports.worldBank.of(0.4025521133, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.44549, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.5412, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0577, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.138, 2024, {
      note: 'Everything that wears out is 15.4% of GDP, homes 1.6%',
    }),
    homes: by.economy.homes.of(0.4157, 2023),
    wearOfHomes: by.economy.wearOfHomes.of(0.039, 2024, {
      at: 'Eurostat nama_10_nfa_st (N111N, all industries, CLV15_MNAC) and nama_10_a64_p5 (N111G, P51G, CLV15_MNAC), 13 years to 2024',
    }),
    resourceRents: by.economy.resourceRents.of(0.0114, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.845, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.ROU,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: table.industries.paysEmployees.ROU,
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          { agri: 0.733, construction: 0.1629, arts_sport: 0.1845 },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { agri: 'A,', construction: 'F,', arts_sport: 'R,' },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          {
            mining: 0.01003,
            utilities: 0.04144,
            info_comms: 0.0193,
            real_estate: 0.0647,
            admin_support: 0.02823,
            education: 0.008688,
            personal_household: 0.3048,
          },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                mining: 'B,',
                utilities: 'D E,',
                info_comms: 'J,',
                real_estate: 'L,',
                admin_support: 'N,',
                education: 'P,',
                personal_household: 'S T,',
              },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.eurostatNamaEmp.of({ public_admin: 0 }, 2025, {
          note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 422,400 people at work and 422,400 employees in 2025. They report 0 people working for themselves. These figures are provisional. The labour survey gives 0.00% for O in 2025. It uses a different way of counting workers.',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.ROU,
    salesOfLarge: table.industries.salesOfLarge.ROU,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.ROU,
    soldToHouseholds: table.industries.soldToHouseholds.ROU,
    soldToTheState: table.industries.soldToTheState.ROU,
    soldAsInvestment: table.industries.soldAsInvestment.ROU,
    soldAbroad: table.industries.soldAbroad.ROU,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.571, state: 0.037 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: withRest(table.industries.capital.ROU, estimatedBy(method.capitalFill)),
    householdsBuy: table.industries.householdsBuy.ROU,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.ROU,
  },

  companies: {
    debt: by.companies.debt.of(0.1193, 2024),
    bankLoans: by.companies.bankLoans.of(0.1106, 2025, {
      at: 'ECB BSI.M.RO.N.A.A20.A.1.U6.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.411780953477795,
      2024,
      {
        at: 'Eurostat, ROU, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 101432.7 and bonds 1025.9. Local monetary institutions lent 42190.5 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.43615762854460244, 2024, {
      at: 'Eurostat, ROU, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 101432.7 and bonds 1025.9. Deduct loans of 57554.9 and bonds of 215.6 held here from the combined total.',
    }),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0852, 2025),
    cash: by.companies.cash.eurostatFinAccounts.of(0.1695, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0668, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0371 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5545 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.3146 of GDP) it would be 0.1178.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0012, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.4926, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=RO; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.18, C26 0.82, C28 0.84)',
    }),
    marketValue: by.companies.marketValue.of(0.164211, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(11.64, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 198 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0708, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(2.8618, 2023),
    borrowed: by.companies.borrowed.of(0.35, 2025),
    profitTax: by.companies.profitTax.of(0.16, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.06444, 2025),
    lossesEnd: measured(
      share({ yes: 1 }),
      from.companyLossesRou.at('"în următorii 5 ani consecutivi"', 2024, 'For losses since 2024'),
    ),
    lossesCount: measured(
      share(0.7),
      from.companyLossesRou.at('"în limita a 70% inclusiv"', 2024, 'For losses since 2024'),
    ),
    lossesLast: measured(
      years(5),
      from.companyLossesRou.at('"în următorii 5 ani consecutivi"', 2024, 'For losses since 2024'),
    ),
    businessesClose: table.companies.businessesClose.ROU,
    businessesOpen: table.companies.businessesOpen.ROU,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.ROU,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.ROU,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.ROU,
    employersClose: table.companies.employersClose.ROU,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.05507, '5_9': 0.008932, '10_plus': 0.005484, all: 0.04527 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.04137, '5_9': 0.008681, '10_plus': 0.003683, all: 0.0102 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.ROU,
    employersLeftAfter1: table.companies.employersLeftAfter1.ROU,
    employersLeftAfter3: table.companies.employersLeftAfter3.ROU,
    employersLeftAfter5: table.companies.employersLeftAfter5.ROU,
    peoplePerPlace: table.companies.peoplePerPlace.ROU,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.5077, employees: 0.267, employers: 0.01207, helping: 0.2132 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:436, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.67, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, RO, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.024,
        d2: 0.046,
        d3: 0.0626,
        d4: 0.0755,
        d5: 0.0863,
        d6: 0.0975,
        d7: 0.111,
        d8: 0.1279,
        d9: 0.1514,
        d10: 0.2179,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.2983, 2023, { note: note.gini3 }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsFindex),
    mortgages: by.households.mortgages.of(0.06068, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.1075 of GDP, times the share of home loans',
      note: 'Loans for homes are 56.4% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-10',
    }),
    otherDebt: by.households.otherDebt.of(0.04682, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.1075 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 56.4% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-10',
    }),
    loansWithMovingRate: estimatedBy(method.loansFollowByYears),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.378, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.017, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(0.9359, 2023, {
      note: note.householdWealth2,
    }),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.016348,
        business_unlisted: 0.23387,
        deposits: 0.28419,
        equity_listed: 0.036554,
        housing: 0.33271,
        pensions: 0.096328,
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
    rent: by.households.rent.oecdRentsPaid.of(0.0034, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.012, q2: 0.011, q3: 0.008, q4: 0.008, q5: 0.006 },
      2015,
    ),
    homes: table.households.homes.ROU,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(3777, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 17.332 international dollars of 2021 a day',
      note: '17.33 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1739, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.08507,
        couple_children: 0.4704,
        couple: 0.158,
        parent_alone: 0.03602,
        wider: 0.2505,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:436, ',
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
          alone: 0.8218,
          couple_children: 0.9011,
          couple: 0.9159,
          parent_alone: 0.8943,
          wider: 0.8391,
        },
        women: {
          alone: 0.8413,
          couple_children: 0.682,
          couple: 0.7582,
          parent_alone: 0.7551,
          wider: 0.6244,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:436, ',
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
    online: by.households.online.of(0.9315, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.02946,
        own_mortgage: 0.01118,
        own_outright: 0.9165,
        rent_market: 0.02972,
        rent_reduced: 0.01309,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(0, 2023),
    land: estimatedBy(method.homeLandMedian),
    rentYield: estimatedBy(method.homeWorth),
    tax: estimatedBy(method.homeWorth),
    upkeep: estimatedBy(method.homeUpkeep),
    taxOfGdp: by.homes.taxOfGdp.of(0.001817, 2025),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: estimatedBy(method.homeLendingMedian),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.2252, 2026, {
      at: 'RAI.M.RO.SVLHPHH.U1.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 18.6 to 25.2% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.ROU,
    byIndustry: table.baskets.byIndustry.ROU,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.109, 2023),
    thefts: by.crime.thefts.of(415.7, 2024),
    police: by.crime.police.of(269.6, 2024),
  },
});

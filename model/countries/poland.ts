import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words, years } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const poland = countryModel({
  name: 'Poland',
  code: 'POL',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(36_415_130, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1446038407, '15_64': 0.647857886, '65_plus': 0.2075382733 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(78.41, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(49.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31.8, 2026, {
      note: 'At the age of 49.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(13.67, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.209, christian: 0.707, unaffiliated: 0.069 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, europe/pl, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 70.7%, refused to answer 20.9%, no religion 6.9%; less than 1 percent: Orthodox, Jehovah Witness, Evangelic of Augsburg, Greek Catholic, Pentecostal, other Protestant, not stated, old Catholic Mariavite Church, other Christians, Islam, Buddhist, Polish Catholic Church, other, Baptist Union of Poland, Pagan, Seventh Day Adventist, Hindu, other Catholic (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.POL,
    netMigration: by.population.netMigration.of(0.0019, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(19_194_317, 2025),
    employed: by.work.employed.of(18_615_033, 2025),
    unemployed: by.work.unemployed.of(0.03018, 2025),
    outForAYear: by.work.outForAYear.of(0.288414, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:432',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0569, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 16.1%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(0.77, 2026, {
      note: '0.429 months in 2015, the shortest year, and 1.04 in 2022, the longest. Open places in all kinds of business.',
    }),
    takePart: by.work.takePart.of(0.58832, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.242776, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:432',
    }),
    selfEmployed: by.work.selfEmployed.of(0.235998, 2025),
    informal: by.work.informal.of(0.14351, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:13355',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.12766, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:13355',
    }),
    averagePay: by.work.averagePay.of(27622.968, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:13355 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.597, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.239, 2026),
    payMedian: by.work.payMedian.of(0.8713, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:13355',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.03186,
        d2: 0.05327,
        d3: 0.06271,
        d4: 0.07076,
        d5: 0.07998,
        d6: 0.08942,
        d7: 0.1006,
        d8: 0.1175,
        d9: 0.1472,
        d10: 0.2467,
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
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.592, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.028, 2025, {
      at: 'lfsa_ewhuis, PL, 2025, employees, all occupations: full-time 40.4 over all 39.3 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.109, 2025),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.4672, middle: 0.1561, small: 0.3767 },
      2024,
      {
        at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, PL, 2024',
        note: 'Everyone who works in a company, by the size of the whole company. Without farms and the state. The comparison survey BA:432 (2025) counts workplaces. Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 2,298,209 with unknown size. The shares cover 9,291,036 with a known size.',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(9.802, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.007944 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.012379 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 127,981 primary teachers in 2024 and 102,463 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.65, nurses: 1.66 }, 2024),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.POL, estimatedBy(method.hoursOfGroup)),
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
        '1': 1_388_638,
        '2': 4_558_719,
        '3': 2_538_833,
        '4': 1_477_682,
        '5': 2_294_431,
        '7': 2_651_280,
        '8': 1_689_592,
        '96': 2_015_857,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.POL,
    byIsic: table.jobs.byIsic.POL,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.29, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(3, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.165, 2018, {
      note: 'ILO also has 2020 (31.2%), a pandemic year, not used',
    }),
    assistance: by.jobLoss.assistance.of(0.21, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.29, m4: 0.23, m13: 0 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m4: '4', m13: '13' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 3, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Poland, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 13',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Poland, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.159, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 2217.5 of 13946.4 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(5.7, 2025, {
      at: 'lfsa_etgadc, PL, 2025, 15 to 64 years, both sexes; 100% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(0, 2026),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(62.5, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 65, women 60',
    }),
    pension: by.leavingWork.pension.of(0.286, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.829, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.372373, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 36.43% of GDP; over IMF WoRLD revenue G1 2024 (42.66% of GDP): 85.4% of the state income; times the state income of the WEO, 43.60% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.5085751, 2025),
    onWelfare: by.state.onWelfare.of(0.168429, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00219317, 2023),
    onHealth: by.state.onHealth.of(0.0550431299, 2023),
    onPolice: by.state.onPolice.of(0.0119288, 2023),
    onPrisons: by.state.onPrisons.of(0.00208257, 2023),
    balance: by.state.balance.imfOutlook.of(-0.07257647, 2025),
    debt: by.state.debt.imfOutlook.of(0.59681656, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.eurostatGov10ddGgd.of(0.345976, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.042021, 2025, {
      note: "Interest bill 2.5% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.64% in 2024)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(5.3, 2026),
    dueWithinYear: by.state.dueWithinYear.of(0.10296200000000001, 2025),
    owesAtRateOfTheDay: measured(
      share(0.236),
      from.plMfDebtNewsletter.at(
        'September 2026, p. 9: floating rate instruments 27.2% of State Treasury debt, of which 3.6 points have coupons that follow prices',
        2026,
        'Debt of the State Treasury, without towns and funds',
      ),
      method.stateDebtFloating,
    ),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.054975, 2025),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.04307, 2025, {
      note: 'End of 2025. loans and deposits 44.6, bonds 0.0, shares 0.2 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.346, banks: 0.3866, central_bank: 0.04231, funds: 0.129, others: 0.09615 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, PL, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.05211, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of(
      { other: 0.03114, EUR: 0.23076, own: 0.7381 },
      2025,
      {
        at: 'gov_10dd_dcur, S13, GD, PL, 2025, currency of issue NAC, FOR, EUR, USD',
        note: {
          other: 'Dollars are in here too: the country does not report them apart.',
          rest: '',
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
        other: 0.00652149,
        consumption: 0.132354,
        income: 0.0511896,
        profit: 0.0243633,
        property: 0.0119765,
        social: 0.144114,
        trade: 0.00185381,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 36.43% of GDP; this kind is ',
          {
            other: '1.8%',
            consumption: '35.5%',
            income: '13.7%',
            profit: '6.5%',
            property: '3.2%',
            social: '38.7%',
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
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 2.4607 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, POL, 2025, over the average wage 105738',
      note: 'As the law writes it. A last step at 0 is a ceiling; without one there is none. Rates times 1.073, so that they give what the OECD publishes at average pay',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.1783, s2: 0.1229 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, POL, 2025, over the average wage 105738',
      note: 'As the law writes it. A last step at 0 is a ceiling; without one there is none. Rates times 1.073, so that they give what the OECD publishes at average pay',
    }),
    companyPaysFrom: estimatedBy(method.taxStepsPaid),
    companyPays: estimatedBy(method.taxStepsPaid),
  },

  // Money and banks

  currency: floatingCurrency({
    name: 'Polish zloty',
    bank: {
      rate: by.currency.rate.policyRates.of(0.0375, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, PL Poland',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Poland, row "Free floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Poland, row "Free floating", column "Inflation-targeting framework"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03247, 2026, {
      note: 'From December to December: 4.1%',
    }),
    aim: by.money.aim.bisPaper73.of({ market: 1 }, 2013, {
      at: '“the National Bank of Poland does not target any particular exchange rate level”',
      note: 'Written in 2013 for the Bank for International Settlements, page 281. The bank may see it in another way today. It keeps the right to step in',
    }),
  },

  banks: {
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.303, 2025, {
      note: 'Of companies’ money 33%, of people’s 29%',
    }),
    capital: by.banks.capital.of(0.0612, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1978, 2020),
    badLoans: by.banks.badLoans.of(0.01590984771, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(91_360_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty PL',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.2974, households: 0.0361 },
      2026,
      {
        at: {
          companies:
            'BSI.M.PL.N.A.A20.A.1.U6.2240.Z41.E / BSI.M.PL.N.A.A20.A.1.U6.2240.Z01.E, 2026-10',
          households:
            'BSI.M.PL.N.A.A20.A.1.U6.2250.Z41.E / BSI.M.PL.N.A.A20.A.1.U6.2250.Z01.E, 2026-10',
        },
        note: note.loansInForeignCurrencyByBorrower,
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.07561, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.3711, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest PL, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 21.8% is imported as it is or bought abroad and 15.3% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0175, 2025, {
      note: 'Exports of fuel 0.8% of GDP, imports 2.6%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0, 2025, {
      note: 'Exports of ores and metals 1.3% of GDP, imports 1.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0219, 2025, {
      note: 'Exports of food 6.2% of GDP, imports 4.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0148879, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0130564, 2025),
    sentHome: by.abroad.sentHome.of(0.00908682, 2025),
    sentAway: by.abroad.sentAway.of(0.00537564, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.1885, EUR: 0.6388, USD: 0.1726 },
      2023,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.161, EUR: 0.5469, USD: 0.2921 },
      2023,
      {
        note: 'Trade in goods. The share of its own money is not reported and sits inside other. The Chinese yuan has 1%, inside other.',
      },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1199, fuel: 0.0206, metals: 0.0252 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0833, fuel: 0.0659, metals: 0.0275 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.64,
        bonds: 0.05059,
        derivatives: 0.01882,
        direct: 0.1253,
        loans: 0.1447,
        reserves: 0.2606,
        shares: 0.04005,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.9507,
        bonds: 0.1495,
        derivatives: 0.01026,
        direct: 0.4852,
        loans: 0.2421,
        shares: 0.06364,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01474,
        bonds: 0.00135,
        direct: 0.004356,
        loans: 0.002022,
        reserves: 0.006373,
        shares: 0.0006391,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.05592, bonds: 0.005123, direct: 0.04161, loans: 0.006651, shares: 0.002537 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.008582, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=PL; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.04455, EUR: 0.539, own: 0.3127, USD: 0.1037 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: by.abroad.countryOwesAbroadIn.of(
      { other: 0.02592, EUR: 0.2937, own: 0.6136, USD: 0.06672 },
      2025,
      {
        note: words(
          'Shares and stakes 44%: its own money, in which they are priced; bonds and loans 56%: the IMF by currency, ',
          { own: '2026-Q2. This is its own money', rest: '2026-Q2' },
        ),
      },
    ),
    agreements: table.abroad.agreements.POL,
  },

  links: {
    sellsTo: table.links.sellsTo.POL,
    holdsStateBondsOf: joined(
      by.links.holdsStateBondsOf.imfHoldings.of({ other: 2_923_000_000 }, 2025, {
        at: 'Sum of 176 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of POL, 176 of them, added up.',
      }),
      by.links.holdsStateBondsOf.imfHoldingsMeasured.of(
        { AUT: 1_304_000_000, ROU: 1_430_000_000 },
        2025,
      ),
    ),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 4_192_000_000 }, 2025, {
        at: 'Sum of 173 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of POL, 173 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        {
          AUT: 1_586_000_000,
          CZE: 1_486_000_000,
          DEU: 1_189_000_000,
          FRA: 5_023_000_000,
          GBR: 1_043_000_000,
          IRL: 1_586_000_000,
          LUX: 1_732_000_000,
          NLD: 2_040_000_000,
          ROU: 1_756_000_000,
          USA: 4_316_000_000,
        },
        2025,
        {
          note: words('Bonds of the state, banks and companies of ', {
            AUT: 'AUT held by residents of POL as portfolio (stakes under 10%), end of 2025.',
            CZE: 'CZE held by residents of POL as portfolio (stakes under 10%), end of 2025.',
            DEU: 'DEU held by residents of POL as portfolio (stakes under 10%), end of 2025.',
            FRA: 'FRA held by residents of POL as portfolio (stakes under 10%), end of 2025.',
            GBR: 'GBR held by residents of POL as portfolio (stakes under 10%), end of 2025.',
            IRL: 'IRL held by residents of POL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of IRL only pass the money on to other countries.',
            LUX: 'LUX held by residents of POL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            NLD: 'NLD held by residents of POL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of NLD only pass the money on to other countries.',
            ROU: 'ROU held by residents of POL as portfolio (stakes under 10%), end of 2025.',
            USA: 'USA held by residents of POL as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 6_218_000_000 }, 2025, {
        at: 'Sum of 187 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of POL, 187 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        {
          AUT: 1_236_000_000,
          DEU: 1_613_000_000,
          FRA: 1_149_000_000,
          IRL: 7_064_000_000,
          ITA: 1_578_000_000,
          LUX: 10_400_000_000,
          USA: 8_907_000_000,
        },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            AUT: 'AUT held by residents of POL as portfolio (stakes under 10%), end of 2025.',
            DEU: 'DEU held by residents of POL as portfolio (stakes under 10%), end of 2025.',
            FRA: 'FRA held by residents of POL as portfolio (stakes under 10%), end of 2025.',
            IRL: 'IRL held by residents of POL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of IRL only pass the money on to other countries.',
            ITA: 'ITA held by residents of POL as portfolio (stakes under 10%), end of 2025.',
            LUX: 'LUX held by residents of POL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            USA: 'USA held by residents of POL as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: table.links.ownsCompaniesIn.POL,
    profitsControlledFrom: table.links.profitsControlledFrom.POL,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_041_178_199_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_987_954_664_000, 2025),
    growth: by.economy.growth.of(0.03827617238, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02476, 2031),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02545, 2031, {
      note: 'Middle of the last three years of the forecast: 2.7, 2.5, 2.5%',
    }),
    inflation: by.economy.inflation.of(0.03814195315, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0293445, 2031, {
      note: 'Yearly projections: 2026 3.2%, 2027 2.8%, 2028 3.9%, 2029 2.7%, 2030 2.5%, 2031 2.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.03247 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.028164 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.0385 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.027 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.025 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.025 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5747166186, 2025),
    investment: by.economy.investment.worldBank.of(0.1730648308, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2132309035, 2025),
    exports: by.economy.exports.worldBank.of(0.4999657761, 2025),
    imports: by.economy.imports.worldBank.of(0.4726660969, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.49592, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.5415, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0526, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.0912, 2024, {
      note: 'Everything that wears out is 10.7% of GDP, homes 1.6%',
    }),
    homes: by.economy.homes.of(0.3184, 2023),
    wearOfHomes: by.economy.wearOfHomes.of(0.051, 2024, {
      at: 'Eurostat nama_10_nfa_st (N111N, all industries, CLV15_MNAC) and nama_10_a64_p5 (N111G, P51G, CLV15_MNAC), 13 years to 2024',
    }),
    resourceRents: by.economy.resourceRents.of(0.0103, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.424, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.POL,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.POL, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.8821,
            mining: 0.007633,
            utilities: 0.04514,
            construction: 0.3143,
            info_comms: 0.3067,
            real_estate: 0.2469,
            admin_support: 0.1498,
            education: 0.05201,
            arts_sport: 0.1983,
            personal_household: 0.3181,
          },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                agri: 'A,',
                mining: 'B,',
                utilities: 'D E,',
                construction: 'F,',
                info_comms: 'J,',
                real_estate: 'L,',
                admin_support: 'N,',
                education: 'P,',
                arts_sport: 'R,',
                personal_household: 'S T,',
              },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.eurostatNamaEmp.of({ public_admin: 0 }, 2025, {
          note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 1,240,500 people at work and 1,240,500 employees in 2025. They report 0 people working for themselves. The labour survey gives 0.00% for O + U in 2025. It uses a different way of counting workers.',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.POL,
    salesOfLarge: table.industries.salesOfLarge.POL,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: withRest(
      table.industries.soldToHouseholds.POL,
      estimatedBy(method.fillMedian),
    ),
    soldToTheState: table.industries.soldToTheState.POL,
    soldAsInvestment: table.industries.soldAsInvestment.POL,
    soldAbroad: table.industries.soldAbroad.POL,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.683, state: 0.083 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.POL,
    householdsBuy: table.industries.householdsBuy.POL,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.POL,
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.3553, 2024),
    bankLoans: by.companies.bankLoans.of(0.1136, 2025, {
      at: 'ECB BSI.M.PL.N.A.A20.A.1.U6.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.31470110002118584,
      2024,
      {
        at: 'Eurostat, POL, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 285974.6 and bonds 18946.8. Local monetary institutions lent 95959.1 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.3812546446395694, 2024, {
      at: 'Eurostat, POL, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 285974.6 and bonds 18946.8. Deduct loans of 174056.3 and bonds of 14612.4 held here from the combined total.',
    }),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.6358, 2025),
    loanRate: estimatedBy(method.loanRateUsualGap),
    cash: by.companies.cash.eurostatFinAccounts.of(0.1572, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0815, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0411 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5041 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2579 of GDP) it would be 0.1594.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0065, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.5754, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=PL; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.21, C26 0.81, C28 0.83)',
    }),
    marketValue: by.companies.marketValue.of(0.30398, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(12.61, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 559 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0533, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.0001, 2023),
    borrowed: by.companies.borrowed.of(0.35, 2025),
    profitTax: by.companies.profitTax.of(0.19, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(-0.09465, 2025),
    lossesEnd: measured(
      share({ yes: 1 }),
      from.companyLossesPol.at(
        '"pięciu latach podatkowych"',
        2026,
        'The limit is on the loss, not on the profit: at most half of a loss in one year, or once up to 5 million zloty',
      ),
    ),
    lossesCount: estimatedBy(method.lossLawSilent),
    lossesLast: measured(
      years(5),
      from.companyLossesPol.at(
        '"pięciu latach podatkowych"',
        2026,
        'The limit is on the loss, not on the profit: at most half of a loss in one year, or once up to 5 million zloty',
      ),
    ),
    businessesClose: table.companies.businessesClose.POL,
    businessesOpen: table.companies.businessesOpen.POL,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.POL,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.POL,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.POL,
    employersClose: table.companies.employersClose.POL,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.1639, '5_9': 0.03312, '10_plus': 0.02255, all: 0.1267 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.1305, '5_9': 0.03158, '10_plus': 0.01613, all: 0.03543 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.POL,
    employersLeftAfter1: table.companies.employersLeftAfter1.POL,
    employersLeftAfter3: table.companies.employersLeftAfter3.POL,
    employersLeftAfter5: table.companies.employersLeftAfter5.POL,
    peoplePerPlace: table.companies.peoplePerPlace.POL,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    familiesMake: by.farms.familiesMake.of(0.9131, 2020, {
      at: 'ef_m_farmleg, standard output in euro, legal form, PL, 2020',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0333,
        d2: 0.0527,
        d3: 0.0644,
        d4: 0.0742,
        d5: 0.0836,
        d6: 0.0936,
        d7: 0.1051,
        d8: 0.1203,
        d9: 0.1436,
        d10: 0.2293,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.2847, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.41285 }, 2016),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.13932, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.2289 of GDP, times the share of home loans',
      note: 'Loans for homes are 60.9% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.08958, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.2289 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 60.9% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    loansWithMovingRate: estimatedBy(method.loansFollowByYears),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.225, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.012, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(1.676, 2023),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.003664,
        business_unlisted: 0.081549,
        deposits: 0.28488,
        equity_listed: 0.042737,
        housing: 0.52643,
        pensions: 0.060737,
      },
      2023,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.017, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.015, q2: 0.016, q3: 0.015, q4: 0.01, q5: 0.006 },
      2020,
    ),
    homes: table.households.homes.POL,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(6, 2023, {
      note: 'In the words of the OECD: "6-12 months".',
    }),
    povertyLine: by.households.povertyLine.of(5450, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 22.094 international dollars of 2021 a day',
      note: '22.09 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1059, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.2005,
        couple_children: 0.4315,
        couple: 0.139,
        parent_alone: 0.1223,
        wider: 0.1068,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:432, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2025',
        ),
        note: "People aged 25 to 54, at work or not. Handle with care: this edition (BA:432, 2025) stands for 3,418,732 people, the one of 2019 (BA:2241) for 13,689,757 people. We don't know why",
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9109,
          couple_children: 0.9597,
          couple: 0.9462,
          parent_alone: 0.9665,
          wider: 0.8872,
        },
        women: {
          alone: 0.9149,
          couple_children: 0.8293,
          couple: 0.8686,
          parent_alone: 0.8509,
          wider: 0.7976,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:432, ',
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
        note: "Aged 25 to 54. Handle with care: this edition (BA:432, 2025) stands for 3,418,732 people, the one of 2019 (BA:2241) for 13,689,757 people. We don't know why",
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.8965, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.08914,
        own_mortgage: 0.1066,
        own_outright: 0.7409,
        rent_market: 0.05265,
        rent_reduced: 0.01078,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "Rent increases cannot take place more often than once in six months. Rent increases exceeding 3% of the replacement value per year can only occur in justified cases."',
    }),
    land: by.homes.land.of(0.67, 2023),
    rentYield: by.homes.rentYield.of(0.03925, 2023),
    tax: by.homes.tax.of(0.002409, 2023),
    upkeep: by.homes.upkeep.of(0.03053, 2023, {
      note: 'People living in the homes 2.31%, owners 0.74%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: by.homes.taxOfGdp.of(0.002438, 2024),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: estimatedBy(method.homeLendingMedian),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.2976, 2026, {
      at: 'RAI.M.PL.SVLHPHH.U1.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 25.9 to 35.5% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.POL,
    byIndustry: table.baskets.byIndustry.POL,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.802, 2023),
    thefts: by.crime.thefts.of(417.1, 2024),
    police: by.crime.police.of(265.5, 2024),
  },
});

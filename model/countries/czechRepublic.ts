import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { calendarYear, joined, measured, modelled, months, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const czechRepublic = countryModel({
  name: 'Czech Republic',
  code: 'CZE',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(10_912_670, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1508569017, '15_64': 0.6373423844, '65_plus': 0.2118007139 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(79.978, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(50.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(30.9, 2026, {
      note: 'At the age of 50.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(13.33, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.301, christian: 0.13, unaffiliated: 0.569 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, europe/ez, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 7%, other believers belonging to a church or religious society 6% (includes Evangelical United Brethren Church and Czechoslovak Hussite Church), believers unaffiliated with a religious society 9.1%, none 47.8%, unspecified 30.1% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.CZE,
    netMigration: by.population.netMigration.of(0.00248, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(5_496_983, 2025),
    employed: by.work.employed.of(5_343_067, 2025),
    unemployed: by.work.unemployed.of(0.028, 2025),
    outForAYear: by.work.outForAYear.of(0.302751, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:149',
      note: note.longTermUnemployedShare9,
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0787, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 21.8%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(4.33, 2026, {
      note: '1.96 months in 2015, the shortest year, and 7.09 in 2020, the longest. Open places in all kinds of business. They come from the list of the employment office, where a filled place may stay, so this may be too long.',
    }),
    takePart: by.work.takePart.of(0.61018, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.1758, 2025),
    selfEmployed: by.work.selfEmployed.of(0.157123, 2025),
    informal: by.work.informal.of(0.03342, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:301',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.03269, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:301',
    }),
    averagePay: by.work.averagePay.of(32597.028, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:301 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.646, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.207, 2026),
    payMedian: by.work.payMedian.of(0.9047, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:301',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.03719,
        d2: 0.05726,
        d3: 0.0673,
        d4: 0.07535,
        d5: 0.08332,
        d6: 0.09334,
        d7: 0.1039,
        d8: 0.1176,
        d9: 0.1415,
        d10: 0.2232,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0672, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:149, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0528, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:149, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.469, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.044, 2025, {
      at: 'lfsa_ewhuis, CZ, 2025, employees, all occupations: full-time 40.1 over all 38.4 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.421, 2025),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.4877, middle: 0.1718, small: 0.3405 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, CZ, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(10.683, 2025),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.008693 }, 2022),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.445, nurses: 1.48 }, 2024),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.CZE, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { teachers: 4, lawyers: 4, primary_teach: 4 },
        2026,
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 276_827,
        '2': 1_141_111,
        '3': 899_303,
        '4': 379_720,
        '5': 816_374,
        '7': 819_449,
        '8': 654_590,
        '96': 355_694,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.CZE,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.65, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(2, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.457, 2019, {
      note: 'ILO also has 2021 (56.6%), a pandemic year, not used',
    }),
    assistance: by.jobLoss.assistance.of(0.38, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.65, m3: 0.5, m5: 0.45, m6: 0 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m3: '3', m5: '5', m6: '6' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 2, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Czech Republic, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 8.67 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 2, y5: 3, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Czech Republic, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 8.67',
          y5: '5 years of tenure: 13',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.0794, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 350 of 4409.2 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(8.77, 2025, {
      at: 'lfsa_etgadc, CZ, 2025, 15 to 64 years, both sexes; 96% of them said how long',
    }),
    shortTimeMonths: measured(
      months(0),
      from.lawCze.at(
        '"je aktivace jeho poskytování nařízením vlády"',
        2026,
        'The law has shorter hours, but only when the government switches them on, so nobody can count on them in a slump',
      ),
    ),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(64.2, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 64.2, women 64.2',
    }),
    pension: by.leavingWork.pension.of(0.442, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.344963, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 34.11% of GDP; over IMF WoRLD revenue G1 2024 (40.51% of GDP): 84.2% of the state income; times the state income of the WEO, 40.97% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.43109273, 2025),
    onWelfare: by.state.onWelfare.of(0.13223, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00173575, 2024),
    onHealth: by.state.onHealth.of(0.0710716867, 2023),
    onPolice: by.state.onPolice.of(0.00819607, 2024),
    onPrisons: by.state.onPrisons.of(0.00150763, 2024),
    balance: by.state.balance.imfOutlook.of(-0.02142792, 2025),
    debt: by.state.debt.imfOutlook.of(0.44165931, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.eurostatGov10ddGgd.of(0.245302, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.030019, 2024, {
      note: "Interest paid by the central government, 1.3% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.52% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(3.2, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Czech Republic',
      note: note.debtMaturity,
    }),
    dueWithinYear: modelled(
      share(0.12044700000000001),
      from.ecbGfsDebtDue.at(
        '2025 Q4, ECB GD.TS, estimated (E). Consolidated general government debt at face value, all original terms. Original and longer debt with at most a year left, as a share of the total.',
        2025,
        note.stateDebtDueYear,
      ),
    ),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0431494, 2025),
    trusted: by.state.trusted.of(0.186, 2023),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, CZE: "The Czech government does not operate a sovereign wealth fund."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.01715, 2025, {
      note: 'End of 2025. loans and deposits 6.4, bonds 0.0, shares 0.2 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.2453, banks: 0.468, central_bank: 0, funds: 0.2211, others: 0.06559 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, CZ, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.05199, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of(
      { other: 0.00448, EUR: 0.05841, own: 0.93665, USD: 0.00046 },
      2025,
      { at: 'gov_10dd_dcur, S13, GD, CZ, 2025, currency of issue NAC, FOR, EUR, USD' },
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
        other: 0.0000639323,
        consumption: 0.0996026,
        income: 0.0348306,
        profit: 0.0478498,
        property: 0.00290094,
        social: 0.158312,
        trade: 0.00140384,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 34.11% of GDP; this kind is ',
          {
            other: '0.0%',
            consumption: '28.9%',
            income: '10.1%',
            profit: '13.9%',
            property: '0.8%',
            social: '45.9%',
            trade: '0.4%',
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
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 3.8217 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, CZE, 2025, over the average wage 584744',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.116, s2: 0.045 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, CZE, 2025, over the average wage 584744',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0, s2: 3.8217 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, CZE, 2025, over the average wage 584744',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.338, s2: 0.09 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, CZE, 2025, over the average wage 584744',
    }),
  },

  // Money and banks

  currency: floatingCurrency({
    name: 'Czech koruna',
    bank: {
      rate: by.currency.rate.policyRates.of(0.04, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, CZ Czechia',
      }),
      target: measured(
        share(0.02),
        from.cbTargetCze.at(
          'Central bank page: "inflation target has been 2% year-on-year growth in the consumer price index"',
          2026,
          'Band 1% to 3%. CPI, since 2010. The same page gives a tolerance band of one percentage point in either direction.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Czech Republic, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.02059, 2026, {
      note: 'From December to December: 2.6%',
    }),
    aim: measured(
      share({ level: 1 }),
      from.cnbCommitment.at(
        '“decided to use the exchange rate as a monetary policy instrument”',
        2026,
        'It did so from 2013 to 2017, when its own rate was near zero. Today it lets the koruna float',
      ),
      method.moneyAim,
    ),
    heldDown: measured(
      share({ yes: 1 }),
      from.cnbWords.at(
        'What was the exchange rate commitment: "using foreign exchange interventions to weaken the koruna"',
        2017,
        'From 2013-11 to 2017-04, with its rate at 0.05% at most. It kept the euro at about 27 koruna or more',
      ),
      method.moneyHeldDown,
    ),
    heldDownIn: joined(
      measured(
        calendarYear({ from: 2013 }),
        from.cnbWords.at('What was the exchange rate commitment', 2013, 'Month: 2013-11'),
      ),
      measured(
        calendarYear({ to: 2017 }),
        from.cnbWords.at('What was the exchange rate commitment', 2017, 'Month: 2017-04'),
      ),
    ),
    heldDownBought: by.money.heldDownBought.of(0.1184, 2017),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.016, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.232, 2025, {
      note: 'Of companies’ money 27%, of people’s 22%',
    }),
    capital: by.banks.capital.of(0.0589, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2211, 2020),
    badLoans: by.banks.badLoans.of(0.01107366619, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(61_760_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty CZ',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.4795, households: 0.003674 },
      2026,
      {
        at: {
          companies:
            'BSI.M.CZ.N.A.A20.A.1.U6.2240.Z41.E / BSI.M.CZ.N.A.A20.A.1.U6.2240.Z01.E, 2026-10',
          households:
            'BSI.M.CZ.N.A.A20.A.1.U6.2250.Z41.E / BSI.M.CZ.N.A.A20.A.1.U6.2250.Z01.E, 2026-10',
        },
        note: note.loansInForeignCurrencyByBorrower,
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.2563, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.3664, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest CZ, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 18.2% is imported as it is or bought abroad and 18.4% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0212, 2025, {
      note: 'Exports of fuel 1.3% of GDP, imports 3.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0081, 2025, {
      note: 'Exports of ores and metals 1.0% of GDP, imports 1.8%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0059, 2025, {
      note: 'Exports of food 4.0% of GDP, imports 4.6%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0260099, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0256621, 2025),
    sentHome: by.abroad.sentHome.of(0.0125961, 2025),
    sentAway: by.abroad.sentAway.of(0.0152393, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of({ other: 0.128, EUR: 0.788, USD: 0.084 }, 2023, {
      note: note.exportsBilledIn7,
    }),
    importsBilledIn: by.abroad.importsBilledIn.of({ other: 0.176, EUR: 0.668, USD: 0.156 }, 2023, {
      note: note.importsBilledIn6,
    }),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0541, fuel: 0.0181, metals: 0.0137 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0672, fuel: 0.0563, metals: 0.0283 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.291,
        bonds: 0.05994,
        derivatives: 0.01771,
        direct: 0.3535,
        loans: 0.2643,
        reserves: 0.4502,
        shares: 0.1455,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.395,
        bonds: 0.2077,
        derivatives: 0.01608,
        direct: 0.807,
        loans: 0.309,
        shares: 0.05477,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.03812,
        bonds: 0.001487,
        direct: 0.02009,
        loans: 0.008734,
        reserves: 0.006515,
        shares: 0.001292,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.08451, bonds: 0.003748, direct: 0.0721, loans: 0.007379, shares: 0.001274 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.00672, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=CZ; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.03858, EUR: 0.4781, own: 0.4498, USD: 0.03349 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: by.abroad.countryOwesAbroadIn.of(
      { other: 0.01867, EUR: 0.2551, own: 0.7052, USD: 0.02107 },
      2025,
      {
        note: words(
          'Shares and stakes 49%: its own money, in which they are priced; bonds and loans 51%: the IMF by currency, ',
          { own: '2026-Q1. This is its own money', rest: '2026-Q1' },
        ),
      },
    ),
    agreements: table.abroad.agreements.CZE,
  },

  links: {
    sellsTo: table.links.sellsTo.CZE,
    holdsStateBondsOf: joined(
      by.links.holdsStateBondsOf.imfHoldings.of({ other: 1_498_000_000 }, 2025, {
        at: 'Sum of 215 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of CZE, 215 of them, added up.',
      }),
      by.links.holdsStateBondsOf.imfHoldingsMeasured.of(
        {
          AUT: 744_800_000,
          DEU: 640_200_000,
          FRA: 434_100_000,
          POL: 731_900_000,
          ROU: 463_500_000,
          SVK: 2_977_000_000,
        },
        2025,
      ),
    ),
    holdsBondsOf: table.links.holdsBondsOf.CZE,
    holdsSharesOf: table.links.holdsSharesOf.CZE,
    ownsCompaniesIn: table.links.ownsCompaniesIn.CZE,
    profitsControlledFrom: table.links.profitsControlledFrom.CZE,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(391_026_962_800, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(658_517_722_300, 2025),
    growth: by.economy.growth.of(0.02580466733, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01897, 2031, {
      note: 'Middle of the last three years of the forecast: 2.0, 1.9, 1.8%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01933, 2031, {
      note: 'Middle of the last three years of the forecast: 1.9, 1.9, 1.9%',
    }),
    inflation: by.economy.inflation.of(0.02459963678, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0225355, 2031, {
      note: 'Yearly projections: 2026 2.1%, 2027 2.8%, 2028 2.7%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.020591 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.027563 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.026775 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.020224 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.020046 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.020046 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4737744102, 2025),
    investment: by.economy.investment.worldBank.of(0.2640839918, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.20016404, 2025),
    exports: by.economy.exports.worldBank.of(0.6694509593, 2025),
    imports: by.economy.imports.worldBank.of(0.6109434144, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.53988, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.8941, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0527, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.198, 2024, {
      note: 'Everything that wears out is 22.1% of GDP, homes 2.2%',
    }),
    homes: by.economy.homes.of(1.5726, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.0142, 2024),
    resourceRents: by.economy.resourceRents.of(0.0039, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.531, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.CZE,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: table.industries.paysEmployees.CZE,
    workForThemselves: table.industries.workForThemselves.CZE,
    peopleInLarge: table.industries.peopleInLarge.CZE,
    salesOfLarge: by.industries.salesOfLarge.of(
      {
        mfg_metal: 0.4353,
        mfg_elec_veh: 0.8913,
        construction: 0.186,
        wholesale: 0.1784,
        retail: 0.435,
        hotels: 0.1081,
        food_service: 0.1521,
        banking: 0.4502,
        insurance: 0.6819,
        real_estate: 0.01312,
        legal_account: 0.167,
        admin_support: 0.324,
      },
      2024,
      {
        at: words(
          'sbs_sc_ovw, CZ, NETTUR_MEUR, ',
          {
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            hotels: 'I55,',
            food_service: 'I56,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
          },
          ' GE250 over TOTAL, 2024',
        ),
      },
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.CZE,
    soldToHouseholds: withRest(
      table.industries.soldToHouseholds.CZE,
      estimatedBy(method.fillMedian),
    ),
    soldToTheState: table.industries.soldToTheState.CZE,
    soldAsInvestment: table.industries.soldAsInvestment.CZE,
    soldAbroad: table.industries.soldAbroad.CZE,
    groups: estimatedBy(method.groupBySector),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.387, state: 0.136 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.CZE,
    householdsBuy: table.industries.householdsBuy.CZE,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.CZE,
  },

  companies: {
    debt: by.companies.debt.of(0.571, 2024),
    bankLoans: by.companies.bankLoans.of(0.1788, 2025, {
      at: 'ECB BSI.M.CZ.N.A.A20.A.1.U6.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.6619, 2025),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0467, 2025),
    cash: by.companies.cash.eurostatFinAccounts.of(0.2473, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1514, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0697 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4601 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2686 of GDP) it would be 0.2594.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0176, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.5383, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=CZ; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.18, C26 0.84, C28 0.69)',
    }),
    marketValue: by.companies.marketValue.of(0.141567, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(24.32, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 23 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0501, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.928, 2023),
    borrowed: by.companies.borrowed.of(0.304, 2025),
    profitTax: by.companies.profitTax.of(0.21, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.20727, 2025),
    businessesClose: table.companies.businessesClose.CZE,
    businessesOpen: table.companies.businessesOpen.CZE,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.CZE,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.CZE,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.CZE,
    employersClose: table.companies.employersClose.CZE,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.1293, '5_9': 0.01183, '10_plus': 0.004913, all: 0.0926 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.07695, '5_9': 0.01131, '10_plus': 0.00204, all: 0.01265 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.CZE,
    employersLeftAfter1: table.companies.employersLeftAfter1.CZE,
    employersLeftAfter3: table.companies.employersLeftAfter3.CZE,
    employersLeftAfter5: table.companies.employersLeftAfter5.CZE,
    peoplePerPlace: table.companies.peoplePerPlace.CZE,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ alone: 0.2391, employees: 0.7281, employers: 0.03279 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:149, ECO_AGGREGATE_AGR, 2025',
      note: note.farmWorkersByStatus,
    }),
    familiesMake: by.farms.familiesMake.of(0.2042, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, CZ, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0376,
        d2: 0.0573,
        d3: 0.0687,
        d4: 0.0781,
        d5: 0.0863,
        d6: 0.0942,
        d7: 0.1042,
        d8: 0.1182,
        d9: 0.1403,
        d10: 0.2151,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.2571, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.39073 }, 2021),
      estimatedBy(method.wealthDeciles),
    ),
    spend: by.households.spend.oecdDna.of(
      {
        d1: 0.04545,
        d2: 0.06927,
        d3: 0.06917,
        d4: 0.07863,
        d5: 0.10002,
        d6: 0.10917,
        d7: 0.10776,
        d8: 0.12224,
        d9: 0.11776,
        d10: 0.18054,
      },
      2022,
    ),
    save: by.households.save.of(
      {
        d1: 0.0889,
        d2: 0.0889,
        d3: 0.1206,
        d4: 0.1206,
        d5: 0.1192,
        d6: 0.1192,
        d7: 0.1474,
        d8: 0.1474,
        d9: 0.2917,
        d10: 0.2917,
      },
      2022,
    ),
    payTaxes: by.households.payTaxes.of(
      {
        d1: 0.0051768,
        d2: 0.0078891,
        d3: 0.019004,
        d4: 0.021604,
        d5: 0.052121,
        d6: 0.056892,
        d7: 0.11079,
        d8: 0.12568,
        d9: 0.23719,
        d10: 0.36365,
      },
      2022,
    ),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.23618, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.30838 of GDP, times the share of home loans',
      note: 'Loans for homes are 76.6% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-10',
    }),
    otherDebt: by.households.otherDebt.of(0.072195, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.30838 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 76.6% of what banks lent to households at home (ECB BSI, A22 over A20, U6, 2250), 2026-10',
    }),
    loansWithMovingRate: estimatedBy(method.loansFollowByYears),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.187, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.006, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(3.148, 2025),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.012913,
        business_unlisted: 0.15418,
        deposits: 0.18574,
        equity_listed: 0.075882,
        housing: 0.53871,
        pensions: 0.032576,
      },
      2025,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.04, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.112, q2: 0.092, q3: 0.065, q4: 0.05, q5: 0.041 },
      2015,
    ),
    homes: table.households.homes.CZE,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(12, 2023, {
      at: 'PH6.1, table PH6.1.2, Czechia, typical minimum duration',
    }),
    povertyLine: by.households.povertyLine.of(6513, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 21.512 international dollars of 2021 a day',
      note: '21.51 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.0831, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1143,
        couple_children: 0.5708,
        couple: 0.1728,
        parent_alone: 0.05724,
        wider: 0.08487,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:149, ',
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
          alone: 0.9265,
          couple_children: 0.9723,
          couple: 0.9632,
          parent_alone: 0.9359,
          wider: 0.9078,
        },
        women: {
          alone: 0.9024,
          couple_children: 0.7606,
          couple: 0.9177,
          parent_alone: 0.8374,
          wider: 0.8343,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:149, ',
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
    online: by.households.online.of(0.8847, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.06976,
        own_mortgage: 0.1486,
        own_outright: 0.5695,
        rent_market: 0.2022,
        rent_reduced: 0.009885,
      },
      2024,
      { at: 'HM1.3, sheet HM1.3.A1, Czechia, 2024' },
    ),
    regularRises: by.homes.regularRises.of(0, 2023, {
      at: 'PH6.1, table PH6.1.1, Czechia, regular rent increases',
      note: 'The OECD adds: "Rent control applies only to dwellings built with state support. Landlords can increase rent levels by up to 20% within a 3-year period."',
    }),
    land: by.homes.land.of(0.2384, 2025),
    rentYield: by.homes.rentYield.of(0.05196, 2025),
    tax: by.homes.tax.of(0.0006531, 2025),
    upkeep: by.homes.upkeep.of(0.0134, 2025, {
      at: 'Table 5, CP043, 2025; Eurostat naio_10_cp16, CPA_F bought by L68A and L68B, 2024',
      note: 'People living in the homes 0.20%, owners 1.14%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: by.homes.taxOfGdp.of(0.001386, 2025),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: estimatedBy(method.homeLendingMedian),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.05283, 2026, {
      at: 'RAI.M.CZ.SVLHPHH.U1.MIR.Z, mean of 2025-12 to 2026-09',
      note: 'New loans of 7 of the last twelve months, the others are withheld, from 3.5 to 6.8% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.CZE,
    byIndustry: table.baskets.byIndustry.CZE,
    incomeFrom: table.baskets.incomeFrom.CZE,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.768, 2023),
    thefts: by.crime.thefts.of(575.6, 2024),
    police: by.crime.police.of(369.1, 2024),
  },
});

import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const hungary = countryModel({
  name: 'Hungary',
  code: 'HUN',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(9_513_965, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1435245337, '15_64': 0.6449008423, '65_plus': 0.211574624 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(76.724, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(50.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(28.8, 2026, {
      note: note.yearsLeftAtMiddleAge4,
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(16.45, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.405, christian: 0.433, unaffiliated: 0.161 },
      2022,
      {
        at: 'The World Factbook, edition of January 2026, europe/hu, People and Society: Religions',
        note: 'The Factbook lists: Catholic 30.1% (Roman Catholic 27.5%, Greek Catholic 1.7%, other Catholic 0.9%), Calvinist 9.8%, Lutheran 1.8%, other Christian (includes Orthodox) 1.6%, other 0.4%, none 16.1%, no answer 40.1% (2022 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.HUN,
    netMigration: by.population.netMigration.of(0.00247, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(5_028_988, 2025),
    employed: by.work.employed.of(4_807_713, 2025),
    unemployed: by.work.unemployed.of(0.044, 2025),
    outForAYear: by.work.outForAYear.of(0.332131, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:656',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0809, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 22.4%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(1.45, 2026, {
      note: '0.855 months in 2015, the shortest year, and 1.85 in 2022, the longest. Open places in all kinds of business.',
    }),
    takePart: by.work.takePart.of(0.60959, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.1917, 2025),
    selfEmployed: by.work.selfEmployed.of(0.124126, 2025),
    informal: by.work.informal.of(0.00857, 2020, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:3062',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.00628, 2020, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:3062',
    }),
    averagePay: by.work.averagePay.of(15483.78, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:3062 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.563, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.203, 2026),
    payMedian: by.work.payMedian.of(0.8847, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3062',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02474,
        d2: 0.04559,
        d3: 0.05954,
        d4: 0.06982,
        d5: 0.0801,
        d6: 0.09149,
        d7: 0.1055,
        d8: 0.1234,
        d9: 0.1528,
        d10: 0.2471,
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
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.476, 2025),
    fullTimeHours: by.work.fullTimeHours.of(1.026, 2025, {
      at: 'lfsa_ewhuis, HU, 2025, employees, all occupations: full-time 40.2 over all 39.2 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.148, 2023),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.4305, middle: 0.1786, small: 0.3909 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, HU, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(9.006, 2025),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.013211 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2016 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 37,255 primary teachers in 2024 and 26,260 pre-primary teachers in 2016, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 3.885, nurses: 1.4 }, 2024),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.HUN, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { elec_trades: 0, teachers: 4, lawyers: 4, primary_teach: 4 },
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
        '1': 243_722,
        '2': 1_020_879,
        '3': 767_610,
        '4': 343_522,
        '5': 690_813,
        '7': 650_121,
        '8': 553_311,
        '96': 537_735,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.HUN,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.46, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(3, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.214, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.05, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.46, m4: 0 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m4: '4' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 1.484, y10: 1.813 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Hungary, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.29',
          y5: '5 years of tenure: 6.43',
          y10: '10 years of tenure: 7.86',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Hungary, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 0', y5: '5 years of tenure: 8.67', y10: '10 years of tenure: 13' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.0458, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 187.8 of 4098.8 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(3.91, 2025, {
      at: 'lfsa_etgadc, HU, 2025, 15 to 64 years, both sexes; 100% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(0, 2026),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(63.5, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 65, women 62',
    }),
    pension: by.leavingWork.pension.of(0.519, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.99, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.358421, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 35.30% of GDP; over IMF WoRLD revenue G1 2024 (41.95% of GDP): 84.1% of the state income; times the state income of the WEO, 42.60% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.47264224, 2025),
    onWelfare: by.state.onWelfare.of(0.1223, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00231245, 2023),
    onHealth: by.state.onHealth.of(0.0467247677, 2023),
    onPolice: by.state.onPolice.of(0.00998226, 2023),
    onPrisons: by.state.onPrisons.of(0.00154622, 2023),
    balance: by.state.balance.imfOutlook.of(-0.04663579, 2025),
    debt: by.state.debt.imfOutlook.of(0.74572447, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.363304, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.065591, 2024, {
      note: "Interest paid by the central government, 4.8% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (4.44% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(4.6, 2026),
    dueWithinYear: by.state.dueWithinYear.of(0.156023, 2025),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0693417, 2025),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.04385, 2025, {
      note: 'End of 2025. loans and deposits 10.6, bonds 0.0, shares 0.2 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.364, banks: 0.2581, central_bank: 0.0351, funds: 0.1176, others: 0.2252 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, HU, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.04066, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of(
      { EUR: 0.32167, own: 0.67833 },
      2025,
      { at: 'gov_10dd_dcur, S13, GD, HU, 2025, currency of issue NAC, FOR, EUR, USD' },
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
        other: 0.00733964,
        consumption: 0.160124,
        income: 0.0568605,
        profit: 0.0196253,
        property: 0.00746855,
        social: 0.105468,
        trade: 0.0015345,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 35.30% of GDP; this kind is ',
          {
            other: '2.0%',
            consumption: '44.7%',
            income: '15.9%',
            profit: '5.5%',
            property: '2.1%',
            social: '29.4%',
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
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, HUN, 2025, over the average wage 8455487',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.185 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, HUN, 2025, over the average wage 8455487',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, HUN, 2025, over the average wage 8455487',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.13 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, HUN, 2025, over the average wage 8455487',
    }),
  },

  // Money and banks

  currency: floatingCurrency({
    name: 'Hungarian forint',
    bank: {
      rate: by.currency.rate.policyRates.of(0.055, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, HU Hungary',
      }),
      target: measured(
        share(0.03),
        from.cbTargetHun.at(
          'Central bank page: "Regular reviews maintained the medium-term inflation target at 3 per cent, however, a ±1 percentage point tolerance band has been designated around the inflation target in 2015"',
          2026,
          'Band 2% to 4%. CPI. In force until the end of 2027: the same page says the target becomes 2.5% (same band) from 1 January 2028.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Hungary, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.0185, 2026, {
      note: 'From December to December: 2.3%',
    }),
    aim: measured(
      share({ market: 1 }),
      from.mnbRegime.at(
        '“the forint exchange rate has been floating freely”',
        2026,
        'Since February 2008. The government chooses how the rate is made, together with the bank',
      ),
      method.moneyAim,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0571, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.36, 2025, {
      note: 'Of companies’ money 44%, of people’s 28%',
    }),
    capital: by.banks.capital.of(0.0909, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1831, 2020),
    badLoans: by.banks.badLoans.of(0.02633902347, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(33_070_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty HU',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.4773, households: 0.00174 },
      2026,
      {
        at: {
          companies:
            'BSI.M.HU.N.A.A20.A.1.U6.2240.Z41.E / BSI.M.HU.N.A.A20.A.1.U6.2240.Z01.E, 2026-10',
          households:
            'BSI.M.HU.N.A.A20.A.1.U6.2250.Z41.E / BSI.M.HU.N.A.A20.A.1.U6.2250.Z01.E, 2026-10',
        },
        note: note.loansInForeignCurrencyByBorrower,
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.1526, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.402, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest HU, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 25.1% is imported as it is or bought abroad and 15.1% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0273, 2025, {
      note: 'Exports of fuel 2.9% of GDP, imports 5.6%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0068, 2025, {
      note: 'Exports of ores and metals 0.9% of GDP, imports 1.6%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0138, 2025, {
      note: 'Exports of food 6.1% of GDP, imports 4.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0377916, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0172469, 2025),
    sentHome: by.abroad.sentHome.of(0.0239149, 2025),
    sentAway: by.abroad.sentAway.of(0.00524687, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.08347, EUR: 0.8103, USD: 0.1062 },
      2023,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.08567, EUR: 0.7419, USD: 0.1725 },
      2023,
      {
        note: 'Trade in goods. The share of its own money is not reported and sits inside other. The Chinese yuan has 1%, inside other.',
      },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0817, fuel: 0.0333, metals: 0.0122 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0651, fuel: 0.0862, metals: 0.0235 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.879,
        bonds: 0.0689,
        derivatives: 0.01726,
        direct: 1.141,
        loans: 0.2868,
        reserves: 0.2386,
        shares: 0.1263,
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
      {
        all: 2.259,
        bonds: 0.3126,
        derivatives: 0.02384,
        direct: 1.45,
        loans: 0.3648,
        shares: 0.1084,
      },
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
        all: 0.06964,
        bonds: 0.001654,
        direct: 0.05675,
        loans: 0.00588,
        reserves: 0.003315,
        shares: 0.002042,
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
      { all: 0.1105, bonds: 0.01367, direct: 0.08376, loans: 0.00922, shares: 0.003897 },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.005363, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=HU; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.04234, EUR: 0.5463, own: 0.1608, USD: 0.2506 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: by.abroad.countryOwesAbroadIn.of(
      { other: 0.02525, EUR: 0.2927, own: 0.5492, USD: 0.1329 },
      2025,
      {
        note: words(
          'Shares and stakes 43%: its own money, in which they are priced; bonds and loans 57%: the IMF by currency, ',
          { own: '2026-Q2. This is its own money', rest: '2026-Q2' },
        ),
      },
    ),
    agreements: table.abroad.agreements.HUN,
  },

  links: {
    sellsTo: table.links.sellsTo.HUN,
    holdsStateBondsOf: joined(
      by.links.holdsStateBondsOf.imfHoldings.of({ other: 1_917_000_000 }, 2025, {
        at: 'Sum of 219 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of HUN, 219 of them, added up.',
      }),
      by.links.holdsStateBondsOf.imfHoldingsMeasured.of(
        {
          AUT: 442_500_000,
          BEL: 265_500_000,
          FRA: 1_641_000_000,
          ITA: 417_400_000,
          POL: 344_000_000,
          ROU: 2_259_000_000,
        },
        2025,
      ),
    ),
    holdsBondsOf: table.links.holdsBondsOf.HUN,
    holdsSharesOf: table.links.holdsSharesOf.HUN,
    ownsCompaniesIn: table.links.ownsCompaniesIn.HUN,
    profitsControlledFrom: table.links.profitsControlledFrom.HUN,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(246_490_213_500, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(474_167_443_600, 2025),
    growth: by.economy.growth.of(0.005095423097, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.025, 2031),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02695, 2031, {
      note: 'Middle of the last three years of the forecast: 2.6, 2.7, 2.7%',
    }),
    inflation: by.economy.inflation.of(0.04411984459, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0277417, 2031, {
      note: 'Yearly projections: 2026 1.9%, 2027 2.8%, 2028 3.0%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.018502 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.028 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.03 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.03 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.03 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.03 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5254949035, 2025),
    investment: by.economy.investment.worldBank.of(0.2194458318, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2081686561, 2025),
    exports: by.economy.exports.worldBank.of(0.7263043211, 2025),
    imports: by.economy.imports.worldBank.of(0.681488718, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.51296, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.9519, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0442, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.169, 2024, {
      note: 'Everything that wears out is 19.8% of GDP, homes 2.9%',
    }),
    homes: by.economy.homes.of(1.1013, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.0264, 2024),
    resourceRents: by.economy.resourceRents.of(0.004, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.693, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.HUN,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: table.industries.paysEmployees.HUN,
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.3762,
            construction: 0.2567,
            info_comms: 0.1345,
            real_estate: 0.3383,
            admin_support: 0.1576,
            education: 0.0483,
            arts_sport: 0.1915,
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
          { mining: 0.02899, utilities: 0.00805, personal_household: 0.4626 },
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
    peopleInLarge: table.industries.peopleInLarge.HUN,
    salesOfLarge: table.industries.salesOfLarge.HUN,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.HUN,
    soldToHouseholds: table.industries.soldToHouseholds.HUN,
    soldToTheState: table.industries.soldToTheState.HUN,
    childCareByState: estimatedBy(method.childCareEurope),
    soldAsInvestment: table.industries.soldAsInvestment.HUN,
    soldAbroad: table.industries.soldAbroad.HUN,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.585, state: 0.114 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: withRest(table.industries.capital.HUN, estimatedBy(method.capitalFill)),
    householdsBuy: table.industries.householdsBuy.HUN,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.HUN,
  },

  companies: {
    debt: by.companies.debt.of(0.7271, 2024),
    bankLoans: by.companies.bankLoans.of(0.1606, 2025, {
      at: 'ECB BSI.M.HU.N.A.A20.A.1.U6.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.2032301795976731,
      2024,
      {
        at: 'Eurostat, HUN, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 144941.5 and bonds 8635.1. Local monetary institutions lent 31211.4 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.3583390959299789, 2024, {
      at: 'Eurostat, HUN, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 144941.5 and bonds 8635.1. Deduct loans of 92306.8 and bonds of 6237.3 held here from the combined total.',
    }),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.5271, 2025),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0801, 2025),
    cash: by.companies.cash.eurostatFinAccounts.of(0.2662, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.2347, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.1143 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.487 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2399 of GDP) it would be 0.4765.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.063, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.7663, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=HU; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.47, C26 0.85, C28 0.90)',
    }),
    marketValue: by.companies.marketValue.of(0.253919, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(9.17, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 42 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0669, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: by.companies.capital.eurostatNfaIndustry.of(3.2644, 2023, {
      note: 'All fixed capital but homes, as years of GDP. High for Europe: 2.4 years of it are roads and buildings other than homes, against 1.1 in the European Union (same table, N112N)',
    }),
    borrowed: by.companies.borrowed.of(0.351, 2025),
    profitTax: by.companies.profitTax.of(0.09, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.18984, 2025),
    businessesClose: table.companies.businessesClose.HUN,
    businessesOpen: table.companies.businessesOpen.HUN,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.HUN,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.HUN,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.HUN,
    employersClose: table.companies.employersClose.HUN,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.1376, '5_9': 0.02353, '10_plus': 0.0255, all: 0.1084 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.1109, '5_9': 0.0237, '10_plus': 0.03186, all: 0.04497 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.HUN,
    employersLeftAfter1: table.companies.employersLeftAfter1.HUN,
    employersLeftAfter3: table.companies.employersLeftAfter3.HUN,
    employersLeftAfter5: table.companies.employersLeftAfter5.HUN,
    peoplePerPlace: table.companies.peoplePerPlace.HUN,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.2536, employees: 0.6238, employers: 0.09662, helping: 0.02596 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:656, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.5056, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, HU, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0296,
        d2: 0.0497,
        d3: 0.0604,
        d4: 0.0718,
        d5: 0.0822,
        d6: 0.0937,
        d7: 0.105,
        d8: 0.1225,
        d9: 0.1463,
        d10: 0.2389,
      },
      2017,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.3058, 2017, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.46343 }, 2020),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.073774, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.17005 of GDP, times the share of home loans',
      note: 'Loans for homes are 43.4% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.096276, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.17005 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 43.4% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    loansWithMovingRate: estimatedBy(method.loansFollowByYears),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.305, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.014, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(3.554, 2024),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.05424,
        business_unlisted: 0.12956,
        deposits: 0.084545,
        equity_listed: 0.058088,
        housing: 0.65333,
        pensions: 0.020245,
      },
      2024,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0124, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.028, q2: 0.014, q3: 0.013, q4: 0.01, q5: 0.005 },
      2020,
    ),
    homes: table.households.homes.HUN,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(3730, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 14.966 international dollars of 2021 a day',
      note: '14.97 a day in international dollars of 2021. The newest survey is of 2017, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1465, 2025, {
      note: note.belowPovertyLine2,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1261,
        couple_children: 0.5148,
        couple: 0.1873,
        parent_alone: 0.0478,
        wider: 0.124,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:656, ',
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
          alone: 0.9011,
          couple_children: 0.9504,
          couple: 0.9411,
          parent_alone: 0.9237,
          wider: 0.8658,
        },
        women: {
          alone: 0.9217,
          couple_children: 0.8489,
          couple: 0.9051,
          parent_alone: 0.8942,
          wider: 0.7701,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:656, ',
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
    online: by.households.online.of(0.928, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.06279,
        own_mortgage: 0.1154,
        own_outright: 0.7325,
        rent_market: 0.0519,
        rent_reduced: 0.03742,
      },
      2018,
    ),
    regularRises: by.homes.regularRises.of(0, 2023),
    land: by.homes.land.of(0.539, 2024),
    rentYield: by.homes.rentYield.of(0.03635, 2024),
    tax: estimatedBy(method.homeTaxSplit),
    upkeep: by.homes.upkeep.of(0.003458, 2024, {
      at: 'Table 5, CP043, 2024; Eurostat naio_10_cp16, CPA_F bought by L68A and L68B, 2024',
      note: 'People living in the homes 0.08%, owners 0.27%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
    sold: by.homes.sold.of(0.03302, 2025, {
      at: 'prc_hpi_hsna, all homes, number, 2025 (150799), over cens_21dwop_r3, conventional dwellings, 2021 (4566313)',
    }),
    loanYears: estimatedBy(method.homeLendingMedian),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.07895, 2026, {
      at: 'RAI.M.HU.SVLHPHH.U1.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 7.2 to 8.9% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: table.baskets.spending.HUN,
    byIndustry: table.baskets.byIndustry.HUN,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.723, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
    police: by.crime.police.of(375.8, 2024),
  },
});

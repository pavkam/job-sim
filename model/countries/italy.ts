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

export const italy = countryModel({
  name: 'Italy',
  code: 'ITA',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(58_943_146, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1165716564, '15_64': 0.6324469628, '65_plus': 0.2509813807 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(83.951, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(54.2, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31.3, 2026, {
      note: 'At the age of 54.2, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(6.99, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.009, christian: 0.808, muslim: 0.049, unaffiliated: 0.134 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, europe/it, People and Society: Religions',
        note: "The Factbook lists: Christian 80.8% (overwhelmingly Roman Catholic with very small groups of Jehovah's Witnesses and Protestants), Muslim 4.9%, unaffiliated 13.4%, other 0.9% (2020 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.ITA,
    netMigration: by.population.netMigration.of(0.00179, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(25_824_307, 2025),
    employed: by.work.employed.of(24_249_024, 2025),
    unemployed: by.work.unemployed.of(0.061, 2025),
    outForAYear: by.work.outForAYear.of(0.527608, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2238',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 5% of them.',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0291, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 8.5%)',
    }),
    takePart: by.work.takePart.of(0.49423, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.1355, 2025),
    selfEmployed: by.work.selfEmployed.of(0.214735, 2025),
    informal: by.work.informal.of(0.08353, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:3069',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.08116, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:3069',
    }),
    averagePay: by.work.averagePay.of(47925.732, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:3069 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.621, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.175, 2026),
    payMedian: by.work.payMedian.of(0.8837, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3069',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02329,
        d2: 0.04083,
        d3: 0.05275,
        d4: 0.06414,
        d5: 0.0745,
        d6: 0.08525,
        d7: 0.09811,
        d8: 0.1162,
        d9: 0.15,
        d10: 0.295,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.1559, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2238, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.1073, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2238, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: estimatedBy(method.mustLeaveEu),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.eurostatMinimumWageNotes.of(0, 2026),
    fullTimeHours: by.work.fullTimeHours.of(1.072, 2025, {
      at: 'lfsa_ewhuis, IT, 2025, employees, all occupations: full-time 38.9 over all 36.3 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(1, 2025),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.3996, middle: 0.201, small: 0.3994 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, IT, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(12.143, 2025),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.015753 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 250,961 primary teachers in 2024 and 131,040 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.79, nurses: 0.94 }, 2024, {
        at: words('OECD DF_REMUN, factor of average annual wage, employees: ', {
          doctors: 'specialists',
          nurses: 'hospital nurses',
        }),
      }),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.ITA, estimatedBy(method.hoursOfGroup)),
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
        '1': 977_056,
        '2': 3_922_431,
        '3': 4_250_766,
        '4': 2_897_733,
        '5': 4_313_440,
        '7': 3_235_527,
        '8': 1_522_648,
        '96': 3_129_423,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.ITA,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.61, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(9, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.515, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0, 2025, {
      note: 'No minimum income for a single adult of working age in the OECD model of this country',
    }),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: table.jobLoss.benefitSteps.ITA,
    notice: by.jobLoss.notice.of({ y1: 0.659, y5: 0.989, y10: 1.484 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Italy, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.86',
          y5: '5 years of tenure: 4.29',
          y10: '10 years of tenure: 6.43',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.1347, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 2550.1 of 18927.6 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(6.96, 2025, {
      at: 'lfsa_etgadc, IT, 2025, 15 to 64 years, both sexes; 92% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(12, 2026, {
      at: '"for a maximum period of 12 months"',
      note: 'In industry and building. Other rules hold elsewhere',
    }),
    shortTimePay: estimatedBy(method.shortTime),
    shortTimeCompanyPays: by.jobLoss.shortTimeCompanyPays.of(0, 2026, {
      at: '"up to a maximum amount of €1,322.05"',
      note: 'Paid by the insurance',
    }),
    shortTimeContributions: estimatedBy(method.shortTime),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(64.3, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 64.8, women 63.8',
    }),
    pension: by.leavingWork.pension.of(0.706, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.435259, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 42.50% of GDP; over IMF WoRLD revenue G1 2024 (46.96% of GDP): 90.5% of the state income; times the state income of the WEO, 48.09% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.51164036, 2025),
    onWelfare: by.state.onWelfare.of(0.212592, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00919924, 2024),
    onHealth: by.state.onHealth.of(0.0614251709, 2023),
    onPolice: by.state.onPolice.of(0.0102147, 2024),
    onPrisons: by.state.onPrisons.of(0.00179834, 2024),
    balance: by.state.balance.imfOutlook.of(-0.03072608, 2025),
    debt: by.state.debt.imfOutlook.of(1.3710455, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.362372, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.028593, 2024, {
      note: "Interest paid by the central government, 3.9% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (2.63% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Italy',
      note: note.debtMaturity,
    }),
    dueWithinYear: by.state.dueWithinYear.of(0.192119, 2025),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0358893, 2025),
    trusted: by.state.trusted.of(0.359, 2023),
    assetsAbroad: by.state.assetsAbroad.of(0.05886, 2025, {
      note: 'End of 2025. loans and deposits 78.7, bonds 17.7, shares 53.7 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.3433, banks: 0.1995, central_bank: 0.1854, funds: 0.1268, others: 0.145 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, IT, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.03911, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of(
      { EUR: 0.99963, USD: 0.00028 },
      2025,
      { at: 'gov_10dd_dcur, S13, GD, IT, 2025, currency of issue NAC, FOR, EUR, USD' },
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
        other: 0.0210487,
        consumption: 0.115967,
        income: 0.119985,
        profit: 0.027204,
        property: 0.0231967,
        social: 0.126471,
        trade: 0.00138509,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 42.50% of GDP; this kind is ',
          {
            other: '4.8%',
            consumption: '26.6%',
            income: '27.6%',
            profit: '6.3%',
            property: '5.3%',
            social: '29.1%',
            trade: '0.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 12.82 billion EUR in 2024 for the whole state, published by the OECD under heading 1300. That is 1.36% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsPaid),
    incomeTaxTakes: estimatedBy(method.taxStepsPaid),
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 1.5152, s3: 3.2958 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, ITA, 2025, over the average wage 36594',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.0949, s2: 0.1045, s3: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, ITA, 2025, over the average wage 36594',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0, s2: 3.2958 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, ITA, 2025, over the average wage 36594',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.3158, s2: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, ITA, 2025, over the average wage 36594',
    }),
  },

  // Money and banks

  currency: euro,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Italy, row "Free floating", column "Other", EMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03299, 2026, {
      note: 'From December to December: 5.1%',
    }),
    targetSince: by.money.targetSince.of(1999, 1999),
    aim: by.money.aim.ecbFx.of({ market: 1 }, 2026),
    heldDown: by.money.heldDown.ecbInterventions.of({ no: 1 }, 2022),
  },

  banks: {
    paysSavers: estimatedBy(method.bankSavingsEuro),
    paysSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    paysTimeSavers: by.banks.paysTimeSavers.ecbMirSavings.of(0.0269, 2026, {
      at: 'MIR.M.IT.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.IT.N.A.L22.A.1.U2, 2026-10',
    }),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.255, 2025, {
      note: 'Of companies’ money 11%, of people’s 31%',
    }),
    capital: by.banks.capital.of(0.0625, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1929, 2020),
    badLoans: by.banks.badLoans.of(0.02461194079, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(646_800_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty IT',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.007244, households: 0.0008073 },
      2026,
      {
        at: {
          companies:
            'BSI.M.IT.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.IT.N.A.A20.A.1.U6.2240.Z01.E, 2026-11',
          households:
            'BSI.M.IT.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.IT.N.A.A20.A.1.U6.2250.Z01.E, 2026-11',
        },
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.3916, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.2533, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IT, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 13.9% is imported as it is or bought abroad and 11.4% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0206, 2025, {
      note: 'Exports of fuel 0.7% of GDP, imports 2.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0058, 2025, {
      note: 'Exports of ores and metals 0.7% of GDP, imports 1.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0007, 2025, {
      note: 'Exports of food 3.2% of GDP, imports 3.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.025261, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0150801, 2025),
    sentHome: by.abroad.sentHome.of(0.00576543, 2025),
    sentAway: by.abroad.sentAway.of(0.00543637, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.06625, EUR: 0.7941, USD: 0.1396 },
      2023,
      { note: note.exportsBilledIn3 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.006022, EUR: 0.7613, USD: 0.2326 },
      2023,
      { note: note.importsBilledIn3 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0969, fuel: 0.0277, metals: 0.0215 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0977, fuel: 0.1108, metals: 0.0411 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 2.025,
        bonds: 0.4313,
        derivatives: 0.1223,
        direct: 0.3726,
        loans: 0.3266,
        reserves: 0.1684,
        shares: 0.6036,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.874,
        bonds: 0.6035,
        derivatives: 0.1112,
        direct: 0.3326,
        loans: 0.5934,
        shares: 0.2331,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.05172,
        bonds: 0.01046,
        direct: 0.02142,
        loans: 0.006377,
        reserves: 0.0009891,
        shares: 0.01248,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.05622, bonds: 0.01773, direct: 0.01855, loans: 0.01115, shares: 0.0088 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.027006, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=IT; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.ITA,
  },

  links: {
    sellsTo: table.links.sellsTo.ITA,
    holdsStateBondsOf: table.links.holdsStateBondsOf.ITA,
    holdsBondsOf: table.links.holdsBondsOf.ITA,
    holdsSharesOf: table.links.holdsSharesOf.ITA,
    ownsCompaniesIn: table.links.ownsCompaniesIn.ITA,
    profitsControlledFrom: table.links.profitsControlledFrom.ITA,
    banksLendTo: table.links.banksLendTo.ITA,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(2_559_414_631_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(3_711_445_660_000, 2025),
    growth: by.economy.growth.of(0.006177114017, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.00643, 2031, {
      note: 'Middle of the last three years of the forecast: 0.6, 0.6, 0.6%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.017, 2031, {
      note: 'Middle of the last three years of the forecast: 1.7, 1.7, 1.7%',
    }),
    inflation: by.economy.inflation.of(0.01531673571, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0239409, 2031, {
      note: 'Yearly projections: 2026 3.3%, 2027 2.8%, 2028 2.3%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.032988 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.027727 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.023 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.577317376, 2025),
    investment: by.economy.investment.worldBank.of(0.2200035982, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1806276152, 2025),
    exports: by.economy.exports.worldBank.of(0.316283492, 2025),
    imports: by.economy.imports.worldBank.of(0.3019955607, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.58452, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(6.7086, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0392, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.137, 2024, {
      note: 'Everything that wears out is 17.7% of GDP, homes 4.1%',
    }),
    homes: by.economy.homes.of(1.5376, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.0264, 2024),
    resourceRents: by.economy.resourceRents.of(0.0011, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.535, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.ITA,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.ITA, estimatedBy(method.kindPayGroup)),
    workForThemselves: table.industries.workForThemselves.ITA,
    peopleInLarge: table.industries.peopleInLarge.ITA,
    salesOfLarge: table.industries.salesOfLarge.ITA,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.ITA,
    soldToHouseholds: table.industries.soldToHouseholds.ITA,
    soldToTheState: table.industries.soldToTheState.ITA,
    childCareByState: estimatedBy(method.childCareEurope),
    soldAsInvestment: table.industries.soldAsInvestment.ITA,
    soldAbroad: table.industries.soldAbroad.ITA,
    groups: estimatedBy(method.groupBySector),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.295, state: 0.09 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.ITA,
    householdsBuy: table.industries.householdsBuy.ITA,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.ITA,
  },

  companies: {
    debt: by.companies.debt.of(0.5921, 2024),
    bankLoans: by.companies.bankLoans.of(0.2738, 2025, {
      at: 'ECB BSI.M.IT.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.46272915444934554,
      2024,
      {
        at: 'Eurostat, ITA, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 1098585 and bonds 195684. Local monetary institutions lent 598896 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.23604675689520493, 2024, {
      at: 'Eurostat, ITA, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 1098585 and bonds 195684. Deduct loans of 923574 and bonds of 65187 held here from the combined total.',
    }),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.148, 2025),
    loanRate: by.companies.loanRate.ecbMirCompanies.of(0.0377, 2025, {
      at: 'ECB MIR.M.IT.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of 2025',
    }),
    cash: by.companies.cash.eurostatFinAccounts.of(0.2455, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0382, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0159 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4155 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2417 of GDP) it would be 0.0656.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0293, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.2931, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=IT; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.15, C26 0.58, C28 0.31)',
    }),
    pricePerProfit: by.companies.pricePerProfit.of(17.83, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 343 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0669, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.6634, 2023),
    borrowed: by.companies.borrowed.of(0.296, 2025),
    profitTax: by.companies.profitTax.of(0.2781, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.19419, 2025),
    debtService: by.companies.debtService.of(0.269, 2026),
    lossesEnd: measured(
      share({ no: 1 }),
      from.companyLossesIta.at(
        'TUIR article 84(1)–(2). 2011 reform, Decree Law 98/2011 article 23(9). Text reproduced in the legislation published on 28 December 2018.',
        2011,
        'The 2011 reform removed the five-year limit. Ordinary losses can offset up to 80% of taxable income in each later period. Losses of a new productive activity in the first three tax periods from incorporation may offset the full taxable income of a later period.',
      ),
    ),
    lossesCount: measured(
      share(0.8),
      from.companyLossesIta.at(
        'TUIR article 84(1)–(2). 2011 reform, Decree Law 98/2011 article 23(9). Text reproduced in the legislation published on 28 December 2018.',
        2011,
        'The 2011 reform removed the five-year limit. Ordinary losses can offset up to 80% of taxable income in each later period. Losses of a new productive activity in the first three tax periods from incorporation may offset the full taxable income of a later period.',
      ),
    ),
    businessesClose: table.companies.businessesClose.ITA,
    businessesOpen: table.companies.businessesOpen.ITA,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.ITA,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.ITA,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.ITA,
    employersClose: table.companies.employersClose.ITA,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.09409, '5_9': 0.01595, '10_plus': 0.0108, all: 0.07188 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.05851, '5_9': 0.01519, '10_plus': 0.006809, all: 0.01822 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.ITA,
    employersLeftAfter1: table.companies.employersLeftAfter1.ITA,
    employersLeftAfter3: table.companies.employersLeftAfter3.ITA,
    employersLeftAfter5: table.companies.employersLeftAfter5.ITA,
    leaseYears: estimatedBy(method.leaseByLaw),
    peoplePerPlace: table.companies.peoplePerPlace.ITA,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.2081, employees: 0.5731, employers: 0.1736, helping: 0.04517 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2238, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.9132, 2020, {
      at: 'ef_m_farmleg, standard output in euro, legal form, IT, 2020',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0231,
        d2: 0.043,
        d3: 0.0556,
        d4: 0.0671,
        d5: 0.0786,
        d6: 0.0914,
        d7: 0.106,
        d8: 0.1246,
        d9: 0.1527,
        d10: 0.258,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.3434, 2023, { note: note.gini3 }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.54576 }, 2020),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: by.households.payTaxes.of(
      {
        d1: 0.0098932,
        d2: 0.018416,
        d3: 0.03573,
        d4: 0.04312,
        d5: 0.064512,
        d6: 0.075018,
        d7: 0.10087,
        d8: 0.11857,
        d9: 0.19849,
        d10: 0.33537,
      },
      2022,
    ),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.22162, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.36107 of GDP, times the share of home loans',
      note: 'Loans for homes are 61.4% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.13945, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.36107 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 61.4% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    loansWithMovingRate: estimatedBy(method.loansMovingRate),
    loansSetAnew: estimatedBy(method.loansSetAnew),
    loansGrew: by.households.loansGrew.of(0.029, 2026, {
      at: 'BSI.M.IT.N.A.A20T.A.I.U2.2250.Z01.A, 2026-10',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.256, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.011, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    debtService: by.households.debtService.of(0.043, 2026),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(5.469, 2024),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.041615,
        business_unlisted: 0.13269,
        deposits: 0.13066,
        equity_listed: 0.083133,
        housing: 0.52041,
        pensions: 0.091492,
      },
      2024,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0249, 2025),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: table.households.homes.ITA,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(36, 2023, {
      note: 'In the words of the OECD: "Duration of rent varies by type of lease: 3 + 2 years (agreed rent contract), 4 + 4 years (free rent contract), 1-18 months (transitional lease), 6-36 months (students rent)".',
    }),
    povertyLine: by.households.povertyLine.of(8805, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 26.027 international dollars of 2021 a day',
      note: '26.03 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1621, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1525,
        couple_children: 0.5927,
        couple: 0.1326,
        parent_alone: 0.04952,
        wider: 0.0727,
      },
      2020,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:325, ',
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
          alone: 0.8203,
          couple_children: 0.8878,
          couple: 0.8917,
          parent_alone: 0.896,
          wider: 0.6831,
        },
        women: {
          alone: 0.7784,
          couple_children: 0.5625,
          couple: 0.6782,
          parent_alone: 0.6772,
          wider: 0.4778,
        },
      },
      2020,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:325, ',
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
    online: by.households.online.of(0.9032, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.06438,
        own_mortgage: 0.1003,
        own_outright: 0.6517,
        rent_market: 0.1625,
        rent_reduced: 0.02112,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "Rent level increases are limited for leases with agreed rent, which can be stipulated by joint agreement by representative organizations of tenants and owners in municipalities with high population density."',
    }),
    land: by.homes.land.of(0.4984, 2024),
    rentYield: by.homes.rentYield.of(0.03045, 2024),
    tax: estimatedBy(method.homeTaxSplit),
    upkeep: by.homes.upkeep.of(0.001964, 2024, {
      note: 'People living in the homes 0.14%, owners 0.06%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: measured(
      years(25),
      from.bancaItaliaCredit2026.at(
        'Summary of the page: "tornando su valori di poco inferiori ai 25 anni"',
        2025,
        'The bank says a little less than 25 years.',
      ),
    ),
    loanToPrice: measured(
      share(0.7),
      from.bancaItaliaCredit2026.at(
        'Summary of the page: "prossimo al 70 per cento"',
        2025,
        'The bank says close to 70%.',
      ),
    ),
    loansWithMovingRate: by.homes.loansWithMovingRate.of(0.199, 2026, {
      at: 'RAI.M.IT.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to 2026-10',
      note: 'New loans of the last twelve months, from 14.9 to 29.0% by month. Older loans can differ',
    }),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: table.baskets.incomeFrom.ITA,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.568, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
    police: by.crime.police.of(398.9, 2020),
  },
});

import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { euro } from '../money/euro';

export const denmark = countryModel({
  name: 'Denmark',
  code: 'DNK',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(6_009_169, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1556198102, '15_64': 0.6331905152, '65_plus': 0.2111896746 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(82.254, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(50.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(33.1, 2026, {
      note: note.yearsLeftAtMiddleAge4,
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(10.46, 2021),
    beliefs: by.population.beliefs.of({ other: 0.243, christian: 0.714, muslim: 0.043 }, 2024, {
      at: 'The World Factbook, edition of January 2026, europe/da, People and Society: Religions',
      note: "The Factbook lists: Evangelical Lutheran (official) 71.4%, Muslim 4.3%, other/none/unspecified (denominations include Roman Catholic, Jehovah's Witness, Serbian Orthodox Christian, Jewish, Baptist, Buddhist, Church of Jesus Christ, Pentecostal, and nondenominational Christian) 24.3% (2024 est.). We add up the groups it names into seven.",
    }),
    cameFrom: table.population.cameFrom.DNK,
    netMigration: by.population.netMigration.of(0.00486, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(3_302_498, 2025),
    employed: by.work.employed.of(3_091_139, 2025),
    unemployed: by.work.unemployed.of(0.064, 2025),
    outForAYear: by.work.outForAYear.of(0.140953, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2487',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.1536, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 39.4%)',
    }),
    takePart: by.work.takePart.of(0.65159, 2025),
    forTheState: by.work.forTheState.oecdPeopleBySector.of(0.2724, 2025),
    selfEmployed: by.work.selfEmployed.of(0.073188, 2025),
    informal: by.work.informal.of(0.02217, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:3070',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.02111, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:3070',
    }),
    averagePay: by.work.averagePay.of(83904.948, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:3070 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.779, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    worry: by.work.worry.of(0.182, 2026),
    payMedian: by.work.payMedian.of(0.9266, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3070',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01486,
        d2: 0.03055,
        d3: 0.04056,
        d4: 0.05255,
        d5: 0.07303,
        d6: 0.09858,
        d7: 0.119,
        d8: 0.1397,
        d9: 0.1672,
        d10: 0.2641,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.1126, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2487, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0772, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2487, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.eurostatMinimumWageNotes.of(0, 2026),
    fullTimeHours: by.work.fullTimeHours.of(1.159, 2025, {
      at: 'lfsa_ewhuis, DK, 2025, employees, all occupations: full-time 38 over all 32.8 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.816, 2023),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.5783, middle: 0.2289, small: 0.1929 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, DK, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(7.14, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.008522 }, 2021),
        by.jobs.workers.of({ primary_teach: 0.0241 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 42,105 primary teachers in 2024 and 32,390 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.38, nurses: 1.04 }, 2024, {
        at: words('OECD DF_REMUN, factor of average annual wage, employees: ', {
          doctors: 'specialists',
          nurses: 'hospital nurses',
        }),
      }),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.DNK, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { elec_trades: 1, teachers: 3, lawyers: 4, primary_teach: 3 },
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
        '1': 99_911,
        '2': 924_459,
        '3': 523_745,
        '4': 236_752,
        '5': 600_677,
        '7': 218_477,
        '8': 135_508,
        '96': 351_610,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.DNK,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.59, 2024),
    benefitMonths: by.jobLoss.benefitMonths.of(3, 2024),
    benefitReaches: by.jobLoss.benefitReaches.of(0.956, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.45, 2024),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.59, m4: 0.5, m25: 0 }, 2024, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m4: '4', m25: '25' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 3, y5: 4, y10: 6 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Denmark, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 13',
          y5: '5 years of tenure: 17.33',
          y10: '10 years of tenure: 26',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.1259, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 359.7 of 2856.2 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(6.92, 2025, {
      at: 'lfsa_etgadc, DK, 2025, 15 to 64 years, both sexes; 100% of them said how long',
    }),
    shortTimeMonths: estimatedBy(method.shortTime),
    shortTimePay: estimatedBy(method.shortTime),
    shortTimeCompanyPays: measured(
      share(0),
      from.ecShortTime.at('"Supplementary unemployment benefits paid by unemployment funds"', 2026),
    ),
    shortTimeContributions: by.jobLoss.shortTimeContributions.ecShortTime.of(0, 2026, {
      at: '"Supplementary unemployment benefits paid by unemployment funds"',
      note: note.shortTimeCompanyContributions,
    }),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(67, 2024, { note: note.pensionAge3 }),
    pension: by.leavingWork.pension.of(0.727, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.427847, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 43.99% of GDP; over IMF WoRLD revenue G1 2024 (51.55% of GDP): 85.3% of the state income; times the state income of the WEO, 50.14% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.47228524, 2025),
    onWelfare: by.state.onWelfare.of(0.196352, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.0139182, 2024),
    onHealth: by.state.onHealth.of(0.0783290672, 2024),
    onPolice: by.state.onPolice.of(0.00532637, 2024),
    onPrisons: by.state.onPrisons.of(0.00191354, 2024),
    balance: by.state.balance.imfOutlook.of(0.02915598, 2025),
    debt: by.state.debt.imfOutlook.of(0.27423115, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.eurostatGov10ddGgd.of(0.438268, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.018082, 2024, {
      note: "Interest paid by the central government, 0.5% of GDP over all gross debt. The IMF's bill after interest received is below zero here: the state earns more interest than it pays. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(9.2, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Denmark',
      note: note.debtMaturity,
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0246933, 2025),
    trusted: by.state.trusted.of(0.44, 2023),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, DNK: "Denmark maintains no sovereign wealth funds."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.02339, 2025, {
      note: 'End of 2025. loans and deposits 7.3, bonds 2.0, shares 1.7 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.4383, banks: 0.1208, central_bank: 0, funds: 0.3903, others: 0.0506 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, DK, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.03348, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of(
      { other: 0.09963, EUR: 0.13549, own: 0.76488 },
      2025,
      {
        at: 'gov_10dd_dcur, S13, GD, DK, 2025, currency of issue NAC, FOR, EUR, USD',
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
        other: 0.0184495,
        consumption: 0.116458,
        income: 0.240785,
        profit: 0.0368343,
        property: 0.0134478,
        social: 0.000668742,
        trade: 0.00120368,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 43.99% of GDP; this kind is ',
          {
            other: '4.3%',
            consumption: '27.2%',
            income: '56.3%',
            profit: '8.6%',
            property: '3.1%',
            social: '0.2%',
            trade: '0.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 42.99 billion DKK in 2024 for the whole state, published by the OECD under heading 1300. That is 3.27% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsPaid),
    incomeTaxTakes: estimatedBy(method.taxStepsPaid),
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE has no rate, DF_PIT_AV has 0, DNK, 2025, over the average wage 537071',
      note: 'No contribution to the state. Payments that the law asks for into private funds are not counted by the OECD',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE has no rate, DF_PIT_AV has 0, DNK, 2025, over the average wage 537071',
      note: 'No contribution to the state. Payments that the law asks for into private funds are not counted by the OECD',
    }),
    companyPaysFrom: estimatedBy(method.taxStepsPaid),
    companyPays: estimatedBy(method.taxStepsPaid),
  },

  // Money and banks

  currency: peggedCurrency({
    name: 'Danish krone',
    to: euro,
    bank: {
      rate: by.currency.rate.policyRates.of(0.021, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, DK Denmark',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Denmark, row "Conventional peg", column "Exchange rate anchor, euro"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Denmark, row "Conventional peg", column "Exchange rate anchor, euro"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.0175, 2026, {
      note: 'From December to December: 2.5%',
    }),
    aim: measured(
      share({ promise: 1 }),
      from.dnbFixed.at(
        '“enables Danmarks Nationalbank to keep the krone exchange rate fixed against the euro”',
        2026,
        'It buys and sells kroner and moves its own rate to keep it there',
      ),
      method.moneyAim,
    ),
  },

  banks: {
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.261, 2025, {
      note: 'Of companies’ money 13%, of people’s 32%',
    }),
    capital: by.banks.capital.of(0.0532, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2329, 2020),
    badLoans: by.banks.badLoans.of(0.01471480359, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(116_800_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty DK',
    }),
    loansInForeignMoney: by.banks.loansInForeignMoney.of(
      { companies: 0.06396, households: 0.003924 },
      2026,
      {
        at: {
          companies:
            'BSI.M.DK.N.A.A20.A.1.U6.2240.Z41.E / BSI.M.DK.N.A.A20.A.1.U6.2240.Z01.E, 2026-10',
          households:
            'BSI.M.DK.N.A.A20.A.1.U6.2250.Z41.E / BSI.M.DK.N.A.A20.A.1.U6.2250.Z01.E, 2026-10',
        },
        note: note.loansInForeignCurrencyByBorrower,
      },
    ),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.4022, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.3559, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DK, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 21.1% is imported as it is or bought abroad and 14.4% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0051, 2025, {
      note: 'Exports of fuel 1.3% of GDP, imports 1.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0003, 2025, {
      note: 'Exports of ores and metals 0.6% of GDP, imports 0.6%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0144, 2025, {
      note: 'Exports of food 5.4% of GDP, imports 4.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0266183, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0285526, 2025),
    sentHome: by.abroad.sentHome.of(0.00358609, 2025),
    sentAway: by.abroad.sentAway.of(0.0116648, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.3588, EUR: 0.4291, USD: 0.212 },
      2022,
      {
        note: 'Trade in goods. The share of its own money is not reported and sits inside other. The Chinese yuan has 1%, inside other.',
      },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.2544, EUR: 0.4376, USD: 0.308 },
      2022,
      {
        note: 'Trade in goods. The share of its own money is not reported and sits inside other. The Chinese yuan has 1%, inside other.',
      },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0803, fuel: 0.0177, metals: 0.0089 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0679, fuel: 0.0333, metals: 0.0098 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 3.849,
        bonds: 0.4878,
        derivatives: 0.1282,
        direct: 1.022,
        loans: 0.5387,
        reserves: 0.227,
        shares: 1.445,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 2.829,
        bonds: 0.6584,
        derivatives: 0.1451,
        direct: 0.759,
        loans: 0.4615,
        shares: 0.8052,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.1009,
        bonds: 0.01655,
        direct: 0.05154,
        loans: 0.01047,
        reserves: 0.004421,
        shares: 0.01791,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.06847, bonds: 0.01604, direct: 0.02648, loans: 0.008507, shares: 0.01744 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.005113, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=DK; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.DNK,
  },

  links: {
    sellsTo: table.links.sellsTo.DNK,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 10_480_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Denmark, 2025-12: 10483 million dollars',
    }),
    holdsBondsOf: table.links.holdsBondsOf.DNK,
    holdsSharesOf: table.links.holdsSharesOf.DNK,
    ownsCompaniesIn: table.links.ownsCompaniesIn.DNK,
    profitsControlledFrom: table.links.profitsControlledFrom.DNK,
    banksLendTo: table.links.banksLendTo.DNK,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(470_948_359_700, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(509_176_771_600, 2025),
    growth: by.economy.growth.of(0.03454421316, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0154, 2031, { note: note.trendGrowthReal }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02051, 2031, {
      note: 'Middle of the last three years of the forecast: 1.9, 2.1, 2.1%',
    }),
    inflation: by.economy.inflation.of(0.01890060625, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0204142, 2031, {
      note: 'Yearly projections: 2026 1.8%, 2027 2.5%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.0175 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.025 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4309733824, 2025),
    investment: by.economy.investment.worldBank.of(0.2295792156, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2299180693, 2025),
    exports: by.economy.exports.worldBank.of(0.6920497944, 2025),
    imports: by.economy.imports.worldBank.of(0.5837124011, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.56172, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.0196, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0453, 2023),
    wearsOutWithoutHomes: by.economy.wearsOutWithoutHomes.of(0.15, 2024, {
      note: 'Everything that wears out is 17.4% of GDP, homes 2.3%',
    }),
    homes: by.economy.homes.of(1.5489, 2024),
    wearOfHomes: by.economy.wearOfHomes.of(0.0151, 2024),
    resourceRents: by.economy.resourceRents.of(0.0034, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.923, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.DNK,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: table.industries.paysEmployees.DNK,
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.3826,
            construction: 0.1492,
            info_comms: 0.09796,
            real_estate: 0.08801,
            admin_support: 0.1179,
            education: 0.02432,
            arts_sport: 0.09684,
            personal_household: 0.1738,
          },
          2025,
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { mining: 0, utilities: 0.008231 },
          2025,
        ),
        by.industries.workForThemselves.eurostatNamaEmp.of({ public_admin: 0.0002935 }, 2025, {
          note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 170,350 people at work and 170,300 employees in 2025. They report 50 people working for themselves. The labour survey gives 0.61% for O + U in 2025. It uses a different way of counting workers.',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.DNK,
    salesOfLarge: table.industries.salesOfLarge.DNK,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.DNK,
    soldToHouseholds: table.industries.soldToHouseholds.DNK,
    soldToTheState: table.industries.soldToTheState.DNK,
    childCareByState: estimatedBy(method.childCareEurope),
    soldAsInvestment: table.industries.soldAsInvestment.DNK,
    soldAbroad: table.industries.soldAbroad.DNK,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.418, state: 0.124 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.DNK,
    householdsBuy: table.industries.householdsBuy.DNK,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.DNK,
  },

  companies: {
    debt: by.companies.debt.of(1.2614, 2024),
    bankLoans: by.companies.bankLoans.of(0.524, 2025, {
      at: 'ECB BSI.M.DK.N.A.A20.A.1.U6.2240.Z01.E, loans to companies by banks, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
    }),
    loansFromMonetaryInstitutions: by.companies.loansFromMonetaryInstitutions.of(
      0.37852019778865664,
      2024,
      {
        at: 'Eurostat, DNK, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 508220.7 and bonds 32093.4. Local monetary institutions lent 204519.8 in loans. Their holdings of bonds stay with other lenders.',
      },
    ),
    borrowingFromAbroad: by.companies.borrowingFromAbroad.of(0.25706639897052475, 2024, {
      at: 'Eurostat, DNK, 2024 Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 508220.7 and bonds 32093.4. Deduct loans of 398871 and bonds of 2546.5 held here from the combined total.',
    }),
    loanRate: estimatedBy(method.loanRateUsualGap),
    cash: by.companies.cash.eurostatFinAccounts.of(0.2333, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0976, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0428 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4383 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.281 of GDP) it would be 0.1522.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0714, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.4123, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=DK; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.31, C26 0.66, C28 0.42)',
    }),
    pricePerProfit: by.companies.pricePerProfit.of(19.47, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 134 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0423, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.8178, 2023),
    borrowed: by.companies.borrowed.of(0.33, 2025),
    profitTax: by.companies.profitTax.of(0.22, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.24408, 2025),
    debtService: by.companies.debtService.of(0.416, 2026),
    businessesClose: table.companies.businessesClose.DNK,
    businessesOpen: table.companies.businessesOpen.DNK,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.DNK,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.DNK,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.DNK,
    employersClose: table.companies.employersClose.DNK,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.09808, '5_9': 0.01956, '10_plus': 0.009433, all: 0.06507 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.07915, '5_9': 0.01894, '10_plus': 0.004547, all: 0.01197 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.DNK,
    employersLeftAfter1: table.companies.employersLeftAfter1.DNK,
    employersLeftAfter3: table.companies.employersLeftAfter3.DNK,
    employersLeftAfter5: table.companies.employersLeftAfter5.DNK,
    peoplePerPlace: table.companies.peoplePerPlace.DNK,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.2033, employees: 0.6174, employers: 0.1311, helping: 0.04818 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2487, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.7721, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, DK, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0358,
        d2: 0.0548,
        d3: 0.064,
        d4: 0.0713,
        d5: 0.0793,
        d6: 0.0888,
        d7: 0.0997,
        d8: 0.1146,
        d9: 0.1371,
        d10: 0.2546,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.2992, 2023, { note: note.gini3 }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.76032, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.85163 of GDP, times the share of home loans',
      note: 'Loans for homes are 89.3% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.091309, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.85163 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 89.3% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    loansWithMovingRate: estimatedBy(method.loansFollowByYears),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.201, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.013, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    debtService: by.households.debtService.of(0.12, 2026),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(4.621, 2025, {
      note: note.householdWealth2,
    }),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.0057423,
        business_unlisted: 0.23993,
        deposits: 0.10463,
        equity_listed: 0.10977,
        housing: 0.22124,
        pensions: 0.31869,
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
    rent: by.households.rent.oecdRentsPaid.of(0.0865, 2025),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.272, q2: 0.179, q3: 0.136, q4: 0.072, q5: 0.019 },
      2020,
    ),
    homes: table.households.homes.DNK,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    povertyLine: by.households.povertyLine.of(15_200, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 32.919 international dollars of 2021 a day',
      note: '32.92 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.07375, 2025),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9977, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      { other: 0.002851, own_mortgage: 0.3847, own_outright: 0.1375, rent_market: 0.475 },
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
      note: 'The OECD adds: "Rent levels are set for dwellings built before 1991. This applies to roughly 80% of the total private rental stock. Annual rent increases are calculated based on the Net Price Index."',
    }),
    land: by.homes.land.of(0.3354, 2024),
    rentYield: by.homes.rentYield.of(0.03846, 2025),
    tax: estimatedBy(method.homeTaxSplit),
    upkeep: by.homes.upkeep.of(0.009429, 2025, {
      at: 'Table 5, CP043, 2025; Eurostat naio_10_cp16, CPA_F bought by L68A and L68B, 2023',
      note: 'People living in the homes 0.15%, owners 0.79%. Land is all land of households, so a little farmland and garden is in it.',
    }),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
    sold: by.homes.sold.of(0.02886, 2025, {
      at: 'prc_hpi_hsna, all homes, number, 2025 (88655), over cens_21dwop_r3, conventional dwellings, 2021 (3071987)',
    }),
    loanYears: estimatedBy(method.homeLendingMedian),
  },

  baskets: {
    spending: table.baskets.spending.DNK,
    byIndustry: table.baskets.byIndustry.DNK,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.841, 2023),
    thefts: by.crime.thefts.of(3166.4, 2024),
    police: by.crime.police.of(194.3, 2024),
  },
});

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
import { worldSupply } from '../work/supply';

export const iceland = countryModel({
  name: 'Iceland',
  code: 'ISL',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(391_884, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1751794027, '15_64': 0.6650504939, '65_plus': 0.1597701034 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(82.81, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(45.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(39.1, 2026, {
      note: 'At the age of 45.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(11.91, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.216, christian: 0.669, unaffiliated: 0.077 },
      2024,
      {
        at: 'The World Factbook, edition of January 2026, europe/ic, People and Society: Religions',
        note: 'The Factbook lists: Evangelical Lutheran Church of Iceland (official) 58.6% Roman Catholic 3.8%, Independent Congregation of Reykjavik 2.6%, Independent Congregation of Hafnarfjordur 1.9%, pagan worship 1.5%, Icelandic Ethical Humanist Association 1.4%, other (includes Zuist and Pentecostal) or unspecified 18.7%, none 7.7% (2024 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.ISL,
    netMigration: by.population.netMigration.of(0.01321, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(252_961, 2025),
    employed: by.work.employed.of(241_578, 2025),
    unemployed: by.work.unemployed.of(0.044999, 2025),
    outForAYear: by.work.outForAYear.of(0.123906, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2255',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.1398, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 36.3%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(1.49, 2026, {
      at: 'jvs_q_r21, JOBVAC, NACE A-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 30 quarters, 2019 to 2026',
      note: '0.896 months in 2020, the shortest year, and 2.05 in 2022, the longest. Open places in all kinds of business.',
    }),
    takePart: by.work.takePart.of(0.77005, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.159866, 2025),
    informal: by.work.informal.of(0.01985, 2020, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:3061',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.01985, 2020, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:3061',
    }),
    averagePay: by.work.averagePay.of(76183.272, 2020, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:3061 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.7, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8965, 2020, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3061',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02631,
        d2: 0.04484,
        d3: 0.0581,
        d4: 0.06835,
        d5: 0.07861,
        d6: 0.08969,
        d7: 0.1025,
        d8: 0.1192,
        d9: 0.1503,
        d10: 0.2621,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.2469, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2255, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.1567, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2255, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.eurostatMinimumWageNotes.of(0, 2026),
    fullTimeHours: by.work.fullTimeHours.of(1.119, 2025, {
      at: 'lfsa_ewhuis, IS, 2025, employees, all occupations: full-time 41.3 over all 36.9 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.9, 2025),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.4275, middle: 0.241, small: 0.3316 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, IS, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(7.256, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.006981 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.027064 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 3,641 primary teachers in 2024 and 2,897 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      joined(
        by.jobs.pay.of({ doctors: 2.135 }, 2021, {
          at: 'OECD DF_REMUN, factor of average annual wage, employees: mean of general practitioners and specialists',
          note: note.payByOccupation2,
        }),
        by.jobs.pay.of({ nurses: 0.98 }, 2024, {
          at: 'OECD DF_REMUN, factor of average annual wage, employees: hospital nurses',
          note: note.payByOccupation3,
        }),
      ),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.ISL, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { elec_trades: 0, teachers: 4, lawyers: 3, primary_teach: 4 },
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
        '1': 30_477,
        '2': 63_342,
        '3': 33_988,
        '4': 7624,
        '5': 51_750,
        '7': 22_960,
        '8': 10_590,
        '96': 20_847,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.ISL,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.62, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(3, 2025),
    benefitReaches: estimatedBy(method.fillMedian),
    assistance: by.jobLoss.assistance.of(0.41, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    benefitSteps: by.jobLoss.benefitSteps.of(
      { m1: 0.53, m2: 0.62, m4: 0.53, m5: 0.43, m31: 0 },
      2025,
      {
        at: words(
          'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
          { m1: '1', m2: '2', m4: '4', m5: '5', m31: '31' },
        ),
      },
    ),
    notice: by.jobLoss.notice.of({ y1: 3, y5: 3, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Iceland, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 13 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.1137, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 22.5 of 197.9 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(3.26, 2025, {
      at: 'lfsa_etgadc, IS, 2025, 15 to 64 years, both sexes; 89% of them said how long',
    }),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(30, 2026, {
      at: '"Frequency and duration the same as in full unemployment."',
    }),
    shortTimePay: estimatedBy(method.shortTime),
    shortTimeCompanyPays: by.jobLoss.shortTimeCompanyPays.of(0, 2026, {
      at: '"Partial unemployment benefits are payable in case of partial job loss."',
    }),
    shortTimeContributions: by.jobLoss.shortTimeContributions.missoc.of(0, 2026, {
      at: '"Partial unemployment benefits are payable in case of partial job loss."',
    }),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(67, 2024, { note: note.pensionAge3 }),
    pension: by.leavingWork.pension.of(0.439, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.824, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.364275, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 36.45% of GDP; over IMF WoRLD revenue G1 2024 (43.04% of GDP): 84.7% of the state income; times the state income of the WEO, 43.01% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.4565386, 2025),
    onWelfare: by.state.onWelfare.of(0.10862, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00655715, 2023),
    onHealth: by.state.onHealth.of(0.0727967358, 2023),
    onPolice: by.state.onPolice.of(0.00909445, 2023),
    onPrisons: by.state.onPrisons.of(0.000795016, 2023),
    balance: by.state.balance.imfOutlook.of(-0.02647731, 2025),
    debt: by.state.debt.imfOutlook.of(0.56680304, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.0881449, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.076784, 2023, {
      note: "Interest paid by the central government, 4.7% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (5.83% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7.6, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Iceland',
      note: note.debtMaturity,
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.033875, 2021),
    trusted: by.state.trusted.of(0.364, 2023),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    assetsAbroad: by.state.assetsAbroad.of(0.0004179, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.08814, banks: 0.1081, central_bank: 0.006816, funds: 0, others: 0.797 },
      2025,
      {
        note: {
          abroad: 'The record public_debt_held_abroad, 2026.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.04089, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.10859, own: 0.89141 },
      2026,
    ),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0230822,
        consumption: 0.118111,
        income: 0.136768,
        profit: 0.0317755,
        property: 0.0234469,
        social: 0.029638,
        trade: 0.00145327,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 36.45% of GDP; this kind is ',
          {
            other: '6.3%',
            consumption: '32.4%',
            income: '37.5%',
            profit: '8.7%',
            property: '6.4%',
            social: '8.1%',
            trade: '0.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 77.68 billion ISK in 2024 for the whole state, published by the OECD under heading 1300. That is 4.66% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsLaw),
    incomeTaxTakes: estimatedBy(method.taxStepsLaw),
    workerPaysFrom: estimatedBy(method.taxStepsPaid),
    workerPays: estimatedBy(method.taxStepsPaid),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, ISL, 2025, over the average wage 12433527',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.0635 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, ISL, 2025, over the average wage 12433527',
    }),
  },

  // Money and banks

  currency: floatingCurrency({
    name: 'Icelandic króna',
    bank: {
      rate: by.currency.rate.policyRates.of(0.08, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, IS Iceland',
      }),
      target: measured(
        share(0.025),
        from.cbTargetIsl.at(
          'Inflation target, opening paragraph and point 7 of the declaration signed 27 March 2001.',
          2026,
          'The average aim is a 2.5% increase in the CPI over twelve months. The original implementation deadline in 2003 is separate. The static page may require JavaScript.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Iceland, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.056, 2026, {
      note: note.inflationThisYear9,
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.1298, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2492, 2020),
    badLoans: by.banks.badLoans.of(0.01561313973, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(2_116_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty IS',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.07537, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.3277, 2022),
    fuel: by.abroad.fuel.of(-0.0228, 2025, {
      note: 'Exports of fuel 0.3% of GDP, imports 2.6%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0451, 2025, {
      note: 'Exports of ores and metals 6.8% of GDP, imports 2.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.056, 2025, {
      note: 'Exports of food 8.8% of GDP, imports 3.2%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0980728, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0556544, 2025),
    sentHome: by.abroad.sentHome.of(0.00687887, 2025),
    sentAway: by.abroad.sentAway.of(0.0194959, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.1224, EUR: 0.2884, own: 0.001422, USD: 0.5878 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.2031, EUR: 0.3981, own: 0.05457, USD: 0.3442 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.2163, fuel: 0.0094, metals: 0.1706 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0764, fuel: 0.0762, metals: 0.0561 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.474,
        bonds: 0.05978,
        derivatives: 0.003129,
        direct: 0.1874,
        loans: 0.1807,
        reserves: 0.201,
        shares: 0.8419,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.023,
        bonds: 0.3206,
        derivatives: 0.002282,
        direct: 0.4045,
        loans: 0.2554,
        shares: 0.03999,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.02073,
        bonds: 0.002403,
        direct: -0.004348,
        loans: 0.004525,
        reserves: 0.005363,
        shares: 0.01278,
      },
      2025,
      {
        note: {
          direct: 'Below zero, as losses or loans the other way round are taken off.',
          rest: '',
        },
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.02083, bonds: 0.01068, direct: 0.0001042, loans: 0.008779, shares: 0.001266 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.1018, EUR: 0.4414, own: 0.2204, USD: 0.2364 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: by.abroad.countryOwesAbroadIn.of(
      { other: 0.07689, EUR: 0.3336, own: 0.4109, USD: 0.1786 },
      2025,
      {
        note: words(
          'Shares and stakes 24%: its own money, in which they are priced; bonds and loans 76%: the IMF by currency, ',
          { rest: '2025', own: '2025. This is its own money' },
        ),
      },
    ),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ european_economic_area: 1994 }, 2026, {
        note: 'European Economic Area: free trade in goods.',
      }),
      by.abroad.agreements.ukPreferentialTariffs.of(
        { uk_iceland_liechtenstein_and_norway: 2021 },
        2026,
        {
          note: 'United Kingdom - Iceland, Liechtenstein and Norway: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
        },
      ),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.ISL,
    holdsStateBondsOf: joined(
      by.links.holdsStateBondsOf.imfHoldings.of({ other: 43_370_000 }, 2025, {
        at: 'Sum of 63 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of ISL, 63 of them, added up.',
      }),
      by.links.holdsStateBondsOf.imfHoldingsMeasured.of(
        {
          BEL: 126_600_000,
          DEU: 593_100_000,
          ESP: 149_100_000,
          FRA: 268_400_000,
          NLD: 225_300_000,
          NOR: 156_400_000,
          SWE: 131_400_000,
        },
        2025,
      ),
    ),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 59_210_000 }, 2025, {
        at: 'Sum of 63 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of ISL, 63 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        {
          BEL: 126_600_000,
          DEU: 593_600_000,
          ESP: 149_100_000,
          FRA: 269_300_000,
          NLD: 225_800_000,
          NOR: 198_800_000,
          SWE: 170_300_000,
          USA: 413_000_000,
        },
        2025,
        {
          note: words('Bonds of the state, banks and companies of ', {
            BEL: 'BEL held by residents of ISL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of BEL only pass the money on to other countries.',
            DEU: 'DEU held by residents of ISL as portfolio (stakes under 10%), end of 2025.',
            ESP: 'ESP held by residents of ISL as portfolio (stakes under 10%), end of 2025.',
            FRA: 'FRA held by residents of ISL as portfolio (stakes under 10%), end of 2025.',
            NLD: 'NLD held by residents of ISL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of NLD only pass the money on to other countries.',
            NOR: 'NOR held by residents of ISL as portfolio (stakes under 10%), end of 2025.',
            SWE: 'SWE held by residents of ISL as portfolio (stakes under 10%), end of 2025.',
            USA: 'USA held by residents of ISL as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    holdsSharesOf: table.links.holdsSharesOf.ISL,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 443_300_000 }, 2025, {
        note: 'All pairs come to 5.3 billion dollars, and the total of direct investment abroad in the record by kind to 7.2 billion dollars (2025), a difference of -1.9 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          CYM: 57_090_000,
          DNK: 201_300_000,
          ESP: 86_330_000,
          FRO: 244_300_000,
          GBR: 254_100_000,
          IRL: 53_540_000,
          NLD: 2_725_000_000,
          NOR: 319_500_000,
          NZL: 430_000_000,
          SWE: 207_500_000,
          USA: 287_400_000,
        },
        2025,
        {
          at: 'IMF DIP, ISL, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: words('', {
            'CYM IRL NLD': 'Many companies there only pass the money on to other countries.',
            rest: '',
          }),
        },
      ),
    ),
    profitsControlledFrom: estimatedBy(method.profitOwnerStock),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(38_470_520_940, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(32_643_698_840, 2025),
    growth: by.economy.growth.of(0.01085722128, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02417, 2031, {
      note: 'Middle of the last three years of the forecast: 2.4, 2.4, 2.4%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02682, 2031, {
      note: 'Middle of the last three years of the forecast: 3.1, 2.7, 2.7%',
    }),
    inflation: by.economy.inflation.of(0.0409085056, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0317687, 2031, {
      note: 'Yearly projections: 2026 5.6%, 2027 3.6%, 2028 2.4%, 2029 2.5%, 2030 2.5%, 2031 2.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.056 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.035999 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.023999 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.025001 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.024998 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.025001 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4937346839, 2025),
    investment: by.economy.investment.worldBank.of(0.2685710518, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2598908746, 2025),
    exports: by.economy.exports.worldBank.of(0.4042303675, 2025),
    imports: by.economy.imports.worldBank.of(0.4255559599, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.63627, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(6.1293, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0371, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.ISL,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.ISL, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.3984,
            construction: 0.2873,
            info_comms: 0.1328,
            real_estate: 0.3777,
            admin_support: 0.1676,
            education: 0.02296,
            arts_sport: 0.181,
            personal_household: 0.2114,
          },
          2025,
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of({ mining: 0 }, 2021, {
          at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2021',
        }),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { utilities: 0.03078 },
          2025,
          {
            at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          },
        ),
        by.industries.workForThemselves.eurostatNamaEmp.of({ public_admin: 0 }, 2025, {
          at: 'Eurostat nama_10_a64_e, THS_PER, EMP_DC, SAL_DC and SELF_DC, NACE O, 2025',
          note: 'Employment and pay both cover public administration alone. The domestic accounts count 15,120 people at work and 15,120 employees in 2025. They report 0 people working for themselves. These figures are provisional. The labour survey gives 1.23% for O in 2025. It uses a different way of counting workers.',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.ISL,
    salesOfLarge: table.industries.salesOfLarge.ISL,
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    childCareByState: estimatedBy(method.childCareEurope),
    soldAbroad: table.industries.soldAbroad.ISL,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.453, state: 0.217 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: withRest(table.industries.capital.ISL, estimatedBy(method.capitalFill)),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(1.2325, 2023),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1101, 2025),
    cash: by.companies.cash.eurostatFinAccounts.of(0.2004, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0391, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0142 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.3637 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2408 of GDP) it would be 0.059.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0174, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: by.companies.pricePerProfit.of(17.88, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 22 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0514, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.7478, 2023),
    borrowed: by.companies.borrowed.of(0.55, 2025, {
      at: 'DSD_NASEC20@DF_T720R_A, ISL, S11, liabilities F3, F4 and F5, 2025',
      note: note.companyCapitalBorrowed3,
    }),
    profitTax: by.companies.profitTax.of(0.2, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.14931, 2025),
    businessesClose: table.companies.businessesClose.ISL,
    businessesOpen: table.companies.businessesOpen.ISL,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.ISL,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.ISL,
    businessesLeftAfter5: by.companies.businessesLeftAfter5.of(
      {
        construction: 0.3843,
        wholesale: 0.5057,
        retail: 0.4031,
        hotels: 0.5763,
        food_service: 0.3559,
        info_comms: 0.3243,
        real_estate: 0.466,
        legal_account: 0.4286,
        prof_other: 0.3436,
        admin_support: 0.4448,
      },
      2019,
    ),
    employersClose: table.companies.employersClose.ISL,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.1478, '5_9': 0.01988, '10_plus': 0.01084, all: 0.1236 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.1183, '5_9': 0.01887, '10_plus': 0.004185, all: 0.02663 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.ISL,
    employersLeftAfter1: table.companies.employersLeftAfter1.ISL,
    employersLeftAfter3: table.companies.employersLeftAfter3.ISL,
    employersLeftAfter5: by.companies.employersLeftAfter5.of(
      {
        construction: 0.3412,
        retail: 0.3642,
        info_comms: 0.2273,
        real_estate: 0.386,
        prof_other: 0.2287,
        admin_support: 0.3388,
      },
      2019,
      {
        at: words(
          'bd_9fh_sz_cl_r2, ',
          {
            construction: 'F,',
            retail: 'G45 + G47,',
            info_comms: 'J,',
            real_estate: 'L,',
            prof_other: 'M70 + M71 + M72 + M73 + M74 + M75,',
            admin_support: 'N,',
          },
          ' IS, opened 2014, counted 2019',
        ),
      },
    ),
    peoplePerPlace: table.companies.peoplePerPlace.ISL,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ alone: 0.2797, employees: 0.6016, employers: 0.1188 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2255, ECO_AGGREGATE_AGR, 2025',
    }),
    familiesMake: by.farms.familiesMake.of(0.3332, 2020, {
      at: 'ef_m_farmleg, standard output in euro, legal form, IS, 2020',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0374,
        d2: 0.0562,
        d3: 0.0665,
        d4: 0.0761,
        d5: 0.0849,
        d6: 0.0941,
        d7: 0.1041,
        d8: 0.1175,
        d9: 0.1392,
        d10: 0.2241,
      },
      2019,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.268, 2019, { note: note.gini3 }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.gapMedianPeers),
    mortgages: estimatedBy(method.householdSplit),
    otherDebt: estimatedBy(method.householdSplit),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.009, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: estimatedBy(method.wealthLargeHomes),
    holds: estimatedBy(method.wealthLargeHomes),
    rent: by.households.rent.oecdRentsPaid.of(0.0585, 2025, {
      at: 'Actual rentals for housing (CP041, COICOP 1999), over final consumption of households and those that serve them (P3, S1M), current prices, 2025',
    }),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: table.households.homes.ISL,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    povertyLine: by.households.povertyLine.of(18_870, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 32.721 international dollars of 2021 a day',
      note: '32.72 a day in international dollars of 2021. The newest survey is of 2019, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.0738, 2025, {
      note: note.belowPovertyLine4,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9821, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.02413,
        own_mortgage: 0.5916,
        own_outright: 0.1919,
        rent_market: 0.1277,
        rent_reduced: 0.06461,
      },
      2020,
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "Rent levels are often calculated based on CPI and can be increased annually or monthly, in accordance with the provisions of the rental agreement."',
    }),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.29, 2023),
    thefts: by.crime.thefts.of(1335.1, 2024),
    police: by.crime.police.of(205.2, 2024),
  },
});

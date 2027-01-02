import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, ofGdp, ratio, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const norway = countryModel({
  name: 'Norway',
  code: 'NOR',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(5_610_870, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1592391417, '15_64': 0.6499586258, '65_plus': 0.1908022324 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(83.161, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(48.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.2, 2026, {
      note: 'At the age of 48.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(13.19, 2021),
    beliefs: by.population.beliefs.of({ other: 0.225, christian: 0.744, muslim: 0.031 }, 2021, {
      at: 'The World Factbook, edition of January 2026, europe/no, People and Society: Religions',
      note: 'The Factbook lists: Church of Norway (Evangelical Lutheran - official) 67.5%, Muslim 3.1%, Roman Catholic 3.1%, other Christian 3.8%, other 2.6%, unspecified 19.9% (2021 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.NOR,
    netMigration: by.population.netMigration.of(0.00577, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(3_092_299, 2025),
    employed: by.work.employed.of(2_953_145, 2025),
    unemployed: by.work.unemployed.of(0.045, 2025),
    outForAYear: by.work.outForAYear.of(0.157812, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2250',
      note: note.longTermUnemployedShare6,
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.1147, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 30.6%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(1.83, 2026, {
      note: '1.41 months in 2025, the shortest year, and 2.41 in 2023, the longest. Open places in all kinds of business.',
    }),
    takePart: by.work.takePart.of(0.65409, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.055555, 2025),
    informal: by.work.informal.of(0.0315, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:3054',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.03144, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:3054',
    }),
    averagePay: by.work.averagePay.of(77277.336, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:3054 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.706, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.9154, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3054',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02347,
        d2: 0.04539,
        d3: 0.06049,
        d4: 0.07393,
        d5: 0.08643,
        d6: 0.09776,
        d7: 0.1103,
        d8: 0.1246,
        d9: 0.1485,
        d10: 0.2291,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.2156, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2250, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.1094, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2250, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: measured(
      months(6),
      from.norUdi.at(
        'Skilled worker, lost job: up to six months, as long as the permit is valid',
        2026,
        'For skilled workers from outside the EU',
      ),
      method.mustLeave,
    ),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.eurostatMinimumWageNotes.of(0, 2026),
    fullTimeHours: by.work.fullTimeHours.of(1.154, 2025, {
      at: 'lfsa_ewhuis, NO, 2025, employees, all occupations: full-time 39.7 over all 34.4 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.72, 2023),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.5192, middle: 0.2486, small: 0.2323 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, NO, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(7.565, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.009299 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.022309 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 51,889 primary teachers in 2024 and 13,992 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedNurses,
        method.carersOwnCount,
        method.detailSplitUs,
      ),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 1.87, nurses: 1.02 }, 2024, {
        at: words('OECD DF_REMUN, factor of average annual wage, employees: ', {
          doctors: 'specialists',
          nurses: 'hospital nurses',
        }),
      }),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: withRest(table.jobs.hours.NOR, estimatedBy(method.hoursOfGroup)),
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
        '1': 226_377,
        '2': 874_790,
        '3': 463_728,
        '4': 178_255,
        '5': 616_812,
        '7': 240_737,
        '8': 182_947,
        '96': 169_500,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateEmploysAccounts),
    byIsic: table.jobs.byIsic.NOR,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.63, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(24, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.433, 2022, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.34, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.63, m25: 0 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m25: '25' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Norway, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.0828, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 227.5 of 2746.1 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(7.76, 2025, {
      at: 'lfsa_etgadc, NO, 2025, 15 to 64 years, both sexes; 65% of them said how long',
    }),
    shortTimeMonths: estimatedBy(method.shortTime),
    shortTimePay: estimatedBy(method.shortTime),
    shortTimeCompanyPays: estimatedBy(method.shortTime),
    shortTimeContributions: estimatedBy(method.shortTime),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(67, 2024, { note: note.pensionAge3 }),
    pension: by.leavingWork.pension.of(0.461, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2023),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.383281, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 39.00% of GDP; over IMF WoRLD revenue G1 2024 (60.34% of GDP): 64.6% of the state income; times the state income of the WEO, 59.31% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.48696345, 2025),
    onWelfare: by.state.onWelfare.of(0.185323, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00297944, 2024),
    onHealth: by.state.onHealth.of(0.0811916542, 2023),
    onPolice: by.state.onPolice.of(0.00542739, 2024),
    onPrisons: by.state.onPrisons.of(0.00117481, 2024),
    balance: by.state.balance.imfOutlook.of(0.10610139, 2025),
    debt: by.state.debt.imfOutlook.of(0.54, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.eurostatGov10ddGgd.of(0.647698, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.016003, 2024, {
      note: "Interest paid by the central government, 0.8% of GDP over all gross debt. The IMF's bill after interest received is below zero here: the state earns more interest than it pays. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(5.8, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Norway',
      note: note.debtMaturity,
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0393232, 2025),
    trusted: by.state.trusted.of(0.476, 2023),
    fund: measured(
      ofGdp(3.862),
      from.nbimFund.at(
        "NBIM, The fund's value, key figures, market value of investment portfolio at end of 2025: 21,286 billion kroner",
        2025,
        'Government Pension Fund Global: 21,286 billion kroner against a GDP of 5,511. ',
      ),
      method.swfShareGdp,
    ),
    fundAbroad: measured(
      share(1),
      from.nbimFund.at(
        'NBIM, About the fund: "the fund should only be invested abroad"',
        2025,
        'Government Pension Fund Global.',
      ),
    ),
    fundInShares: measured(
      share(0.7128),
      from.nbimFund.at(
        'NBIM key figures 2025: equity investments 15,173 of 21,286 billion kroner',
        2025,
        'Government Pension Fund Global: listed and unlisted shares over the whole fund; real estate and infrastructure are not counted as shares.',
      ),
      method.swfEquityShare,
    ),
    fundSpends: measured(
      share(0.03),
      from.nbimFund.at(
        'NBIM, About the fund: the government is to spend on average the real return on the fund, "estimated to be around 3 percent per year"',
        2025,
        'The fiscal rule: on average the budget takes the expected real return, about 3% of the fund a year, more in hard times and less in good ones.',
      ),
    ),
    assetsAbroad: by.state.assetsAbroad.of(4.234, 2025, {
      note: 'End of 2025. loans and deposits 148.9, bonds 578.8, shares 1517.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.eurostatGov10ddGgd.of(
      { abroad: 0.6477, banks: 0.187, central_bank: 0, funds: 0.15, others: 0.01533 },
      2025,
      {
        at: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, NO, 2025, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.05187, 2025),
    stateOwesIn: by.state.stateOwesIn.eurostatDebtCurrency.of(
      { other: 0.43193, EUR: 0.05338, own: 0.51469 },
      2025,
      {
        at: 'gov_10dd_dcur, S13, GD, NO, 2025, currency of issue NAC, FOR, EUR, USD',
        note: words(
          '',
          {
            other: 'Dollars are in here too: the country does not report them apart. Of',
            rest: 'Of',
          },
          ' the whole state with its fund, which owns far more abroad than the state owes. Eurostat does not say who borrowed in foreign money.',
        ),
      },
    ),
    budgetRule: measured(
      share({ no_number: 1 }),
      from.norInnst418.at(
        'Summary: "Handlingsregelen knytter bruken av fondsmidler over tid til forventet realavkastning av SPU"',
        2026,
        "No limit on debt or deficit as a share of GDP. Over time the state may take from its fund what the fund earns above prices, put at 3% a year: see the fund's rule (swf_withdrawal_rate)",
      ),
      method.budgetRules,
    ),
    fundTakesIn: measured(
      share({ all: 1 }),
      from.nbimAbout.at(
        'How the fund grows: "revenue from oil and gas production is transferred to the fund"',
        2026,
        "What the state gets from oil and gas after its own costs. The oil companies' own share stays with them.",
      ),
      method.fundRule,
    ),
    fundGivesOut: measured(
      share({ return: 1 }),
      from.nbimAbout.at(
        'How the savings are spent: "the government is to spend only the equivalent of the real return on the fund"',
        2026,
        'On average over the years. The number is in swf_withdrawal_rate.',
      ),
      method.fundRule,
    ),
    fundGivesPerIncome: measured(
      ratio(0.8674),
      from.norBudget2026.at(
        'Norwegian Ministry of Finance, original National Budget 2026, chapter 3.1, table 3.5. Planned transfer from the Government Pension Fund Global of NOK 452.2 billion divided by net petroleum cash flow of NOK 521.3 billion.',
        2026,
        'We calculated this ratio from the original budget. A later forecast of oil and gas receipts and the final accounts answer different questions.',
      ),
      method.fundOutIn,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.000517135,
        consumption: 0.0911782,
        income: 0.0961711,
        profit: 0.0931441,
        property: 0.0115271,
        social: 0.0899246,
        trade: 0.00081898,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 39.00% of GDP; this kind is ',
          {
            other: '0.1%',
            consumption: '23.8%',
            income: '25.1%',
            profit: '24.3%',
            property: '3.0%',
            social: '23.5%',
            trade: '0.2%',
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
    workerPaysFrom: estimatedBy(method.taxStepsPaid),
    workerPays: estimatedBy(method.taxStepsPaid),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, NOR, 2025, over the average wage 801695',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.13 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, NOR, 2025, over the average wage 801695',
    }),
  },

  // Money and banks

  currency: floatingCurrency({
    name: 'Norwegian krone',
    bank: {
      rate: by.currency.rate.policyRates.of(0.045, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, NO Norway',
      }),
      target: measured(
        share(0.02),
        from.cbTargetNor.at(
          'Central bank page: "The operational target of monetary policy shall be annual consumer price inflation of close to 2 percent over time"',
          2026,
          'CPI. Text of the regulation adopted 18 September 2026.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Norway, row "Free floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Norway, row "Free floating", column "Inflation-targeting framework"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.032, 2026, {
      note: 'From December to December: 3.1%',
    }),
    aim: measured(
      share({ market: 1 }),
      from.norgesSpeech.at(
        '“A floating krone exchange rate is what enables us to some extent to choose our own path”',
        2023,
      ),
      method.moneyAim,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0321, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.173, 2025, {
      note: 'Of companies’ money 17%, of people’s 17%',
    }),
    capital: by.banks.capital.of(0.0777, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.248, 2020),
    badLoans: by.banks.badLoans.of(0.004488772979, 2025),
    officeLoans: estimatedBy(method.officeLoansEba),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(338_000_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty NO',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.5607, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.4024, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest NO, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 28.5% is imported as it is or bought abroad and 11.7% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(0.1893, 2025, {
      note: 'Exports of fuel 20.0% of GDP, imports 1.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0063, 2025, {
      note: 'Exports of ores and metals 1.7% of GDP, imports 1.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0123, 2025, {
      note: 'Exports of food 3.5% of GDP, imports 2.2%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0181052, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0372485, 2025),
    sentHome: by.abroad.sentHome.of(0.00194367, 2025),
    sentAway: by.abroad.sentAway.of(0.011895, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.1077, EUR: 0.3935, own: 0.0571, USD: 0.4417 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.1073, EUR: 0.3526, own: 0.2681, USD: 0.272 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0751, fuel: 0.4804, metals: 0.0387 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.067, fuel: 0.042, metals: 0.0368 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 6.203,
        bonds: 1.382,
        derivatives: 0.03478,
        direct: 0.5842,
        loans: 0.6348,
        reserves: 0.1613,
        shares: 3.406,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 2.267,
        bonds: 0.7002,
        derivatives: 0.03183,
        direct: 0.5021,
        loans: 0.7685,
        shares: 0.2647,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.1472, direct: 0.02426, loans: 0.06553, shares: 0.05743 },
      2025,
      {
        at: words(
          'IMF BOP, NOR, CD_T, ',
          { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,', shares: 'P_F5_D4S,' },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of({ all: 0.103, direct: 0.03261, loans: 0.0518, shares: 0.01861 }, 2025, {
      at: words(
        'IMF BOP, NOR, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,', shares: 'P_F5_D4S,' },
        ' US dollars, 2025',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.00231, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=NO; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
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
    sellsTo: table.links.sellsTo.NOR,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 208_100_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Norway, 2025-12: 208130 million dollars',
    }),
    holdsBondsOf: table.links.holdsBondsOf.NOR,
    holdsSharesOf: table.links.holdsSharesOf.NOR,
    ownsCompaniesIn: table.links.ownsCompaniesIn.NOR,
    profitsControlledFrom: table.links.profitsControlledFrom.NOR,
    banksLendTo: by.links.banksLendTo.bisLbs.of({ other: 130_900_000_000 }, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting NO, all countries (5J)',
      note: 'This country publishes only the total, not the borrowers. All pairs come to 130.9 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 336.9 billion dollars in the record by kind (2025).',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(530_755_719_400, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(583_775_486_700, 2025),
    growth: by.economy.growth.of(0.0108528185, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01139, 2031, {
      note: 'Middle of the last three years of the forecast: 1.1, 1.1, 1.1%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01676, 2031, {
      note: 'Middle of the last three years of the forecast: 1.5, 1.7, 1.7%',
    }),
    inflation: by.economy.inflation.of(0.03039670273, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0238229, 2031, {
      note: 'Yearly projections: 2026 3.2%, 2027 2.8%, 2028 2.3%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.032 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.028 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.023 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.425251484, 2025),
    investment: by.economy.investment.worldBank.of(0.2337878386, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2256878293, 2025),
    exports: by.economy.exports.worldBank.of(0.4537295601, 2025),
    imports: by.economy.imports.worldBank.of(0.3367987592, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.45928, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.1895, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0413, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: by.economy.homes.of(0.9194, 2022),
    wearOfHomes: by.economy.wearOfHomes.of(0.0236, 2024, {
      at: 'Eurostat nama_10_nfa_st (N111N, all industries, CLV15_MNAC) and nama_10_a64_p5 (N111G, P51G, CLV15_MNAC), 12 years to 2024',
    }),
    resourceRents: by.economy.resourceRents.of(0.1005, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.993, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.NOR,
      estimatedBy(method.foodFactories, method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.NOR, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.4358,
            construction: 0.06907,
            info_comms: 0.0435,
            admin_support: 0.05785,
            arts_sport: 0.182,
            personal_household: 0.1876,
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
                arts_sport: 'R,',
                personal_household: 'S,',
              },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { mining: 0.001476, utilities: 0.007927, real_estate: 0.07142, education: 0.02013 },
          2025,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { mining: 'B,', utilities: 'D E,', real_estate: 'L,', education: 'P,' },
              ' 2025',
            ),
          },
        ),
        by.industries.workForThemselves.eurostatNamaEmp.of({ public_admin: 0 }, 2025, {
          note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 215,000 people at work and 215,000 employees in 2025. They report 0 people working for themselves. The labour survey gives 0.10% for O in 2025. It uses a different way of counting workers.',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    peopleInLarge: table.industries.peopleInLarge.NOR,
    salesOfLarge: table.industries.salesOfLarge.NOR,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.NOR,
    soldToHouseholds: table.industries.soldToHouseholds.NOR,
    soldToTheState: table.industries.soldToTheState.NOR,
    soldAsInvestment: table.industries.soldAsInvestment.NOR,
    soldAbroad: table.industries.soldAbroad.NOR,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.419, state: 0.198 }, 2022),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: table.industries.capital.NOR,
    householdsBuy: table.industries.householdsBuy.NOR,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.NOR,
  },

  companies: {
    debt: by.companies.debt.of(1.4434, 2024),
    bankLoans: measured(
      ofGdp(0.3596),
      from.ssbLoans.at(
        'Statistics Norway, table 08101, all loans to non-financial corporations from banks, mortgage and finance companies and state lenders, December 2025, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MNAC)',
        2025,
        'What companies outside finance owe to banks and other lenders in Norway',
      ),
      method.bankLoansCompaniesEcb,
    ),
    bankLoansWithMovingRate: estimatedBy(method.loansFollowNordic),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.3941, 2025, {
      note: 'Each country says for itself what a small or medium-sized company is, some by staff or sales, some by the size of the loan. So countries can’t be held against each other. Provisional',
    }),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0588, 2025),
    cash: by.companies.cash.oecdFinBs.of(0.2255, 2025),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0894, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0483 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5407 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0675, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.5364, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=NO; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.39, C26 0.74, C28 0.81)',
    }),
    marketValue: by.companies.marketValue.of(0.696646, 2019, {
      note: 'Newest year published is 2019',
    }),
    pricePerProfit: by.companies.pricePerProfit.of(16.42, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 203 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0423, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: by.companies.capital.eurostatNfaIndustry.of(1.5137, 2022),
    borrowed: by.companies.borrowed.of(0.418, 2025),
    profitTax: by.companies.profitTax.of(0.22, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.23208, 2025),
    debtService: by.companies.debtService.of(0.364, 2026),
    businessesClose: table.companies.businessesClose.NOR,
    businessesOpen: table.companies.businessesOpen.NOR,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.NOR,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.NOR,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.NOR,
    employersClose: table.companies.employersClose.NOR,
    employersCloseBySize: withRest(
      by.companies.employersCloseBySize.of(
        { '1_4': 0.1459, '5_9': 0.05553, '10_plus': 0.03485, all: 0.1069 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    staffInClosingBySize: withRest(
      by.companies.staffInClosingBySize.of(
        { '1_4': 0.1266, '5_9': 0.05487, '10_plus': 0.02333, all: 0.03679 },
        2023,
      ),
      estimatedBy(method.largeClosingElsewhere),
    ),
    employersOpen: table.companies.employersOpen.NOR,
    employersLeftAfter1: table.companies.employersLeftAfter1.NOR,
    employersLeftAfter3: table.companies.employersLeftAfter3.NOR,
    employersLeftAfter5: table.companies.employersLeftAfter5.NOR,
    peoplePerPlace: table.companies.peoplePerPlace.NOR,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.2554, employees: 0.5642, employers: 0.1067, helping: 0.07363 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2250, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: by.farms.familiesMake.of(0.8945, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, NO, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0358,
        d2: 0.0557,
        d3: 0.0671,
        d4: 0.0765,
        d5: 0.085,
        d6: 0.0949,
        d7: 0.106,
        d8: 0.1213,
        d9: 0.142,
        d10: 0.2156,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.2653, 2023, { note: note.gini3 }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.74366, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.88616 of GDP, times the share of home loans',
      note: 'Loans for homes are 83.9% of loans to households from banks and other lenders at home, secured on a home (Statistics Norway, table 08101), 2025-12',
    }),
    otherDebt: by.households.otherDebt.of(0.1425, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.88616 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 83.9% of loans to households from banks and other lenders at home, secured on a home (Statistics Norway, table 08101), 2025-12',
    }),
    loansWithMovingRate: estimatedBy(method.loansFollowNordic),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.227, 2025),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.003, 2026),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    debtService: by.households.debtService.of(0.208, 2026),
    owns: by.households.owns.eurostatHouseholdBalanceSheets.of(2.763, 2022),
    holds: by.households.holds.eurostatHouseholdBalanceSheets.of(
      {
        bonds: 0.0010468,
        business_unlisted: 0.10307,
        deposits: 0.10495,
        equity_listed: 0.039768,
        housing: 0.63069,
        pensions: 0.12047,
      },
      2022,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0433, 2023),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.232, q2: 0.082, q3: 0.032, q4: 0.01, q5: 0.007 },
      2020,
    ),
    homes: table.households.homes.NOR,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(36, 2023, { note: note.rentContractMonths2 }),
    povertyLine: by.households.povertyLine.of(17_050, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 40.78 international dollars of 2021 a day',
      note: '40.78 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.0843, 2025),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.99, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.01891,
        own_mortgage: 0.525,
        own_outright: 0.1979,
        rent_market: 0.2501,
        rent_reduced: 0.008123,
      },
      2024,
    ),
    regularRises: by.homes.regularRises.of(0, 2023, {
      note: 'The OECD adds: "Agreed rent may not unreasonably exceed similar rentals. Rent may be index regulated yearly, if one of the parties requests it."',
    }),
    taxOfGdp: by.homes.taxOfGdp.of(0.00156, 2025),
    sold: by.homes.sold.of(0.04948, 2025, {
      at: 'prc_hpi_hsna, all homes, number, 2025 (132828), over cens_21dwop_r3, conventional dwellings, 2021 (2684261)',
    }),
  },

  baskets: {
    spending: table.baskets.spending.NOR,
    byIndustry: table.baskets.byIndustry.NOR,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.725, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
    police: by.crime.police.of(168.4, 2014),
  },
});

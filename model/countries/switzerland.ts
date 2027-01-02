import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import {
  calendarYear,
  joined,
  measured,
  modelled,
  months,
  ofGdp,
  share,
  words,
} from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { swissFranc } from '../money/swissFranc';

export const switzerland = countryModel({
  name: 'Switzerland',
  code: 'CHE',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(9_087_659, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1488344318, '15_64': 0.6468443639, '65_plus': 0.2043212043 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(84.407, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(50.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34.8, 2026, {
      note: 'At the age of 50.7, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(14.02, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.026, christian: 0.626, muslim: 0.054, unaffiliated: 0.294 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, europe/sz, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 34.4%, Protestant 22.5%, other Christian 5.7%, Muslim 5.4%, other 1.5%, none 29.4%, unspecified 1.1% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.CHE,
    netMigration: by.population.netMigration.of(0.00652, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(5_094_184, 2025),
    employed: by.work.employed.of(4_847_574, 2025),
    unemployed: by.work.unemployed.of(0.04841, 2025),
    outForAYear: by.work.outForAYear.of(0.334554, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:253',
      note: note.longTermUnemployedShare6,
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.1142, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 30.5%)',
    }),
    placeStaysEmpty: by.work.placeStaysEmpty.of(1.17, 2026, {
      at: 'jvs_q_r21, JOBVAC, NACE B-T, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by 3; mean of 47 quarters, 2015 to 2026',
      note: '0.701 months in 2015, the shortest year, and 1.73 in 2022, the longest. Open places in all kinds of business but farms.',
    }),
    takePart: by.work.takePart.of(0.66741, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.164353, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:253',
    }),
    selfEmployed: by.work.selfEmployed.of(0.16594, 2025),
    informal: by.work.informal.of(0.01093, 2024, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:13356',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.01033, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:13356',
    }),
    averagePay: by.work.averagePay.of(93358.5, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:253 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.757, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.926, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:253',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01393,
        d2: 0.03621,
        d3: 0.05437,
        d4: 0.06812,
        d5: 0.08032,
        d6: 0.093,
        d7: 0.1067,
        d8: 0.1244,
        d9: 0.1527,
        d10: 0.2703,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.3536, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:253, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.2848, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:253, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.eurostatMinimumWageNotes.of(0, 2026, {
      note: 'No legal minimum wage for the whole country. Agreements of unions and employers set the lowest pay, and some cantons have a minimum of their own',
    }),
    fullTimeHours: by.work.fullTimeHours.of(1.207, 2025, {
      at: 'lfsa_ewhuis, CH, 2025, employees, all occupations: full-time 42.6 over all 35.3 hours',
    }),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.534, 2024),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.5906, middle: 0.2558, small: 0.1536 },
      2024,
      {
        at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, CH, 2024',
        note: 'Everyone who works in a company, by the size of the whole company. Without farms and the state. The published size classes add to 93.0% of the published total. The shares use the sum of those classes. The reason for the difference is unknown.',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(7.575, 2025),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.008106 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.015093 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 58,349 primary teachers in 2024 and 14,817 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: withRest(
      by.jobs.pay.of({ nurses: 0.85 }, 2024, {
        at: 'OECD DF_REMUN, factor of average annual wage, employees: hospital nurses',
        note: note.payByOccupation3,
      }),
      estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    ),
    hours: withRest(table.jobs.hours.CHE, estimatedBy(method.hoursOfGroup)),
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
        '1': 435_062,
        '2': 1_321_590,
        '3': 857_985,
        '4': 572_458,
        '5': 652_164,
        '7': 441_108,
        '8': 180_491,
        '96': 386_716,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.CHE,
    byIsic: table.jobs.byIsic.CHE,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.72, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(18, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(0.62, 2019, {
      note: 'ILO also has 2021 (55.4%), a pandemic year, not used',
    }),
    assistance: by.jobLoss.assistance.of(0.41, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.72, m19: 0 }, 2025, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m19: '19' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 2, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Switzerland, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 8.67',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.1307, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 531.2 of 4065 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(11.2, 2025, {
      at: 'lfsa_etgadc, CH, 2025, 15 to 64 years, both sexes; 99% of them said how long',
    }),
    shortTimeMonths: measured(
      months(12),
      from.lawChe.at(
        '"is in principle 12 months within a two-year qualifying period"',
        2026,
        'Until January 2027 it is 24 months',
      ),
    ),
    shortTimePay: by.jobLoss.shortTimePay.of(0.8, 2026),
    shortTimeCompanyPays: by.jobLoss.shortTimeCompanyPays.of(0, 2026, {
      at: '"80% of the relevant loss of salary taken into consideration"',
      note: 'One day a month that the company pays itself is left out',
    }),
    shortTimeContributions: estimatedBy(method.shortTime),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(64.5, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 65, women 64',
    }),
    pension: by.leavingWork.pension.of(0.424, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.993, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.927, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.279729, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 26.87% of GDP; over IMF WoRLD revenue G1 2024 (32.49% of GDP): 82.7% of the state income; times the state income of the WEO, 33.83% of GDP (2025)',
    }),
    spends: by.state.spends.eurostatEdp.of(0.336, 2025),
    onWelfare: by.state.onWelfare.of(0.128147, 2025),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.0105233, 2025),
    onHealth: by.state.onHealth.of(0.038676703, 2023),
    onPolice: by.state.onPolice.of(0.00619104, 2025),
    onPrisons: by.state.onPrisons.of(0.00199529, 2025),
    balance: by.state.balance.imfOutlook.of(0.00232906, 2025),
    debt: by.state.debt.imfOutlook.of(0.40058304, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.0577205, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.003044, 2025, {
      note: "Interest paid by the central government, 0.1% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (0.09% in 2022), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(5.1, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Switzerland',
      note: note.debtMaturity,
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.00323833, 2025),
    trusted: by.state.trusted.of(0.619, 2023),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, CHE: "Switzerland does not have a sovereign wealth fund or an asset management bureau."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.03019, 2025, {
      note: 'End of 2025. loans and deposits 1.1, bonds 14.3, shares 16.6 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.05772, banks: 0.1412, central_bank: 0.004383, funds: 0, others: 0.7967 },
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
    invests: by.state.invests.oecdGovernmentAccounts.of(0.03181, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.00207, own: 0.99793 },
      2026,
    ),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: note.budgetRuleState3,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0144926,
        consumption: 0.0550838,
        income: 0.085455,
        profit: 0.0352747,
        property: 0.0212441,
        social: 0.0672789,
        trade: 0.000900011,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 26.87% of GDP; this kind is ',
          {
            other: '5.2%',
            consumption: '19.7%',
            income: '30.5%',
            profit: '12.6%',
            property: '7.6%',
            social: '24.1%',
            trade: '0.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 10.80 billion CHF in 2024 for the whole state, published by the OECD under heading 1300. That is 4.71% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsPaid),
    incomeTaxTakes: estimatedBy(method.taxStepsPaid),
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 1.4715 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, CHE, 2025, over the average wage 100715',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.064, s2: 0.053 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, CHE, 2025, over the average wage 100715',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0, s2: 1.4715 }, 2025),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.064, s2: 0.053 }, 2025),
  },

  // Money and banks

  currency: swissFranc,

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Switzerland, row "Floating", column "Other"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.00662, 2026, {
      note: 'From December to December: 1.2%',
    }),
    targetSince: measured(
      calendarYear(2000),
      from.aimSnb.at(
        '"It has been in place since 2000"',
        2000,
        'A definition of price stability, below 2%. The bank does not call it a target',
      ),
    ),
    aim: measured(
      share({ level: 1 }),
      from.snbSpeech2024.at(
        '“primarily by setting the SNB policy rate as well as by intervening in the foreign exchange market if necessary”',
        2024,
        'It bought foreign money from 2009 to 2021 so that prices would not fall. The purchases stand in its own books, and its result swings with them',
      ),
      method.moneyAim,
    ),
    heldDown: measured(
      share({ yes: 1 }),
      from.snbWords.at(
        'Press releases of 12 March 2009 and 6 September 2011: "the SNB has decided to purchase foreign currency on the foreign exchange market, to prevent any further appreciation of the Swiss franc against the euro"; "is prepared to buy foreign currency in unlimited quantities"',
        2022,
        'From 2009-03 to 2022-06, with its rate at 0.375% at most. From September 2011 to January 2015 it kept the euro at 1.20 francs or more. It bought on after that, and sold from the third quarter of 2022, when its rate rose',
      ),
      method.moneyHeldDown,
    ),
    heldDownIn: joined(
      measured(
        calendarYear({ from: 2009 }),
        from.snbWords.at(
          'Press releases of 12 March 2009 and 6 September 2011',
          2009,
          'Month: 2009-03',
        ),
      ),
      measured(
        calendarYear({ to: 2022 }),
        from.snbWords.at(
          'Press releases of 12 March 2009 and 6 September 2011',
          2022,
          'Month: 2022-06',
        ),
      ),
    ),
    heldDownBought: modelled(
      ofGdp(0.1084),
      from.imfInterventions.at(
        'WPFXI, FXI_BROAD_PROXY_GDP, months from 2009-03 to 2022-06',
        2022,
        "The IMF's estimate from the reserves, since the bank published no amounts by month",
      ),
      method.moneyHeldDownBought,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.000826, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.491, 2025, {
      note: 'Of companies’ money 40%, of people’s 53%',
    }),
    capital: by.banks.capital.of(0.0756, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1969, 2020),
    badLoans: by.banks.badLoans.of(0.007744406254, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(644_300_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty CH',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(1.207, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.425, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest CH, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 28.8% is imported as it is or bought abroad and 13.7% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0069, 2025, {
      note: 'Exports of fuel 0.5% of GDP, imports 1.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0017, 2025, {
      note: 'Exports of ores and metals 1.0% of GDP, imports 1.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0084, 2025, {
      note: 'Exports of food 1.2% of GDP, imports 2.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0237074, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0223444, 2025),
    sentHome: by.abroad.sentHome.of(0.0036717, 2025),
    sentAway: by.abroad.sentAway.of(0.0416386, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0986, EUR: 0.3007, own: 0.381, USD: 0.2197 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.02768, EUR: 0.4159, own: 0.1933, USD: 0.3631 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0158, fuel: 0.0079, metals: 0.0106 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0288, fuel: 0.0212, metals: 0.0148 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 6.355,
        bonds: 0.7998,
        derivatives: 0.0901,
        direct: 2.206,
        loans: 0.9719,
        reserves: 1.013,
        shares: 1.274,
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
        all: 5.219,
        bonds: 0.2942,
        derivatives: 0.09336,
        direct: 1.786,
        loans: 1.372,
        shares: 1.674,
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
        all: 0.2289,
        bonds: 0.02053,
        direct: 0.141,
        loans: 0.02798,
        reserves: 0.01622,
        shares: 0.02311,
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
      { all: 0.2058, bonds: 0.003759, direct: 0.1224, loans: 0.03946, shares: 0.04018 },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.025191, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=CH; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.0914, EUR: 0.2422, own: 0.3082, USD: 0.3582 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: by.abroad.countryOwesAbroadIn.of(
      { other: 0.04203, EUR: 0.1101, own: 0.68, USD: 0.1678 },
      2025,
      {
        note: words(
          'Shares and stakes 54%: its own money, in which they are priced; bonds and loans 46%: the IMF by currency, ',
          { own: '2026-Q2. This is its own money', rest: '2026-Q2' },
        ),
      },
    ),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_switzerland: 1973 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_switzerland_liechtenstein: 2021 }, 2026, {
        note: 'United Kingdom - Switzerland - Liechtenstein: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.CHE,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 294_100_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Switzerland, 2025-12: 294093 million dollars',
      note: 'US Treasury securities held in Switzerland, by households, companies, banks, funds and the central bank, end of 2025. Counted for all countries by where they are kept, not by who owns them. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries.',
    }),
    holdsBondsOf: table.links.holdsBondsOf.CHE,
    holdsSharesOf: table.links.holdsSharesOf.CHE,
    ownsCompaniesIn: table.links.ownsCompaniesIn.CHE,
    profitsControlledFrom: estimatedBy(method.profitOwnerStock),
    banksLendTo: table.links.banksLendTo.CHE,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_043_529_899_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(932_096_048_800, 2025),
    growth: by.economy.growth.of(0.0130007791, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0123, 2031, {
      note: 'Middle of the last three years of the forecast: 1.2, 1.8, 1.2%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.00724, 2031, {
      note: 'Middle of the last three years of the forecast: 0.7, 0.7, 0.7%',
    }),
    inflation: by.economy.inflation.of(0.001543992311, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.00733512, 2031, {
      note: 'Yearly projections: 2026 0.7%, 2027 0.8%, 2028 0.8%, 2029 0.7%, 2030 0.7%, 2031 0.7%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.0066184 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.0084378 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.0075859 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.0074321 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.0069376 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.007 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4952657083, 2025),
    investment: by.economy.investment.worldBank.of(0.2599662012, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.120424583, 2025),
    exports: by.economy.exports.worldBank.of(0.7805274347, 2025),
    imports: by.economy.imports.worldBank.of(0.6910930785, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.71172, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.6731, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0532, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0001, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        { agri: 0.0064458, construction: 0.044979, info_comms: 0.048157, real_estate: 0.07527 },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
            { agri: 'A', construction: 'F', info_comms: 'J', real_estate: 'L' },
            ' over B.1*g, 2025',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.CHE, estimatedBy(method.kindPayGroup)),
    workForThemselves: table.industries.workForThemselves.CHE,
    peopleInLarge: table.industries.peopleInLarge.CHE,
    salesOfLarge: joined(
      by.industries.salesOfLarge.of({ mfg_metal: 0.3816 }, 2022, {
        at: 'sbs_sc_ovw, CH, NETTUR_MEUR, C24 C25 C28 C33, GE250 over TOTAL, 2022',
      }),
      by.industries.salesOfLarge.of(
        {
          wholesale: 0.2911,
          retail: 0.4437,
          real_estate: 0.09503,
          legal_account: 0.2997,
          education: 0.2383,
          social_care: 0.31,
        },
        2024,
        {
          at: words(
            'sbs_sc_ovw, CH, NETTUR_MEUR, ',
            {
              wholesale: 'G46,',
              retail: 'G45 G47,',
              real_estate: 'L68,',
              legal_account: 'M69,',
              education: 'P85,',
              social_care: 'Q87 Q88,',
            },
            ' GE250 over TOTAL, 2024',
          ),
        },
      ),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.CHE,
    soldToHouseholds: table.industries.soldToHouseholds.CHE,
    soldToTheState: table.industries.soldToTheState.CHE,
    soldAsInvestment: table.industries.soldAsInvestment.CHE,
    soldAbroad: table.industries.soldAbroad.CHE,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    householdsBuy: table.industries.householdsBuy.CHE,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.CHE,
  },

  companies: {
    debt: by.companies.debt.of(1.3628, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.7796, 2025),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0282, 2025),
    cash: by.companies.cash.oecdFinBs.of(0.4243, 2025),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.5877, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.1694 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.2883 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2672 of GDP) it would be 0.6339.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.1459, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.4011, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=CH; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.47, C26 0.23, C28 0.54)',
    }),
    marketValue: by.companies.marketValue.of(2.40943, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(23.2, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 211 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0423, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: estimatedBy(method.capitalFill),
    borrowed: by.companies.borrowed.of(0.339, 2025, {
      at: 'DSD_NASEC20@DF_T720R_A, CHE, S11, liabilities F3, F4 and F5, 2025',
      note: note.companyCapitalBorrowed3,
    }),
    profitTax: by.companies.profitTax.of(0.19472, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.14568, 2025),
    businessesClose: table.companies.businessesClose.CHE,
    businessesOpen: table.companies.businessesOpen.CHE,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.CHE,
    businessesLeftAfter3: table.companies.businessesLeftAfter3.CHE,
    businessesLeftAfter5: table.companies.businessesLeftAfter5.CHE,
    employersClose: table.companies.employersClose.CHE,
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
    employersOpen: table.companies.employersOpen.CHE,
    employersLeftAfter1: table.companies.employersLeftAfter1.CHE,
    employersLeftAfter3: table.companies.employersLeftAfter3.CHE,
    employersLeftAfter5: table.companies.employersLeftAfter5.CHE,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3837, employees: 0.334, employers: 0.03745, helping: 0.2448 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:253, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0303,
        d2: 0.0455,
        d3: 0.0566,
        d4: 0.0668,
        d5: 0.0768,
        d6: 0.0885,
        d7: 0.1025,
        d8: 0.1208,
        d9: 0.1487,
        d10: 0.2635,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.3346, 2023, { note: note.gini3 }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.gapMedianPeers),
    mortgages: by.households.mortgages.of(1.1703, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 1.2543 of GDP, times the share of home loans',
      note: 'Loans for homes are 93.3% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.083965, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 1.2543 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 93.3% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.2, 2024),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: estimatedBy(method.wealthLargeHomes),
    holds: estimatedBy(method.wealthLargeHomes),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: table.households.homes.CHE,
    tenantsMove: estimatedBy(method.tenantsMoved),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(12, 2023),
    povertyLine: by.households.povertyLine.of(21_670, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 37.269 international dollars of 2021 a day',
      note: '37.27 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1273, 2025),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9732, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.006301,
        own_mortgage: 0.3351,
        own_outright: 0.04692,
        rent_market: 0.5623,
        rent_reduced: 0.0494,
      },
      2023,
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "Rent can be negotiated freely between landlords and tenats. Rent increases are based on changes in the average mortgage rate or other costs. If there is an agreement for an index-linked rent, increases are linked to changes in CPI."',
    }),
    taxOfGdp: by.homes.taxOfGdp.of(0.001827, 2025),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.597, 2023),
    thefts: by.crime.thefts.of(2503.7, 2024),
    police: by.crime.police.of(212.7, 2024),
  },
});

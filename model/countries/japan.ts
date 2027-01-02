import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { calendarYear, joined, measured, months, ratio, share, words, years } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const japan = countryModel({
  name: 'Japan',
  code: 'JPN',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(123_366_734, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1123839806, '15_64': 0.5876750526, '65_plus': 0.2999409667 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(84.036, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(55.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31.3, 2026, {
      note: 'At the age of 55.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(17.43, 2021),
    beliefs: by.population.beliefs.of({ other: 0.526, buddhist: 0.464, christian: 0.011 }, 2021, {
      at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/ja, People and Society: Religions',
      note: 'The Factbook lists: Shintoism 48.6%, Buddhism 46.4%, Christianity 1.1%, other 4% (2021 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.JPN,
    netMigration: by.population.netMigration.of(0.00155, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(69_156_795, 2025),
    employed: by.work.employed.of(67_427_875, 2025),
    unemployed: by.work.unemployed.of(0.025, 2025),
    outForAYear: by.work.outForAYear.of(0.36612, 2017, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:259',
      note: note.longTermUnemployedShare7,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    placeStaysEmpty: measured(
      months(1.97),
      from.mhlwEmploymentTrends.at(
        'Reports of each year, all industries: places not filled at the end of June (half-year report) over a twelfth of the people who started in the year (yearly report), 2017 to 2025',
        2025,
        '1.55 months in 2021, the shortest year, and 2.38 in 2024, the longest. Workplaces with five or more regular employees.',
      ),
      method.placesOverStarts,
    ),
    takePart: by.work.takePart.of(0.63291, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.078385, 2023, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:259',
    }),
    selfEmployed: by.work.selfEmployed.of(0.090104, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(33609.612, 2021, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey DA:260 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.733, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroupJapan),
    payMedian: estimatedBy(method.payMedianDecile),
    bestPaidTenthFrom: estimatedBy(method.payMedianDecile),
    paySpreadWithin: estimatedBy(method.paySpreadFill),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00849,
        d2: 0.02212,
        d3: 0.03267,
        d4: 0.04754,
        d5: 0.06902,
        d6: 0.09056,
        d7: 0.1169,
        d8: 0.1451,
        d9: 0.1856,
        d10: 0.282,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0191, 2020, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2020, survey AA:267, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.464, 2025),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.151, 2024),
    workplaces: by.work.workplaces.oecdCompanySize.of(
      { large: 0.69, middle: 0.1908, small: 0.1191 },
      2021,
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.tenureBands),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.004916 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.008123 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 445,251 primary teachers in 2024 and 102,459 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedNurses,
        method.carersSplit,
        method.detailSplitUs,
      ),
    ),
    pay: withRest(
      by.jobs.pay.of({ nurses: 1.04 }, 2024, {
        at: 'OECD DF_REMUN, factor of average annual wage, employees: hospital nurses',
        note: note.payByOccupation3,
      }),
      estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    ),
    hours: estimatedBy(method.hoursOfGroup, method.hoursFill),
    trainingByLaw: joined(
      measured(
        years({ teachers: 2, primary_teach: 2 }),
        from.jpnTeacherLaw.at(
          words(
            'Article 3 and table 1: the second class certificate ',
            { teachers: 'for primary and middle schools asks', primary_teach: 'asks' },
            ' for a degree of a junior college',
          ),
          2026,
          {
            teachers:
              'The shorter of the ways in. High schools ask for a full degree of four years',
            primary_teach:
              'A junior college takes two or three years (School Education Act, Article 108). The first class asks for a full degree of four',
          },
        ),
        method.trainingByLaw,
      ),
      measured(
        years({ doctors: 6 }),
        from.jpnSchoolLaw.at(
          'Article 87 (2): courses in medicine take six years',
          2026,
          'Only who has passed the state exam may practise, and only graduates of medicine may sit it (Medical Practitioners Act, Articles 11 and 17)',
        ),
        method.trainingByLaw,
      ),
      measured(
        years({ nurses: 3 }),
        from.jpnNurseLaw.at(
          'Article 21 (2): three years or more at a school that the minister names; Article 31: nobody else may nurse',
          2026,
          'Assistant nurses, whom another article covers, train for two years (Article 22)',
        ),
        method.trainingByLaw,
      ),
      measured(
        years({ child_carers: 0 }),
        from.jpnNurseryStandards.at(
          'Articles 33 and 95 to 97: a nursery counts registered nursery carers, two thirds at least',
          2026,
          'Closed: a nursery carer is registered after a school of two years or an exam, which somebody can take after two or five years of work in a home for children (Child Welfare Act, Article 18-6; its rules, Articles 6-2-3 and 6-9). Helpers beside them need no paper',
        ),
        method.trainingByLaw,
      ),
    ),
    openByLaw: measured(
      share({ health_carers: 1 }),
      from.jpnCareCourse.at(
        'Page 2: “無資格でも介護施設で働くことはできます”, people can work in care homes also without a qualification',
        2024,
        'A basic course on dementia follows within a year. Who washes and dresses people at their own home first takes a course of 130 hours, less than a month',
      ),
      method.openByLaw,
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 1_234_400,
        '2': 8_761_372,
        '3': 7_549_587,
        '4': 14_299_291,
        '5': 17_760_501,
        '7': 6_217_163,
        '8': 4_821_298,
        '96': 6_784_263,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.JPN,
    byIsic: table.jobs.byIsic.JPN,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.59, 2024),
    benefitMonths: by.jobLoss.benefitMonths.of(9, 2024),
    benefitReaches: by.jobLoss.benefitReaches.of(0.224, 2019, {
      note: 'ILO also has 2020 (24.9%), a pandemic year, not used',
    }),
    assistance: by.jobLoss.assistance.of(0.38, 2024),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.59, m10: 0 }, 2024, {
      at: words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        { m1: '1', m10: '10' },
      ),
    }),
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Japan Tokyo, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.29 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Japan Tokyo, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.oecdTemporary.of(0.1423, 2025),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.shortTime),
    shortTimePay: measured(
      share(0.6),
      from.lawJpnRules.at('"平均賃金の６割以上であること"', 2026, 'The least that the law allows'),
    ),
    shortTimeCompanyPays: estimatedBy(method.shortTime),
    shortTimeContributions: estimatedBy(method.shortTime),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(65, 2024),
    pension: by.leavingWork.pension.of(0.365, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.519, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.330825, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 32.37% of GDP; over IMF WoRLD revenue G1 2024 (35.48% of GDP): 91.3% of the state income; times the state income of the WEO, 36.25% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.36963901, 2025),
    onWelfare: by.state.onWelfare.of(0.163857, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00276348, 2024),
    onHealth: by.state.onHealth.of(0.0911008263, 2023),
    onPolice: by.state.onPolice.of(0.00625083, 2024),
    onPrisons: by.state.onPrisons.of(0.000430474, 2024),
    balance: by.state.balance.imfOutlookModelled.of(-0.00709152, 2025),
    debt: by.state.debt.imfOutlookModelled.of(2.0477534, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.123318, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.00096652, 2025),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(8.6, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Japan',
      note: note.debtMaturity,
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0155333, 2025),
    trusted: by.state.trusted.of(0.24, 2021),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, JPN: "Japan does not operate a sovereign wealth fund."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.05142, 2025, {
      note: 'End of 2025. loans and deposits 226.2, bonds 2.4, shares 0.5 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.1233, banks: 0.1814, central_bank: 0.3366, funds: 0.2145, others: 0.1442 },
      2025,
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.03791, 2024),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: note.budgetRuleState3,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00080325,
        consumption: 0.0668201,
        income: 0.056552,
        profit: 0.0497799,
        property: 0.0262606,
        social: 0.129134,
        trade: 0.00147492,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 32.37% of GDP; this kind is ',
          {
            other: '0.2%',
            consumption: '20.2%',
            income: '17.1%',
            profit: '15.0%',
            property: '7.9%',
            social: '39.0%',
            trade: '0.4%',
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
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 1.3677, s3: 2.9248 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, JPN, 2025, over the average wage 5703038',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.147, s2: 0.0555, s3: 0.0055 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, JPN, 2025, over the average wage 5703038',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0, s2: 1.3677, s3: 2.9248 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, JPN, 2025, over the average wage 5703038',
      note: 'As the law writes it. A last step at 0 is a ceiling; without one there is none. Rates times 1.016, so that they give what the OECD publishes at average pay',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0.1566, s2: 0.0641, s3: 0.0133 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, JPN, 2025, over the average wage 5703038',
      note: 'As the law writes it. A last step at 0 is a ceiling; without one there is none. Rates times 1.016, so that they give what the OECD publishes at average pay',
    }),
  },

  // Money and banks

  currency: floatingCurrency({
    name: 'Japanese yen',
    bank: {
      rate: by.currency.rate.policyRates.of(0.0125, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, JP Japan',
      }),
      target: measured(
        share(0.02),
        from.cbTargetJpn.at(
          'Central bank page: "at 2 percent in terms of the year-on-year rate of change in the consumer price index (CPI) in January 2013"',
          2026,
          'CPI, since January 2013.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Japan, row "Free floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Japan, row "Free floating", column "Inflation-targeting framework"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.01955, 2026, {
      note: note.inflationThisYear,
    }),
    targetSince: measured(
      calendarYear(2012),
      from.aimBoj.at(
        '"introduced by the Bank in February 2012"',
        2012,
        '1% as a goal since February 2012, 2% as a target since January 2013',
      ),
    ),
    aim: measured(
      share({ calm: 1 }),
      from.bojIntervention.at(
        '“Foreign exchange intervention is intended to contain excessive fluctuations in foreign exchange rates and to stabilize them”',
        2026,
        'The finance minister decides, and it is done with a fund of the state. The bank only carries it out. So a loss is the state’s',
      ),
      method.moneyAim,
    ),
    heldDown: measured(
      share({ yes: 1 }),
      from.bojWords.at(
        'Semiannual Report on Currency and Monetary Control, December 2010; press conference of 1 November 2011 (Financial Services Agency): "the yen was generally on an upward trend against the U.S. dollar. In this situation, foreign exchange intervention was conducted in September for the first time in six and a half years"; "causing the yen to appreciate unilaterally, so the exchange intervention was conducted"',
        2011,
        'From 2010-09 to 2011-11, with its rate at 0.1% at most. In Japan the finance ministry decides and the central bank carries it out, on a few days only. It did so on a far larger scale from January 2003 to March 2004, when it bought 6.6% of GDP in 15 months. Since 2022 it has bought yen, to stop its money from falling',
      ),
      method.moneyHeldDown,
    ),
    heldDownIn: joined(
      measured(
        calendarYear({ from: 2010 }),
        from.bojWords.at(
          'Semiannual Report on Currency and Monetary Control, December 2010; press conference of 1 November 2011 (Financial Services Agency)',
          2010,
          'Month: 2010-09',
        ),
      ),
      measured(
        calendarYear({ to: 2011 }),
        from.bojWords.at(
          'Semiannual Report on Currency and Monetary Control, December 2010; press conference of 1 November 2011 (Financial Services Agency)',
          2011,
          'Month: 2011-11',
        ),
      ),
    ),
    heldDownBought: by.money.heldDownBought.of(0.03, 2011, {
      at: 'WPFXI, FXI_SPOT_PUB_GDP, months from 2010-09 to 2011-11',
    }),
  },

  banks: {
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.342, 2025, {
      note: 'Of companies’ money 30%, of people’s 35%',
    }),
    capital: by.banks.capital.of(0.0407, 2022),
    capitalForRisk: by.banks.capitalForRisk.of(0.169, 2020),
    badLoans: by.banks.badLoans.of(0.01234010363, 2022),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_474_000_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty JP',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.7486, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.1696, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest JP, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 7.8% is imported as it is or bought abroad and 9.2% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0314, 2025, {
      note: 'Exports of fuel 0.2% of GDP, imports 3.3%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.006, 2025, {
      note: 'Exports of ores and metals 0.6% of GDP, imports 1.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0146, 2025, {
      note: 'Exports of food 0.2% of GDP, imports 1.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0144402, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00438964, 2025),
    sentHome: by.abroad.sentHome.of(0.00106576, 2025),
    sentAway: by.abroad.sentAway.of(0.0016162, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0785, EUR: 0.071, own: 0.3475, USD: 0.503 },
      2023,
      { note: note.exportsBilledIn6 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.037, EUR: 0.033, own: 0.2355, USD: 0.6945 },
      2023,
      { note: 'Trade in goods. The Chinese yuan has 2%, inside other.' },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0092, fuel: 0.0111, metals: 0.0264 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0734, fuel: 0.1728, metals: 0.0538 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 2.594,
        bonds: 0.528,
        derivatives: 0.09411,
        direct: 0.5525,
        loans: 0.5363,
        reserves: 0.307,
        shares: 0.5763,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.787,
        bonds: 0.3412,
        derivatives: 0.1012,
        direct: 0.08414,
        loans: 0.6767,
        shares: 0.5839,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.1024, bonds: 0.0292, direct: 0.04803, loans: 0.01393, shares: 0.01125 },
      2025,
      {
        at: words(
          'IMF BOP, JPN, CD_T, ',
          {
            all: '_T_F_D4P,',
            bonds: 'P_F3_D41,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            shares: 'P_F5_D4S,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.03947, bonds: 0.006833, direct: 0.008601, loans: 0.01179, shares: 0.01224 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.041846, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=JP; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.02509, EUR: 0.06671, own: 0.4615, USD: 0.4467 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: by.abroad.countryOwesAbroadIn.of(
      { other: 0.01563, EUR: 0.04156, own: 0.6645, USD: 0.2783 },
      2025,
      {
        note: words(
          'Shares and stakes 38%: its own money, in which they are priced; bonds and loans 62%: the IMF by currency, ',
          { rest: '2025', own: '2025. This is its own money' },
        ),
      },
    ),
    agreements: joined(
      by.abroad.agreements.nzTradeAgreements.of({ cptpp: 2018 }, 2026),
      by.abroad.agreements.ecTradeAgreements.of({ eu_japan: 2019 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_japan: 2021 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.JPN,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of(
      { USA: 1_186_000_000_000 },
      2025,
      {
        at: 'US Treasury TIC, table 3, column for_treas_pos, Japan, 2025-12: 1185528 million dollars',
      },
    ),
    holdsBondsOf: table.links.holdsBondsOf.JPN,
    holdsSharesOf: table.links.holdsSharesOf.JPN,
    ownsCompaniesIn: table.links.ownsCompaniesIn.JPN,
    profitsControlledFrom: estimatedBy(method.profitOwnerStock),
    banksLendTo: estimatedBy(method.bankLoansRest),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(4_435_163_000_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(6_837_216_297_000, 2025),
    growth: by.economy.growth.of(0.01193112884, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.00588, 2031, {
      note: 'Middle of the last three years of the forecast: 0.6, 0.6, 0.6%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02196, 2031, {
      note: 'Middle of the last three years of the forecast: 2.3, 2.1, 2.2%',
    }),
    inflation: by.economy.inflation.of(0.03172530343, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0208253, 2031, {
      note: 'Yearly projections: 2026 2.0%, 2027 2.6%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.019545 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.02552 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.020038 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.020122 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.019878 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.019862 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5306955249, 2024),
    investment: by.economy.investment.worldBank.of(0.2781361849, 2024),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2014439648, 2024),
    exports: by.economy.exports.worldBank.of(0.2197990937, 2024),
    imports: by.economy.imports.worldBank.of(0.2287302949, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.54409, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.4319, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0416, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0005, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.292, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        { agri: 0.0095827, construction: 0.052843, info_comms: 0.061846, real_estate: 0.12673 },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
            { agri: 'A', construction: 'F', info_comms: 'J', real_estate: 'L' },
            ' over B.1*g, 2024',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts, method.foodFactories),
    ),
    paysEmployees: withRest(
      measured(
        ratio({
          agri: 0.5907,
          mining: 0.6466,
          mfg_food: 0.4584,
          construction: 0.713,
          info_comms: 0.4606,
          real_estate: 0.06476,
          public_admin: 0.5554,
          education: 0.7181,
          arts_sport: 0.5054,
        }),
        from.oecdSupplyUse.at(
          words(
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ',
            {
              agri: 'A,',
              mining: 'B,',
              mfg_food: 'C10T12,',
              construction: 'F,',
              info_comms: 'J,',
              real_estate: 'L,',
              public_admin: 'O,',
              education: 'P,',
              arts_sport: 'R,',
            },
            ' 2022',
          ),
          2022,
        ),
      ),
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.JPN,
      estimatedBy(method.kindPayGroup),
    ),
    placeStaysEmpty: measured(
      months({ health: 2.21, social_care: 2.21 }),
      from.mhlwEmploymentTrends.at(
        'Reports of each year, health and care together: places not filled at the end of June (half-year report) over a twelfth of the people who started in the year (yearly report), 2021 to 2025',
        2025,
        '1.3 months in 2021, the shortest year, and 2.79 in 2024, the longest. Workplaces with five or more regular employees. Published for health and care together, so both kinds of business have the same number.',
      ),
      method.placesOverStarts,
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.jobsJapanSplit),
    buysFrom: table.industries.buysFrom.JPN,
    soldToHouseholds: table.industries.soldToHouseholds.JPN,
    soldToTheState: table.industries.soldToTheState.JPN,
    soldAsInvestment: table.industries.soldAsInvestment.JPN,
    soldAbroad: table.industries.soldAbroad.JPN,
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: withRest(table.industries.capital.JPN, estimatedBy(method.capitalFill)),
    householdsBuy: table.industries.householdsBuy.JPN,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.JPN,
  },

  companies: {
    debt: by.companies.debt.of(1.1632, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansWithMovingRate: estimatedBy(method.companyLoansFollow),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.6734, 2025),
    loanRate: estimatedBy(method.loanRateOwnGap),
    cash: by.companies.cash.oecdFinBs.of(0.5791, 2025),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0369, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0168 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4559 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0525, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.2353, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=JP; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.20, C26 0.40, C28 0.14)',
    }),
    marketValue: by.companies.marketValue.of(1.71596, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(13.89, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 3760 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0514, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: by.companies.capital.oecdFixedAssets.of(2.9267, 2023),
    borrowed: by.companies.borrowed.of(0.294, 2025, {
      at: 'DSD_NASEC20@DF_T720R_A, JPN, S11, liabilities F3, F4 and F5, 2025',
      note: note.companyCapitalBorrowed3,
    }),
    profitTax: by.companies.profitTax.of(0.2974, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.29259, 2025),
    debtService: by.companies.debtService.of(0.325, 2026),
    lossesEnd: measured(
      share({ yes: 1 }),
      from.companyLossesJpn.at(
        '"確定申告書を提出する法人の各事業年度開始の日前10年"',
        2026,
        'Small companies up to their whole profit',
      ),
    ),
    lossesCount: measured(
      share(0.5),
      from.companyLossesJpn.at(
        '"平成30年4月1日から開始事業年度：100分の50"',
        2026,
        'Small companies up to their whole profit',
      ),
    ),
    lossesLast: measured(
      years(10),
      from.companyLossesJpn.at(
        '"確定申告書を提出する法人の各事業年度開始の日前10年"',
        2026,
        'Small companies up to their whole profit',
      ),
    ),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3471, employees: 0.3291, employers: 0.08036, helping: 0.2435 },
      2023,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:259, ECO_AGGREGATE_AGR, 2023' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0228,
        d2: 0.0455,
        d3: 0.0588,
        d4: 0.071,
        d5: 0.0821,
        d6: 0.0937,
        d7: 0.1074,
        d8: 0.1251,
        d9: 0.1507,
        d10: 0.2429,
      },
      2020,
      {
        at: words('PIP pip endpoint, survey JHPS-KHPS-LIS 2020, welfare_type=income; ', {
          d1: 'decile1',
          d2: 'decile2',
          d3: 'decile3',
          d4: 'decile4',
          d5: 'decile5',
          d6: 'decile6',
          d7: 'decile7',
          d8: 'decile8',
          d9: 'decile9',
          d10: 'decile10',
        }),
        note: note.incomeShareByBand3,
      },
    ),
    inequality: by.households.inequality.of(0.3234, 2020, {
      at: 'PIP pip endpoint, survey JHPS-KHPS-LIS 2020, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.47301 }, 2019),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: by.households.mortgages.of(0.38725, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.65071 of GDP, times the share of home loans',
      note: 'Loans for homes are 59.5% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.26346, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.65071 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 59.5% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    debtService: by.households.debtService.of(0.076, 2026),
    owns: by.households.owns.oecdHouseholdAccounts.of(5.62, 2024),
    holds: withRest(
      by.households.holds.oecdHouseholdAccounts.of(
        { bonds: 0.01494, deposits: 0.3262, housing: 0.3662, pensions: 0.1591 },
        2024,
        {
          note: {
            housing: 'With all land of households, also a little that is not under homes',
            rest: '',
          },
        },
      ),
      estimatedBy(method.wealthLargeSplit),
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0466, 2024),
    rentByIncome: measured(
      share({ q1: 0.027, q2: 0.027, q3: 0.032, q4: 0.03, q5: 0.026 }),
      from.statJapanFies.at(
        words(
          'Japan Statistical Yearbook 2025, table 22-2 (Family Income and Expenditure Survey, two-or-more-person households, 2023), yearly income fifth ',
          { q1: 'I:', q2: 'II:', q3: 'III:', q4: 'IV:', q5: 'V:' },
          ' rents for dwelling and land (owners count nothing), over consumption expenditures less money gifts and remittances',
        ),
        2023,
        'The survey counts nothing for owners, so all of it is rent that tenants pay.',
      ),
      method.actualRentShare,
    ),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(7211, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 24.123 international dollars of 2021 a day',
      note: '24.12 a day in international dollars of 2021. The newest survey is of 2020, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1533, 2025, {
      note: note.belowPovertyLine5,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.8554, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.3588 }, 2018),
    regularRises: by.homes.regularRises.of(0, 2023),
    land: by.homes.land.of(0.6502, 2024),
    rentYield: by.homes.rentYield.of(0.04902, 2024),
    tax: estimatedBy(method.homeTaxSplit),
    upkeep: estimatedBy(method.homeUpkeepMedian),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: estimatedBy(method.homeLoanMiddle),
    boughtWithCash: estimatedBy(method.homeLoanMiddle),
  },

  baskets: {
    spending: withRest(table.baskets.spending.JPN, estimatedBy(method.spendingShareSurveyEstimate)),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.229, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

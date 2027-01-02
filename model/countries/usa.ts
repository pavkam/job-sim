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
  years,
} from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { dollar } from '../money/dollar';

export const usa = countryModel({
  name: 'United States',
  code: 'USA',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(341_784_857, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1709904152, '15_64': 0.6451373366, '65_plus': 0.1838722483 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(78.89, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(47.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34.7, 2026, {
      note: 'At the age of 47.7, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(15.63, 2021),
    beliefs: by.population.beliefs.of(
      {
        other: 0.024,
        buddhist: 0.007,
        christian: 0.706,
        hindu: 0.007,
        jewish: 0.019,
        muslim: 0.009,
        unaffiliated: 0.228,
      },
      2014,
      {
        at: 'The World Factbook, edition of January 2026, north-america/us, People and Society: Religions',
        note: "The Factbook lists: Protestant 46.5%, Roman Catholic 20.8%, Jewish 1.9%, Church of Jesus Christ 1.6%, other Christian 0.9%, Muslim 0.9%, Jehovah's Witness 0.8%, Buddhist 0.7%, Hindu 0.7%, other 1.8%, unaffiliated 22.8%, don't know/refused 0.6% (2014 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.USA,
    netMigration: by.population.netMigration.of(0.00422, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(177_432_218, 2025),
    employed: by.work.employed.of(169_834_570, 2025),
    unemployed: by.work.unemployed.of(0.04282, 2025),
    outForAYear: by.work.outForAYear.of(0.137994, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:453',
    }),
    findWorkInAMonth: measured(
      share(0.2448),
      from.blsCpsFlows.at(
        'BLS series LNS17100000 (unemployed to employed flow) / LNS13000000 (unemployed, previous month), mean of last 12 months',
        2026,
        'Chance per month: share of unemployed people who are employed a month later',
      ),
      method.jobFindingUsCps,
    ),
    placeStaysEmpty: modelled(
      months(0.769),
      from.nber16265.at(
        'Table 3, Nonfarm Employment: 20 working days, 2001 to 2006, over 26 in a month',
        2006,
        'The same table 1 gives it another way: 2.5% of places open and 3.4% of the staff hired in a month make 0.75 months. By month from 2001 to 2011 it went from 14 to 25 working days, 0.54 to 0.96 months. The figures are from 2001 to 2006. Newer ones exist that we couldn’t read by program.',
      ),
      method.placeEmptyDays,
    ),
    takePart: by.work.takePart.of(0.61631, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.134199, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:453',
    }),
    selfEmployed: by.work.selfEmployed.of(0.06046, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(75275.1, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:453 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.771, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7143, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:453',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01537,
        d2: 0.03276,
        d3: 0.04457,
        d4: 0.05595,
        d5: 0.06804,
        d6: 0.0815,
        d7: 0.0984,
        d8: 0.1217,
        d9: 0.1592,
        d10: 0.3225,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.2009, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:453, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0945, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:453, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    tiedToTheirJob: estimatedBy(method.jobTiedStay),
    mustLeaveWithin: measured(
      months(1.97),
      from.ecfr2141.at(
        '8 CFR 214.1(l)(2), 1 January 2025 edition. Up to 60 consecutive days once per authorised validity period.',
        2025,
        'Applies to E-1, E-2, E-3, H-1B, H-1B1, L-1, O-1 and TN holders and their dependants when the qualifying employment ends. Remaining validity can shorten the period. DHS may shorten or deny it. Separate authority is needed to work.',
      ),
      method.mustLeave,
    ),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.241, 2025),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.112, 2025),
    workplaces: measured(
      share({ large: 0.7438, middle: 0.1596, small: 0.09655 }),
      from.censusSusb.at(
        'us_state_naics_detailedsizes_2022, United States, Total, EMPL',
        2022,
        'Employees, by the size of the whole company. Without most farms, the state and people who work alone, so the small places are too few here beside other countries',
      ),
      method.workplaceSize,
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: measured(
      years(6.91),
      from.censusCpsTenure2024.at(
        'jan24pub.csv, PTST1TN weighted with PWTENWGT, PEIO1COW 1 to 5, 35439 employees',
        2024,
        'Half of them have been there for 4.0 years or less. Times above 31 years count as 31',
      ),
      method.tenureCounted,
    ),
  },

  jobs: {
    workers: withRest(
      measured(
        share({
          doctors: 0.004735,
          nurses: 0.022154,
          software: 0.01659,
          accountants: 0.009263,
          lawyers: 0.004735,
          shop_assist: 0.024541,
          cashiers: 0.018317,
          fastfood: 0.004183,
          delivery: 0.009886,
          lorry: 0.016476,
          callcentre: 0.01707,
          primary_teach: 0.015286,
        }),
        from.blsOews2025.at(
          'OEWS national_M2025_dl.xlsx A_MEAN, TOT_EMP of detailed occupations (SOC 2018) mapped to ISCO-08 through the BLS crosswalks',
          2025,
          words(
            'Jobs of employees in establishments divided by all workers (ILO modelled employment), so self-employed people are not counted and the share is a little low. Made of SOC 2018 codes (TOT_EMP, split equally where a code maps to several ISCO-08 groups): ',
            {
              doctors:
                '29-1211 38760, 29-1212 17290, 29-1213 11370, 29-1214 32880, 29-1215 107510, 29-1216 67150, 29-1217 10590, 29-1218 21260, 29-1221 39390, 29-1222 11110, 29-1223 27980, 29-1224 26770, 29-1229 342720, 29-1241 8950, 29-1242 14100, 29-1243 1190, 29-1249 25140. Its count equals that of lawyers to six decimals by coincidence: they are made of different SOC codes whose totals differ by less than 0.01%.',
              nurses: '29-1141 3379720, 29-1151 51840, 29-1161 7920, 29-1171 323040.',
              software:
                '13-1082 96970, 15-1211 519530, 15-1221 37200, 15-1243 22380, 15-1251 92230, 15-1252 1687890, 15-1253 124493, 15-1254 35095, 15-1255 56665, 15-1299 145123.',
              accountants: '13-2011 1449500, 13-2031 47160, 13-2082 76480.',
              lawyers:
                '23-1011 754500, 23-1021 16370, 23-1022 9210, 23-1023 24030. Its count equals that of doctors to six decimals by coincidence: they are made of different SOC codes whose totals differ by less than 0.01%.',
              shop_assist: '41-2022 270070, 41-2031 3897860.',
              cashiers: '41-2011 3089410, 41-2012 21530.',
              fastfood: '35-2011 641070, 35-2015 69325.',
              delivery:
                '43-5021 17160, 53-1047 44546, 53-3011 12630, 53-3031 409180, 53-3033 983300, 53-3053 124265, 53-3054 41050, 53-3099 46880.',
              lorry:
                '53-1047 44546, 53-3032 2062040, 53-3051 402930, 53-3052 159240, 53-3053 124265, 53-4041 5100.',
              callcentre: '43-4051 2595750, 43-4171 303393.',
              primary_teach: '25-2011 478780, 25-2012 108870, 25-2021 1388390, 25-2022 620090.',
            },
          ),
        ),
        method.oewsIscoMap,
      ),
      estimatedBy(method.occupationSplitOwn),
    ),
    pay: withRest(table.jobs.pay.USA, estimatedBy(method.oewsArmed)),
    hours: withRest(table.jobs.hours.USA, estimatedBy(method.hoursFill, method.hoursOfGroup)),
    trainingByLaw: estimatedBy(method.trainingStandIn),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 19_867_047,
        '2': 39_063_647,
        '3': 30_185_016,
        '4': 14_049_726,
        '5': 24_991_031,
        '7': 13_839_099,
        '8': 9_534_097,
        '96': 18_304_909,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.USA,
    byIsic: table.jobs.byIsic.USA,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.38, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(6, 2025),
    benefitReaches: measured(
      share(0.27),
      from.nelpUi2025.at(
        'Page 1: in 2024, only 27 percent of unemployed workers nationwide received UI benefits (from Department of Labor data)',
        2024,
        'ILO has 2019 (27.9%), a pandemic year, not used. States range from 9% (Kentucky) to 59% (Minnesota)',
      ),
    ),
    assistance: by.jobLoss.assistance.of(0.06, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: measured(
      share(0.37),
      from.cpsDws2026.at(
        'CPS Displaced Worker Supplements January 2020 to 2026, layoffs 2017 to 2025: share who received unemployment insurance (docs/research/cohorts.md, section 1, all displaced)',
        2025,
        'Displaced workers: plant closings, slack work, position abolished',
      ),
    ),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.38, m7: 0 }, 2025),
    noChoiceAfterMonth: estimatedBy(method.noChoiceAfter),
    noChoiceAfterThreeMonths: estimatedBy(method.noChoiceAfter),
    noChoiceAfterHalfAYear: estimatedBy(method.noChoiceAfter),
    noChoiceAfterAYear: estimatedBy(method.noChoiceAfter),
    noChoiceAfterTwoYears: estimatedBy(method.noChoiceAfter),
    nobodyElseEarns: measured(
      share({ level1: 0.321, level2: 0.319, level3: 0.313, level4: 0.315 }),
      from.censusSipp2024.at(
        'pu2024.csv and pu2023.csv, weight WPFINWGT, TPEARN of the others at home, TJB1_OCC by level',
        2023,
        words(
          'Counted from ',
          { level1: '2,844', level2: '10,668', level3: '3,717', level4: '9,456' },
          ' people, about 2022 and 2023',
        ),
      ),
      method.nobodyElseEarns,
    ).within(
      {
        level1: { low: 0.299, high: 0.343, covers: 0.95 },
        level2: { low: 0.307, high: 0.332, covers: 0.95 },
        level3: { low: 0.296, high: 0.331, covers: 0.95 },
        level4: { low: 0.303, high: 0.328, covers: 0.95 },
      },
      from.censusSipp2024.at(
        'From GVARSTR and GHLFSAM, as the guide of the survey for 2024 says on page 157',
        2023,
      ),
    ),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, United States New York City, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, United States New York City, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.oecdTemporary.of(0.0426, 2023),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.shortTime),
    shortTimePay: estimatedBy(method.shortTime),
    shortTimeCompanyPays: measured(
      share(0),
      from.lawUsa.at(
        '"(1) the participation of an employer is voluntary"',
        2026,
        'A company’s contributions rise later with what its staff drew. They rise the same way after a layoff, so we count it in neither',
      ),
    ),
    shortTimeContributions: measured(
      share(0),
      from.lawUsa.at(
        '"(1) the participation of an employer is voluntary"',
        2026,
        'None for hours without work. See the note on what the company pays',
      ),
    ),
    shortTimeReaches: estimatedBy(method.shortTime),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(66.7, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 66.7, women 66.7',
    }),
    pension: by.leavingWork.pension.of(0.397, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2023),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  cohorts: {
    displaced: table.cohorts.displaced.USA,
    degree: table.cohorts.degree.USA,
    medianAge: table.cohorts.medianAge.USA,
    ownTheirHome: table.cohorts.ownTheirHome.USA,
    savingsLast: estimatedBy(method.cohortFromScfClass),
    mortgages: estimatedBy(method.cohortFromScfClass),
    ownShares: estimatedBy(method.cohortFromScfClass),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.260601, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 25.45% of GDP; over IMF WoRLD revenue G1 2024 (29.79% of GDP): 85.4% of the state income; times the state income of the WEO, 30.50% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.37558446, 2025),
    onWelfare: by.state.onWelfare.of(0.077983, 2024),
    onUnemployment: by.state.onUnemployment.oecdSocx.of(0.00113, 2023),
    onHealth: by.state.onHealth.of(0.0900711727, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.0705768, 2025),
    debt: by.state.debt.imfOutlook.of(1.2437673, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.227145, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.030699, 2025, {
      note: "Interest paid by the central government, 3.8% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (2.55% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(5.8, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), United States',
      note: note.debtMaturity,
    }),
    owesAtRateOfTheDay: measured(
      share(0.021),
      from.usTreasuryMspd.at(
        'Summary of Treasury Securities Outstanding, 30 November 2026, held by the public: Floating Rate Notes against Total Public Debt Outstanding',
        2026,
        'Without bills. They are due within a year and are sold anew at the new rate, which the years until debt falls due already hold',
      ),
      method.stateDebtFloating,
    ),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0429167, 2025),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: measured(
      ofGdp(0.002815),
      from.apfcFy26.at(
        'audited statements, 30 June 2026: "had an audited total Fund balance of $91.9 billion"',
        2026,
        'Alaska Permanent Fund. The fund of one state of the USA, set against the GDP of the whole country. Funds of other states are not counted.',
      ),
      method.swfShareGdp,
    ),
    assetsAbroad: by.state.assetsAbroad.of(0.002001, 2025, {
      note: 'End of 2025. loans and deposits 61.8, bonds 0.0, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: measured(
      share({ abroad: 0.2822, banks: 0.07746, central_bank: 0.121, funds: 0.3189, others: 0.2004 }),
      from.usFedZ1.at(
        'Z.1, 2026:Q3, tables F3.2.s and F3.4.s, holders of Treasury and municipal securities over FL893061105 + FL893062005',
        2026,
        {
          others: 'Households, companies, and states and towns that hold federal bonds.',
          rest: 'Bonds of the federal state, the states and the towns, at market value. What the federal state owes its own funds is not in it.',
        },
      ),
      method.debtHolders,
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.03259, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.00362, USD: 0.99638 },
      2026,
      { note: { other: 'All foreign money together: the source does not split it.', USD: '' } },
    ),
    budgetRule: measured(
      share({ no_number: 1 }),
      from.usaDebtLimit.at(
        'Daily Treasury Statement, 8 July 2025, p. 4. Statutory debt limit of $41,103,995,660,231.06 from 4 July 2025.',
        2026,
        'Section 72001 of Public Law 119-21 raised the ceiling by $5 trillion. The Treasury gives the resulting dollar amount. The rule sets no percentage of GDP.',
      ),
      method.budgetRules,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.000184135,
        consumption: 0.0394202,
        income: 0.104076,
        profit: 0.0231926,
        property: 0.0290313,
        social: 0.0617754,
        trade: 0.00292096,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 25.45% of GDP; this kind is ',
          {
            other: '0.1%',
            consumption: '15.1%',
            income: '39.9%',
            profit: '8.9%',
            property: '11.1%',
            social: '23.7%',
            trade: '1.1%',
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
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0, s2: 2.3953 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, USA, 2025, over the average wage 73520',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0.0765, s2: 0.0145 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE, USA, 2025, over the average wage 73520',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of(
      { s1: 0, s2: 1.1425, s3: 28.7432, s4: 32.6441 },
      2025,
      { at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, USA, 2025, over the average wage 73520' },
    ),
    companyPays: by.taxLaw.companyPays.of(
      { s1: 0.0825, s2: 0.0765, s3: 0.0145, s4: 0.0235 },
      2025,
      { at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER, USA, 2025, over the average wage 73520' },
    ),
  },

  // Money and banks

  currency: dollar,

  money: {
    arrangement: by.money.arrangement.of({ free: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: United States, row "Free floating", column "Other"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.03648, 2026, {
      note: 'From December to December: 3.9%',
    }),
    targetSince: measured(
      calendarYear(2012),
      from.aimFed.at(
        '"The FOMC publishes the Statement for the first time alongside its January 2012 postmeeting statement"',
        2012,
        '2% since January 2012',
      ),
    ),
    aim: measured(
      share({ calm: 1 }),
      from.nyfedFx.at(
        '“may intervene in the FX market when required to counter disorderly market conditions”',
        2026,
        'Both the central bank and the finance ministry may decide it, each with money of its own',
      ),
      method.moneyAim,
    ),
    heldDown: by.money.heldDown.imfInterventions.of({ no: 1 }, 2022, {
      note: 'Its rate was near zero from 2008-12 to 2016-11 and from 2020-03 to 2022-04. It bought 0% and 0% of GDP a year',
    }),
  },

  banks: {
    moneyKeptForTime: by.banks.moneyKeptForTime.of(0.607, 2025, {
      note: 'Of companies’ money 42%, of people’s 68%',
    }),
    capital: by.banks.capital.of(0.0917, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1628, 2020),
    badLoans: by.banks.badLoans.of(0.00960307384, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: measured(
      share(0.225),
      from.allworkJll2025.at(
        'Allwork.Space, 20 October 2025, quoting JLL: national office vacancy 22.5% in Q3 2025',
        2025,
        "A property adviser's market survey, not official statistics; advisers count differently",
      ),
    ),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(5_027_000_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty US',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.3214, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.1187, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 6.8% is imported as it is or bought abroad and 5.0% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(0.0052, 2025, {
      note: 'Exports of fuel 1.2% of GDP, imports 0.7%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0007, 2025, {
      note: 'Exports of ores and metals 0.2% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0013, 2025, {
      note: 'Exports of food 0.6% of GDP, imports 0.8%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00695798, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00627351, 2025),
    sentHome: by.abroad.sentHome.of(0.000303708, 2025),
    sentAway: by.abroad.sentAway.of(0.00346211, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0289, EUR: 0.0129, USD: 0.9582 },
      2023,
      { note: 'Trade in goods. Its own money is the US dollar.' },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.0219, EUR: 0.0302, USD: 0.9479 },
      2023,
      { note: 'Trade in goods. Its own money is the US dollar.' },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0598, fuel: 0.1161, metals: 0.0186 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0554, fuel: 0.0599, metals: 0.0184 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.39,
        bonds: 0.1321,
        derivatives: 0.06189,
        direct: 0.4477,
        loans: 0.2131,
        reserves: 0.04521,
        shares: 0.4903,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 2.099,
        bonds: 0.5213,
        derivatives: 0.06218,
        direct: 0.4691,
        loans: 0.3301,
        shares: 0.7165,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.04928,
        bonds: 0.005663,
        direct: 0.02235,
        loans: 0.009176,
        reserves: 0.0002089,
        shares: 0.01188,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.05009, bonds: 0.01952, direct: 0.01119, loans: 0.01109, shares: 0.008287 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.068068, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=US; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.03637, EUR: 0.04538, USD: 0.9182 },
      2025,
      {
        at: words(
          'IMF IIPCC, USA, L_P, DLNRES_DIC, ',
          { other: '_T less the others', EUR: 'EUR', USD: 'XDC' },
          ' over _T, USD, 2025',
        ),
        note: words(
          'Debt that the state, banks and companies owe abroad. Stakes in companies are not in ',
          { USD: 'it. This is its own money.', rest: 'it.' },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: by.abroad.countryOwesAbroadIn.of(
      { other: 0.0149, EUR: 0.02014, USD: 0.965 },
      2025,
      {
        note: words(
          'Shares and stakes 55%: its own money, in which they are priced; bonds and loans 45%: the IMF by currency, ',
          { USD: '2026-Q2. This is its own money', rest: '2026-Q2' },
        ),
      },
    ),
    agreements: table.abroad.agreements.USA,
  },

  links: {
    sellsTo: table.links.sellsTo.USA,
    holdsStateBondsOf: joined(
      by.links.holdsStateBondsOf.imfHoldings.of({ other: 329_400_000_000 }, 2025, {
        at: 'Sum of 218 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of USA, 218 of them, added up.',
      }),
      by.links.holdsStateBondsOf.imfHoldingsMeasured.of(
        {
          BRA: 36_930_000_000,
          CAN: 93_510_000_000,
          DEU: 34_620_000_000,
          FRA: 41_660_000_000,
          GBR: 54_310_000_000,
          ITA: 30_910_000_000,
          JPN: 94_050_000_000,
          MEX: 40_030_000_000,
        },
        2025,
      ),
    ),
    holdsBondsOf: table.links.holdsBondsOf.USA,
    holdsSharesOf: table.links.holdsSharesOf.USA,
    ownsCompaniesIn: table.links.ownsCompaniesIn.USA,
    profitsControlledFrom: estimatedBy(method.profitOwnerStock),
    banksLendTo: table.links.banksLendTo.USA,
    paysCustomsTo: table.links.paysCustomsTo.USA,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(30_769_700_000_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(30_769_700_000_000, 2025),
    growth: by.economy.growth.of(0.02161381956, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01755, 2031, {
      note: 'Middle of the last three years of the forecast: 1.9, 1.8, 1.8%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01862, 2031, {
      note: 'Middle of the last three years of the forecast: 1.9, 1.9, 1.7%',
    }),
    inflation: by.economy.inflation.of(0.02949525205, 2024),
    inflationExpected: by.economy.inflationExpected.of(0.0237785, 2031, {
      note: 'Yearly projections: 2026 3.6%, 2027 2.8%, 2028 2.1%, 2029 1.9%, 2030 1.9%, 2031 1.9%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.036478 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.028346 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.021131 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.018651 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.019028 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.019164 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6790907288, 2024),
    investment: by.economy.investment.worldBank.of(0.2134983352, 2024),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1362495129, 2024),
    exports: by.economy.exports.worldBank.of(0.1097469648, 2024),
    imports: by.economy.imports.worldBank.of(0.1404132082, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.55807, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.2359, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0479, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0128, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.855, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: table.industries.valueAdded.USA,
    paysEmployees: table.industries.paysEmployees.USA,
    workForThemselves: table.industries.workForThemselves.USA,
    placeStaysEmpty: modelled(
      months({ education: 1.36, health: 1.36, social_care: 1.36 }),
      from.nber16265.at(
        'Table 3, Health & Education: 35.4 working days, 2001 to 2006, over 26 in a month',
        2006,
        'Published for health, care and education together. The figures are from 2001 to 2006. Newer ones exist that we couldn’t read by program.',
      ),
      method.placeEmptyDays,
    ),
    peopleInLarge: table.industries.peopleInLarge.USA,
    placesOfLargeClose: table.industries.placesOfLargeClose.USA,
    peopleInClosingLargePlaces: table.industries.peopleInClosingLargePlaces.USA,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.USA,
    soldToHouseholds: table.industries.soldToHouseholds.USA,
    soldToTheState: table.industries.soldToTheState.USA,
    stateOrItsInsurancePays: measured(
      share({ health: 0.465, social_care: 0.71 }),
      from.cmsHealthAccounts.at(
        words(
          'Table by type of service and source of funds: ',
          {
            health:
              'Hospital; Physician and Clinical; Dental Services; Other Professional Services; Home Health',
            social_care:
              'Nursing Care Facilities and Continuing Care Retirement Communities; Other Health, Residential, and Personal',
          },
          ' Care',
        ),
        2025,
        {
          health:
            'Medicines and devices that people buy in shops are left out. The year before it was 46.71%',
          social_care:
            'People of every age, not only the old: care homes, homes for people with disabilities, schools, and care at home paid by Medicaid. Child care and social work are not in these accounts, and families pay most of child care themselves. Without the smaller programmes of the state it is 63.00%. The year before it was 70.80%',
        },
      ),
      method.statePaysWithInsurance,
    ),
    childCareJobs: estimatedBy(method.childCare),
    childCareAlone: estimatedBy(method.childCare),
    childCareSales: estimatedBy(method.childCare),
    childCareByState: estimatedBy(method.childCare),
    soldAsInvestment: table.industries.soldAsInvestment.USA,
    soldAbroad: table.industries.soldAbroad.USA,
    groups: estimatedBy(method.groupBySector),
    buildsFor: measured(
      share({ business: 0.349, homes_new: 0.24, homes_renovation: 0.171, state: 0.239 }),
      from.censusC30.at(
        words(
          'Census C30, value of construction put in place, not seasonally adjusted, sum of the twelve months of 2025: ',
          {
            business: 'private nonresidential,',
            homes_new: 'private new single family + new multifamily,',
            homes_renovation:
              'private residential less new single family and new multifamily (improvements),',
            state: 'total public construction,',
          },
          ' over all private and public construction',
        ),
        2025,
        'Census C30 leaves out maintenance and small repairs, and counts improvements with homes',
      ),
      method.constructionShare,
    ),
    capital: withRest(table.industries.capital.USA, estimatedBy(method.capitalFill)),
    householdsBuy: table.industries.householdsBuy.USA,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.USA,
  },

  companies: {
    debt: by.companies.debt.of(0.7377, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loansFromMonetaryInstitutions: measured(
      share(0.09257338682928302),
      from.usFedCreditors.at(
        'Financial Accounts, S11.1.s, 2024:Q4, lines 35, 34 and 30, millions of dollars. Depository loans 1290265 over loans 5907511 plus securities 8030242.',
        2024,
        'Only depository loans outside mortgages and other separately classified instruments. This is a lower bound for banks. The remaining lenders include any based abroad.',
      ),
      method.companyCreditorShare,
    ),
    bankLoansWithMovingRate: estimatedBy(method.companyLoansFollow),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.2034, 2021),
    loanRate: estimatedBy(method.loanRateOwnGap),
    cash: by.companies.cash.oecdFinBs.of(0.1775, 2025),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.042, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0186 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4419 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0342, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.2451, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=US; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.10, C26 0.49, C28 0.35)',
    }),
    marketValue: by.companies.marketValue.of(2.24045, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(22.61, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 4770 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0446, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: by.companies.capital.oecdFixedAssets.of(1.988, 2023),
    borrowed: by.companies.borrowed.of(0.19, 2025, {
      at: 'DSD_NASEC20@DF_T720R_A, USA, S11, liabilities F3, F4 and F5, 2025',
      note: note.companyCapitalBorrowed3,
    }),
    profitTax: by.companies.profitTax.of(0.25528, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.03663, 2025),
    debtService: by.companies.debtService.of(0.386, 2026),
    lossesEnd: measured(
      share({ no: 1 }),
      from.companyLossesUsa.at(
        '"shall be a net operating loss carryover to each taxable year following the taxable year of the loss"',
        2026,
        'For losses since 2018',
      ),
    ),
    lossesCount: measured(
      share(0.8),
      from.companyLossesUsa.at('"80 percent of the excess"', 2026, 'For losses since 2018'),
    ),
    employersClose: table.companies.employersClose.USA,
    employersCloseBySize: measured(
      share({
        '1_4': 0.09702,
        '5_9': 0.04747,
        '10_plus': 0.03654,
        '500_plus': 0.005843,
        all: 0.07401,
        under_500: 0.07426,
      }),
      from.censusBds.at(
        words(
          'bds2023_ifz, bds2023_ifzc, firmdeath_firms, ',
          {
            '1_4': '1 4,',
            '5_9': '5 9,',
            '10_plus': '10 plus,',
            '500_plus': '500 plus,',
            all: 'all,',
            under_500: 'under 500,',
          },
          ' 2017, 2018, 2019, 2022, 2023',
        ),
        2023,
        'Companies with employees. Closing is the end of all its places. Sold or merged is not closed. By size at the start of the year. Mean of the years to March 2017, 2018, 2019, 2022, 2023',
      ),
      method.closingBySize,
    ),
    staffInClosingBySize: measured(
      share({
        '1_4': 0.0758,
        '5_9': 0.04576,
        '10_plus': 0.013,
        '500_plus': 0.002103,
        all: 0.01826,
        under_500: 0.03557,
      }),
      from.censusBds.at(
        words(
          'bds2023_ifz, bds2023_ifzc, firmdeath_emp, ',
          {
            '1_4': '1 4,',
            '5_9': '5 9,',
            '10_plus': '10 plus,',
            '500_plus': '500 plus,',
            all: 'all,',
            under_500: 'under 500,',
          },
          ' 2017, 2018, 2019, 2022, 2023',
        ),
        2023,
        'The staff of the companies that close, over the staff of all in this class. A class with much larger and much smaller companies closes more of the smaller ones, so this is below the share of companies. By size at the start of the year. Mean of the years to March 2017, 2018, 2019, 2022, 2023',
      ),
      method.closingBySize,
    ),
    employersOpen: table.companies.employersOpen.USA,
    employersLeftAfter1: table.companies.employersLeftAfter1.USA,
    employersLeftAfter3: table.companies.employersLeftAfter3.USA,
    employersLeftAfter5: table.companies.employersLeftAfter5.USA,
    placesClose: table.companies.placesClose.USA,
    placesOpen: table.companies.placesOpen.USA,
    closedForLackOfSales: withRest(
      measured(
        share({
          mining: 0.281,
          construction: 0.183,
          wholesale: 0.234,
          retail: 0.28,
          info_comms: 0.311,
          real_estate: 0.15,
          admin_support: 0.243,
          education: 0.241,
          arts_sport: 0.264,
          personal_household: 0.236,
        }),
        from.censusAbs2017.at(
          words('AB1700CSCB01, CEASEOPS LM / (LS - LI), FIRMPDEMP, NAICS ', {
            mining: '21',
            construction: '23',
            wholesale: '42',
            info_comms: '51',
            real_estate: '53',
            admin_support: '56',
            education: '61',
            arts_sport: '71',
            personal_household: '81',
            retail: '44-45',
          }),
          2017,
          words(
            'Answer "inadequate cash flow or sales". Several answers were allowed. Relative standard error of the count ',
            {
              mining: '16.1%',
              wholesale: '3.2%',
              info_comms: '8.9%',
              real_estate: '7.2%',
              admin_support: '5.7%',
              education: '15.7%',
              arts_sport: '10.4%',
              personal_household: '7.8%',
              rest: '4.6%',
            },
          ),
        ),
        method.closingReasons,
      ),
      estimatedBy(method.closingReasons),
    ),
    closedOwnerRetired: withRest(
      measured(
        share({
          mining: 0.141,
          construction: 0.345,
          wholesale: 0.265,
          retail: 0.221,
          info_comms: 0.137,
          real_estate: 0.216,
          admin_support: 0.222,
          education: 0.186,
          arts_sport: 0.141,
          personal_household: 0.213,
        }),
        from.censusAbs2017.at(
          words('AB1700CSCB01, CEASEOPS LJ / (LS - LI), FIRMPDEMP, NAICS ', {
            mining: '21',
            construction: '23',
            wholesale: '42',
            info_comms: '51',
            real_estate: '53',
            admin_support: '56',
            education: '61',
            arts_sport: '71',
            personal_household: '81',
            retail: '44-45',
          }),
          2017,
          words(
            'Answer "owner retired". Several answers were allowed. Relative standard error of the count ',
            {
              mining: '23.4%',
              construction: '3.2%',
              wholesale: '7.5%',
              retail: '4.4%',
              info_comms: '13.5%',
              real_estate: '6.7%',
              admin_support: '7.2%',
              education: '16.7%',
              arts_sport: '12.2%',
              personal_household: '6.4%',
            },
          ),
        ),
        method.closingReasons,
      ),
      estimatedBy(method.closingReasons),
    ),
    closedSold: withRest(
      measured(
        share({
          mining: 0.282,
          construction: 0.0967,
          wholesale: 0.254,
          retail: 0.344,
          info_comms: 0.315,
          real_estate: 0.295,
          admin_support: 0.24,
          education: 0.277,
          arts_sport: 0.338,
          personal_household: 0.304,
        }),
        from.censusAbs2017.at(
          words('AB1700CSCB01, CEASEOPS LQ / (LS - LI), FIRMPDEMP, NAICS ', {
            mining: '21',
            construction: '23',
            wholesale: '42',
            info_comms: '51',
            real_estate: '53',
            admin_support: '56',
            education: '61',
            arts_sport: '71',
            personal_household: '81',
            retail: '44-45',
          }),
          2017,
          words(
            'Answer "owner sold the business". Several answers were allowed. Relative standard error of the count ',
            {
              mining: '18%',
              construction: '8.2%',
              retail: '3.3%',
              info_comms: '10.3%',
              admin_support: '7.2%',
              education: '8%',
              arts_sport: '6.9%',
              personal_household: '6.7%',
              rest: '6.5%',
            },
          ),
        ),
        method.closingReasons,
      ),
      estimatedBy(method.closingReasons),
    ),
    closedOtherReason: withRest(
      measured(
        share({
          mining: 0.307,
          construction: 0.218,
          wholesale: 0.205,
          retail: 0.173,
          info_comms: 0.191,
          real_estate: 0.205,
          admin_support: 0.238,
          education: 0.284,
          arts_sport: 0.223,
          personal_household: 0.199,
        }),
        from.censusAbs2017.at(
          words('AB1700CSCB01, CEASEOPS LR / (LS - LI), FIRMPDEMP, NAICS ', {
            mining: '21',
            construction: '23',
            wholesale: '42',
            info_comms: '51',
            real_estate: '53',
            admin_support: '56',
            education: '61',
            arts_sport: '71',
            personal_household: '81',
            retail: '44-45',
          }),
          2017,
          words(
            'Answer "another reason". Several answers were allowed. Relative standard error of the count ',
            {
              mining: '11.6%',
              construction: '4.4%',
              wholesale: '5.8%',
              retail: '3.3%',
              info_comms: '9.4%',
              real_estate: '6.9%',
              admin_support: '6.3%',
              education: '9.1%',
              arts_sport: '9.5%',
              personal_household: '8.1%',
            },
          ),
        ),
        method.closingReasons,
      ),
      estimatedBy(method.closingReasons),
    ),
    closingsForMoney: estimatedBy(method.closingsForMoney),
    cashUnderMonth: withRest(table.companies.cashUnderMonth.USA, estimatedBy(method.cashShares)),
    cashOverQuarter: withRest(table.companies.cashOverQuarter.USA, estimatedBy(method.cashShares)),
    cashMonths: estimatedBy(method.cashMonths),
    ownBusinessSmall: table.companies.ownBusinessSmall.USA,
    ownBusinessTakings: estimatedBy(method.ownBusinessTakings),
    ownBusinessStartMoney: estimatedBy(method.startMoney),
    employerStartMoney: estimatedBy(method.startMoney),
    peoplePerPlace: table.companies.peoplePerPlace.USA,
    jobsInSmallPlaces: table.companies.jobsInSmallPlaces.USA,
    withoutProfit: table.companies.withoutProfit.USA,
    costGoods: table.companies.costGoods.USA,
    costPay: table.companies.costPay.USA,
    costRent: table.companies.costRent.USA,
    costInterest: table.companies.costInterest.USA,
    costWear: table.companies.costWear.USA,
    profitLeft: table.companies.profitLeft.USA,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ alone: 0.275, employees: 0.7161, helping: 0.008955 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:453, ECO_AGGREGATE_AGR, 2025',
      note: note.farmWorkersByStatus2,
    }),
    familiesMake: measured(
      share(0.842),
      from.usdaFarms2026.at(
        "America's Farms and Ranches at a Glance: 2026 Edition, table of farms, acres and value of production by farm type, 2025",
        2025,
        'All but the nonfamily farms. A family farm is one where the main farmer and relatives own most of the business, however large it is',
      ),
      method.farmFamily,
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0174,
        d2: 0.0334,
        d3: 0.0444,
        d4: 0.0559,
        d5: 0.0684,
        d6: 0.083,
        d7: 0.1011,
        d8: 0.1254,
        d9: 0.1635,
        d10: 0.3075,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey CPS-ASEC-LIS 2024, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.4176, 2024, {
      at: 'PIP pip endpoint, survey CPS-ASEC-LIS 2024, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.75149 }, 2022),
      estimatedBy(method.wealthDeciles),
    ),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    ownTheirHome: measured(
      share(0.657),
      from.censusHvs2025q4.at(
        'Press release, p. 1: homeownership rate 65.7% in the fourth quarter of 2025',
        2025,
        'Share of occupied homes lived in by their owner (Current Population Survey / Housing Vacancy Survey).',
      ),
    ).within(
      { low: 0.652, high: 0.662, covers: 0.9 },
      from.censusHvs2025q4.at(
        'Table 4, fourth quarter 2025: margin of error 0.5 points, for a 90% interval',
        2025,
      ),
    ),
    mortgages: by.households.mortgages.of(0.46203, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.69354 of GDP, times the share of home loans',
      note: 'Loans for homes are 66.6% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    otherDebt: by.households.otherDebt.of(0.23151, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.69354 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 66.6% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    }),
    loansWithMovingRate: estimatedBy(method.runningLoansUsa),
    homeLoansWithMovingRate: measured(
      share(0.038),
      from.fhfaNmdbRunning.at(
        'nmdb-outstanding, National, All Mortgages, VALUE2, 2026Q3: PCT_TERM_ARM_5PL',
        2026,
        'Loans with a rate that can move, made more than four years ago. Another 4.2% was made later and may still have the fixed rate of its first years. Second loans on a home are left out',
      ),
      method.runningLoansUsa,
    ),
    homeLoansSetAnew: estimatedBy(method.runningLoansUsa),
    shortOfMoney: measured(
      share(0.437),
      from.fedScf2025.at(
        'SCFP2025.csv, weight WGT, LIQ + CDS + SAVBND + STOCKS + BOND + NMMF below INCOME / 12',
        2025,
        'Counted by us over the 21,800 rows of the survey. Pension savings are left out',
      ),
      method.shortOfMoney,
    ),
    shortOfMoneyOweHomeLoans: measured(
      share(0.284),
      from.fedScf2025.at(
        'SCFP2025.csv, weight WGT, LIQ + CDS + SAVBND + STOCKS + BOND + NMMF below INCOME / 12',
        2025,
        'Counted by us. They are 44% of households',
      ),
      method.shortOfMoney,
    ),
    shortOfMoneyOweOtherLoans: measured(
      share(0.415),
      from.fedScf2025.at(
        'SCFP2025.csv, weight WGT, LIQ + CDS + SAVBND + STOCKS + BOND + NMMF below INCOME / 12',
        2025,
        'Counted by us. They are 44% of households',
      ),
      method.shortOfMoney,
    ),
    shortOfMoneyIncome: measured(
      share(0.236),
      from.fedScf2025.at(
        'SCFP2025.csv, weight WGT, LIQ + CDS + SAVBND + STOCKS + BOND + NMMF below INCOME / 12',
        2025,
        'Counted by us. They are 44% of households',
      ),
      method.shortOfMoney,
    ),
    shortOfMoneySpending: measured(
      share(0.318),
      from.fedScf2025.at(
        'SCFP2025.csv, weight WGT, LIQ + CDS + SAVBND + STOCKS + BOND + NMMF below INCOME / 12; TOTSPENDNH + 12 x (RENT + MORTPAY)',
        2025,
        'Counted by us, with rent and what is paid on home loans. Without homes it is 29%',
      ),
      method.shortOfMoney,
    ),
    shortOfMoneyOwns: measured(
      share(0.0988),
      from.fedScf2025.at(
        'SCFP2025.csv, weight WGT, LIQ + CDS + SAVBND + STOCKS + BOND + NMMF below INCOME / 12; owned: these and RETQLIQ + CASHLI + OTHMA + HOUSES + ORESRE + NNRESRE + BUS',
        2025,
        'Counted by us, before debts, without cars and furniture. They are 44% of households',
      ),
      method.shortOfMoney,
    ),
    becomesShortOfMoney: measured(
      share(0.131),
      from.fedScfPanel2009.at(
        'SCFP2009panel.xlsx, weight WGT09, LIQ + CDS + SAVBND + STOCKS + BOND + NMMF below INCOME / 12, in 2007 and in 2009',
        2009,
        '22.8% in two years, worked out for one. Between 12% and 23%. These were years of crisis, so rather high for calm ones',
      ),
      method.becomesShort,
    ),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: measured(
      share({
        d1: 0.574,
        d2: 0.574,
        d3: 0.555,
        d4: 0.555,
        d5: 0.56,
        d6: 0.56,
        d7: 0.522,
        d8: 0.522,
        d9: 0.476,
        d10: 0.476,
      }),
      from.blsCeSeries.at(
        words('BLS CE LABSTAT series ', {
          'd3 d4':
            'CXU190400LB0103M (fast food, carry out, delivery, cafeterias) and CXU190500LB0103M (full-service restaurants), fifth 2 of income before taxes; fast food / (fast food + full service), mean of 2022 (0.554) and 2023 (0.556)',
          'd5 d6':
            'CXU190400LB0104M (fast food, carry out, delivery, cafeterias) and CXU190500LB0104M (full-service restaurants), fifth 3 of income before taxes; fast food / (fast food + full service), mean of 2022 (0.534) and 2023 (0.586)',
          'd7 d8':
            'CXU190400LB0105M (fast food, carry out, delivery, cafeterias) and CXU190500LB0105M (full-service restaurants), fifth 4 of income before taxes; fast food / (fast food + full service), mean of 2022 (0.513) and 2023 (0.532)',
          'd9 d10':
            'CXU190400LB0106M (fast food, carry out, delivery, cafeterias) and CXU190500LB0106M (full-service restaurants), fifth 5 of income before taxes; fast food / (fast food + full service), mean of 2022 (0.454) and 2023 (0.498)',
          rest: 'CXU190400LB0102M (fast food, carry out, delivery, cafeterias) and CXU190500LB0102M (full-service restaurants), fifth 1 of income before taxes; fast food / (fast food + full service), mean of 2022 (0.543) and 2023 (0.605)',
        }),
        2023,
        'Both tenths of a fifth take the value of the fifth',
      ),
      method.eatingOutCheap,
    ),
    debtService: by.households.debtService.of(0.081, 2026),
    owns: measured(
      ofGdp(5.899),
      from.fedDfa.at(
        'DFA dfa-networth-levels-detail.csv, 2025:Q4, the six kinds of wealth_by_asset, over World Bank NY.GDP.MKTP.CN, 2025',
        2025,
        'Before debts. With the promises of pensions',
      ),
      method.householdWealth,
    ),
    holds: measured(
      share({
        bonds: 0.027774,
        business_unlisted: 0.086037,
        deposits: 0.09932,
        equity_listed: 0.33487,
        housing: 0.25604,
        pensions: 0.19596,
      }),
      from.fedDfa.at(
        words('DFA dfa-networth-levels-detail.csv, 2026:Q3, sum of all wealth groups: ', {
          bonds: 'Debt securities',
          business_unlisted: 'Miscellaneous other equity',
          deposits: 'Deposits + Money market fund shares',
          equity_listed: 'Corporate equities and mutual fund shares',
          housing: 'Real estate',
          pensions:
            'Life insurance reserves + Annuities + DC pension entitlements + DB pension entitlements',
        }),
        2026,
        {
          business_unlisted:
            'Equity in businesses that are not corporations (the Financial Accounts item for noncorporate business)',
          equity_listed: 'Mutual fund shares are counted here although some funds hold bonds',
          pensions:
            'Includes the promises of defined-benefit pensions, which the household survey does not count',
          rest: '',
        },
      ),
      method.wealthByAsset,
    ),
    ownShares: measured(
      share({
        d1: 0.089671,
        d2: 0.22387,
        d3: 0.27686,
        d4: 0.45329,
        d5: 0.52211,
        d6: 0.64348,
        d7: 0.77599,
        d8: 0.80741,
        d9: 0.85869,
        d10: 0.9671,
      }),
      from.fedScf2025.at(
        words(
          'SCFP2025.csv: HEQUITY = 1, weighted by WGT, tenth ',
          {
            d1: '1',
            d2: '2',
            d3: '3',
            d4: '4',
            d5: '5',
            d6: '6',
            d7: '7',
            d8: '8',
            d9: '9',
            d10: '10',
          },
          ' of usual income NORMINC',
        ),
        2025,
        words(
          'Shares held directly, in funds, or in retirement and managed accounts. Families of every age. Roughly ',
          {
            d1: '6% to 13%,',
            d2: '18% to 27%,',
            d3: '24% to 32%,',
            d4: '40% to 52%,',
            d5: '47% to 56%,',
            d6: '59% to 70%,',
            d7: '74% to 82%,',
            d8: '77% to 84%,',
            d9: '82% to 89%,',
            d10: '96% to 98%,',
          },
          ' by drawing the families of the survey anew',
        ),
      ),
      method.equityShareByBand,
    ),
    rent: by.households.rent.oecdRentsPaid.of(0.0371, 2025, {
      at: 'Actual rentals for housing (CP041, COICOP 1999), over final consumption of households and those that serve them (P3, S1M), current prices, 2025',
    }),
    rentByIncome: measured(
      share({ q1: 0.1701, q2: 0.1295, q3: 0.1067, q4: 0.0697, q5: 0.036 }),
      from.blsApiCe.at(
        words(
          'BLS CE 2023 annual means, series ',
          {
            q1: 'CXU<item>LB0102M (fifth 1',
            q2: 'CXU<item>LB0103M (fifth 2',
            q3: 'CXU<item>LB0104M (fifth 3',
            q4: 'CXU<item>LB0105M (fifth 4',
            q5: 'CXU<item>LB0106M (fifth 5',
          },
          ' of income before taxes): rented dwellings, over average annual expenditures less personal insurance, pensions and cash contributions',
        ),
        2023,
      ),
      method.actualRentShare,
    ),
    homes: table.households.homes.USA,
    tenantsMove: measured(
      share(0.1617),
      from.usCensusMobility.at(
        'Table A-4, 2023, in renter-occupied units: total movers 16337 of 101024 thousand',
        2023,
        'People living in rented homes, at market or reduced rents, who lived somewhere else a year before.',
      ),
    ),
    runningRents: estimatedBy(method.rentRunningRule),
    rentContract: by.households.rentContract.of(12, 2023),
    povertyLine: by.households.povertyLine.of(16_460, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 37.917 international dollars of 2021 a day',
      note: '37.92 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2016, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.13,
        couple_children: 0.4378,
        couple: 0.2082,
        parent_alone: 0.06491,
        wider: 0.1591,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:453, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2025',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8513,
          couple_children: 0.9316,
          couple: 0.8935,
          parent_alone: 0.86,
          wider: 0.7991,
        },
        women: {
          alone: 0.8217,
          couple_children: 0.727,
          couple: 0.8133,
          parent_alone: 0.7757,
          wider: 0.704,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:453, ',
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
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.9469, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      { other: 0.01627, own_mortgage: 0.3932, own_outright: 0.2598, rent_market: 0.3307 },
      2023,
      {
        note: {
          rent_market:
            'Share of households. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
          rest: 'Share of households.',
        },
      },
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "There are rent control and/or rent stabilisation regulations in a few major cities."',
    }),
    land: by.homes.land.of(0.4448, 2025),
    rentYield: by.homes.rentYield.of(0.0512, 2025),
    tax: measured(
      share(0.005758),
      from.beaHousingSector.at(
        'Table 7.4.5, line 15, taxes on production and imports of the housing sector, 2025',
        2025,
        'All taxes on housing, nearly all of them property tax. Land is all land of households, so a little farmland and garden is in it.',
      ),
      method.homeWorth,
    ),
    upkeep: measured(
      share(0.006186),
      from.beaHousingSector.at(
        'Table 7.4.5, line 6, intermediate goods and services consumed by the housing sector, 2025',
        2025,
        'Wider than repairs: insurance and fees that owners pay are in it. Land is all land of households, so a little farmland and garden is in it.',
      ),
      method.homeWorth,
    ),
    taxOfGdp: measured(
      ofGdp(0.01212),
      from.beaHousingSector.at(
        'Table 7.4.5, line 15, taxes on production and imports of the housing sector, over GDP (table 1.1.5, line 1), 2025',
        2025,
        'All taxes on housing, nearly all of them property tax.',
      ),
    ),
    sold: estimatedBy(method.homeLendingMedian),
    loanYears: measured(
      years(28.5),
      from.fhfaNmdb.at(
        'New residential mortgage statistics, national, annual, All Mortgages (Home Purchase), 2025, AVE_TERM',
        2025,
      ),
    ),
    loanToPrice: measured(
      share(0.81),
      from.fhfaNmdb.at(
        'New residential mortgage statistics, national, annual, All Mortgages (Home Purchase), 2025, AVE_LTV',
        2025,
        'First loan only.',
      ),
    ),
  },

  baskets: {
    spending: table.baskets.spending.USA,
    byIndustry: table.baskets.byIndustry.USA,
    incomeFrom: table.baskets.incomeFrom.USA,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(5.763, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

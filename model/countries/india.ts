import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { calendarYear, joined, measured, months, ofGdp, share, words, years } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { rupee } from '../money/rupee';

export const india = countryModel({
  name: 'India',
  code: 'IND',
  region: 'Asia and the Pacific',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(1_463_865_525, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2419526678, '15_64': 0.6842816176, '65_plus': 0.0737657146 },
      2025,
    ),
    births: by.population.births.of(0.015981, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.071, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.023, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0236, 2024),
    yearsOfLife: by.population.yearsOfLife.of(72.235, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(39.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37, 2026, {
      note: 'At the age of 39.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(12.56, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.037, christian: 0.023, hindu: 0.798, muslim: 0.142 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, south-asia/in, People and Society: Religions',
        note: 'The Factbook lists: Hindu 79.8%, Muslim 14.2%, Christian 2.3%, Sikh 1.7%, other and unspecified 2% (2011 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.IND,
    netMigration: by.population.netMigration.of(-0.00042, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(624_537_432, 2025),
    employed: by.work.employed.of(596_395_776, 2025),
    unemployed: by.work.unemployed.of(0.04506, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.56281, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.743283, 2025),
    informal: by.work.informal.of(0.87197, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:14121',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.79074, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:14121',
    }),
    averagePay: by.work.averagePay.of(3059.256, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:14121 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.493, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.6751, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:14121',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00582,
        d2: 0.01211,
        d3: 0.01815,
        d4: 0.02517,
        d5: 0.03396,
        d6: 0.04606,
        d7: 0.06636,
        d8: 0.1079,
        d9: 0.1853,
        d10: 0.4992,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.0017 }, 2020),
        by.jobs.workers.of({ primary_teach: 0.010796 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 5,021,474 primary teachers in 2024 and 1,417,492 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.IND, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    trainingByLaw: joined(
      measured(
        years({ doctors: 5.5 }),
        from.indMedicineFaq.at(
          'Question 6: four and a half years, then one year of internship',
          2026,
        ),
        method.trainingByLaw,
      ),
      measured(
        years({ nurses: 3 }),
        from.indNursingFaq.at(
          'PDF page 3: the diploma takes three years since 2015',
          2026,
          'General nursing and midwifery, the shorter way in. A degree takes longer',
        ),
        method.trainingByLaw,
      ),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 16_736_989,
        '2': 34_883_967,
        '3': 15_828_326,
        '4': 13_828_938,
        '5': 79_007_465,
        '7': 68_412_893,
        '8': 36_155_122,
        '96': 331_542_075,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.222,
        '2': 0.3062,
        '3': 0.3885,
        '4': 0.3655,
        '5': 0.7478,
        '6': 0.5896,
        '7': 0.7326,
        '8': 0.7252,
        '9': 0.7446,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, IND, BA:14121, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: estimatedBy(method.stateStaffEnds, method.stateHealthStudy),
    byIsic: table.jobs.byIsic.IND,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: estimatedBy(method.fillMedian),
    benefitMonths: estimatedBy(method.fillMedian),
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2022),
    severanceMonthsPerYear: measured(
      months(0.5),
      from.indIrCode2020.at(
        "Industrial Relations Code 2020, s. 70 (b): fifteen days' average pay for every completed year of continuous service or any part of it over six months",
        2025,
        'Fifteen days counted as half a month. Since 21 November 2025 a retrenched worker also gets 15 days of last pay once, through the worker re-skilling fund (s. 83).',
      ),
      method.daysToMonths,
    ),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    severanceAfterYears: measured(
      years(1),
      from.indIrCode2020.at(
        'Industrial Relations Code 2020, s. 70: continuous service of not less than one year under an employer',
        2025,
      ),
    ),
    noChoiceAfterMonth: estimatedBy(method.noChoiceAfterFindex),
    noChoiceAfterThreeMonths: estimatedBy(method.noChoiceAfterFindex),
    nobodyElseEarns: estimatedBy(method.nobodyElseEarnsIlo),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, India Mumbai, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.33 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.495, y5: 2.473, y10: 4.945 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, India Mumbai, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.14',
          y5: '5 years of tenure: 10.71',
          y10: '10 years of tenure: 21.43',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.3285, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:14121, 2025: 16051.208 with an end date, 32805.934 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.shortTime),
    shortTimePay: measured(
      share(0.5),
      from.lawInd.at(
        '"compensation which shall be equal to fifty per cent. of the total of the basic wages and dearness allowance"',
        2026,
      ),
    ),
    shortTimeCompanyPays: measured(
      share(0.5),
      from.lawInd.at(
        '"he shall be paid by the employer for all days during which he is so laid-off"',
        2026,
        'The state pays nothing',
      ),
    ),
    shortTimeContributions: measured(
      share(0),
      from.lawInd.at(
        '"he shall be paid by the employer for all days during which he is so laid-off"',
        2026,
        note.shortTimeCompanyContributions,
      ),
    ),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(58, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 58, women 58',
    }),
    pension: by.leavingWork.pension.of(0.392, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.459, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.183, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.180868, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 18.11% of GDP; over IMF WoRLD revenue G1 2024 (20.90% of GDP): 86.7% of the state income; times the state income of the WEO, 20.87% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.28234493, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0130319667, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.07366069, 2025),
    debt: by.state.debt.imfOutlook.of(0.84260729, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.060874, 2025, {
      note: "Interest bill 5.1% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.77% in 2022)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(12.3, 2026),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0652637, 2025),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersHome),
    invests: by.state.invests.wbInvestmentByOwner.of(0.04158, 2023),
    budgetRule: measured(
      share({ number: 1 }),
      from.indFrbm2026.at(
        'Introduction: "limit the General Government Debt to 60 per cent of GDP and the Central Government Debt to 40 per cent of GDP, by 31st March, 2025"',
        2026,
        note.budgetRuleState7,
      ),
      method.budgetRules,
    ),
    ruleLimits: measured(
      ofGdp({ national: { debt: 0.6, deficit: 0.03 } }),
      from.indFrbm2026.at(
        words('Introduction: "limit the ', {
          'national.debt':
            'General Government Debt to 60 per cent of GDP and the Central Government Debt to 40 per cent of GDP, by 31st March, 2025"',
          'national.deficit':
            'Fiscal Deficit upto three per cent of Gross Domestic Product by 31st March, 2021"',
        }),
        2026,
        {
          'national.debt':
            'The centre and the states together; 40% for the centre alone. The date has passed. The government now aims at 50% for the centre by 2030-31, give or take a point',
          'national.deficit':
            'The centre alone. It was missed: the same paper plans 4.3% for 2026-27',
        },
      ),
      method.budgetRules,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0015247,
        consumption: 0.0964526,
        income: 0.0379558,
        profit: 0.0295916,
        property: 0.00824753,
        social: 0,
        trade: 0.00709594,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 18.11% of GDP; this kind is ',
          {
            other: '0.8%',
            consumption: '53.3%',
            income: '21.0%',
            profit: '16.4%',
            property: '4.6%',
            social: '0.0%',
            trade: '3.9%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: rupee,

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: India, row "Crawl-like arrangement", column "Inflation-targeting framework"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026),
    inflationThisYear: by.money.inflationThisYear.of(0.04969, 2026, {
      note: 'From December to December: 5.7%',
    }),
    targetSince: measured(
      calendarYear(2015),
      from.aimRbi.at(
        '"With the signing of the MPFA between the Government of India and the Reserve Bank on February 20, 2015, flexible inflation targeting (FIT) has been formally adopted in India"',
        2015,
        'In the law since 2016',
      ),
    ),
    aim: by.money.aim.bisPaper73.of({ calm: 1 }, 2013, {
      at: '“intervenes occasionally, only for maintaining orderly conditions in the market by curbing excessive volatility”',
      note: 'Written in 2013 for the Bank for International Settlements, page 170. The bank may see it in another way today',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.0852, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1559, 2020),
    badLoans: by.banks.badLoans.of(0.02062835695, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(182_600_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty IN',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.03905, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.154, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 7.1% is imported as it is or bought abroad and 8.3% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(-0.0392, 2025, {
      note: 'Exports of fuel 1.5% of GDP, imports 5.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0105, 2025, {
      note: 'Exports of ores and metals 0.4% of GDP, imports 1.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0039, 2025, {
      note: 'Exports of food 1.4% of GDP, imports 1.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00810643, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00908888, 2025),
    sentHome: by.abroad.sentHome.of(0.0385554, 2025),
    sentAway: by.abroad.sentAway.of(0.00309101, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0552, EUR: 0.0771, USD: 0.8677 },
      2014,
      {
        note: 'Trade in goods. The newest figure there is, and old. The share of its own money is not reported and sits inside other.',
      },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.0347, EUR: 0.0716, USD: 0.8937 },
      2014,
      {
        note: 'Trade in goods. The newest figure there is, and old. The share of its own money is not reported and sits inside other.',
      },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0609, fuel: 0.0919, metals: 0.0203 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0384, fuel: 0.2417, metals: 0.0536 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.3057,
        bonds: 0.001639,
        direct: 0.07648,
        loans: 0.04915,
        reserves: 0.1759,
        shares: 0.002588,
      },
      2025,
      {
        at: words(
          'IMF IIP, IND, A_P, ',
          {
            all: 'IIP,',
            bonds: 'P_F3_MV,',
            direct: 'D,',
            loans: 'O,',
            reserves: 'R,',
            shares: 'P_F5_MV,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.374, bonds: 0.03218, direct: 0.1434, loans: 0.1651, shares: 0.03329 },
      2025,
      {
        at: words(
          'IMF IIP, IND, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.00919, bonds: 0.0001039, direct: 0.003017, loans: 0.00103, reserves: 0.005039 },
      2025,
      {
        at: words(
          'IMF BOP, IND, CD_T, ',
          {
            all: '_T_F_D4P,',
            bonds: 'P_F3_D41,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            reserves: 'R_F_D4P,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.02473, bonds: 0.0009699, direct: 0.01519, loans: 0.006974, shares: 0.001596 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.05094, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=IN; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1577, EUR: 0.0465, USD: 0.7958 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 15% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.nzTradeAgreements.of({ india_new_zealand: 2026 }, 2026, {
        at: 'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/new-zealand-india-free-trade-agreement, "entered into force on 20 October 2026"',
        note: 'India - New Zealand: free trade in goods.',
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_india: 2026 }, 2026, {
        note: 'United Kingdom - India: free trade in goods.',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.IND,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 182_900_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, India, 2025-12: 182885 million dollars',
    }),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 2_196_000_000 }, 2025),
      by.links.holdsBondsOf.imfHoldingsMeasured.of({ USA: 9_317_000_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), IND on USA, debt securities, all issuers, end of 2025',
      }),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 4_938_000_000 }, 2025),
      by.links.holdsSharesOf.imfHoldingsMeasured.of({ USA: 7_775_000_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), IND on USA, equity and investment fund shares, all issuers, end of 2025',
      }),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 31_500_000_000 }, 2025, {
        note: 'All pairs come to 185.9 billion dollars, and the total of direct investment abroad in the record by kind to 299 billion dollars (2025), a difference of -113.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          ARE: 30_150_000_000,
          CHE: 6_180_000_000,
          GBR: 23_080_000_000,
          MUS: 14_770_000_000,
          NLD: 15_190_000_000,
          SGP: 39_240_000_000,
          USA: 25_780_000_000,
        },
        2025,
        {
          at: 'IMF DIP, IND, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: words('', {
            'ARE GBR USA': '',
            rest: 'Many companies there only pass the money on to other countries.',
          }),
        },
      ),
    ),
    banksLendTo: by.links.banksLendTo.bisLbs.of({ other: 73_770_000_000 }, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting IN, all countries (5J)',
      note: 'This country publishes only the total, not the borrowers. All pairs come to 73.8 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 192.1 billion dollars in the record by kind (2025).',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(3_908_963_179_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(17_310_574_710_000, 2025),
    growth: by.economy.growth.of(0.07818824372, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.06821, 2031, {
      note: 'Middle of the last three years of the forecast: 6.9, 6.8, 6.8%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03999, 2031, {
      note: 'Middle of the last three years of the forecast: 4.0, 4.0, 4.0%',
    }),
    inflation: by.economy.inflation.of(0.02398849542, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0421604, 2031, {
      note: 'Yearly projections: 2026 5.0%, 2027 4.4%, 2028 3.9%, 2029 4.0%, 2030 4.0%, 2031 4.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.049688 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.044133 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.039181 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.04 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.04 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.04 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5680308404, 2025),
    investment: by.economy.investment.worldBank.of(0.3165475727, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1088269145, 2025),
    exports: by.economy.exports.worldBank.of(0.2220619157, 2025),
    imports: by.economy.imports.worldBank.of(0.24460937, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.61825, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.8305, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0566, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0316, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.672, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      measured(
        ofGdp({
          agri: 0.17373,
          mining: 0.018618,
          utilities: 0.022637,
          construction: 0.077791,
          info_comms: 0.065492,
          real_estate: 0.061619,
          admin_support: 0.00068567,
          public_admin: 0.055763,
          education: 0.044522,
          arts_sport: 0.0059979,
          personal_household: 0.0097588,
        }),
        from.oecdSupplyUse.at(
          'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C D E F G H I J K L68B L68A M N O P Q R S, over GDP from DF_TABLE1_OUTPUT',
          2021,
          {
            real_estate:
              'Includes imputed rent: the rent owners are taken to pay themselves for their own homes is counted as output of real estate (see CSO Ireland, National Accounts Explained: Imputed Rent, https://www.cso.ie/en/interactivezone/statisticsexplained/nationalaccountsexplained/imputedrent/)',
            rest: '',
          },
        ),
      ),
      estimatedBy(method.foodFactories, method.sectorSplit),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.IND, estimatedBy(method.kindPayGroup)),
    workForThemselves: table.industries.workForThemselves.IND,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.IND,
    soldToHouseholds: table.industries.soldToHouseholds.IND,
    soldToTheState: table.industries.soldToTheState.IND,
    soldAsInvestment: table.industries.soldAsInvestment.IND,
    soldAbroad: table.industries.soldAbroad.IND,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    householdsBuy: table.industries.householdsBuy.IND,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.IND,
  },

  companies: {
    debt: by.companies.debt.of(0.4978, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.loanRateOwnGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0364, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0139 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.3818 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0025, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.4464, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=IN; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.34, C26 0.62, C28 0.39)',
    }),
    marketValue: measured(
      ofGdp(1.35),
      from.nseMarketPulse.at(
        'NSE, press release of 1 January 2026 (Market Pulse), Table 1.2: market cap to GDP ratio 135% on 31 December 2025 (three-month average market cap, nominal GDP of the last four quarters); Rs 474 lakh crore',
        2025,
        'Companies listed on the National Stock Exchange, where nearly all large Indian companies are listed. The World Bank figure adds the BSE, which lists mostly the same companies, and so counts them twice',
      ),
    ),
    pricePerProfit: by.companies.pricePerProfit.of(24.81, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 4520 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0708, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.2517, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.23238, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: withRest(
      measured(
        share({ employees: 0.191, helping: 0.296 }),
        from.mospiPlfs2025.at(
          'Table (20), all-India rural+urban persons, 01-03 (agriculture), usual status (ps+ss)',
          2025,
          {
            employees:
              'Regular pay 1.2% and day labour 17.9%. The ILO shows 1.5% for the same survey, since it leaves the day labourers among those who work for themselves',
            helping: 'Helpers in the business of the household',
          },
        ),
        method.farmStatus,
      ),
      estimatedBy(method.farmStatus),
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0487,
        d2: 0.062,
        d3: 0.0703,
        d4: 0.0778,
        d5: 0.0853,
        d6: 0.0936,
        d7: 0.1036,
        d8: 0.1166,
        d9: 0.1369,
        d10: 0.2052,
      },
      2023,
      {
        at: words('PIP pip endpoint, survey HCES 2023.58, welfare_type=consumption; ', {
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
      },
    ),
    inequality: by.households.inequality.of(0.23, 2023, {
      at: 'PIP pip endpoint, survey HCES 2023.58, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0487,
        d2: 0.062,
        d3: 0.0703,
        d4: 0.0778,
        d5: 0.0853,
        d6: 0.0936,
        d7: 0.1036,
        d8: 0.1166,
        d9: 0.1369,
        d10: 0.2052,
      },
      2023,
      {
        at: words(
          'PIP pip endpoint, survey HCES 2023.58, welfare_type=consumption; ',
          {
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
          },
          ' of consumption',
        ),
      },
    ),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsFindex),
    mortgages: estimatedBy(method.householdSplit),
    otherDebt: estimatedBy(method.householdSplit),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: estimatedBy(method.wealthLargeHomes),
    holds: estimatedBy(method.wealthLargeHomes),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(434.6, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.443 international dollars of 2021 a day',
      note: '4.44 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1608, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02116,
        couple_children: 0.4388,
        couple: 0.04887,
        parent_alone: 0.03647,
        wider: 0.4547,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:14121, ',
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
          alone: 0.9123,
          couple_children: 0.9711,
          couple: 0.9593,
          parent_alone: 0.8239,
          wider: 0.935,
        },
        women: {
          alone: 0.6334,
          couple_children: 0.4297,
          couple: 0.4902,
          parent_alone: 0.5686,
          wider: 0.3994,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:14121, ',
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
    online: by.households.online.of(0.7, 2025),
    electricity: by.households.electricity.of(0.999, 2024),
  },

  homes: {
    tenure: measured(
      share({ rent_market: 0.131 }),
      from.nss76Delhi.at(
        'Summary, type of dwelling, i: at all India level, 13.1% having hired dwelling unit',
        2018,
        'Reduced rents are not told apart. India’s own report wasn’t readable from here, so this is its figure as the statistical office of Delhi repeats it.',
      ),
    ),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(2.815, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

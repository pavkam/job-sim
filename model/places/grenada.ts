import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { easternCaribbeanDollar } from '../money/easternCaribbeanDollar';

export const grenada = placeOnMap({
  name: 'Grenada',
  code: 'GRD',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(117_303, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.190109417, '15_64': 0.6836368906, '65_plus': 0.1262536923 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(75.367, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(42.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36, 2026, {
      note: 'At the age of 42.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(1.3, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.08, christian: 0.864, unaffiliated: 0.057 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/gj, People and Society: Religions',
        note: "The Factbook lists: Protestant 49.2% (includes Pentecostal 17.2%, Seventh Day Adventist 13.2%, Anglican 8.5%, Baptist 3.2%, Church of God 2.4%, Evangelical 1.9%, Methodist 1.6%, other 1.2%), Roman Catholic 36%, Jehovah's Witness 1.2%, Rastafarian 1.2%, other 5.5%, none 5.7%, unspecified 1.3% (2011 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.GRD,
    netMigration: by.population.netMigration.of(-0.00133, 2024),
  },

  // Work and pay

  work: {
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.45038, 2023, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1193',
    }),
    bornAbroad: by.work.bornAbroad.of(0.0517, 2023, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2023, survey BA:1193, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.3673,
        '2': 0.1286,
        '3': 0.1901,
        '4': 0.2168,
        '5': 0.3495,
        '7': 0.7221,
        '8': 0.3692,
        '9': 0.4454,
      },
      2023,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, GRD, BA:1193, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        A: 0.1327,
        G: 0.0503,
        H: 0.2874,
        I: 0,
        J: 0,
        K: 0,
        O: 0.9192,
        P: 0.6838,
        Q: 0.6818,
        S: 0.2676,
        T: 0,
        U: 0.1549,
      },
      2023,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, GRD, BA:1193, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2022),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Grenada, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 8.67',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.231, y5: 1.154, y10: 2.308 }, 2019, {
      at: words('Panel 2003-2019, EW2020, Grenada, Severance pay for redundancy dismissal, ', {
        y1: '1 year of tenure: 1 week',
        y5: '5 years of tenure: 5 weeks',
        y10: '10 years of tenure: 10 weeks',
      }),
    }),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.1466, 2023, {
      at: 'EES_XTMP_SEX_RT_A, survey BA:1193, 2023',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.535, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.222, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.176918, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 23.50% of GDP; over IMF WoRLD revenue G1 2024 (43.75% of GDP): 53.7% of the state income; times the state income of the WEO, 32.94% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.37991122, 2025),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0210270882, 2023),
    balance: by.state.balance.imfOutlook.of(-0.0504781, 2025),
    debt: by.state.debt.imfOutlook.of(0.69355566, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.0507, 2025, {
      note: 'Interest bill 3.5% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    assetsAbroad: by.state.assetsAbroad.of(0.1333, 2025, {
      note: 'End of 2025. loans and deposits 0.1, bonds 0.0, shares 0.1 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    budgetRule: by.state.budgetRule.eccb2026.of({ number: 1 }, 2026),
    ruleLimits: by.state.ruleLimits.eccb2026.of({ union: { debt: 0.6 } }, 2026),
  },

  taxation: {
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00156952,
        consumption: 0.0874756,
        income: 0.0193706,
        profit: 0.0188739,
        property: 0.00766877,
        social: 0,
        trade: 0.0419597,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 23.50% of GDP; this kind is ',
          {
            other: '0.9%',
            consumption: '49.4%',
            income: '10.9%',
            profit: '10.7%',
            property: '4.3%',
            social: '0.0%',
            trade: '23.7%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  },

  // Money and banks

  currency: easternCaribbeanDollar,

  money: {
    arrangement: by.money.arrangement.of({ board: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Grenada, row "Currency board", column "Exchange rate anchor, US dollar", ECCU',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.01741, 2026, {
      note: 'From December to December: 2.0%',
    }),
    aim: by.money.aim.eccbPeg.of({ promise: 1 }, 2017),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.00951, 2025),
    capital: by.banks.capital.of(0.1124, 2025),
    badLoans: by.banks.badLoans.of(0.04088062, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(78_420_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty GD',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.01606,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    fuel: by.abroad.fuel.of(-0.0751, 2024, {
      note: 'Exports of fuel 0.0% of GDP, imports 7.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0041, 2024, {
      note: 'Exports of ores and metals 0.0% of GDP, imports 0.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0883, 2024, {
      note: 'Exports of food 2.1% of GDP, imports 10.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.459368, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0197712, 2025),
    sentHome: by.abroad.sentHome.of(0.0325322, 2025),
    sentAway: by.abroad.sentAway.of(0.0361322, 2025),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.165,
        bonds: 0.4388,
        derivatives: 0,
        direct: 0.06162,
        loans: 0.2735,
        reserves: 0.2573,
        shares: 0.1333,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 2.655,
        bonds: 0.06695,
        derivatives: 0,
        direct: 1.731,
        loans: 0.8549,
        shares: 0.002142,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.02366,
        bonds: 0.01771,
        direct: 0.0009681,
        loans: 0.00328,
        reserves: 0,
        shares: 0.001699,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.05373, bonds: 0.002995, direct: 0.04232, loans: 0.008325, shares: 0.00009479 },
      2025,
    ),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.289, EUR: 0.02075, USD: 0.6903 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_cariforum_states: 2008 }, 2026, {
        note: note.inTradeAgreement7,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_cariforum_states: 2021 }, 2026, {
        note: note.inTradeAgreement53,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.GRD,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 3_357_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart GRD, sum of 61 small pairs',
        note: 'All pairs come to 0.2 billion dollars, and the total of direct investment abroad in the record by kind to 0.1 billion dollars (2025), a difference of 0.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          CYP: 21_650_000,
          CZE: 1_897_000,
          IND: 12_710_000,
          LVA: 8_225_000,
          SGP: 152_200_000,
          SRB: 24_740_000,
          USA: 11_000_000,
        },
        2025,
        {
          note: words('GRD does not report, so this is what ', {
            CYP: 'CYP reports. Many companies there only pass the money on to other countries.',
            CZE: 'CZE reports.',
            IND: 'IND reports.',
            LVA: 'LVA reports.',
            SGP: 'SGP reports. Many companies there only pass the money on to other countries.',
            SRB: 'SRB reports.',
            USA: 'USA reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_460_345_626, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(2_556_168_618, 2025),
    growth: by.economy.growth.of(0.058, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02735, 2031, {
      note: 'Middle of the last three years of the forecast: 2.7, 2.7, 2.7%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02, 2031),
    inflation: by.economy.inflation.of(0.006103119759, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0192358, 2031, {
      note: 'Yearly projections: 2026 1.7%, 2027 1.8%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.017414 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.018001 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.020001 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.020001 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.020001 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.020001 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.634715, 2024),
    investment: by.economy.investment.unSnaMainAggregates.of(0.325155, 2024),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.113289, 2024),
    exports: by.economy.exports.unSnaMainAggregates.of(0.611183, 2024),
    imports: by.economy.imports.unSnaMainAggregates.of(0.684341, 2024),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.2734, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.044, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.029469, construction: 0.081886 }, 2024),
      estimatedBy(method.sectorUn),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.GRD,
      estimatedBy(method.kindPayGroup, method.statusByRest),
    ),
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0686, 2025),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0012, 2023),
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0.28, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  farms: {
    workers: by.farms.workers.of({ alone: 0.5829, employees: 0.3207, employers: 0.09645 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1193, ECO_AGGREGATE_AGR, 2021',
      note: note.farmWorkersByStatus4,
    }),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0213,
        d2: 0.0334,
        d3: 0.0444,
        d4: 0.0525,
        d5: 0.0618,
        d6: 0.0736,
        d7: 0.0901,
        d8: 0.119,
        d9: 0.1672,
        d10: 0.3367,
      },
      2018,
      {
        at: words('PIP pip endpoint, survey SLCHB 2018.36, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.4382, 2018, {
      at: 'PIP pip endpoint, survey SLCHB 2018.36, welfare_type=consumption; gini',
    }),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0213,
        d2: 0.0334,
        d3: 0.0444,
        d4: 0.0525,
        d5: 0.0618,
        d6: 0.0736,
        d7: 0.0901,
        d8: 0.119,
        d9: 0.1672,
        d10: 0.3367,
      },
      2018,
      {
        at: words(
          'PIP pip endpoint, survey SLCHB 2018.36, welfare_type=consumption; ',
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
    payTaxes: estimatedBy(method.taxProgressivity),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    povertyLine: by.households.povertyLine.of(2316, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 8.64 international dollars of 2021 a day',
      note: '8.64 a day in international dollars of 2021. The newest survey is of 2018, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1908, 2025, {
      note: note.belowPovertyLine3,
    }),
    online: by.households.online.of(0.7016, 2024),
    electricity: by.households.electricity.of(0.956, 2024),
  },

  homes: {
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(13.666, 2023),
  },
});

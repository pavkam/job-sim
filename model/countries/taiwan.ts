import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, ofGdp, people, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const taiwan = countryModel({
  name: 'Taiwan',
  code: 'TWN',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: measured(
      people(23_400_220),
      from.imfOutlook.at(
        'WEO LP: population. Taiwan Province of China in IMF tables',
        2024,
        'Taiwan is not covered by the World Bank',
      ),
    ),
    ages: measured(
      share({
        '0_14': 0.11719488107376769,
        '15_64': 0.6909818369229007,
        '65_plus': 0.1918232820033316,
      }),
      from.taiwanRegister2024.at(
        words(
          'December 2024, points 2 and 10. ',
          {
            '0_14': '2,742,386 people under 15',
            '15_64': '16,169,127 people aged 15 to 64',
            '65_plus': '4,488,707 people aged 65 or over',
          },
          ' out of 23,400,220.',
        ),
        2024,
        'The register measures registered population. A person may live elsewhere. We use counts before rounding the shares.',
      ),
    ),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(50.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(32.7, 2026, {
      note: note.yearsLeftAtMiddleAge4,
    }),
    deathsOfWorkingAge: estimatedBy(method.taiwanFromPeers),
    beliefs: by.population.beliefs.of(
      { other: 0.432, buddhist: 0.353, christian: 0.039, unaffiliated: 0.182 },
      2005,
      {
        at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/tw, People and Society: Religions',
        note: 'The Factbook lists: Buddhist 35.3%, Taoist 33.2%, Christian 3.9%, folk religion (includes Confucian) approximately 10%, none or unspecified 18.2% (2005 est.). We add up the groups it names into seven.',
      },
    ),
  },

  // Work and pay

  work: {
    force: by.work.force.of(12_155_954, 2025),
    employed: by.work.employed.of(11_732_478, 2025),
    unemployed: by.work.unemployed.of(0.034837, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.5943, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.188264, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.taiwanFromPeers),
    readyForAi: estimatedBy(method.aiPreparednessFill),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupTaiwan),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01233,
        d2: 0.03099,
        d3: 0.04625,
        d4: 0.06249,
        d5: 0.07736,
        d6: 0.09185,
        d7: 0.1101,
        d8: 0.1396,
        d9: 0.1764,
        d10: 0.2526,
      },
      2025,
      {
        at: words(
          'LAP_2LID_QTL_RT_A; ',
          {
            d1: 'DCL_DECILE_01;',
            d2: 'DCL_DECILE_02;',
            d3: 'DCL_DECILE_03;',
            d4: 'DCL_DECILE_04;',
            d5: 'DCL_DECILE_05;',
            d6: 'DCL_DECILE_06;',
            d7: 'DCL_DECILE_07;',
            d8: 'DCL_DECILE_08;',
            d9: 'DCL_DECILE_09;',
            d10: 'DCL_DECILE_10;',
          },
          ' status I',
        ),
        note: note.payShareByBand2,
      },
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursFill),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: estimatedBy(method.occupationSplitCluster, method.detailSplitUs),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 385_588,
        '2': 1_663_470,
        '3': 2_152_472,
        '4': 1_463_025,
        '5': 2_306_095,
        '7': 1571,
        '8': 3_585_380,
        '96': 174_876,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateStaffEnds),
    byIsic: table.jobs.byIsic.TWN,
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
    benefitReaches: estimatedBy(method.fillMedian),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    notice: by.jobLoss.notice.of({ y1: 0.659, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Taiwan, China, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.86',
          y5: '5 years of tenure: 4.29',
          y10: '10 years of tenure: 4.29',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.5, y5: 2.5, y10: 5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Taiwan, China, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.17',
          y5: '5 years of tenure: 10.83',
          y10: '10 years of tenure: 21.67',
        },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.993, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.489, 2023),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: measured(
      ofGdp(0.202672),
      from.mofTwTax.at(
        'Ministry of Finance statistics database, table i0804 (taxes and social contributions by OECD class, thousand Taiwan dollars), 2024, over GDP of DGBAS table A018102030: total',
        2024,
        'All levels of government, social insurance contributions included',
      ),
    ),
    spends: estimatedBy(method.taiwanSpending),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: estimatedBy(method.fillMedian),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(0.00430437, 2024, {
      note: 'Without the social insurances',
    }),
    debt: by.state.debt.imfOutlook.of(0.267817, 2024),
    interestPaid: estimatedBy(method.fillMedian),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.taiwanFromPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: measured(
      ofGdp({
        other: 0.00346897,
        consumption: 0.0379286,
        income: 0.0322251,
        profit: 0.0436095,
        property: 0.0227306,
        social: 0.0564551,
        trade: 0.00625401,
      }),
      from.mofTwTax.at(
        words(
          'Ministry of Finance statistics database, table i0804 (taxes and social contributions by OECD class, thousand Taiwan dollars), 2024, over GDP of DGBAS table A018102030: class ',
          {
            income: '1100',
            profit: '1200',
            social: '2000',
            property: '4000',
            other: '3000 + 6000 + 1300',
            consumption: '5000 minus 5123 and 5124',
            trade: '5123 + 5124',
          },
        ),
        2024,
        {
          other:
            'Mostly income taxes that the ministry does not split between people and companies',
          rest: '',
        },
      ),
      method.taxTypes,
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'New Taiwan dollar',
    bank: {
      rate: measured(
        share(0.02125),
        from.cbcTwRates.at(
          'Key indicators, "Discount Rate", 2026-12-18',
          2026,
          'The rate at which the central bank lends to banks against collateral, its policy rate.',
        ),
      ),
    },
    seen: from.cbcTwPress.at(
      'Press release of the board meeting, 17 December 2026, section on the policy rate',
      2026,
      'The IMF table of money policies has no row for Taiwan.',
    ),
    judgedBy: method.monetaryRegimeTaiwan,
  }),

  money: {
    inflationThisYear: by.money.inflationThisYear.of(0.02014, 2026, {
      note: 'From December to December: 1.8%',
    }),
    aim: measured(
      share({ calm: 1 }),
      from.cbcReport2025.at(
        '“adopts a managed float exchange rate regime to contain sharp exchange rate fluctuations”',
        2025,
        'It calls this leaning against the wind',
      ),
      method.moneyAim,
    ),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.taiwanFromPeers),
    officesEmpty: estimatedBy(method.taiwanFromPeers),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(140_800_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty TW',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.3673, 2022),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.03597, EUR: 0.02166, own: 0.01971, USD: 0.9227 },
      2023,
      { note: note.exportsBilledIn6 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.08432, EUR: 0.07673, own: 0.05354, USD: 0.7854 },
      2023,
      { note: note.importsBilledIn5 },
    ),
    soldAtWorldPrice: estimatedBy(method.worldPriceShareFill),
    boughtAtWorldPrice: estimatedBy(method.worldPriceShareFill),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 310_600_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Taiwan, 2025-12: 310553 million dollars',
    }),
    ownsCompaniesIn: table.links.ownsCompaniesIn.TWN,
    banksLendTo: table.links.banksLendTo.TWN,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.imfOutlook.of(801_495_464_000, 2024, {
      at: 'WEO NGDPD: gross domestic product, current prices, US dollars. Taiwan Province of China in IMF tables',
    }),
    usualGrowth: by.economy.usualGrowth.of(0.02612, 2031, {
      note: 'Middle of the last three years of the forecast: 2.6, 2.7, 1.9%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01538, 2031, {
      note: 'Middle of the last three years of the forecast: 1.5, 1.6, 1.5%',
    }),
    inflation: measured(
      share(0.01658),
      from.imfOutlook.at(
        'WEO PCPIPCH: consumer prices, average of the year, change in %. Taiwan Province of China in IMF tables',
        2025,
        'The World Bank does not cover Taiwan.',
      ),
    ),
    inflationExpected: by.economy.inflationExpected.of(0.0168496, 2031, {
      note: 'Yearly projections: 2026 2.0%, 2027 1.8%, 2028 1.6%, 2029 1.5%, 2030 1.6%, 2031 1.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.020135 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.018279 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.016307 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.015382 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.016043 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.014961 }, 2031),
    ),
    householdsBuy: measured(
      ofGdp(0.470042),
      from.dgbasNa.at(
        'DGBAS National Statistics Database, table A018102030 (GDP by expenditure, seasonally adjusted, current prices, million Taiwan dollars), four quarters of 2024 added up: item 2.1 private consumption, over item 1 GDP',
        2024,
        'Taiwan’s own statistics office',
      ),
    ),
    investment: measured(
      ofGdp(0.258645),
      from.dgbasNa.at(
        'DGBAS National Statistics Database, table A018401010 (fixed capital formation, current prices, million Taiwan dollars), 2024, over GDP of table A018102030',
        2024,
        'Buildings, machines, vehicles and research, without the change in stocks, as for other countries',
      ),
    ),
    stateBuys: measured(
      ofGdp(0.132075),
      from.dgbasNa.at(
        'DGBAS National Statistics Database, table A018102030 (GDP by expenditure, seasonally adjusted, current prices, million Taiwan dollars), four quarters of 2024 added up: item 2.2 government consumption, over item 1 GDP',
        2024,
        'Taiwan’s own statistics office',
      ),
    ),
    exports: measured(
      ofGdp(0.629116),
      from.dgbasNa.at(
        'DGBAS National Statistics Database, table A018102030 (GDP by expenditure, seasonally adjusted, current prices, million Taiwan dollars), four quarters of 2024 added up: item 3.1 exports of goods and services, over item 1 GDP',
        2024,
        'Taiwan’s own statistics office',
      ),
    ),
    imports: measured(
      ofGdp(0.500129),
      from.dgbasNa.at(
        'DGBAS National Statistics Database, table A018102030 (GDP by expenditure, seasonally adjusted, current prices, million Taiwan dollars), four quarters of 2024 added up: item 3.2 imports of goods and services, over item 1 GDP',
        2024,
        'Taiwan’s own statistics office',
      ),
    ),
    goesToWorkers: estimatedBy(method.fillMedian),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.4077, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0623, 2023),
    wearsOutWithoutHomes: estimatedBy(method.fillMedian),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    slumpsLast: estimatedBy(method.fillMedian),
    miningIsFuel: by.economy.miningIsFuel.of(0.369, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.TWN, estimatedBy(method.tivaSplit)),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster, method.timSplit),
    buysFrom: table.industries.buysFrom.TWN,
    soldToHouseholds: table.industries.soldToHouseholds.TWN,
    soldAbroad: table.industries.soldAbroad.TWN,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.banksFill),
    loanRate: estimatedBy(method.loanRateUsualGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadFill),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadFill),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: by.companies.pricePerProfit.of(20.69, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 2190 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0501, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.taiwanFromPeers),
    theftInsured: estimatedBy(method.taiwanFromPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: estimatedBy(method.fillMedian),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  // Households and homes

  households: {
    income: estimatedBy(method.fillMedian),
    inequality: estimatedBy(method.fillMedian),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.taiwanFromPeers),
    mortgages: estimatedBy(method.fillMedian),
    otherDebt: estimatedBy(method.fillMedian),
    shortOfMoney: estimatedBy(method.fillMedian),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.taiwanFromPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: measured(
      ofGdp(6.98),
      from.dgbasNationalWealth.at(
        'Statistics on national wealth, table 4, households, end of 2024, over DGBAS National Statistics Database A018102030, 2024',
        2024,
        'What people own abroad, 0.6 years of what the country makes, is published in one number and left out. Land counts at the value that the state sets, raised to market prices as far as the office does so. Farmland is in it. Before debts',
      ),
      method.wealthLarge,
    ),
    holds: measured(
      share({
        bonds: 0.003493,
        business_unlisted: 0.06546,
        deposits: 0.2605,
        equity_listed: 0.1408,
        housing: 0.3067,
        pensions: 0.2231,
      }),
      from.dgbasNationalWealth.at(
        'Statistics on national wealth, table 4, households, end of 2024',
        2024,
        {
          equity_listed: 'Investment funds are counted here although some hold bonds',
          housing:
            'Land counts at the value that the state sets, raised to market prices as far as the office does so. Farmland is in it',
          rest: '',
        },
      ),
      method.wealthLarge,
    ),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(5507, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 27.346 international dollars of 2021 a day',
      note: '27.35 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.0963, 2025, {
      note: note.belowPovertyLine6,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
  },

  homes: {
    tenure: estimatedBy(method.tenantsFilled),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    thefts: estimatedBy(method.taiwanFromPeers),
  },
});

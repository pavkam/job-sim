import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { centralAfricanFranc } from '../money/centralAfricanFranc';

export const centralAfricanRepublic = placeOnMap({
  name: 'Central African Republic',
  code: 'CAF',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(5_513_282, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4868263586, '15_64': 0.4911938116, '65_plus': 0.0219798298 },
      2025,
    ),
    births: by.population.births.of(0.046193, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.032, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0523, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0649, 2024),
    yearsOfLife: by.population.yearsOfLife.of(57.671, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(29.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.6, 2026, {
      note: 'At the age of 29.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(9.19, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.122, christian: 0.732, muslim: 0.138, unaffiliated: 0.007 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, africa/ct, People and Society: Religions',
        note: "The Factbook lists: Roman Catholic 34.6%, Protestant 15.7%, other Christian 22.9%, Muslim 13.8%, ethnic religionist 12%, Baha'i 0.2%, agnostic/atheist 0.7% (2020 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        CAN: 0.0022,
        CHE: 0.0017,
        COD: 0.2057,
        FRA: 0.1145,
        MLI: 0.0036,
        RUS: 0.0016,
        SDN: 0.2337,
        SSD: 0.0253,
        TCD: 0.1198,
        USA: 0.0065,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00849, 2024),
  },

  // Work and pay

  work: {
    readyForAi: by.work.readyForAi.of(0.184, 2023),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 4, y10: 4 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Central African Republic, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 0',
          y5: '5 years of tenure: 17.33',
          y10: '10 years of tenure: 17.33',
        },
        ' weeks',
      ),
    }),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.047, 2019),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.003, 2019),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0573862, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 7.80% of GDP; over IMF WoRLD revenue G1 2024 (14.57% of GDP): 53.5% of the state income; times the state income of the WEO, 10.72% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.14505838, 2025),
    onHealth: by.state.onHealth.of(0.0153037214, 2023),
    balance: by.state.balance.imfOutlook.of(-0.03782355, 2025),
    debt: by.state.debt.imfOutlook.of(0.42561691, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.016666, 2025, {
      note: "Interest bill 0.7% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (1.21% in 2021)",
    }),
    invests: by.state.invests.wbInvestmentByOwner.of(0.08875, 2025),
    budgetRule: by.state.budgetRule.cemac2024.of({ number: 1 }, 2025),
    ruleLimits: by.state.ruleLimits.cemac2024.of({ union: { debt: 0.7, deficit: 0.015 } }, 2025, {
      note: {
        'union.debt': 'Debt at home and abroad',
        'union.deficit':
          'The reference balance, which evens out what comes in from oil over the years. For the Central African Republic the balance with grants',
      },
    }),
  },

  taxation: {
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0012935,
        consumption: 0.027644,
        income: 0.00946444,
        profit: 0.00407525,
        property: 0,
        social: 0,
        trade: 0.014909,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 7.80% of GDP; this kind is ',
          {
            other: '2.3%',
            consumption: '48.2%',
            income: '16.5%',
            profit: '7.1%',
            trade: '26.0%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  },

  // Money and banks

  currency: centralAfricanFranc,

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Central Afircan Rep., row "Conventional peg", column "Exchange rate anchor, euro", CEMAC',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.035, 2026, {
      note: note.inflationThisYear7,
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.1112, 2023),
    capitalForRisk: by.banks.capitalForRisk.of(0.2838, 2020),
    badLoans: by.banks.badLoans.of(0.1622143229, 2023),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(68_800_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty CF',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.02726,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    fuel: by.abroad.fuel.of(-0.0329, 2024, {
      note: 'Exports of fuel 0.0% of GDP, imports 3.3%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.001, 2024, {
      note: 'Exports of ores and metals 0.2% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0259, 2024, {
      note: 'Exports of food 0.0% of GDP, imports 2.6%. Positive: the country loses when the price falls.',
    }),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.114 }, 2024),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.3498, EUR: 0.05219, USD: 0.598 },
      2025,
    ),
    agreements: by.abroad.agreements.wtoRta.of({ afcfta: 2019, cemac: 1999 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { afcfta: '1086,', cemac: '95,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: {
        afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
        cemac: 'Economic and Monetary Community of Central Africa (CEMAC): a customs union.',
      },
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.CAF,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 3_946_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart CAF, sum of 71 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ FRA: 8_511_000 }, 2025, {
        at: 'IMF DIP, FRA, reported, INWD_D_NETLA_FALL_ALL, counterpart CAF, 2025',
        note: 'CAF does not report, so this is what FRA reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(4_816_325_531, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(11_270_695_240, 2025),
    growth: by.economy.growth.of(0.05509268392, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03497, 2031, { note: note.trendGrowthReal4 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03282, 2031, {
      note: 'Middle of the last three years of the forecast: 3.3, 3.3, 3.3%',
    }),
    inflation: by.economy.inflation.of(0.01004549956, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0308317, 2031, {
      note: 'Yearly projections: 2026 3.5%, 2027 3.0%, 2028 3.0%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.035 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.03 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.03 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.03 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.03 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.03 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7779254498, 2025),
    investment: by.economy.investment.worldBank.of(0.1436999355, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1352190004, 2025),
    exports: by.economy.exports.worldBank.of(0.1681801169, 2025),
    imports: by.economy.imports.worldBank.of(0.2250245027, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.31267, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(7.6743, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0342, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0.1026, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.32496, construction: 0.016112 }, 2024),
      estimatedBy(method.sectorUn),
    ),
  },

  companies: {
    debt: by.companies.debt.of(0.1014, 2022),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0214,
        d2: 0.0342,
        d3: 0.0439,
        d4: 0.0532,
        d5: 0.0638,
        d6: 0.0771,
        d7: 0.0946,
        d8: 0.1194,
        d9: 0.1609,
        d10: 0.3314,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey EHCVM 2021, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.4303, 2021, {
      at: 'PIP pip endpoint, survey EHCVM 2021, welfare_type=consumption; gini',
    }),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0214,
        d2: 0.0342,
        d3: 0.0439,
        d4: 0.0532,
        d5: 0.0638,
        d6: 0.0771,
        d7: 0.0946,
        d8: 0.1194,
        d9: 0.1609,
        d10: 0.3314,
      },
      2021,
      {
        at: words(
          'PIP pip endpoint, survey EHCVM 2021, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(579.4, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.7221, 2025, {
      note: note.belowPovertyLine6,
    }),
    online: by.households.online.of(0.1378, 2024),
    electricity: by.households.electricity.of(0.182, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(20.12, 2016),
  },
});

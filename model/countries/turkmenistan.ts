import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { dollar } from '../money/dollar';

export const turkmenistan = countryModel({
  name: 'Turkmenistan',
  code: 'TKM',
  region: 'Europe and Central Asia',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(7_618_847, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3121852747, '15_64': 0.63973685, '65_plus': 0.0480778753 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(70.201, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(38.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.6, 2026, {
      note: 'At the age of 38.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(6.83, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.015, buddhist: 0.005, christian: 0.064, jewish: 0.005, muslim: 0.93 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, central-asia/tx, People and Society: Religions',
        note: 'The Factbook lists: Muslim 93%, Christian 6.4%, Buddhist <1%, folk religion <1%, Jewish <1%, other <1%, unspecified <1% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        AFG: 0.001,
        ARM: 0.0362,
        AZE: 0.039,
        BLR: 0.0105,
        DEU: 0.0053,
        IRN: 0.0097,
        KAZ: 0.1026,
        RUS: 0.3827,
        TJK: 0.0075,
        UKR: 0.0408,
        UZB: 0.3437,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.00233, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(2_347_037, 2025),
    employed: by.work.employed.of(2_254_142, 2025),
    unemployed: by.work.unemployed.of(0.03958, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.44788, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.311965, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: estimatedBy(method.aiPreparednessFill),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01999,
        d2: 0.03652,
        d3: 0.04796,
        d4: 0.05799,
        d5: 0.06849,
        d6: 0.08171,
        d7: 0.09801,
        d8: 0.1181,
        d9: 0.155,
        d10: 0.3162,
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
    fullTimeHours: estimatedBy(method.hoursFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: estimatedBy(
      method.occupationSplitCluster,
      method.detailPublishedLowered,
      method.detailPublishedNurses,
      method.detailSplitUs,
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 143_887,
        '2': 314_209,
        '3': 223_735,
        '4': 126_907,
        '5': 287_039,
        '7': 195_300,
        '8': 278_655,
        '96': 684_409,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.TKM,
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
    notice: estimatedBy(method.fillMedian),
    severance: estimatedBy(method.fillMedian),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.772, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.846, 2021),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
  },

  // The state

  state: {
    income: estimatedBy(method.stateTaxCoverage),
    spends: by.state.spends.imfOutlook.of(0.14146275, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0094220257, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(0.00063073, 2025),
    debt: by.state.debt.imfOutlook.of(0.03073823, 2025),
    interestPaid: estimatedBy(method.fillMedian),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.01422, 2025),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: note.budgetRuleState2,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: withRest(
      by.taxation.brings.imfWorld.of(
        {
          other: 0.0298681,
          consumption: 0.0349479,
          income: 0.0155774,
          profit: 0.0292759,
          property: 0.00716499,
          trade: 0,
        },
        2025,
        {
          at: words(
            'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions estimated as 29% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 14.44% of GDP; this kind is ',
            {
              other: '21.0%',
              consumption: '24.6%',
              income: '11.0%',
              profit: '20.6%',
              property: '5.0%',
              trade: '0.0%',
            },
            ' of the taxes, applied to tax_revenue',
          ),
        },
      ),
      estimatedBy(method.stateTaxCoverage),
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Turkmenistani manat',
    to: dollar,
    bank: { rate: by.currency.rate.policyRatesPolicyRateAnchor.of(0.03875, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Turkmenistan, row "Conventional peg", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Turkmenistan, row "Conventional peg", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.05552, 2026, {
      note: 'From December to December: 6.9%',
    }),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.gapMedianPeers),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(185_200_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty TM',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.000821,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: estimatedBy(method.worldPriceShareFill),
    boughtAtWorldPrice: estimatedBy(method.worldPriceShareFill),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1034, EUR: 0.05035, USD: 0.8462 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 4% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    agreements: by.abroad.agreements.wtoRta.of(
      {
        armenia_turkmenistan: 1996,
        cis: 1994,
        georgia_turkmenistan: 2000,
        russia_turkmenistan: 1993,
        ukraine_turkmenistan: 1995,
      },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          {
            armenia_turkmenistan: '47,',
            cis: '99,',
            georgia_turkmenistan: '86,',
            russia_turkmenistan: '862,',
            ukraine_turkmenistan: '577,',
          },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: words(
          '',
          {
            armenia_turkmenistan: 'Armenia - Turkmenistan:',
            cis: 'Commonwealth of Independent States (CIS):',
            georgia_turkmenistan: 'Georgia - Turkmenistan:',
            russia_turkmenistan: 'Russian Federation - Turkmenistan:',
            ukraine_turkmenistan: 'Ukraine - Turkmenistan:',
          },
          ' free trade in goods.',
        ),
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.TKM,
    ownsCompaniesIn: by.links.ownsCompaniesIn.imfDip.of({ other: 45_070_000 }, 2025, {
      at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart TKM, sum of 76 small pairs',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(49_828_621_360, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(172_197_765_400, 2025),
    growth: by.economy.growth.of(0.06300000037, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02575, 2031, {
      note: 'Middle of the last three years of the forecast: 2.6, 2.6, 2.6%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03901, 2031, {
      note: 'Middle of the last three years of the forecast: 3.1, 3.9, 4.0%',
    }),
    inflationExpected: by.economy.inflationExpected.of(0.0454463, 2031, {
      note: 'Yearly projections: 2026 5.6%, 2027 4.3%, 2028 4.1%, 2029 4.4%, 2030 4.6%, 2031 4.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.055516 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.042979 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.040556 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.04356 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.045625 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.044505 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.109793, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.7% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.495559, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.7% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.0901638, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.7% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.742468, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.7% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.441199, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.7% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.46234, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.462, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0486, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1349, 2019),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareImf),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.11341, construction: 0.065242 }, 2024),
      estimatedBy(method.sectorUn),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShareFill),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.banksFill),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadFill),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadFill),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: estimatedBy(method.fillMedian),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: estimatedBy(method.fillMedian),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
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
        d1: 0.024,
        d2: 0.0372,
        d3: 0.0466,
        d4: 0.0567,
        d5: 0.0662,
        d6: 0.0787,
        d7: 0.0958,
        d8: 0.1211,
        d9: 0.159,
        d10: 0.3146,
      },
      1998,
      {
        at: words('PIP pip endpoint, survey LSMS 1998, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 1998, 28 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.4081, 1998, {
      at: 'PIP pip endpoint, survey LSMS 1998, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 1998, 28 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.024,
        d2: 0.0372,
        d3: 0.0466,
        d4: 0.0567,
        d5: 0.0662,
        d6: 0.0787,
        d7: 0.0958,
        d8: 0.1211,
        d9: 0.159,
        d10: 0.3146,
      },
      1998,
      {
        at: words(
          'PIP pip endpoint, survey LSMS 1998, welfare_type=consumption; ',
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
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 1998, 28 years old: it may no longer show how income is shared today',
      },
    ),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.gapMedianPeers),
    mortgages: estimatedBy(method.fillMedian),
    otherDebt: estimatedBy(method.fillMedian),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(1298, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 6.737 international dollars of 2021 a day',
      note: '6.74 a day in international dollars of 2021. The newest survey is of 1998, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2194, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 1998, and the World Bank carries it on to 2025.',
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.1799, 2016),
    electricity: by.households.electricity.of(1, 2024),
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
    murders: by.crime.murders.of(1.014, 2015),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { foreignMoney } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { euro } from '../money/euro';

export const kosovo = placeOnMap({
  name: 'Kosovo',
  code: 'XKX',
  region: 'Europe and Central Asia',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(1_583_956, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1998644068, '15_64': 0.6950359143, '65_plus': 0.1050996789 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(78.222, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(42.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.3, 2026, {
      note: 'At the age of 42.7, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      { other: 0.007, christian: 0.037, muslim: 0.956, unaffiliated: 0.001 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, europe/kv, People and Society: Religions',
        note: 'The Factbook lists: Muslim 95.6%, Roman Catholic 2.2%, Orthodox 1.5%, other 0.1%, none 0.1%, unspecified 0.6% (2011 est.). We add up the groups it names into seven.',
      },
    ),
    netMigration: by.population.netMigration.of(-0.0134, 2024),
  },

  // Work and pay

  work: {
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.2432, middle: 0.2059, small: 0.5509 },
      2015,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:700, making, building, mines and power, and market services, 2015',
        note: 'Everyone at work, by the size of the place where they work, so a branch of a large company can count as small. Without farms and the state. 24% did not know the size and are left out',
      },
    ),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Kosovo, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 0', y5: '5 years of tenure: 8.67', y10: '10 years of tenure: 13' },
        ' weeks',
      ),
    }),
  },

  // The state

  state: {
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.507746, 2026),
    invests: by.state.invests.wbInvestmentByOwner.of(0.07114, 2024),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021),
  },

  // Money and banks

  currency: foreignMoney(
    euro,
    from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Kosovo, row "No separate legal tender", column "Exchange rate anchor, euro"',
      2026,
      note.monetaryRegime,
    ),
  ),

  money: {
    arrangement: by.money.arrangement.of({ foreign: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Kosovo, row "No separate legal tender", column "Exchange rate anchor, euro"',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.097, 2025),
    badLoans: by.banks.badLoans.of(0.02030709137, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.1582, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    sentHome: by.abroad.sentHome.of(0.172751, 2025),
    sentAway: by.abroad.sentAway.of(0.00500058, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.005721, EUR: 0.8614, USD: 0.1329 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.008232, EUR: 0.828, USD: 0.1638 },
      2023,
      { note: note.importsBilledIn2 },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.1215 }, 2025),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.008781, EUR: 0.444, USD: 0.5472 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          { EUR: 'guarantees. This is its own money.', rest: 'guarantees.' },
        ),
      },
    ),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        { cefta: 2007, efta_kosovo: 2026, turkey_kosovo: 2019 },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            { cefta: '4,', efta_kosovo: '1056,', turkey_kosovo: '930,' },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: words(
            '',
            {
              cefta: 'Central European Free Trade Agreement (CEFTA) 2006:',
              efta_kosovo: 'EFTA - Kosovo:',
              turkey_kosovo: 'Türkiye - Kosovo:',
            },
            ' free trade in goods.',
          ),
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_kosovo: 2016 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_kosovo: 2021 }, 2026),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(12_481_308_380, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(30_431_120_850, 2025),
    growth: by.economy.growth.of(0.0378056907, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.04, 2031, {
      note: 'Middle of the last three years of the forecast: 4.0, 4.0, 4.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02643, 2031, {
      note: 'Middle of the last three years of the forecast: 3.2, 2.6, 2.5%',
    }),
    inflation: by.economy.inflation.of(0.03859538699, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0332464, 2031, {
      note: 'Yearly projections: 2026 6.8%, 2027 4.5%, 2028 2.4%, 2029 2.3%, 2030 2.1%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.067838 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.04452 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.024173 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.022913 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.020914 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.842729, 2024),
    investment: by.economy.investment.unSnaMainAggregates.of(0.337969, 2024),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.12349, 2024),
    exports: by.economy.exports.unSnaMainAggregates.of(0.419208, 2024),
    imports: by.economy.imports.unSnaMainAggregates.of(0.723397, 2024),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0.0093, 2021),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.069144, construction: 0.077287 }, 2024),
      estimatedBy(method.sectorUn, method.foodFactories),
    ),
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0665, 2018),
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  farms: {
    workers: by.farms.workers.of(
      { alone: 0.608, employees: 0.07661, employers: 0.07625, helping: 0.2392 },
      2024,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:700, ECO_AGGREGATE_AGR, 2024' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0107,
        d2: 0.0339,
        d3: 0.048,
        d4: 0.0626,
        d5: 0.0754,
        d6: 0.0929,
        d7: 0.1127,
        d8: 0.1396,
        d9: 0.1728,
        d10: 0.2515,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey SILC-C 2022, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.3831, 2022, {
      at: 'PIP pip endpoint, survey SILC-C 2022, welfare_type=income; gini',
      note: note.gini3,
    }),
    payTaxes: estimatedBy(method.taxProgressivity),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    rent: by.households.rent.eurostatRentsPaid.of(0.0059, 2017),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.004, q2: 0.001, q3: 0, q4: 0, q5: 0 },
      2015,
    ),
    povertyLine: estimatedBy(method.povertyLineGdp),
    belowPovertyLine: by.households.belowPovertyLine.of(0.268, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.006114,
        couple_children: 0.354,
        couple: 0.01976,
        parent_alone: 0.01106,
        wider: 0.6091,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:700, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2024',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.7473,
          couple_children: 0.7357,
          couple: 0.5547,
          parent_alone: 0.531,
          wider: 0.7173,
        },
        women: {
          alone: 0.4301,
          couple_children: 0.2628,
          couple: 0.2217,
          parent_alone: 0.2601,
          wider: 0.2494,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:700, ',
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
          ' 2024',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.8944, 2018),
  },

  baskets: {
    spending: table.baskets.spending.XKX,
    byIndustry: table.baskets.byIndustry.XKX,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.895, 2021),
    thefts: by.crime.thefts.of(461.8, 2020),
    police: by.crime.police.of(457.7, 2020),
  },
});

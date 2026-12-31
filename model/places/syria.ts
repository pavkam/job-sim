import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { basketCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';

export const syria = placeOnMap({
  name: 'Syria',
  code: 'SYR',
  region: 'Arab States',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(25_731_836, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2844073653, '15_64': 0.6672008173, '65_plus': 0.04839181736 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(72.56, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(34.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(42, 2026, {
      note: 'At the age of 34.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(0.59, 2021),
    beliefs: by.population.beliefs.of({ other: 0.03, christian: 0.1, muslim: 0.87 }, 2026, {
      at: 'The World Factbook, edition of January 2026, middle-east/sy, People and Society: Religions',
      note: 'The Factbook lists: Muslim 87% (official; includes Sunni 74% and Alawi, Ismaili, and Shia 13%), Christian 10% (includes Orthodox, Uniate, and Nestorian), Druze 3%. We add up the groups it names into seven. The Factbook gives no year for these shares; 2026 is the year of its last edition.',
    }),
    cameFrom: by.population.cameFrom.of(
      { AFG: 0.0013, IRQ: 0.2337, PSE: 0.6865, SOM: 0.0012 },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.01087, 2024),
  },

  // Work and pay

  work: {
    readyForAi: by.work.readyForAi.of(0.298, 2023),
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
    notice: by.jobLoss.notice.of({ y1: 2, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Syrian Arab Republic, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 8.67 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Syrian Arab Republic, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
  },

  // The state

  state: {
    onHealth: by.state.onHealth.of(0.0040483445, 2023),
    invests: by.state.invests.wbInvestmentByOwner.of(0.01456, 2022),
  },

  // Money and banks

  currency: basketCurrency({
    name: 'Syrian pound',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Syria, row "Other managed arrangement", column "Exchange rate anchor, composite"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ managed: 1 }, 2017, {
      at: 'Appendix II.9, pp. 19-23: Syria, row "Other managed arrangement", column "Exchange rate anchor, composite"',
      note: "Preliminary, by the table's note 1. The IMF classified it as of April 2017",
    }),
  },

  banks: {
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(217_700_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SY',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.4049, EUR: 0.2947, USD: 0.3004 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 8% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    agreements: by.abroad.agreements.wtoRta.of(
      { eu_syria: 1977, pafta: 1998, turkey_syria: 2007 },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { eu_syria: '138,', pafta: '16,', turkey_syria: '13,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: words(
          '',
          {
            eu_syria: 'EU - Syrian Arab Republic:',
            pafta: 'Pan-Arab Free Trade Area (PAFTA):',
            turkey_syria: 'Türkiye - Syrian Arab Republic:',
          },
          ' free trade in goods.',
        ),
      },
    ),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 123_200_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart SYR, sum of 70 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { BGR: 32_840_000, CYP: 129_200_000, LBN: 147_000_000 },
        2025,
        {
          note: words('SYR does not report, so this is what ', {
            BGR: 'BGR reports.',
            CYP: 'CYP reports. Many companies there only pass the money on to other countries.',
            LBN: 'LBN reports.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ GBR: 9_513_000_000 }, 2024, {
        at: 'IMF DIP, GBR, reported, INWD_D_NETLA_FALL_ALL, counterpart SYR, 2024',
        note: 'SYR does not report, so this is what GBR reports.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ SAU: 2_188_000_000 }, 2023, {
        at: 'IMF DIP, SAU, reported, INWD_D_NETLA_FALL_ALL, counterpart SYR, 2023',
        note: 'SYR does not report, so this is what SAU reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(23_737_634_640, 2022),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(110_180_384_300, 2022),
    growth: by.economy.growth.of(-0.002024728984, 2022),
    inflation: by.economy.inflation.of(0.1341756532, 2019),
    householdsBuy: by.economy.householdsBuy.worldBank.of(1.122239674, 2022),
    investment: by.economy.investment.worldBank.of(0.03866300515, 2022),
    stateBuys: by.economy.stateBuys.worldBank.of(0.05792595088, 2022),
    exports: by.economy.exports.worldBank.of(0.06777189557, 2022),
    imports: by.economy.imports.worldBank.of(0.2866005259, 2022),
    goesToWorkers: by.economy.goesToWorkers.of(0.34241, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(0.4226, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0659, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0.0637, 2020),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.40737, construction: 0.0060232 }, 2024),
      estimatedBy(method.sectorUn),
    ),
    soldAbroad: estimatedBy(method.miningExportShare),
  },

  companies: {
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.198, 2026),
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
        d1: 0.0385,
        d2: 0.0543,
        d3: 0.0652,
        d4: 0.0753,
        d5: 0.084,
        d6: 0.0949,
        d7: 0.1072,
        d8: 0.1293,
        d9: 0.1424,
        d10: 0.2089,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey HNAP 2022, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.2637, 2022, {
      at: 'PIP pip endpoint, survey HNAP 2022, welfare_type=consumption; gini',
    }),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0385,
        d2: 0.0543,
        d3: 0.0652,
        d4: 0.0753,
        d5: 0.084,
        d6: 0.0949,
        d7: 0.1072,
        d8: 0.1293,
        d9: 0.1424,
        d10: 0.2089,
      },
      2022,
      {
        at: words(
          'PIP pip endpoint, survey HNAP 2022, welfare_type=consumption; ',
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
    online: by.households.online.of(0.3377, 2018),
    electricity: by.households.electricity.of(0.893, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(2.059, 2010),
  },
});

import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { dollar } from '../money/dollar';

export const sintMaarten = placeOnMap({
  name: 'Sint Maarten',
  code: 'SXM',

  // Who lives there

  population: {
    size: by.population.size.of(43_923, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.14805455, '15_64': 0.7071465975, '65_plus': 0.1447988525 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(76.528, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(49.2, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(30.1, 2026, {
      note: 'At the age of 49.2, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      { other: 0.037, christian: 0.822, hindu: 0.052, muslim: 0.011, unaffiliated: 0.079 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/nn, People and Society: Religions',
        note: "The Factbook lists: Protestant 41.9% (Pentecostal 14.7%, Methodist 10.0%, Seventh Day Adventist 6.6%, Baptist 4.7%, Anglican 3.1%, other Protestant 2.8%), Roman Catholic 33.1%, Hindu 5.2%, Christian 4.1%, Jehovah's Witness 1.7%, Evangelical 1.4%, Muslim/Jewish 1.1%, other 1.3% (includes Buddhist, Sikh, Rastafarian), none 7.9%, no response 2.4% (2011 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.SXM,
    netMigration: by.population.netMigration.of(0.0133, 2024),
  },

  // Work and pay

  work: {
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
  },

  // Money and banks

  currency: peggedCurrency({
    name: 'Caribbean guilder',
    to: dollar,
    bank: { rate: by.currency.rate.policyRatesPolicyRateAnchor.of(0.03875, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Curaçao and Saint Maarten, row "Conventional peg", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Curaçao and Saint Maarten, row "Conventional peg", column "Exchange rate anchor, US dollar"',
    }),
  },

  banks: {
    badLoans: by.banks.badLoans.of(0.1120291223, 2022),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(66_550_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SX',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    visitorsSpend: by.abroad.visitorsSpend.of(0.589126, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0384675, 2025),
    sentHome: by.abroad.sentHome.of(0.0284742, 2023),
    sentAway: by.abroad.sentAway.of(0.0618298, 2023),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.003, EUR: 0.073, own: 0, USD: 0.924 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.002, EUR: 0.075, own: 0.101, USD: 0.822 },
      2023,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.006756,
        bonds: 0.00157,
        direct: 0.001243,
        loans: 0.0004001,
        reserves: 0.003543,
        shares: 0,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.02521, bonds: 0.0126, direct: 0.01145, loans: 0.00116, shares: 0 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: table.links.sellsTo.SXM,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: -17840 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart SXM, sum of 63 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ ABW: 27_360_000 }, 2024, {
        at: 'IMF DIP, ABW, reported, INWD_D_NETLA_FALL_ALL, counterpart SXM, 2024',
        note: 'SXM does not report, so this is what ABW reports.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ DOM: 2_200_000, MUS: -58000000 }, 2025, {
        note: words('SXM does not report, so this is what ', {
          DOM: 'DOM reports.',
          MUS: 'MUS reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
        }),
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ NLD: 153_600_000 }, 2023, {
        at: 'IMF DIP, NLD, reported, INWD_D_NETLA_FALL_ALL, counterpart SXM, 2023',
        note: 'SXM does not report, so this is what NLD reports. Many companies there only pass the money on to other countries.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_894_919_827, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(2_483_631_943, 2025),
    growth: by.economy.growth.of(0.035, 2025),
    inflation: by.economy.inflation.of(0.0219201011, 2017),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.704784, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 102.2% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.315825, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 102.2% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.189482, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 102.2% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.700398, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 102.2% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.888845, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 102.2% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0, 2018),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          utilities: 0.026803498383253865,
          construction: 0.02551758120533697,
          info_comms: 0.0378513644982154,
          real_estate: 0.12613951634039372,
          admin_support: 0.03981772973190516,
          public_admin: 0.08545929815954789,
          education: 0.048940244554643096,
          arts_sport: 0.02825526676701516,
          personal_household: 0.010418691213878891,
        },
        2022,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1200, 2022, ISIC Rev. 4 ',
            {
              utilities: 'D and E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              admin_support: 'N',
              public_admin: 'O',
              education: 'P',
              arts_sport: 'R',
              personal_household: 'S and T',
            },
            ' over B.1*g.',
          ),
        },
      ),
      estimatedBy(method.industryAccounts),
    ),
  },

  companies: {
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0036, 2023),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0813, 2026, {
      at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Equity Risk Premium, row St. Maarten',
    }),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
  },

  // Households and homes

  households: {
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    povertyLine: estimatedBy(method.povertyLineGdp),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2225, 2025, {
      note: note.belowPovertyLine10,
    }),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.6066 }, 2011),
  },
});

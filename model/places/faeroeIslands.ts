import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';

export const faeroeIslands = placeOnMap({
  name: 'Faeroe Islands',
  code: 'FRO',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(54_862, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1987000348, '15_64': 0.6234832996, '65_plus': 0.1778166656 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(83.083, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(48, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34, 2026, {
      note: 'At the age of 48.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      { other: 0.098, christian: 0.87, unaffiliated: 0.037 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, europe/fo, People and Society: Religions',
        note: 'The Factbook lists: Christian 87% (predominantly Evangelical Lutheran), other 0.9%, none 3.7%, unspecified 8.9% (2011 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.FRO,
    netMigration: by.population.netMigration.of(0.0114, 2024),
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

  banks: {
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_555_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty FO',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    fuel: by.abroad.fuel.of(-0.0381, 2025, {
      note: 'Exports of fuel 1.1% of GDP, imports 4.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0032, 2025, {
      note: 'Exports of ores and metals 0.1% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.317, 2025, {
      note: 'Exports of food 42.6% of GDP, imports 10.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0427637, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0435032, 2025),
    sentHome: by.abroad.sentHome.of(0.0358778, 2025),
    sentAway: by.abroad.sentAway.of(0.0146639, 2025),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.756,
        bonds: 0.3514,
        derivatives: 0.002949,
        direct: 0.382,
        loans: 0.4145,
        shares: 0.6056,
      },
      2025,
      {
        at: words(
          'IMF IIP, FRO, A_P, ',
          {
            all: 'IIP,',
            bonds: 'P_F3_MV,',
            derivatives: 'F_F7_T,',
            direct: 'D,',
            loans: 'O,',
            shares: 'P_F5_MV,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.399,
        bonds: 0.3321,
        derivatives: 0.002988,
        direct: 0.06315,
        loans: 0.4005,
        shares: 0.6007,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.03298, bonds: 0.005923, direct: 0.01679, loans: 0.001486, shares: 0.008782 },
      2025,
      {
        at: words(
          'IMF BOP, FRO, CD_T, ',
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
      { all: 0.0245, bonds: 0.004739, direct: 0.004935, loans: 0.009148, shares: 0.005678 },
      2025,
    ),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_faroe_islands: 1997 }, 2026, {
        note: 'EU - Faroe Islands: free trade in goods.',
      }),
      by.abroad.agreements.wtoRta.of(
        {
          faroe_islands_norway: 1993,
          faroe_islands_switzerland_liechtenstein: 1995,
          iceland_faroe_islands: 2006,
          turkey_faroe_islands: 2017,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              faroe_islands_norway: '115,',
              faroe_islands_switzerland_liechtenstein: '116,',
              iceland_faroe_islands: '566,',
              turkey_faroe_islands: '501,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: words(
            '',
            {
              faroe_islands_norway: 'Faroe Islands - Norway:',
              faroe_islands_switzerland_liechtenstein:
                'Faroe Islands - Switzerland - Liechtenstein:',
              iceland_faroe_islands: 'Iceland - Faroe Islands:',
              turkey_faroe_islands: 'Türkiye - Faroe Islands:',
            },
            ' free trade in goods.',
          ),
        },
      ),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_faroe_islands: 2021 }, 2026, {
        note: 'United Kingdom - Faroe Islands: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.FRO,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 564_500 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart FRO, sum of 65 small pairs',
        note: 'All pairs come to 2.5 billion dollars, and the total of direct investment abroad in the record by kind to 1.7 billion dollars (2025), a difference of 0.8 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { DNK: 63_750_000, ISL: 14_790_000, LTU: 6_510_000, MOZ: 863_500_000, NLD: 1_556_000_000 },
        2025,
        {
          note: words('FRO does not report, so this is what ', {
            DNK: 'DNK reports.',
            ISL: 'ISL reports.',
            LTU: 'LTU reports.',
            MOZ: 'MOZ reports.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(4_452_035_448, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(4_703_784_105, 2025),
    growth: by.economy.growth.of(0.01937533907, 2025),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4009280679, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2802012171, 2025),
    exports: by.economy.exports.worldBank.of(0.5754156971, 2025),
    imports: by.economy.imports.worldBank.of(0.5301452481, 2025),
    resourceRents: by.economy.resourceRents.of(0, 2021),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.16177,
          mining: 0.000054397,
          utilities: 0.022325,
          construction: 0.064896,
          info_comms: 0.021901,
          real_estate: 0.077929,
          admin_support: 0.013222,
          public_admin: 0.040672,
          education: 0.045896,
        },
        2024,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: withRest(
      joined(
        by.industries.paysEmployees.of(
          {
            agri: 0.366,
            construction: 0.7103,
            info_comms: 0.6747,
            real_estate: 0.0218,
            admin_support: 0.8063,
            public_admin: 0.9991,
            education: 0.9872,
            arts_sport: 0.8337,
            personal_household: 0.8418,
          },
          2024,
          {
            at: words(
              'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
              {
                agri: 'A,',
                construction: 'F,',
                info_comms: 'J,',
                real_estate: 'L,',
                admin_support: 'N,',
                public_admin: 'O,',
                education: 'P,',
                arts_sport: 'R,',
                personal_household: 'S,',
              },
              ' 2024',
            ),
          },
        ),
        by.industries.paysEmployees.of({ mining: 0.9952 }, 2023, {
          at: 'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 B, 2023',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
  },

  companies: {
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0.18, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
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
    povertyLine: estimatedBy(method.povertyLineGdp),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1318, 2025, {
      note: note.belowPovertyLine10,
    }),
    online: by.households.online.of(0.9758, 2017),
    electricity: by.households.electricity.of(1, 2024),
  },
});

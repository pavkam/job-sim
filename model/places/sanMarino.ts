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

export const sanMarino = placeOnMap({
  name: 'San Marino',
  code: 'SMR',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(34_109, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1185047286, '15_64': 0.6500111699, '65_plus': 0.2314841016 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(85.817, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(54.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(32.7, 2026, {
      note: 'At the age of 54.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    cameFrom: by.population.cameFrom.of(
      {
        ALB: 0.007,
        ARG: 0.0163,
        BRA: 0.0055,
        FRA: 0.0055,
        ITA: 0.8565,
        POL: 0.0058,
        ROU: 0.0262,
        RUS: 0.0069,
        UKR: 0.0123,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.00141, 2024),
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
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, San Marino, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.946, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2023),
  },

  // The state

  state: {
    income: estimatedBy(method.stateTaxCoverage),
    spends: by.state.spends.imfOutlookModelled.of(0.21050447, 2025),
    onWelfare: by.state.onWelfare.of(0.170054, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.005579, 2024),
    onHealth: by.state.onHealth.of(0.0574314785, 2023),
    onPolice: by.state.onPolice.of(0.00567178, 2024),
    onPrisons: by.state.onPrisons.of(5.33264e-7, 2024),
    balance: by.state.balance.imfOutlookModelled.of(0.00571664, 2025),
    debt: by.state.debt.imfOutlookModelled.of(0.598069, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.035055, 2025, {
      note: "Interest bill 2.1% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.17% in 2024)",
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.05743, 2024, {
      note: 'End of 2024. loans and deposits 0.0, bonds 0.1, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
  },

  taxation: {
    brings: withRest(
      by.taxation.brings.imfWorld.of(
        { other: 0.0939493, consumption: 0, income: 0, profit: 0, property: 0, trade: 0 },
        2025,
        {
          at: words(
            'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions estimated as 0% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 17.62% of GDP; this kind is ',
            { other: '99.8%', rest: '0.0%' },
            ' of the taxes, applied to tax_revenue',
          ),
        },
      ),
      estimatedBy(method.stateTaxCoverage),
    ),
  },

  // Money and banks

  currency: foreignMoney(
    euro,
    from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: San Marino, row "No separate legal tender", column "Exchange rate anchor, euro"',
      2026,
      note.monetaryRegime,
    ),
  ),

  money: {
    arrangement: by.money.arrangement.of({ foreign: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: San Marino, row "No separate legal tender", column "Exchange rate anchor, euro"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.028, 2026, { note: note.inflationThisYear }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0155, 2025),
    capital: by.banks.capital.of(0.0651, 2025),
    badLoans: by.banks.badLoans.of(0.1479631362, 2025),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(330_900_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SM',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    visitorsSpend: by.abroad.visitorsSpend.of(0.204333, 2023),
    travellersSpend: by.abroad.travellersSpend.of(0.110089, 2023),
    sentHome: by.abroad.sentHome.of(0.0109953, 2023),
    sentAway: by.abroad.sentAway.of(0.119307, 2023),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 3.157,
        bonds: 1.119,
        derivatives: 0.001062,
        direct: 0.4451,
        loans: 0.5827,
        reserves: 0.3521,
        shares: 0.6567,
      },
      2024,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.007,
        bonds: 0.1779,
        derivatives: 0.002701,
        direct: 0.3764,
        loans: 0.4211,
        shares: 0.02895,
      },
      2024,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.07537,
        bonds: 0.02906,
        direct: 0.02275,
        loans: 0.01195,
        reserves: 0.008596,
        shares: 0.003015,
      },
      2024,
    ),
    pays: by.abroad.pays.of(
      { all: 0.06346, bonds: 0.0154, direct: 0.033, loans: 0.01418, shares: 0.0008781 },
      2024,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of({ eu_san_marino: 2002 }, 2026, {
      at: 'Export of all agreements, sheet 1, RTA ID 386, columns Current signatories, Type and Entry into Force',
      note: note.inTradeAgreement87,
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.SMR,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 5_550_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart SMR, sum of 65 small pairs',
        note: 'All pairs come to 0.8 billion dollars, and the total of direct investment abroad in the record by kind to 0.9 billion dollars (2024), a difference of -0.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BEL: 2_350_000,
          BRA: 5_432_000,
          CHN: -4677000,
          CZE: 12_050_000,
          HRV: 46_150_000,
          ITA: 753_500_000,
          LUX: 5_831_000,
          POL: -4998000,
        },
        2025,
        {
          note: words('SMR does not report, so this is what ', {
            BEL: 'BEL reports. Many companies there only pass the money on to other countries.',
            BRA: 'BRA reports.',
            CHN: 'CHN reports. Below zero: the companies there lent more to their owners than the stake is worth.',
            CZE: 'CZE reports.',
            HRV: 'HRV reports.',
            ITA: 'ITA reports.',
            LUX: 'LUX reports. Many companies there only pass the money on to other countries.',
            POL: 'POL reports. Below zero: the companies there lent more to their owners than the stake is worth.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(2_027_243_194, 2023),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(2_668_518_038, 2023),
    growth: by.economy.growth.of(0.004019323715, 2023),
    usualGrowth: by.economy.usualGrowth.of(0.0128, 2031, {
      note: 'Middle of the last three years of the forecast: 1.3, 1.3, 1.3%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01704, 2031, {
      note: 'Middle of the last three years of the forecast: 1.7, 1.7, 1.7%',
    }),
    inflation: by.economy.inflation.of(0.0229519525, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0226617, 2031, {
      note: 'Yearly projections: 2026 2.8%, 2027 2.6%, 2028 2.2%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.028 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.026 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.022 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.3826576251, 2023),
    investment: by.economy.investment.worldBank.of(0.1688288289, 2023),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1414916954, 2023),
    exports: by.economy.exports.worldBank.of(1.859927973, 2023),
    imports: by.economy.imports.worldBank.of(1.549906028, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0, 2020),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.00014432,
          construction: 0.036171,
          info_comms: 0.050854,
          real_estate: 0.054506,
          admin_support: 0.022289,
          public_admin: 0.11597,
          education: 0.0047799,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 100, ISIC rev. 4 ',
            {
              agri: 'A',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              admin_support: 'N',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g, 2024',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.4611,
          construction: 0.6644,
          info_comms: 0.4845,
          real_estate: 0.02819,
          admin_support: 0.5817,
          public_admin: 0.871,
          education: 0.1772,
          arts_sport: 0.2561,
          personal_household: 0.6809,
        },
        2021,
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
            ' 2021',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup),
    ),
  },

  companies: {
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0462, 2025),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0192, 2023),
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
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    online: by.households.online.of(0.9735, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(3.638, 2002),
  },
});

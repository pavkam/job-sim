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

export const aruba = placeOnMap({
  name: 'Aruba',
  code: 'ABW',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(109_545, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1651910585, '15_64': 0.6572042812, '65_plus': 0.1776046603 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(76.5, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(50.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(29.1, 2026, {
      note: 'At the age of 50.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      { other: 0.125, christian: 0.819, unaffiliated: 0.055 },
      2010,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/aa, People and Society: Religions',
        note: "The Factbook lists: Roman Catholic 75.3%, Protestant 4.9% (includes Methodist 0.9%, Adventist 0.9%, Anglican 0.4%, other Protestant 2.7%), Jehovah's Witness 1.7%, other 12%, none 5.5%, unspecified 0.5% (2010 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.ABW,
    netMigration: by.population.netMigration.of(0.00278, 2024),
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.157, 2019, { note: '' }),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.210093, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 20.96% of GDP; over IMF WoRLD revenue G1 2024 (24.99% of GDP): 83.9% of the state income; times the state income of the WEO, 25.05% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.21088682, 2025),
    balance: by.state.balance.imfOutlookModelled.of(0.0396627, 2025),
    debt: by.state.debt.imfOutlookModelled.of(0.64765359, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.058213, 2025, {
      note: 'Interest bill 3.8% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
  },

  taxation: {
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.00373536,
        consumption: 0.0847185,
        income: 0.0361177,
        profit: 0.0280323,
        property: 0.0154092,
        social: 6.95576e-18,
        trade: 0.0420803,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 20.96% of GDP; this kind is ',
          {
            other: '1.8%',
            consumption: '40.3%',
            income: '17.2%',
            profit: '13.3%',
            property: '7.3%',
            social: '0.0%',
            trade: '20.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  },

  // Money and banks

  currency: peggedCurrency({
    name: 'Aruban florin',
    to: dollar,
    bank: { rate: by.currency.rate.policyRatesPolicyRateAnchor.of(0.03875, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Aruba, row "Conventional peg", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Aruba, row "Conventional peg", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.01782, 2026, {
      note: 'From December to December: 2.3%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.028, 2023),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(379_300_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty AW',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    fuel: by.abroad.fuel.of(-0.0221, 2023, {
      note: 'Exports of fuel 0.0% of GDP, imports 2.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0007, 2023, {
      note: 'Exports of ores and metals 0.3% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0851, 2023, {
      note: 'Exports of food 3.0% of GDP, imports 11.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.715918, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.112441, 2025),
    sentHome: by.abroad.sentHome.of(0.0107091, 2025),
    sentAway: by.abroad.sentAway.of(0.0337295, 2025),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.07,
        bonds: 0.1617,
        derivatives: 0,
        direct: 0.2171,
        loans: 0.1352,
        reserves: 0.3981,
        shares: 0.1575,
      },
      2023,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 2.129, bonds: 0.2848, derivatives: 0, direct: 1.454, loans: 0.3901, shares: 0 },
      2023,
    ),
    earns: by.abroad.earns.of({ all: 0.03669, direct: 0.01082, loans: 0.007349 }, 2023, {
      at: words(
        'IMF BOP, ABW, CD_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2023',
      ),
      note: { all: 'The kinds given leave 1.9% of GDP without a name.', rest: '' },
    }),
    pays: by.abroad.pays.of({ all: 0.1179, direct: 0.08375, loans: 0.009178 }, 2023, {
      at: words(
        'IMF BOP, ABW, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2023',
      ),
      note: { all: 'The kinds given leave 2.5% of GDP without a name.', rest: '' },
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.ecOverseasTerritories.of({ eu_oct: 2021 }, 2026),
  },

  links: {
    sellsTo: table.links.sellsTo.ABW,
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 41_610_000 }, 2025, {
        at: 'Sum of 215 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of ABW, 215 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        {
          AUS: 47_200_000,
          CAN: 11_710_000,
          CHE: 5_694_000,
          DEU: 8_990_000,
          FRA: 13_080_000,
          GBR: 35_610_000,
          IRL: 14_670_000,
          LUX: 10_000_000,
          MEX: 5_156_000,
          NLD: 11_640_000,
          USA: 587_300_000,
        },
        2025,
        {
          note: words('Bonds of the state, banks and companies of ', {
            AUS: 'AUS held by residents of ABW as portfolio (stakes under 10%), end of 2025.',
            CAN: 'CAN held by residents of ABW as portfolio (stakes under 10%), end of 2025.',
            CHE: 'CHE held by residents of ABW as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CHE only pass the money on to other countries.',
            DEU: 'DEU held by residents of ABW as portfolio (stakes under 10%), end of 2025.',
            FRA: 'FRA held by residents of ABW as portfolio (stakes under 10%), end of 2025.',
            GBR: 'GBR held by residents of ABW as portfolio (stakes under 10%), end of 2025.',
            IRL: 'IRL held by residents of ABW as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of IRL only pass the money on to other countries.',
            LUX: 'LUX held by residents of ABW as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            MEX: 'MEX held by residents of ABW as portfolio (stakes under 10%), end of 2025.',
            NLD: 'NLD held by residents of ABW as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of NLD only pass the money on to other countries.',
            USA: 'USA held by residents of ABW as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    holdsSharesOf: table.links.holdsSharesOf.ABW,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(4_358_268_325, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(5_947_869_535, 2025),
    growth: by.economy.growth.of(0.03372831055, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01223, 2031, {
      note: 'Middle of the last three years of the forecast: 1.4, 1.2, 1.2%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01965, 2031),
    inflation: by.economy.inflation.of(0.04257462043, 2019),
    inflationExpected: by.economy.inflationExpected.of(0.0199699, 2031, {
      note: 'Yearly projections: 2026 1.8%, 2027 2.2%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.017824 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.022 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.488432, 2024),
    investment: by.economy.investment.unSnaMainAggregates.of(0.255959, 2024),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.178074, 2024),
    exports: by.economy.exports.unSnaMainAggregates.of(0.854685, 2024),
    imports: by.economy.imports.unSnaMainAggregates.of(0.777149, 2024),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.968, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0359, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.0003951467038054864,
          utilities: 0.0432201026784982,
          construction: 0.04160372899198821,
          info_comms: 0.023013940477486332,
          real_estate: 0.08295694988496012,
          admin_support: 0.04309037527007904,
          public_admin: 0.08860978442883408,
          education: 0.02121117683635111,
          arts_sport: 0.027737807487508145,
          personal_household: 0.017693625612663782,
        },
        2023,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2023, ISIC Rev. 4 ',
            {
              agri: 'A',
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
    paysEmployees: by.industries.paysEmployees.of({ personal_household: 1.042 }, 2020, {
      at: 'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 S, 2020',
    }),
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.loanRateUsualGap),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0075, 2022, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, over World Bank NY.GDP.MKTP.CD of the same years',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0708, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0.22, 2026),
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
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    povertyLine: by.households.povertyLine.of(6126, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 17.88 international dollars of 2021 a day',
      note: '17.88 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2229, 2025, {
      note: note.belowPovertyLine10,
    }),
    online: by.households.online.of(0.9717, 2017),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.2884 }, 2010),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.935, 2014),
  },
});

import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { easternCaribbeanDollar } from '../money/easternCaribbeanDollar';

export const antiguaAndBarbuda = placeOnMap({
  name: 'Antigua and Barbuda',
  code: 'ATG',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(94_209, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1746923048, '15_64': 0.7019377232, '65_plus': 0.1233699719 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(77.766, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(45.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.5, 2026, {
      note: 'At the age of 45.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(1.46, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.177, christian: 0.765, unaffiliated: 0.059 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/ac, People and Society: Religions',
        note: 'The Factbook lists: Protestant 68.3% (Anglican 17.6%, Seventh Day Adventist 12.4%, Pentecostal 12.2%, Moravian 8.3%, Methodist 5.6%, Wesleyan Holiness 4.5%, Church of God 4.1%, Baptist 3.6%), Roman Catholic 8.2%, other 12.2%, unspecified 5.5%, none 5.9% (2011 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.ATG,
    netMigration: by.population.netMigration.of(0.00006, 2024),
  },

  // Work and pay

  work: {
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.1182, 2018, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:16714',
    }),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.4089, middle: 0.2134, small: 0.3777 },
      2018,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:16714, making, building, mines and power, and market services, 2018',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 1,253 with unknown size. The shares cover 28,345 with a known size. In manufacturing the total differs from the counts shown by 39 people and the unknown group is blank. We leave that difference unassigned. ILO flags 5–9, 10–19, 20–49, 50 or more in manufacturing as unreliable (U). ILO flags unknown size in construction as unreliable (U). The survey lacks these sizes in mining and utilities — 1 (blank, U), 2–4 (blank, U), 20–49 (blank, U). In mining and utilities the total differs from the counts shown by 120 people. We leave that difference unassigned. ILO flags 5–9, 10–19 in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2020, {
      note: 'Zero means no unemployment benefit scheme or none paying out, as reported to ILO. Only a pandemic year (2020) is published, when many countries paid people they normally do not: probably higher than in a normal year',
    }),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0.396, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Antigua and Barbuda, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1.71',
          y5: '5 years of tenure: 4.29',
          y10: '10 years of tenure: 4.29',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.554, y5: 2.769, y10: 5.538 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Antigua and Barbuda, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 2.4', y5: '5 years of tenure: 12', y10: '10 years of tenure: 24' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.0829, 2023, {
      at: 'EES_XTMP_SEX_RT_A, survey BA:16714, 2023',
    }),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.844, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.091, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.205704, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 19.79% of GDP; over IMF WoRLD revenue G1 2024 (21.55% of GDP): 91.8% of the state income; times the state income of the WEO, 22.40% of GDP (2025)',
      note: note.taxRevenue4,
    }),
    spends: by.state.spends.imfOutlook.of(0.19233347, 2025),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0230815935, 2023),
    balance: by.state.balance.imfOutlook.of(0.0316639, 2025),
    debt: by.state.debt.imfOutlook.of(0.70218352, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.024098, 2025, {
      note: 'Interest bill 1.7% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, ATG: "The government of Antigua and Barbuda does not currently maintain a sovereign wealth fund."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.01939, 2025),
    budgetRule: by.state.budgetRule.eccb2026.of({ number: 1 }, 2026, {
      at: 'Saint Lucia’s debt strategy, 7 July 2023, p. 9, and Antigua and Barbuda’s 2 March 2023 budget, published 6 March. ECCU public debt goal of 60% of GDP by 2035.',
    }),
    ruleLimits: by.state.ruleLimits.eccb2026.of({ union: { debt: 0.6 } }, 2026, {
      at: 'Saint Lucia’s debt strategy, 7 July 2023, p. 9, and Antigua and Barbuda’s 2 March 2023 budget, published 6 March. ECCU public debt goal of 60% of GDP by 2035.',
    }),
  },

  taxation: {
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.117069,
        income: 0.0000374425,
        profit: 0.020066,
        property: 0.014478,
        social: 0.0311712,
        trade: 0.0228816,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 19.79% of GDP; this kind is ',
          {
            consumption: '56.9%',
            profit: '9.8%',
            property: '7.0%',
            social: '15.2%',
            trade: '11.1%',
            rest: '0.0%',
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
      at: 'Appendix II.9, pp. 19-23: Antigua and Barbuda, row "Currency board", column "Exchange rate anchor, US dollar", ECCU',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.03623, 2026, {
      note: 'From December to December: 4.5%',
    }),
    aim: by.money.aim.eccbPeg.of({ promise: 1 }, 2017),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0133, 2025),
    capital: by.banks.capital.of(0.1278, 2025),
    badLoans: by.banks.badLoans.of(0.0335038, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(38_650_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty AG',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    fuel: by.abroad.fuel.of(-0.0026, 2024, {
      note: 'Exports of fuel 0.0% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0036, 2024, {
      note: 'Exports of ores and metals 0.0% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0924, 2024, {
      note: 'Exports of food 1.3% of GDP, imports 10.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.453812, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0428273, 2025),
    sentHome: by.abroad.sentHome.of(0.00979667, 2025),
    sentAway: by.abroad.sentAway.of(0.0161567, 2025),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.7496,
        bonds: 0.1847,
        derivatives: 0,
        direct: 0.05046,
        loans: 0.3129,
        reserves: 0.1548,
        shares: 0.04659,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.927, bonds: 0.05809, derivatives: 0, direct: 1.278, loans: 0.5797, shares: 0.01067 },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.012,
        bonds: 0.007747,
        direct: 0.0001637,
        loans: 0.003467,
        reserves: 0,
        shares: 0.0006244,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.045, bonds: 0.002431, direct: 0.03029, loans: 0.01228, shares: 0 },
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
    sellsTo: table.links.sellsTo.ATG,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 7_473_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart ATG, sum of 57 small pairs',
        note: 'All pairs come to 0.2 billion dollars, and the total of direct investment abroad in the record by kind to 0.1 billion dollars (2025), a difference of 0.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BGR: 12_610_000,
          CAN: 12_400_000,
          CHN: 32_770_000,
          CYP: 4_203_000,
          IND: 7_977_000,
          ITA: 8_938_000,
          MUS: 35_000_000,
          NLD: 8_225_000,
          SGP: 61_600_000,
          TUR: 29_000_000,
        },
        2025,
        {
          note: words('ATG does not report, so this is what ', {
            BGR: 'BGR reports.',
            CAN: 'CAN reports.',
            CHN: 'CHN reports.',
            CYP: 'CYP reports. Many companies there only pass the money on to other countries.',
            IND: 'IND reports.',
            ITA: 'ITA reports.',
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
            SGP: 'SGP reports. Many companies there only pass the money on to other countries.',
            TUR: 'TUR reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(2_249_425_926, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(3_281_780_428, 2025),
    growth: by.economy.growth.of(0.02074833773, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02508, 2031),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01957, 2031),
    inflation: by.economy.inflation.of(0.01368735275, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0242881, 2031, {
      note: 'Yearly projections: 2026 3.6%, 2027 3.1%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.036235 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.031043 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.019706 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.019626 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.019626 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.019626 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.497251, 2024),
    investment: by.economy.investment.unSnaMainAggregates.of(0.334523, 2024),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.154042, 2024),
    exports: by.economy.exports.unSnaMainAggregates.of(0.594982, 2024),
    imports: by.economy.imports.unSnaMainAggregates.of(0.580798, 2024),
    capitalPerGdp: by.economy.capitalPerGdp.of(7.191, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0274, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.016112,
          mining: 0.0050014,
          utilities: 0.019731,
          construction: 0.122,
          info_comms: 0.011767,
          real_estate: 0.050442,
          admin_support: 0.010037,
          public_admin: 0.069848,
          education: 0.036431,
        },
        2024,
      ),
      estimatedBy(method.sectorAccounts),
    ),
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0639, 2025),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0001, 2023),
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.30369, 2025),
  },

  farms: {
    workers: estimatedBy(method.farmStatus),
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
    homes: estimatedBy(method.tenantsFilled),
    povertyLine: by.households.povertyLine.of(4264, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 12.107 international dollars of 2021 a day',
      note: '12.11 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2365, 2025, {
      note: note.belowPovertyLine10,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1397,
        couple_children: 0.2516,
        couple: 0.08843,
        parent_alone: 0.1177,
        wider: 0.4025,
      },
      2023,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:16714, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2023',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9159,
          couple_children: 0.9672,
          couple: 0.9456,
          parent_alone: 0.8552,
          wider: 0.9123,
        },
        women: {
          alone: 0.877,
          couple_children: 0.8793,
          couple: 0.7762,
          parent_alone: 0.931,
          wider: 0.8542,
        },
      },
      2023,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:16714, ',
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
          ' 2023',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.7273, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.3318 }, 2001),
    taxOfGdp: by.homes.taxOfGdp.of(0.004606, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(10.716, 2023),
  },
});

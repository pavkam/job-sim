import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { foreignMoney } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { australianDollar } from '../money/australianDollar';

export const tuvalu = placeOnMap({
  name: 'Tuvalu',
  code: 'TUV',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(9492, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.330225453, '15_64': 0.5993468184, '65_plus': 0.07042772861 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(67.259, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(40.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(32, 2026, {
      note: 'At the age of 40.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      { other: 0.054, christian: 0.942, unaffiliated: 0.004 },
      2017,
      {
        at: 'The World Factbook, edition of January 2026, australia-oceania/tv, People and Society: Religions',
        note: "The Factbook lists: Protestant 92.7% (Congregational Christian Church of Tuvalu 85.9%, Brethren 2.8%, Seventh Day Adventist 2.5%, Assemblies of God 1.5%), Baha'i 1.5%, Jehovah's Witness 1.5%, other 3.9%, none or refused 0.4% (2017 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { FJI: 0.2317, KIR: 0.2602, NRU: 0.0203, USA: 0.0122, WSM: 0.0081 },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.02824, 2024),
  },

  // Work and pay

  work: {
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.17849, 2022, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey AA:1732',
    }),
    bornAbroad: by.work.bornAbroad.of(0.2033, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey AA:1732, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0124, 2017, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2017, survey AA:1732, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    informalByIsco: by.jobs.informalByIsco.of(
      { '1': 0.1293, '2': 0.1051, '3': 0.1405, '4': 0.1769, '5': 0.1672, '7': 0.2191, '9': 0.1671 },
      2022,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, TUV, AA:1732, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.TUV,
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, { note: note.benefitCoverage3 }),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2019),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.423, 2019),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.17647, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 17.38% of GDP; over IMF WoRLD revenue G1 2024 (110.18% of GDP): 15.8% of the state income; times the state income of the WEO, 111.86% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.86023862, 2025),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.1972272301, 2023),
    balance: by.state.balance.imfOutlook.of(0.25839021, 2025),
    debt: by.state.debt.imfOutlook.of(0.02822918, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.10284, 2025, {
      note: 'Interest bill 0.3% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0, 2023),
  },

  taxation: {
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0,
        consumption: 0.0535323,
        income: 0.0523543,
        profit: 0.0373764,
        property: 0,
        social: 0.00402015,
        trade: 0.0291873,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 17.38% of GDP; this kind is ',
          {
            consumption: '30.3%',
            income: '29.7%',
            profit: '21.2%',
            social: '2.3%',
            trade: '16.5%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  },

  // Money and banks

  currency: foreignMoney(
    australianDollar,
    from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Tuvalu, row "No separate legal tender", column "Exchange rate anchor, other"',
      2026,
      note.monetaryRegime,
    ),
    from.imfErAnchor.at(
      'IMF ER, XDC_USD, PA_RT, monthly, TUV over AUS, 2024-M01 to 2026-M10',
      2026,
      note.anchorCurrency,
    ),
  ),

  money: {
    arrangement: by.money.arrangement.of({ foreign: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Tuvalu, row "No separate legal tender", column "Exchange rate anchor, other"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.04251, 2026, {
      note: 'From December to December: 4.3%',
    }),
  },

  banks: {
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(462_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty TV',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    visitorsSpend: by.abroad.visitorsSpend.of(0.147662, 2023),
    travellersSpend: by.abroad.travellersSpend.of(0.179192, 2023),
    sentHome: by.abroad.sentHome.of(0.0443478, 2023),
    sentAway: by.abroad.sentAway.of(0.0380344, 2023),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 5.206,
        bonds: 0,
        derivatives: 0,
        direct: -0.07016,
        loans: 0.0215,
        reserves: 1.455,
        shares: 3.8,
      },
      2023,
      {
        note: {
          direct: 'Below zero, as losses or loans the other way round are taken off.',
          rest: '',
        },
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.1542, bonds: 0, derivatives: 0, direct: 0, loans: 0.1542, shares: 0 },
      2023,
    ),
    earns: by.abroad.earns.of(
      { all: 0.1822, bonds: 0, direct: 0, loans: 0, reserves: 0.0121, shares: 0.1701 },
      2023,
    ),
    pays: by.abroad.pays.of(
      { all: 0.000453, bonds: 0, direct: 0, loans: 0.000453, shares: 0 },
      2023,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of({ pacer_plus: 2022, picta: 2008 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { pacer_plus: '683,', picta: '582,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: words(
        'Pacific ',
        {
          pacer_plus: 'Agreement on Closer Economic Relations Plus (PACER Plus):',
          picta: 'Island Countries Trade Agreement (PICTA):',
        },
        ' free trade in goods.',
      ),
    }),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    ownsCompaniesIn: by.links.ownsCompaniesIn.imfDip.of({ other: 50_570 }, 2025, {
      at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart TUV, sum of 67 small pairs',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(70232049.27, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(68937069.07, 2025),
    growth: by.economy.growth.of(0.05263157895, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01833, 2031, {
      note: 'Middle of the last three years of the forecast: 2.0, 1.8, 1.6%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02484, 2031, {
      note: note.trendGrowthPrices2,
    }),
    inflation: by.economy.inflation.of(0.005005807432, 2011),
    inflationExpected: by.economy.inflationExpected.of(0.0287565, 2031, {
      note: 'Yearly projections: 2026 4.3%, 2027 3.0%, 2028 2.5%, 2029 2.5%, 2030 2.5%, 2031 2.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.042511 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.030148 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.025 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.025 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.025 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.025 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.696539, 2024),
    investment: by.economy.investment.unSnaMainAggregates.of(0.157004, 2024),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.86958, 2024),
    exports: by.economy.exports.unSnaMainAggregates.of(0.0646875, 2024),
    imports: by.economy.imports.unSnaMainAggregates.of(0.787811, 2024),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.06521,
          mining: 0.00019594,
          utilities: 0.012349,
          construction: 0.13328,
          info_comms: 0.014164,
          real_estate: 0.089547,
          public_admin: 0.15664,
          education: 0.097449,
        },
        2020,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D+E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g, 2020',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.TUV,
      estimatedBy(method.kindPayGroup),
    ),
  },

  companies: {
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.1499, 2023),
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  farms: {
    workers: by.farms.workers.of(
      { alone: 0.1333, employees: 0.5048, employers: 0.05238, helping: 0.3095 },
      2022,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, AA:1732, ECO_AGGREGATE_AGR, 2022',
        note: '3% had no clear status and are spread like the rest',
      },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0268,
        d2: 0.0392,
        d3: 0.0486,
        d4: 0.0593,
        d5: 0.0694,
        d6: 0.0801,
        d7: 0.0968,
        d8: 0.1162,
        d9: 0.1559,
        d10: 0.3077,
      },
      2010,
      {
        at: words('PIP pip endpoint, survey HIES 2010, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2010, 16 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.3914, 2010, {
      at: 'PIP pip endpoint, survey HIES 2010, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2010, 16 years old: it may no longer show how income is shared today',
    }),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0268,
        d2: 0.0392,
        d3: 0.0486,
        d4: 0.0593,
        d5: 0.0694,
        d6: 0.0801,
        d7: 0.0968,
        d8: 0.1162,
        d9: 0.1559,
        d10: 0.3077,
      },
      2010,
      {
        at: words(
          'PIP pip endpoint, survey HIES 2010, welfare_type=consumption; ',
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
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2010, 16 years old: it may no longer show how income is shared today',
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
    povertyLine: by.households.povertyLine.of(2476, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 6.562 international dollars of 2021 a day',
      note: '6.56 a day in international dollars of 2021. The newest survey is of 2010, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2439, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2010, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.01778,
        couple_children: 0.2331,
        couple: 0.02744,
        parent_alone: 0.01121,
        wider: 0.7105,
      },
      2022,
      {
        at: words(
          'GED_TWAP_HHT_NB, AA:1732, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2022',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.6579,
          couple_children: 0.7378,
          couple: 0.7297,
          parent_alone: 0.6667,
          wider: 0.6506,
        },
        women: {
          alone: 0.5,
          couple_children: 0.5363,
          couple: 0.4706,
          parent_alone: 0.6471,
          wider: 0.4841,
        },
      },
      2022,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, AA:1732, ',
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
          ' 2022',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.352, 2017),
    electricity: by.households.electricity.of(1, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(18.291, 2012),
  },
});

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

export const kiribati = placeOnMap({
  name: 'Kiribati',
  code: 'KIR',
  region: 'Asia and the Pacific',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(136_488, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3436443363, '15_64': 0.6126047249, '65_plus': 0.04375093872 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(66.6, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(36.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.2, 2026, {
      note: note.yearsLeftAtMiddleAge3,
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(17.47, 2021),
    beliefs: by.population.beliefs.of({ other: 0.038, christian: 0.962 }, 2020, {
      at: 'The World Factbook, edition of January 2026, australia-oceania/kr, People and Society: Religions',
      note: "The Factbook lists: Roman Catholic 58.9%, Kiribati Uniting Church 21.2%, Kiribati Protestant Church 8.4%, Church of Jesus Christ 5.6%, Seventh Day Adventist 2.1%, Baha'i 2.1%, other 1.7% (2020 est.). We add up the groups it names into seven.",
    }),
    cameFrom: by.population.cameFrom.of(
      { AUS: 0.0276, FJI: 0.1699, GBR: 0.0021, NRU: 0.5073, NZL: 0.0179, TUV: 0.0996, USA: 0.0133 },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00453, 2024),
  },

  // Work and pay

  work: {
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.51118, 2023, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:15723',
    }),
    bornAbroad: by.work.bornAbroad.of(0.0185, 2023, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2023, survey BB:15723, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0024, 2020, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2020, survey AA:1326, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.1761,
        '2': 0.2126,
        '3': 0.1485,
        '4': 0.2374,
        '5': 0.4881,
        '6': 0.812,
        '7': 0.3752,
        '8': 0.4697,
        '9': 0.6105,
      },
      2023,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, KIR, BB:15723, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        A: 0.0307,
        F: 0.2167,
        G: 0.0269,
        H: 0.3627,
        I: 0.056,
        M: 0,
        O: 0.9716,
        P: 0.9537,
        Q: 1,
        S: 0.8508,
      },
      2023,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, KIR, BB:15723, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, { note: note.benefitCoverage3 }),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0.692, y5: 0.923, y10: 0.923 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Kiribati, Notice period for redundancy dismissal, ',
        { y1: '1 year of tenure: 3', y5: '5 years of tenure: 4', y10: '10 years of tenure: 4' },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.37, 2023, {
      at: 'EES_XTMP_SEX_RT_A, survey BB:15723, 2023',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.938, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.17284, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 17.83% of GDP; over IMF WoRLD revenue G1 2024 (76.08% of GDP): 23.4% of the state income; times the state income of the WEO, 73.73% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.88218592, 2025),
    onWelfare: by.state.onWelfare.of(0.161422, 2023),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0858790588, 2023),
    balance: by.state.balance.imfOutlookModelled.of(-0.14492298, 2025),
    debt: by.state.debt.imfOutlookModelled.of(0.07950641, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.055861, 2023, {
      note: "Interest paid by the central government, 0.6% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.47% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.3834, 2025, {
      note: 'End of 2025. loans and deposits 0.0, bonds 0.0, shares 0.1 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
  },

  taxation: {
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.0975123,
        income: 0.0470212,
        profit: 0.0283062,
        property: 0,
        social: 0,
        trade: 0,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 17.83% of GDP; this kind is ',
          { consumption: '56.4%', income: '27.2%', profit: '16.4%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  },

  // Money and banks

  currency: foreignMoney(
    australianDollar,
    from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Kiribati, row "No separate legal tender", column "Exchange rate anchor, other"',
      2026,
      note.monetaryRegime,
    ),
    from.imfErAnchor.at(
      'IMF ER, XDC_USD, PA_RT, monthly, KIR over AUS, 2024-M01 to 2026-M10',
      2026,
      note.anchorCurrency,
    ),
  ),

  money: {
    arrangement: by.money.arrangement.of({ foreign: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Kiribati, row "No separate legal tender", column "Exchange rate anchor, other"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.04513, 2026, {
      note: 'From December to December: 4.1%',
    }),
  },

  banks: {
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(256_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty KI',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.07228, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    fuel: by.abroad.fuel.of(-0.0775, 2021),
    metals: by.abroad.metals.of(-0.0023, 2021),
    food: by.abroad.food.of(-0.2253, 2021, {
      note: 'Exports of food 3.1% of GDP, imports 25.6%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00604197, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0502409, 2025),
    sentHome: by.abroad.sentHome.of(0.0590781, 2025),
    sentAway: by.abroad.sentAway.of(0.00282893, 2025),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 4.311, bonds: 0.06362, loans: 0.156, reserves: 3.778, shares: 0.3137 },
      2025,
      {
        at: words(
          'IMF IIP, KIR, A_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', loans: 'O,', reserves: 'R,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.3427, direct: 0.1168, loans: 0.2258 },
      2025,
      {
        at: words(
          'IMF IIP, KIR, L_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.1685, direct: 0.00004613, loans: 0.03079, reserves: 0.1287, shares: 0.008981 },
      2025,
      {
        at: words(
          'IMF BOP, KIR, CD_T, ',
          {
            all: '_T_F_D4P,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            reserves: 'R_F_D4P,',
            shares: 'P_F5_D4S,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of({ all: 0.0204, direct: 0.01962, loans: 0.0007778 }, 2025, {
      at: words(
        'IMF BOP, KIR, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of({ pacer_plus: 2020, picta: 2003 }, 2026, {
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
    sellsTo: table.links.sellsTo.KIR,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 133_100 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart KIR, sum of 66 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ CHN: 2_493_000, MUS: -2000000 }, 2025, {
        note: words('KIR does not report, so this is what ', {
          CHN: 'CHN reports.',
          MUS: 'MUS reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
        }),
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(382771502.6, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(532882725.5, 2025),
    growth: by.economy.growth.of(0.0527114274, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02109, 2031, {
      note: 'Middle of the last three years of the forecast: 2.2, 2.1, 2.1%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01883, 2031, {
      note: 'Middle of the last three years of the forecast: 2.0, 1.9, 1.7%',
    }),
    inflation: by.economy.inflation.of(0.06511304419, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0264789, 2031, {
      note: 'Yearly projections: 2026 4.5%, 2027 3.1%, 2028 2.5%, 2029 2.0%, 2030 2.0%, 2031 1.8%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.045128 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.031 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.025 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.018 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(1.061967594, 2025),
    investment: by.economy.investment.worldBank.of(0.2874142077, 2025),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.590433, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: share of GDP, year 2024',
      note: 'Taken from the UN because its parts add up to GDP and the World Bank series does not (found by the review)',
    }),
    exports: by.economy.exports.worldBank.of(0.06739273557, 2025),
    imports: by.economy.imports.worldBank.of(0.9699059551, 2025),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0.0004, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.27187,
          mining: 0.0026664,
          utilities: 0.012681,
          construction: 0.05203,
          info_comms: 0.015773,
          real_estate: 0.082788,
          public_admin: 0.15474,
          education: 0.069973,
        },
        2023,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 300, ISIC rev. 4 ',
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
            ' over B.1*g, 2023',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.KIR,
      estimatedBy(method.kindPayGroup),
    ),
  },

  companies: {
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0177, 2023),
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  farms: {
    workers: by.farms.workers.of(
      { alone: 0.7781, employees: 0.122, employers: 0.004904, helping: 0.09499 },
      2020,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, AA:1326, ECO_AGGREGATE_AGR, 2020',
        note: note.farmWorkersByStatus4,
      },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0439,
        d2: 0.058,
        d3: 0.0679,
        d4: 0.0764,
        d5: 0.0845,
        d6: 0.0943,
        d7: 0.1046,
        d8: 0.1191,
        d9: 0.1421,
        d10: 0.2091,
      },
      2023,
      {
        at: words('PIP pip endpoint, survey HIES 2023.42, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.2474, 2023, {
      at: 'PIP pip endpoint, survey HIES 2023.42, welfare_type=consumption; gini',
    }),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0439,
        d2: 0.058,
        d3: 0.0679,
        d4: 0.0764,
        d5: 0.0845,
        d6: 0.0943,
        d7: 0.1046,
        d8: 0.1191,
        d9: 0.1421,
        d10: 0.2091,
      },
      2023,
      {
        at: words(
          'PIP pip endpoint, survey HIES 2023.42, welfare_type=consumption; ',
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
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    povertyLine: by.households.povertyLine.of(1471, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 5.451 international dollars of 2021 a day',
      note: '5.45 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1547, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.01227,
        couple_children: 0.2885,
        couple: 0.04089,
        parent_alone: 0.01942,
        wider: 0.6389,
      },
      2020,
      {
        at: words(
          'GED_TWAP_HHT_NB, AA:1326, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2020',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.7055,
          couple_children: 0.7201,
          couple: 0.6738,
          parent_alone: 0.7243,
          wider: 0.608,
        },
        women: {
          alone: 0.6847,
          couple_children: 0.467,
          couple: 0.5014,
          parent_alone: 0.6438,
          wider: 0.4528,
        },
      },
      2020,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, AA:1326, ',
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
          ' 2020',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.8944, 2024),
    electricity: by.households.electricity.of(0.977, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.084 }, 2015),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(7.125, 2012),
  },
});

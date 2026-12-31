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

export const nauru = placeOnMap({
  name: 'Nauru',
  code: 'NRU',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(12_025, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3715438028, '15_64': 0.5983534988, '65_plus': 0.03010269843 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(62.279, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(36.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31.8, 2026, {
      note: note.yearsLeftAtMiddleAge3,
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      { other: 0.045, christian: 0.943, unaffiliated: 0.013 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, australia-oceania/nr, People and Society: Religions',
        note: 'The Factbook lists: Protestant 60.4% (Nauruan Congregational 34.7%, Assemblies of God 11.6%, Pacific Light House 6.3%, Nauru Independent 3.6%, Baptist 1.5, Seventh Day Adventist 1.3%, other Protestant 1.4%), Roman Catholic 33.9%, other 4.2%, none 1.3%, no answer 0.3% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        AUS: 0.0196,
        CHN: 0.104,
        FJI: 0.0479,
        IRN: 0.1617,
        KIR: 0.1095,
        LKA: 0.0608,
        NZL: 0.0012,
        PHL: 0.0294,
        SLB: 0.0334,
        TUV: 0.0169,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.01188, 2024),
  },

  // Work and pay

  work: {
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.35038, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:14049',
    }),
    bornAbroad: by.work.bornAbroad.of(0.0763, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BB:14049, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0611, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey AA:1513, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    informalByIsco: by.jobs.informalByIsco.of({ '3': 0.2172, '5': 0.5401, '9': 0.4861 }, 2024, {
      at: 'EES_TEES_SEX_IFL_OCU_NB_A, NRU, BB:14049, both sexes, informal over all, ISCO-08 major groups',
    }),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        A: 0.4369,
        B: 0.8361,
        D: 0.8721,
        H: 0.8,
        I: 0.4333,
        K: 0.7887,
        N: 0.4099,
        O: 0.9141,
        P: 0.9305,
        Q: 0.6577,
        T: 0,
      },
      2013,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, NRU, BB:14049, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2022),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.0515, 2024, {
      at: 'EES_XTMP_SEX_RT_A, survey BB:14049, 2024',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2018),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.183, 2019),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.131397, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 15.10% of GDP; over IMF WoRLD revenue G1 2024 (151.92% of GDP): 9.9% of the state income; times the state income of the WEO, 132.23% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(1.2872031, 2025),
    onWelfare: by.state.onWelfare.of(0.051544, 2018),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0, 2018),
    onHealth: by.state.onHealth.of(0.1523276997, 2023),
    onPolice: by.state.onPolice.of(0.0166833, 2018),
    onPrisons: by.state.onPrisons.of(0.00362595, 2018),
    balance: by.state.balance.imfOutlook.of(0.03514464, 2025),
    debt: by.state.debt.imfOutlook.of(0.12156616, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.0032552, 2024, {
      note: "Interest paid by the central government, 0.1% of GDP over all gross debt. The IMF's bill after interest received is below zero here: the state earns more interest than it pays. What regions and towns pay is not in it",
    }),
    assetsAbroad: by.state.assetsAbroad.of(1.616, 2024, {
      at: 'IMF IIP, assets, NRU, 2024: O_FL1_S13 + P_F5_S13_MV',
      note: 'End of 2024. loans and deposits 0.0, shares 0.2 billion dollars. Not reported: bonds, so the whole may be larger. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
  },

  taxation: {
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0704925,
        consumption: 0.0139761,
        income: 0,
        profit: 0,
        property: 0,
        social: 0,
        trade: 0.0469282,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 15.10% of GDP; this kind is ',
          { other: '53.6%', consumption: '10.6%', trade: '35.7%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  },

  // Money and banks

  currency: foreignMoney(
    australianDollar,
    from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Nauru, row "No separate legal tender", column "Exchange rate anchor, other"',
      2026,
      note.monetaryRegime,
    ),
    from.imfErAnchor.at(
      'IMF ER, XDC_USD, PA_RT, monthly, NRU over AUS, 2024-M01 to 2026-M10',
      2026,
      note.anchorCurrency,
    ),
  ),

  money: {
    arrangement: by.money.arrangement.of({ foreign: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Nauru, row "No separate legal tender", column "Exchange rate anchor, other"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.0566, 2026),
  },

  banks: {
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(88_350_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty NR',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    visitorsSpend: by.abroad.visitorsSpend.of(0.0058979, 2024),
    travellersSpend: by.abroad.travellersSpend.of(0.177277, 2024),
    sentHome: by.abroad.sentHome.of(0.0133175, 2024),
    sentAway: by.abroad.sentAway.of(0.155991, 2024),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 2.481, direct: 0.2235, loans: 0.6252, reserves: 0.3117, shares: 1.321 },
      2024,
      {
        at: words(
          'IMF IIP, NRU, A_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,', reserves: 'R,', shares: 'P_F5_MV,' },
          ' US dollars, 2024',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.5578, direct: 0.05653, loans: 0.5013 },
      2024,
      {
        at: words(
          'IMF IIP, NRU, L_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,' },
          ' US dollars, 2024',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.03023, direct: -0.01703, loans: 0.001424, reserves: 0.003308, shares: 0.04253 },
      2024,
      {
        at: words(
          'IMF BOP, NRU, CD_T, ',
          {
            all: '_T_F_D4P,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            reserves: 'R_F_D4P,',
            shares: 'P_F5_D4S,',
          },
          ' US dollars, 2024',
        ),
        note: {
          direct: 'Below zero, as losses or loans the other way round are taken off.',
          rest: '',
        },
      },
    ),
    pays: by.abroad.pays.of({ all: 0.04436, direct: 0.0314, loans: 0.01296, shares: 0 }, 2024, {
      at: words(
        'IMF BOP, NRU, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,', shares: 'P_F5_D4S,' },
        ' US dollars, 2024',
      ),
    }),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of({ picta: 2003 }, 2026, {
      at: 'Export of all agreements, sheet 1, RTA ID 582, columns Current signatories, Type and Entry into Force',
      note: note.inTradeAgreement117,
    }),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 97_970 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart NRU, sum of 66 small pairs',
        note: 'All pairs come to 0 billion dollars, and the total of direct investment abroad in the record by kind to 0 billion dollars (2024), a difference of -0 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { AZE: 4_131_000, CHN: 911_900, GRC: 567_300, NLD: 28_200_000 },
        2025,
        {
          note: words('NRU does not report, so this is what ', {
            AZE: 'AZE reports.',
            CHN: 'CHN reports.',
            GRC: 'GRC reports.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(176040043.9, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(170760853.5, 2025),
    growth: by.economy.growth.of(0.02142857143, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01982, 2031, {
      note: 'Middle of the last three years of the forecast: 2.0, 2.0, 2.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02055, 2031, {
      note: 'Middle of the last three years of the forecast: 2.2, 2.0, 2.1%',
    }),
    inflation: by.economy.inflation.of(-0.00124750499, 2012),
    inflationExpected: by.economy.inflationExpected.of(0.0349752, 2031, {
      note: 'Yearly projections: 2026 5.7%, 2027 4.3%, 2028 3.4%, 2029 2.7%, 2030 2.5%, 2031 2.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.056598 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.042569 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.034405 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.027068 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.024594 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.025 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(1.03837, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 98.8% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.290462, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 98.8% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.590433, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 98.8% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.0451739, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 98.8% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.976261, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 98.8% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.023882, construction: 0.029924 }, 2024),
      estimatedBy(method.sectorUn),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.NRU,
      estimatedBy(method.kindPayGroup),
    ),
  },

  companies: {
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  farms: {
    workers: estimatedBy(method.farmStatus),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.034,
        d2: 0.0457,
        d3: 0.0573,
        d4: 0.0676,
        d5: 0.0767,
        d6: 0.0883,
        d7: 0.1029,
        d8: 0.1209,
        d9: 0.1531,
        d10: 0.2534,
      },
      2012,
      {
        at: words('PIP pip endpoint, survey HIES 2012.69, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2012, 14 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.3236, 2012, {
      at: 'PIP pip endpoint, survey HIES 2012.69, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2012, 14 years old: it may no longer show how income is shared today',
    }),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.034,
        d2: 0.0457,
        d3: 0.0573,
        d4: 0.0676,
        d5: 0.0767,
        d6: 0.0883,
        d7: 0.1029,
        d8: 0.1209,
        d9: 0.1531,
        d10: 0.2534,
      },
      2012,
      {
        at: words(
          'PIP pip endpoint, survey HIES 2012.69, welfare_type=consumption; ',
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
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2012, 14 years old: it may no longer show how income is shared today',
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
    povertyLine: by.households.povertyLine.of(1905, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.936 international dollars of 2021 a day',
      note: '4.94 a day in international dollars of 2021. The newest survey is of 2012, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2205, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2012, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02479,
        couple_children: 0.2815,
        couple: 0.03048,
        parent_alone: 0.02996,
        wider: 0.6333,
      },
      2021,
      {
        at: words(
          'GED_TWAP_HHT_NB, AA:1513, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2021',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.875,
          couple_children: 0.8464,
          couple: 0.8393,
          parent_alone: 0.9429,
          wider: 0.8505,
        },
        women: {
          alone: 0.875,
          couple_children: 0.6814,
          couple: 0.7419,
          parent_alone: 0.8272,
          wider: 0.6914,
        },
      },
      2021,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, AA:1513, ',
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
          ' 2021',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.8301, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },
});

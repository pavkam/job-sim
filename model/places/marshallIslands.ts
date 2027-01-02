import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { foreignMoney } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { dollar } from '../money/dollar';

export const marshallIslands = placeOnMap({
  name: 'Marshall Islands',
  code: 'MHL',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(36_282, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3389421752, '15_64': 0.6123008654, '65_plus': 0.04875695937 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(67.075, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(40.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31.5, 2026, {
      note: 'At the age of 40.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      { other: 0.033, christian: 0.956, unaffiliated: 0.011 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, australia-oceania/rm, People and Society: Religions',
        note: "The Factbook lists: Protestant 79.3% (United Church of Christ 47.9%, Assembly of God 14.1%, Full Gospel 5%, Bukot Nan Jesus 3%, Salvation Army 2.3%, Reformed Congressional Church 2.2%, Seventh Day Adventist 1.7%, New Beginning Church 1.4%, other Protestant 1.6%), Roman Catholic 9.3%, Church of Jesus Christ 5.7%, Jehovah's Witness 1.3%, other 3.3%, none 1.1% (2021 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { CHN: 0.0964, FJI: 0.0354, FSM: 0.0746, KIR: 0.0834, PHL: 0.1641, USA: 0.437 },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.04514, 2024),
  },

  // Work and pay

  work: {
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.31536, 2021, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey AA:1406',
    }),
    bornAbroad: by.work.bornAbroad.of(0.1867, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey AA:1406, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0807, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey AA:1406, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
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
        '1': 0.0807,
        '2': 0.0454,
        '3': 0.0612,
        '4': 0.0744,
        '5': 0.1517,
        '6': 0.5597,
        '7': 0.1492,
        '8': 0.2568,
        '9': 0.1253,
      },
      2021,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, MHL, AA:1406, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.MHL,
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2022),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Marshall Islands, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.627, 2019),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.336651, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 30.49% of GDP; over IMF WoRLD revenue G1 2024 (72.31% of GDP): 42.2% of the state income; times the state income of the WEO, 79.85% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.75052624, 2025),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.1006006145, 2023),
    balance: by.state.balance.imfOutlook.of(0.04793172, 2025),
    debt: by.state.debt.imfOutlook.of(0.08750792, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.014965, 2025, {
      note: "Interest bill 0.1% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (1.27% in 2020)",
    }),
  },

  taxation: {
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00989031,
        consumption: 0.0442847,
        income: 0.104953,
        profit: 0,
        property: 0.000966067,
        social: 0.135305,
        trade: 0.0412519,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 30.49% of GDP; this kind is ',
          {
            other: '2.9%',
            consumption: '13.2%',
            income: '31.2%',
            profit: '0.0%',
            property: '0.3%',
            social: '40.2%',
            trade: '12.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  },

  // Money and banks

  currency: foreignMoney(
    dollar,
    from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Marshall Islands, row "No separate legal tender", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  ),

  money: {
    arrangement: by.money.arrangement.of({ foreign: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Marshall Islands, row "No separate legal tender", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.08625, 2026, {
      note: 'From December to December: 12.2%',
    }),
  },

  banks: {
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(27_310_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty MH',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    visitorsSpend: by.abroad.visitorsSpend.of(0.0346141, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0421666, 2025),
    sentHome: by.abroad.sentHome.of(0.234582, 2025),
    sentAway: by.abroad.sentAway.of(0.05935, 2025),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 1.477, loans: 0.9279, reserves: 0.03656, shares: 0.5123 },
      2024,
      {
        at: words(
          'IMF IIP, MHL, A_P, ',
          { all: 'IIP,', loans: 'O,', reserves: 'R,', shares: 'P_F5_MV,' },
          ' US dollars, 2024',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.1981, direct: 0.02348, loans: 0.1746 },
      2024,
      {
        at: words(
          'IMF IIP, MHL, L_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,' },
          ' US dollars, 2024',
        ),
      },
    ),
    earns: by.abroad.earns.of({ all: 0.06008, direct: 0.002365, loans: 0.05771 }, 2024, {
      at: words(
        'IMF BOP, MHL, CD_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2024',
      ),
    }),
    pays: by.abroad.pays.of({ all: 0.1748, bonds: 0.004856, shares: 0.1699 }, 2024, {
      at: words(
        'IMF BOP, MHL, DB_T, ',
        { all: '_T_F_D4P,', bonds: 'P_F3_D41,', shares: 'P_F5_D4S,' },
        ' US dollars, 2024',
      ),
    }),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    ownsCompaniesIn: table.links.ownsCompaniesIn.MHL,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(303_160_600, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(321698816.5, 2025),
    growth: by.economy.growth.of(0.01808962329, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0165, 2031, {
      note: 'Middle of the last three years of the forecast: 1.8, 1.6, 1.6%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02372, 2031, {
      note: 'Middle of the last three years of the forecast: 2.6, 2.4, 2.4%',
    }),
    inflationExpected: by.economy.inflationExpected.of(0.0415935, 2031, {
      note: 'Yearly projections: 2026 8.6%, 2027 5.8%, 2028 3.2%, 2029 2.7%, 2030 2.4%, 2031 2.4%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.086253 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.058227 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.032 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.026522 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02396 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.024115 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.592746, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: share of GDP, year 2024',
      note: 'Taken from the UN because its parts add up to GDP and the World Bank series does not (found by the review)',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.204508, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: share of GDP, year 2024',
      note: 'Taken from the UN because its parts add up to GDP and the World Bank series does not (found by the review)',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.47966, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: share of GDP, year 2024',
      note: 'Taken from the UN because its parts add up to GDP and the World Bank series does not (found by the review)',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.376125, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: share of GDP, year 2024',
      note: 'Taken from the UN because its parts add up to GDP and the World Bank series does not (found by the review)',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.710829, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: share of GDP, year 2024',
      note: note.imports2,
    }),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.1804089709762533,
          utilities: 0.032321899736147755,
          construction: 0.09399736147757255,
          info_comms: 0.02077836411609499,
          real_estate: 0.04320580474934037,
          admin_support: 0.004617414248021108,
          public_admin: 0.13258575197889183,
          education: 0.09828496042216359,
          arts_sport: 0.001978891820580475,
          personal_household: 0.009894459102902375,
        },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 200, 2025, ISIC Rev. 4 ',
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
              personal_household: 'S',
            },
            ' over B.1*g.',
          ),
          note: words(
            '',
            { personal_household: 'Household work has no separate line. The', rest: 'The' },
            ' sum of industries is before the account deducts indirectly measured banking services.',
          ),
        },
      ),
      estimatedBy(method.industryAccounts),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.MHL,
      estimatedBy(method.kindPayGroup),
    ),
  },

  companies: {
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0056, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
  },

  farms: {
    workers: by.farms.workers.of({ alone: 0.5116, employees: 0.4884 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BB:14101, ECO_AGGREGATE_AGR, 2019',
      note: 'Employers are not told apart and stand among those on their own. 2% had no clear status and are spread like the rest. The newer survey of 2021 has too many people without a clear status, or is of another kind',
    }),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0284,
        d2: 0.0438,
        d3: 0.0538,
        d4: 0.0631,
        d5: 0.0736,
        d6: 0.0843,
        d7: 0.0997,
        d8: 0.1208,
        d9: 0.1577,
        d10: 0.2747,
      },
      2019,
      {
        at: words('PIP pip endpoint, survey HIES 2019.5, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3548, 2019, {
      at: 'PIP pip endpoint, survey HIES 2019.5, welfare_type=consumption; gini',
    }),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0284,
        d2: 0.0438,
        d3: 0.0538,
        d4: 0.0631,
        d5: 0.0736,
        d6: 0.0843,
        d7: 0.0997,
        d8: 0.1208,
        d9: 0.1577,
        d10: 0.2747,
      },
      2019,
      {
        at: words(
          'PIP pip endpoint, survey HIES 2019.5, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(3050, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 7.117 international dollars of 2021 a day',
      note: '7.12 a day in international dollars of 2021. The newest survey is of 2019, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1903, 2025, {
      note: note.belowPovertyLine4,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02749,
        couple_children: 0.1993,
        couple: 0.03423,
        parent_alone: 0.01319,
        wider: 0.7258,
      },
      2021,
      {
        at: words(
          'GED_TWAP_HHT_NB, AA:1406, ',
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
          alone: 0.805,
          couple_children: 0.8567,
          couple: 0.8384,
          parent_alone: 0.8548,
          wider: 0.7238,
        },
        women: {
          alone: 0.8539,
          couple_children: 0.4484,
          couple: 0.4893,
          parent_alone: 0.6552,
          wider: 0.435,
        },
      },
      2021,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, AA:1406, ',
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
    online: by.households.online.of(0.6592, 2024),
    electricity: by.households.electricity.of(0.972, 2024),
  },

  homes: {
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(4.192, 1994),
  },
});

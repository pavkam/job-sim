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

export const palau = placeOnMap({
  name: 'Palau',
  code: 'PLW',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(17_663, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1793630573, '15_64': 0.7023071479, '65_plus': 0.1183297948 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(69.383, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(47, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(27.4, 2026, {
      note: 'At the age of 47.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of({ other: 0.174, christian: 0.778, muslim: 0.049 }, 2020, {
      at: 'The World Factbook, edition of January 2026, australia-oceania/ps, People and Society: Religions',
      note: 'The Factbook lists: Roman Catholic 46.9%, Protestant 30.9% (Evangelical 24.6%, Seventh Day Adventist 5%, other Protestant 1.4%), Modekngei 5.1% (indigenous to Palau), Muslim 4.9%, other 12.3% (2020 est.). We add up the groups it names into seven.',
    }),
    cameFrom: by.population.cameFrom.of(
      {
        CHN: 0.0955,
        FSM: 0.0808,
        GUM: 0.0474,
        JPN: 0.0278,
        KOR: 0.0134,
        MNP: 0.0485,
        PHL: 0.5938,
        USA: 0.0654,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00132, 2024),
  },

  // Work and pay

  work: {
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.06023, 2023, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:14046',
    }),
    bornAbroad: by.work.bornAbroad.of(0.4788, 2020, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2020, survey AA:1541, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.4402, 2020, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2020, survey AA:1541, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    stateByIsic: by.jobs.stateByIsic.of(
      { C: 0, D: 0.6242, E: 0.5728, I: 0, N: 0.2911, O: 0.9264, P: 0.6862, Q: 0.7958, T: 0 },
      2023,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, PLW, BB:14046, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, { note: note.benefitCoverage3 }),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Palau, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2019),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.856, 2019),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.217466, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 21.67% of GDP; over IMF WoRLD revenue G1 2024 (52.58% of GDP): 41.2% of the state income; times the state income of the WEO, 52.76% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.53177764, 2025),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.066059494, 2023),
    balance: by.state.balance.imfOutlook.of(-0.00413239, 2025),
    debt: by.state.debt.imfOutlook.of(0.52836985, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.0053203, 2020),
  },

  taxation: {
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0326731,
        consumption: 0.105897,
        income: 0.0356196,
        profit: 0,
        property: 0,
        social: 3.01045e-9,
        trade: 0.043276,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 21.67% of GDP; this kind is ',
          { other: '15.0%', consumption: '48.7%', income: '16.4%', trade: '19.9%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  },

  // Money and banks

  currency: foreignMoney(
    dollar,
    from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Palau, row "No separate legal tender", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  ),

  money: {
    arrangement: by.money.arrangement.of({ foreign: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Palau, row "No separate legal tender", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.01696, 2026, {
      note: 'From December to December: 3.3%',
    }),
  },

  banks: {
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(5_498_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty PW',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    metals: by.abroad.metals.of(-0.0022, 2018, { note: note.netMetalExportsGdp2 }),
    food: by.abroad.food.of(-0.1279, 2018, {
      note: 'Exports of food 1.2% of GDP, imports 14.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.246104, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0634673, 2025),
    sentHome: by.abroad.sentHome.of(0.00773721, 2025),
    sentAway: by.abroad.sentAway.of(0.0706131, 2025),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 2.55, bonds: 1.691, loans: 0.8596 },
      2025,
      {
        at: words(
          'IMF IIP, PLW, A_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', loans: 'O,' },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 3.302, direct: 2.675, loans: 0.5588 },
      2025,
      {
        at: words(
          'IMF IIP, PLW, L_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,' },
          ' US dollars, 2025',
        ),
        note: { all: 'The kinds given leave 6.8% of GDP without a name.', rest: '' },
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.06303, bonds: 0.01488, loans: 0.02647, shares: 0.02168 },
      2025,
      {
        at: words(
          'IMF BOP, PLW, CD_T, ',
          { all: '_T_F_D4P,', bonds: 'P_F3_D41,', loans: 'O_F_D4P,', shares: 'P_F5_D4S,' },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of({ all: 0.07577, direct: 0.05564, loans: 0.02013 }, 2025, {
      at: words(
        'IMF BOP, PLW, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: table.links.sellsTo.PLW,
    holdsBondsOf: by.links.holdsBondsOf.imfHoldingsMeasured.of({ USA: 562_900_000 }, 2024, {
      at: 'IMF PIP (formerly CPIS), PLW on USA, debt securities, all issuers, end of 2024',
    }),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 111_900 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart PLW, sum of 67 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ DOM: 500_000 }, 2025, {
        at: 'IMF DIP, DOM, reported, INWD_D_NETLA_FALL_ALL, counterpart PLW, 2025',
        note: 'PLW does not report, so this is what DOM reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(351677062.5, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(405860276.8, 2025),
    growth: by.economy.growth.of(0.05956810119, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02101, 2031, {
      note: 'Middle of the last three years of the forecast: 2.2, 2.1, 2.1%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02, 2031, {
      note: 'Middle of the last three years of the forecast: 2.1, 2.0, 1.9%',
    }),
    inflation: by.economy.inflation.of(-0.004184100418, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0236344, 2031, {
      note: 'Yearly projections: 2026 1.7%, 2027 3.7%, 2028 2.5%, 2029 2.2%, 2030 2.1%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.016963 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.037465 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.024504 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.022 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.021 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6798069594, 2025),
    investment: by.economy.investment.worldBank.of(0.362404821, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.3929054721, 2025),
    exports: by.economy.exports.worldBank.of(0.3480107485, 2025),
    imports: by.economy.imports.worldBank.of(0.7335917629, 2025),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.026057,
          mining: 0.0048302,
          utilities: 0.055384,
          construction: 0.066467,
          info_comms: 0.029961,
          real_estate: 0.074512,
          admin_support: 0.021868,
          public_admin: 0.14463,
          education: 0.042979,
        },
        2025,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.PLW,
      estimatedBy(method.kindPayGroup),
    ),
  },

  companies: {
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  farms: {
    workers: by.farms.workers.of(
      { alone: 0.3708, employees: 0.5701, employers: 0.04982, helping: 0.009225 },
      2020,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, AA:1541, ECO_AGGREGATE_AGR, 2020',
        note: note.farmWorkersByStatus4,
      },
    ),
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
    povertyLine: by.households.povertyLine.of(3403, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 7.949 international dollars of 2021 a day',
      note: '7.95 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1846, 2025, {
      note: note.belowPovertyLine10,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1262,
        couple_children: 0.2884,
        couple: 0.136,
        parent_alone: 0.03228,
        wider: 0.4171,
      },
      2020,
      {
        at: words(
          'GED_TWAP_HHT_NB, AA:1541, ',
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
          alone: 0.9309,
          couple_children: 0.9292,
          couple: 0.9106,
          parent_alone: 0.9615,
          wider: 0.8356,
        },
        women: {
          alone: 0.8929,
          couple_children: 0.7757,
          couple: 0.8473,
          parent_alone: 0.8516,
          wider: 0.7335,
        },
      },
      2020,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, AA:1541, ',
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
    online: by.households.online.of(0.8393, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(11.227, 2018),
  },
});

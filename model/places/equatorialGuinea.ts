import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { centralAfricanFranc } from '../money/centralAfricanFranc';

export const equatorialGuinea = placeOnMap({
  name: 'Equatorial Guinea',
  code: 'GNQ',
  region: 'Africa',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(1_938_431, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3708654061, '15_64': 0.5914935842, '65_plus': 0.03764100966 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(63.906, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(36.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34.9, 2026, {
      note: 'At the age of 36.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.03, 2021),
    beliefs: by.population.beliefs.of({ other: 0.05, christian: 0.93, muslim: 0.02 }, 2015, {
      at: 'The World Factbook, edition of January 2026, africa/ek, People and Society: Religions',
      note: "The Factbook lists: Roman Catholic 88%, Protestant 5%, Muslim 2%, other 5% (animist, Baha'i, Jewish) (2015 est.). We add up the groups it names into seven.",
    }),
    cameFrom: by.population.cameFrom.of(
      { CMR: 0.0041, ESP: 0.0067, FRA: 0.0238, GAB: 0.0013, NGA: 0.0019, STP: 0.0078 },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.00593, 2024),
  },

  // Work and pay

  work: {
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.75044, 2023, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:16937',
    }),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.088, 2023, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2023, survey BB:16937, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
  },

  jobs: {
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.2211,
        '2': 0.3314,
        '3': 0.3757,
        '4': 0.4798,
        '5': 0.8593,
        '6': 1,
        '7': 0.8362,
        '8': 0.8767,
        '9': 0.9684,
      },
      2023,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, GNQ, BB:16937, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.GNQ,
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2022),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 1.484, y5: 7.418, y10: 14.835 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Equatorial Guinea, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 6.43',
          y5: '5 years of tenure: 32.14',
          y10: '10 years of tenure: 64.29',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.1876, 2023, {
      at: 'EES_XTMP_SEX_RT_A, survey BB:16937, 2023',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.037, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.001, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.0559624, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 6.25% of GDP; over IMF WoRLD revenue G1 2024 (18.15% of GDP): 34.4% of the state income; times the state income of the WEO, 16.26% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.16870927, 2025),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0112861156, 2023),
    balance: by.state.balance.imfOutlookModelled.of(-0.00615511, 2025),
    debt: by.state.debt.imfOutlookModelled.of(0.35373215, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.036905, 2022, {
      note: "Interest paid by the central government, 1.1% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (2.28% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: by.state.invests.wbInvestmentByOwner.of(0.0352, 2025),
    budgetRule: by.state.budgetRule.cemac2024.of({ number: 1 }, 2025),
    ruleLimits: by.state.ruleLimits.cemac2024.of({ union: { debt: 0.7, deficit: 0.015 } }, 2025),
  },

  taxation: {
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.000103872,
        consumption: 0.00774147,
        income: 0.00752478,
        profit: 0.0377013,
        property: 0.0000206904,
        social: 0,
        trade: 0.00287027,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 6.25% of GDP; this kind is ',
          {
            other: '0.2%',
            consumption: '13.8%',
            income: '13.4%',
            profit: '67.4%',
            trade: '5.1%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  },

  // Money and banks

  currency: centralAfricanFranc,

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Equatorial Guinea, row "Conventional peg", column "Exchange rate anchor, euro", CEMAC',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03304, 2026, {
      note: note.inflationThisYear2,
    }),
  },

  banks: {
    capitalForRisk: by.banks.capitalForRisk.of(0.2952, 2018),
    badLoans: by.banks.badLoans.of(0.3114813106, 2023),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(21_980_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty GQ',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.00002346,
      2024,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.08124 }, 2024),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.2295, EUR: 0.1019, USD: 0.6686 },
      2025,
    ),
    agreements: by.abroad.agreements.wtoRta.of({ afcfta: 2019, cemac: 1999 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { afcfta: '1086,', cemac: '95,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: {
        afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
        cemac: 'Economic and Monetary Community of Central Africa (CEMAC): a customs union.',
      },
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.GNQ,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(12_823_210_430, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(31_272_912_050, 2025),
    growth: by.economy.growth.of(-0.05846785057, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.023, 2031, {
      note: 'Middle of the last three years of the forecast: 2.2, 2.5, 2.3%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01219, 2031, {
      note: 'Middle of the last three years of the forecast: 0.3, 1.2, 1.2%',
    }),
    inflation: by.economy.inflation.of(0.02366695181, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0270877, 2031, {
      note: 'Yearly projections: 2026 3.3%, 2027 2.9%, 2028 2.6%, 2029 2.5%, 2030 2.5%, 2031 2.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.033045 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.028746 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.025761 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.025 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.025 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.025 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5599842572, 2025),
    investment: by.economy.investment.worldBank.of(0.06371460478, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.295729953, 2025),
    exports: by.economy.exports.worldBank.of(0.4651997886, 2025),
    imports: by.economy.imports.worldBank.of(0.2841219306, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.40674, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.2296, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.059, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0.235, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.029451, construction: 0.064145 }, 2024),
      estimatedBy(method.sectorUn),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.GNQ,
      estimatedBy(method.kindPayGroup),
    ),
    soldAbroad: estimatedBy(method.miningExportShare),
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.9178, employees: 0.05369, employers: 0.004684, helping: 0.02384 },
      2023,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BB:16937, ECO_AGGREGATE_AGR, 2023' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0261,
        d2: 0.0382,
        d3: 0.048,
        d4: 0.0584,
        d5: 0.0695,
        d6: 0.0829,
        d7: 0.0996,
        d8: 0.1231,
        d9: 0.1628,
        d10: 0.2914,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey ENH2 2022.61, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3854, 2022, {
      at: 'PIP pip endpoint, survey ENH2 2022.61, welfare_type=consumption; gini',
    }),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0261,
        d2: 0.0382,
        d3: 0.048,
        d4: 0.0584,
        d5: 0.0695,
        d6: 0.0829,
        d7: 0.0996,
        d8: 0.1231,
        d9: 0.1628,
        d10: 0.2914,
      },
      2022,
      {
        at: words(
          'PIP pip endpoint, survey ENH2 2022.61, welfare_type=consumption; ',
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
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    povertyLine: by.households.povertyLine.of(957.1, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.669 international dollars of 2021 a day',
      note: '4.67 a day in international dollars of 2021. The newest survey is of 2022, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2917, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1177,
        couple_children: 0.2272,
        couple: 0.07489,
        parent_alone: 0.05301,
        wider: 0.5272,
      },
      2023,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:16937, ',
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
          alone: 0.9043,
          couple_children: 0.8906,
          couple: 0.9308,
          parent_alone: 0.8578,
          wider: 0.6838,
        },
        women: {
          alone: 0.8896,
          couple_children: 0.6164,
          couple: 0.7843,
          parent_alone: 0.7879,
          wider: 0.631,
        },
      },
      2023,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:16937, ',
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
    online: by.households.online.of(0.633, 2024),
    electricity: by.households.electricity.of(0.651, 2024),
  },
});

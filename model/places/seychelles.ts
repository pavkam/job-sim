import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';

export const seychelles = placeOnMap({
  name: 'Seychelles',
  code: 'SYC',
  region: 'Africa',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(122_730, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1976600127, '15_64': 0.7148860697, '65_plus': 0.08745391761 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(76.295, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(42.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34, 2026, {
      note: 'At the age of 42.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.27, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.059, christian: 0.891, hindu: 0.024, muslim: 0.016, unaffiliated: 0.009 },
      2010,
      {
        at: 'The World Factbook, edition of January 2026, africa/se, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 76.2%, Protestant 10.5% (Anglican 6.1%, Pentecostal Assembly 1.5%, Seventh Day Adventist 1.2%, other Protestant 1.7%), other Christian 2.4%, Hindu 2.4%, Muslim 1.6%, other non-Christian 1.1%, unspecified 4.8%, none 0.9% (2010 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.SYC,
    netMigration: by.population.netMigration.of(0.01712, 2024),
  },

  // Work and pay

  work: {
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.08078, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:2524',
    }),
    readyForAi: by.work.readyForAi.of(0.531, 2023),
    bornAbroad: by.work.bornAbroad.of(0.12, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2524, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0972, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2524, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.4109, middle: 0.2074, small: 0.3816 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:2524, making, building, mines and power, and market services, 2025',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. The survey lacks these sizes in mining and utilities — 1 (blank, U). In mining and utilities the total differs from the counts shown by 9 people. We leave that difference unassigned. ILO flags 2–4, 5–9, 10–19 in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.0229,
        '2': 0.0224,
        '3': 0.0197,
        '5': 0.0379,
        '6': 0.2074,
        '7': 0.1067,
        '8': 0.0522,
        '9': 0.1013,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, SYC, BA:2524, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.SYC,
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefitReaches: by.jobLoss.benefitReaches.of(0.18, 2019, { note: '' }),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0.33, y5: 1.648, y10: 3.297 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Seychelles, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1.43',
          y5: '5 years of tenure: 7.14',
          y10: '10 years of tenure: 14.29',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.1383, 2025, {
      at: 'EES_XTMP_SEX_RT_A, survey BA:2524, 2025',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.976, 2023),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.26946, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 27.76% of GDP; over IMF WoRLD revenue G1 2024 (32.51% of GDP): 85.4% of the state income; times the state income of the WEO, 31.55% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.32528494, 2025),
    onHealth: by.state.onHealth.of(0.031497128, 2023),
    balance: by.state.balance.imfOutlook.of(-0.00979139, 2025),
    debt: by.state.debt.imfOutlook.of(0.51205482, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.048606, 2025, {
      note: 'Interest bill 2.5% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.5552, banks: 0.2664, central_bank: 0.06746, funds: 0, others: 0.1109 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, SYC, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: by.state.invests.wbInvestmentByOwner.of(0.04697, 2025),
  },

  taxation: {
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.158769,
        income: 0.0399026,
        profit: 0.0564316,
        property: 0.00290479,
        social: 0,
        trade: 0.0114521,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 27.76% of GDP; this kind is ',
          {
            consumption: '58.9%',
            income: '14.8%',
            profit: '20.9%',
            property: '1.1%',
            trade: '4.3%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  },

  // Money and banks

  currency: stillCurrency({
    name: 'Seychellois rupee',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Seychelles, row "Floating", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Seychelles, row "Floating", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Seychelles, row "Floating", column "Monetary aggregate target"',
      note: note.managedAgainst3,
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Seychelles, row "Floating", column "Monetary aggregate target"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.00902, 2026, {
      note: 'From December to December: 2.4%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0247, 2025),
    capital: by.banks.capital.of(0.0733, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1714, 2020),
    badLoans: by.banks.badLoans.of(0.04705259053, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(2_574_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SC',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.8729, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    fuel: by.abroad.fuel.of(-0.1279, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 12.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0013, 2025, {
      note: 'Exports of ores and metals 0.6% of GDP, imports 0.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0801, 2025, {
      note: 'Exports of food 23.4% of GDP, imports 15.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.537466, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0476613, 2025),
    sentHome: by.abroad.sentHome.of(0.00523919, 2025),
    sentAway: by.abroad.sentAway.of(0.0284295, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.01455, EUR: 0.5654, USD: 0.4201 },
      2023,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.1025, EUR: 0.1349, USD: 0.7627 },
      2023,
      { note: note.importsBilledIn6 },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 3.267, bonds: 0.02075, direct: 0.6973, loans: 1.805, reserves: 0.3772, shares: 0.367 },
      2025,
      {
        at: words(
          'IMF IIP, SYC, A_P, ',
          {
            all: 'IIP,',
            bonds: 'P_F3_MV,',
            direct: 'D,',
            loans: 'O,',
            reserves: 'R,',
            shares: 'P_F5_MV,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 3.74, bonds: 0.04471, direct: 2.172, loans: 1.479, shares: 0.04408 },
      2025,
      {
        at: words(
          'IMF IIP, SYC, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.03887, direct: 0.01167, loans: 0.01374, reserves: 0.01346 },
      2025,
      {
        at: words(
          'IMF BOP, SYC, CD_T, ',
          { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,', reserves: 'R_F_D4P,' },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.05003, bonds: 0.001174, direct: 0.03581, loans: 0.01305 },
      2025,
      {
        at: words(
          'IMF BOP, SYC, DB_T, ',
          { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of(
        { eu_eastern_and_southern_africa_states: 2012 },
        2026,
        { note: note.inTradeAgreement16 },
      ),
      by.abroad.agreements.ukPreferentialTariffs.of(
        { uk_eastern_and_southern_africa_states: 2021 },
        2026,
        {
          note: 'United Kingdom - Eastern and Southern Africa States: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
        },
      ),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.SYC,
    ownsCompaniesIn: table.links.ownsCompaniesIn.SYC,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(2_387_022_853, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(4_400_364_876, 2025),
    growth: by.economy.growth.of(0.057979567, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03164, 2031, {
      note: 'Middle of the last three years of the forecast: 3.1, 3.2, 3.2%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02499, 2031, {
      note: 'Middle of the last three years of the forecast: 2.6, 2.5, 2.2%',
    }),
    inflation: by.economy.inflation.of(0.002975896555, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0213431, 2031, {
      note: 'Yearly projections: 2026 0.9%, 2027 2.3%, 2028 2.4%, 2029 2.4%, 2030 2.4%, 2031 2.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.009021 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.02349 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.023527 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.023681 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.023796 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.024634 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6926600284, 2025),
    investment: by.economy.investment.worldBank.of(0.1871123755, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2506970128, 2025),
    exports: by.economy.exports.worldBank.of(0.7961877667, 2025),
    imports: by.economy.imports.worldBank.of(0.926685633, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.1444, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0583, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0.0012, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.02212971439407622,
          utilities: 0.024549591243470403,
          construction: 0.05359940404941706,
          info_comms: 0.03190994809758635,
          real_estate: 0.0829252884216699,
          admin_support: 0.021670201468526662,
          public_admin: 0.1500145219833657,
          education: 0.03954062302731676,
          arts_sport: 0.014889911653964092,
          personal_household: 0.007109196524526592,
        },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2025, ISIC Rev. 4 ',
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
          note: { personal_household: 'Household work has no separate line.', rest: '' },
        },
      ),
      estimatedBy(method.industryAccounts),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.SYC,
      estimatedBy(method.kindPayGroup),
    ),
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0985, 2025),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0075, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    marketValue: by.companies.marketValue.of(0.270814, 2025),
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.17334, 2025),
  },

  farms: {
    workers: by.farms.workers.of(
      { alone: 0.3683, employees: 0.4066, employers: 0.1729, helping: 0.05215 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2524, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0262,
        d2: 0.045,
        d3: 0.0567,
        d4: 0.069,
        d5: 0.0817,
        d6: 0.0953,
        d7: 0.109,
        d8: 0.1263,
        d9: 0.1522,
        d10: 0.2387,
      },
      2018,
      {
        at: words('PIP pip endpoint, survey HBS 2018.08, welfare_type=income; ', {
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
        note: note.incomeShareByBand3,
      },
    ),
    inequality: by.households.inequality.of(0.3213, 2018, {
      at: 'PIP pip endpoint, survey HBS 2018.08, welfare_type=income; gini',
      note: note.gini3,
    }),
    payTaxes: estimatedBy(method.taxProgressivity),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    povertyLine: by.households.povertyLine.of(3031, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 12.17 international dollars of 2021 a day',
      note: '12.17 a day in international dollars of 2021. The newest survey is of 2018, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1743, 2025, {
      note: note.belowPovertyLine3,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.06303,
        couple_children: 0.3447,
        couple: 0.07622,
        parent_alone: 0.07804,
        wider: 0.438,
      },
      2020,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:2524, ',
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
          alone: 0.8815,
          couple_children: 0.9369,
          couple: 0.908,
          parent_alone: 1,
          wider: 0.8164,
        },
        women: {
          alone: 0.8692,
          couple_children: 0.8388,
          couple: 0.7602,
          parent_alone: 0.8794,
          wider: 0.8661,
        },
      },
      2020,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:2524, ',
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
    online: by.households.online.of(0.8782, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1947 }, 2010),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(7.967, 2022),
  },
});

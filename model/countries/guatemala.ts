import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const guatemala = countryModel({
  name: 'Guatemala',
  code: 'GTM',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(18_687_881, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3102596461, '15_64': 0.6401076013, '65_plus': 0.04963275265 },
      2025,
    ),
    births: by.population.births.of(0.020619, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.039, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0152, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0191, 2024),
    yearsOfLife: by.population.yearsOfLife.of(72.746, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(35.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(41.3, 2026, {
      note: 'At the age of 35.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.94, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.009, christian: 0.881, unaffiliated: 0.11 },
      2023,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/gt, People and Society: Religions',
        note: 'The Factbook lists: Evangelical 45.7%, Roman Catholic 42.4%, none 11%, unspecified 0.9% (2023 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.GTM,
    netMigration: by.population.netMigration.of(-0.00183, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(8_773_723, 2025),
    employed: by.work.employed.of(8_569_558, 2025),
    unemployed: by.work.unemployed.of(0.02327, 2025),
    outForAYear: by.work.outForAYear.of(0.210996, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:660',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 5% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.68067, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.069576, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:660',
    }),
    selfEmployed: by.work.selfEmployed.of(0.41951, 2025),
    informal: by.work.informal.of(0.73518, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:660',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.69843, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:660',
    }),
    averagePay: by.work.averagePay.of(6008.76, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:660 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.39, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8571, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:660',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00506,
        d2: 0.01369,
        d3: 0.02463,
        d4: 0.03862,
        d5: 0.0554,
        d6: 0.07552,
        d7: 0.1017,
        d8: 0.1403,
        d9: 0.1841,
        d10: 0.3608,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0066, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:660, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.1372, middle: 0.09482, small: 0.7679 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:660, making, building, mines and power, and market services, 2025',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: estimatedBy(
      method.occupationSplitOwn,
      method.detailPublishedLowered,
      method.detailPublishedNurses,
      method.detailSplitUs,
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.GTM, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 48_872,
        '2': 520_215,
        '3': 361_097,
        '4': 378_322,
        '5': 1_965_279,
        '7': 1_621_206,
        '8': 550_560,
        '96': 3_124_007,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.0941,
        '2': 0.2071,
        '3': 0.2582,
        '4': 0.1926,
        '5': 0.5566,
        '6': 0.7357,
        '7': 0.7657,
        '8': 0.4447,
        '9': 0.8332,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, GTM, BA:660, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.GTM,
    byIsic: table.jobs.byIsic.GTM,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: estimatedBy(method.fillMedian),
    benefitMonths: estimatedBy(method.fillMedian),
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2022),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Guatemala, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1.167, y5: 5.833, y10: 11.667 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Guatemala, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 5.06',
          y5: '5 years of tenure: 25.28',
          y10: '10 years of tenure: 50.56',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.2532, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:660, 2025: 506.755 with an end date, 1494.731 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.233, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.021, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.121056, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 11.93% of GDP; over IMF WoRLD revenue G1 2024 (12.42% of GDP): 96.1% of the state income; times the state income of the WEO, 12.60% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.1447378, 2025),
    onWelfare: by.state.onWelfare.of(0.0276753, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00000439042, 2024),
    onHealth: by.state.onHealth.of(0.0243609333, 2023),
    onPolice: by.state.onPolice.of(0.00758121, 2024),
    onPrisons: by.state.onPrisons.of(0.000756463, 2024),
    balance: by.state.balance.imfOutlook.of(-0.01878588, 2025),
    debt: by.state.debt.imfOutlook.of(0.26702297, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.451958, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.060588, 2024, {
      note: "Interest paid by the central government, 1.6% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (5.94% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    assetsAbroad: by.state.assetsAbroad.of(0.001763, 2025, {
      note: 'End of 2025. loans and deposits 0.2, bonds 0.0, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.01493, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.43311, own: 0.56689 },
      2026,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0107958,
        consumption: 0.0687536,
        income: 0.00542195,
        profit: 0.0299136,
        property: 0.000818119,
        social: 0,
        trade: 0.00535305,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 11.93% of GDP; this kind is ',
          {
            other: '8.9%',
            consumption: '56.8%',
            income: '4.5%',
            profit: '24.7%',
            property: '0.7%',
            social: '0.0%',
            trade: '4.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Guatemalan quetzal',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.035, 2026, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2026-M11',
      }),
      target: measured(
        share(0.04),
        from.cbTargetGtm.at(
          'Central bank page: "La meta de inflación vigente es de 4.0% anual, con un rango de +/- 1 punto porcentual"',
          2026,
          'Band 3% to 5%. Spanish text (FAQ page). The September 2026 policy report repeats 4.00% +/- 1 point.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Guatemala, row "Crawl-like arrangement", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Guatemala, row "Crawl-like arrangement", column "Inflation-targeting framework"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.03035, 2026, {
      note: note.inflationThisYear7,
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0511, 2025),
    capital: by.banks.capital.of(0.0699, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1624, 2020),
    badLoans: by.banks.badLoans.of(0.0235050586, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(9_050_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty GT',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.004803, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0366, 2025, {
      note: 'Exports of fuel 0.3% of GDP, imports 4.0%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0018, 2025, { note: note.netMetalExportsGdp3 }),
    food: by.abroad.food.of(0.0115, 2025, {
      note: 'Exports of food 5.9% of GDP, imports 4.8%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0146776, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0141074, 2025),
    sentHome: by.abroad.sentHome.of(0.208226, 2025),
    sentAway: by.abroad.sentAway.of(0.000238845, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.3876, fuel: 0.0198, metals: 0.0073 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.156, fuel: 0.1406, metals: 0.0099 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.4947,
        bonds: 0.006394,
        direct: 0.06128,
        loans: 0.1615,
        reserves: 0.2654,
        shares: 0.00007284,
      },
      2025,
      {
        at: words(
          'IMF IIP, GTM, A_P, ',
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
      { all: 0.4621, bonds: 0.09439, direct: 0.2366, loans: 0.1312, shares: 0 },
      2025,
      {
        at: words(
          'IMF IIP, GTM, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.02098,
        bonds: 0.0002523,
        direct: 0.007064,
        loans: 0.006325,
        reserves: 0.007331,
        shares: 0.000007485,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.03472, bonds: 0.005023, direct: 0.02413, loans: 0.00556, shares: 0.000009057 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.006754, EUR: 0.003701, USD: 0.9895 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          cacm: 1961,
          chile_guatemala: 2010,
          colombia_northern_triangle: 2009,
          dominican_republic_central_america: 2001,
          guatemala_taiwan: 2006,
          mexico_central_america: 2013,
          panama_guatemala: 2009,
          peru_guatemala: 2026,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              cacm: '151,',
              chile_guatemala: '510,',
              colombia_northern_triangle: '755,',
              dominican_republic_central_america: '764,',
              guatemala_taiwan: '424,',
              mexico_central_america: '863,',
              panama_guatemala: '415,',
              peru_guatemala: '1390,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            cacm: 'Central American Common Market (CACM): a customs union.',
            chile_guatemala: 'Chile - Guatemala (Chile - Central America): free trade in goods.',
            colombia_northern_triangle:
              'Colombia - Northern Triangle (El Salvador, Guatemala, Honduras): free trade in goods.',
            dominican_republic_central_america:
              'Dominican Republic - Central America: free trade in goods.',
            guatemala_taiwan: 'Guatemala - Chinese Taipei: free trade in goods.',
            mexico_central_america: 'Mexico - Central America: free trade in goods.',
            panama_guatemala: 'Panama - Guatemala (Panama - Central America): free trade in goods.',
            peru_guatemala: 'Peru - Guatemala: free trade in goods.',
          },
        },
      ),
      by.abroad.agreements.usaTradeAgreements.of({ cafta_dr: 2006 }, 2026),
      by.abroad.agreements.ecTradeAgreements.of({ eu_central_america: 2013 }, 2026, {
        note: note.inTradeAgreement60,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_central_america: 2021 }, 2026, {
        note: note.inTradeAgreement126,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.GTM,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 18_520_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Guatemala, 2025-12: 18515 million dollars',
    }),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 152_600_000 }, 2025, {
        note: 'All pairs come to 7.2 billion dollars, and the total of direct investment abroad in the record by kind to 7.6 billion dollars (2025), a difference of -0.3 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BHS: 595_500_000,
          BRB: 372_000_000,
          CRI: 446_900_000,
          DOM: 511_000_000,
          HND: 560_300_000,
          MEX: 397_200_000,
          NIC: 146_600_000,
          PAN: 1_201_000_000,
          PRI: 161_900_000,
          SLV: 830_400_000,
          USA: 1_832_000_000,
        },
        2025,
        {
          at: 'IMF DIP, GTM, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: words('', {
            'BHS BRB PAN': 'Many companies there only pass the money on to other countries.',
            rest: '',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(123_306_008_800, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(284_001_281_300, 2025),
    growth: by.economy.growth.of(0.04280032079, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0388, 2031, {
      note: 'Middle of the last three years of the forecast: 3.9, 3.9, 3.9%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03997, 2031, {
      note: 'Middle of the last three years of the forecast: 3.8, 4.0, 4.0%',
    }),
    inflation: by.economy.inflation.of(0.01488415911, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0377208, 2031, {
      note: 'Yearly projections: 2026 3.0%, 2027 4.1%, 2028 3.7%, 2029 3.8%, 2030 4.0%, 2031 4.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.030348 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.040961 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.037322 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.038032 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.039846 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.039852 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.8718135141, 2025),
    investment: by.economy.investment.worldBank.of(0.167094645, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1145665585, 2025),
    exports: by.economy.exports.worldBank.of(0.1555917189, 2025),
    imports: by.economy.imports.worldBank.of(0.3096843747, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.4385, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.9389, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0391, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0193, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.095518,
          mining: 0.0040565,
          utilities: 0.02248,
          construction: 0.059372,
          info_comms: 0.028543,
          real_estate: 0.07322,
          admin_support: 0.030884,
          public_admin: 0.042328,
          education: 0.041361,
        },
        2025,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.2675,
          mining: 0.2883,
          construction: 0.4111,
          info_comms: 0.1844,
          real_estate: 0.05731,
          admin_support: 0.6018,
          public_admin: 0.9806,
          education: 0.8069,
          arts_sport: 0.615,
          personal_household: 0.3751,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.GTM,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1285, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.048, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0269 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5615 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0057, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0747, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.18888, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3072, employees: 0.5718, employers: 0.02684, helping: 0.09411 },
      2025,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:660, ECO_AGGREGATE_AGR, 2025',
        note: '2% had no clear status and are spread like the rest',
      },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.677, 2014),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0157,
        d2: 0.0304,
        d3: 0.0413,
        d4: 0.0517,
        d5: 0.0635,
        d6: 0.0769,
        d7: 0.0944,
        d8: 0.12,
        d9: 0.165,
        d10: 0.3411,
      },
      2023,
      {
        at: words('PIP pip endpoint, survey ENCOVI 2023, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.4521, 2023, {
      at: 'PIP pip endpoint, survey ENCOVI 2023, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsFindex),
    mortgages: estimatedBy(method.fillMedian),
    otherDebt: estimatedBy(method.fillMedian),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(1155, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 5.95 international dollars of 2021 a day',
      note: '5.95 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2846, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.04128,
        couple_children: 0.4757,
        couple: 0.05314,
        parent_alone: 0.08213,
        wider: 0.3478,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:660, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2025',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9431,
          couple_children: 0.9747,
          couple: 0.9744,
          parent_alone: 0.9502,
          wider: 0.9156,
        },
        women: {
          alone: 0.7834,
          couple_children: 0.4642,
          couple: 0.6105,
          parent_alone: 0.7254,
          wider: 0.5683,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:660, ',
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
          ' 2025',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.6022, 2024),
    electricity: by.households.electricity.of(0.909, 2024),
  },

  homes: {
    tenure: estimatedBy(method.tenantsFilled),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(23.366, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

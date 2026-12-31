import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { foreignMoney } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { dollar } from '../money/dollar';

export const elSalvador = countryModel({
  name: 'El Salvador',
  code: 'SLV',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(6_365_503, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2438428668, '15_64': 0.6730658206, '65_plus': 0.08309131266 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(72.302, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(38.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.1, 2026, {
      note: 'At the age of 38.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.63, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.002, christian: 0.835, unaffiliated: 0.163 },
      2023,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/es, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 43.9%, Protestant 39.6% (Evangelical - unspecified 38.2%, Evangelical - Methodist 1.3%, Evangelical - Baptist 0.1%), none 16.3%, unspecified 0.2% (2023 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.SLV,
    netMigration: by.population.netMigration.of(-0.0061, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(2_898_308, 2025),
    employed: by.work.employed.of(2_813_533, 2025),
    unemployed: by.work.unemployed.of(0.02925, 2025),
    outForAYear: by.work.outForAYear.of(0.012643, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BX:461',
      note: note.longTermUnemployedShare6,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.60214, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.089017, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BX:461',
    }),
    selfEmployed: by.work.selfEmployed.of(0.348115, 2025),
    informal: by.work.informal.of(0.63626, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BX:461',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.58648, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BX:461',
    }),
    averagePay: by.work.averagePay.of(6084.432, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BX:461 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.39, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8546, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:461',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.0188,
        d2: 0.03581,
        d3: 0.04851,
        d4: 0.06059,
        d5: 0.07531,
        d6: 0.09497,
        d7: 0.1148,
        d8: 0.122,
        d9: 0.1603,
        d10: 0.2689,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.046, 2018, {
      at: 'ILR_CBCT_NOC_RT_A (EA:13419), 2018',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.262, middle: 0.09794, small: 0.6401 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BX:461, making, building, mines and power, and market services, 2025',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.003624 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.010764 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 22,132 primary teachers in 2024 and 8,153 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.SLV, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 43_172,
        '2': 200_799,
        '3': 146_755,
        '4': 160_005,
        '5': 788_606,
        '7': 396_360,
        '8': 212_402,
        '96': 865_434,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.1388,
        '2': 0.0992,
        '3': 0.2111,
        '4': 0.1246,
        '5': 0.437,
        '6': 0.7208,
        '7': 0.6513,
        '8': 0.3189,
        '9': 0.8003,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, SLV, BX:461, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        B: 0,
        E: 0.2454,
        F: 0.0327,
        H: 0.0327,
        I: 0,
        K: 0.1297,
        L: 0,
        M: 0.115,
        N: 0.0439,
        O: 0.9567,
        P: 0.5837,
        Q: 0.5551,
      },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, SLV, BX:461, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.SLV,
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
        'Panel 2003-2019, EW2020, El Salvador, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.989, y5: 4.945, y10: 9.89 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, El Salvador, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.29',
          y5: '5 years of tenure: 21.43',
          y10: '10 years of tenure: 42.86',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.7218, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BX:461, 2025: 690.8 with an end date, 266.244 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.245, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.135, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.194476, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 20.74% of GDP; over IMF WoRLD revenue G1 2024 (29.68% of GDP): 69.9% of the state income; times the state income of the WEO, 27.83% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.30691459, 2025),
    onWelfare: by.state.onWelfare.of(0.0389962, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0, 2024),
    onHealth: by.state.onHealth.of(0.0562305593, 2023),
    onPolice: by.state.onPolice.of(0.0154673, 2024),
    onPrisons: by.state.onPrisons.of(0.004479, 2024),
    balance: by.state.balance.imfOutlook.of(-0.02861114, 2025),
    debt: by.state.debt.imfOutlook.of(0.87552066, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.434855, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.054635, 2025, {
      note: "Interest bill 4.8% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (5.03% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.03073, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.011569,
        consumption: 0.101974,
        income: 0.0338294,
        profit: 0.0365085,
        property: 0.00156332,
        social: 0,
        trade: 0.00903183,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 20.74% of GDP; this kind is ',
          {
            other: '5.9%',
            consumption: '52.4%',
            income: '17.4%',
            profit: '18.8%',
            property: '0.8%',
            social: '0.0%',
            trade: '4.6%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: foreignMoney(
    dollar,
    from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: El Salvador, row "No separate legal tender", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  ),

  money: {
    arrangement: by.money.arrangement.of({ foreign: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: El Salvador, row "No separate legal tender", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.027, 2026, {
      note: 'From December to December: 3.0%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.0838, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1541, 2020),
    badLoans: by.banks.badLoans.of(0.01709752182, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(2_297_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SV',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.1015, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0571, 2025, {
      note: 'Exports of fuel 0.8% of GDP, imports 6.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0038, 2025, {
      note: 'Exports of ores and metals 0.2% of GDP, imports 0.6%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0557, 2025, {
      note: 'Exports of food 4.2% of GDP, imports 9.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.100395, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0374684, 2025),
    sentHome: by.abroad.sentHome.of(0.275113, 2025),
    sentAway: by.abroad.sentAway.of(0.00538058, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1294, fuel: 0.0288, metals: 0.0073 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1748, fuel: 0.1308, metals: 0.0099 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.5167,
        bonds: 0.03646,
        derivatives: 0.0003184,
        direct: 0.1525,
        loans: 0.1692,
        reserves: 0.1311,
        shares: 0.02706,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.116,
        bonds: 0.1985,
        derivatives: 0.00004375,
        direct: 0.4354,
        loans: 0.4816,
        shares: 0,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01334,
        bonds: 0.001413,
        direct: 0.0005981,
        loans: 0.005476,
        reserves: 0.004488,
        shares: 0.001362,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.0819, bonds: 0.01654, direct: 0.04485, loans: 0.02051, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.007196, EUR: 0.008257, USD: 0.9845 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          { USD: 'guarantees. This is its own money.', rest: 'guarantees.' },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          cacm: 1961,
          chile_el_salvador: 2002,
          colombia_northern_triangle: 2010,
          dominican_republic_central_america: 2001,
          el_salvador_cuba: 2012,
          el_salvador_ecuador: 2017,
          korea_central_america: 2020,
          mexico_central_america: 2012,
          panama_el_salvador: 2003,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              cacm: '151,',
              chile_el_salvador: '55,',
              colombia_northern_triangle: '755,',
              dominican_republic_central_america: '764,',
              el_salvador_cuba: '881,',
              el_salvador_ecuador: '1048,',
              korea_central_america: '901,',
              mexico_central_america: '863,',
              panama_el_salvador: '39,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            cacm: 'Central American Common Market (CACM): a customs union.',
            chile_el_salvador:
              'Chile - El Salvador (Chile - Central America): free trade in goods.',
            colombia_northern_triangle:
              'Colombia - Northern Triangle (El Salvador, Guatemala, Honduras): free trade in goods.',
            dominican_republic_central_america:
              'Dominican Republic - Central America: free trade in goods.',
            el_salvador_cuba: 'El Salvador - Cuba: lower customs on some goods.',
            el_salvador_ecuador: 'El Salvador - Ecuador: lower customs on some goods.',
            korea_central_america: 'Korea, Republic of - Central America: free trade in goods.',
            mexico_central_america: 'Mexico - Central America: free trade in goods.',
            panama_el_salvador:
              'Panama - El Salvador (Panama - Central America): free trade in goods.',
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
    sellsTo: table.links.sellsTo.SLV,
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 96_080_000 }, 2025, {
        at: 'Sum of 224 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of SLV, 224 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of({ PAN: 121_100_000, USA: 1_283_000_000 }, 2025, {
        note: words('Bonds of the state, banks and companies of ', {
          PAN: 'PAN held by residents of SLV as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of PAN only pass the money on to other countries.',
          USA: 'USA held by residents of SLV as portfolio (stakes under 10%), end of 2025.',
        }),
      }),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 26_600_000 }, 2025),
      by.links.holdsSharesOf.imfHoldingsMeasured.of({ USA: 959_000_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), SLV on USA, equity and investment fund shares, all issuers, end of 2025',
      }),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 1_020_000_000 }, 2025, {
        note: 'All pairs come to 2.1 billion dollars, and the total of direct investment abroad in the record by kind to 5.6 billion dollars (2025), a difference of -3.5 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ CRI: 451_300_000, GTM: 643_100_000 }, 2025, {
        at: 'IMF DIP, SLV, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
        note: '',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(36_708_110_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(89_761_087_470, 2025),
    growth: by.economy.growth.of(0.03905941766, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.033, 2031, {
      note: 'Middle of the last three years of the forecast: 3.3, 3.3, 3.3%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01859, 2031, {
      note: 'Middle of the last three years of the forecast: 1.9, 1.8, 1.9%',
    }),
    inflation: by.economy.inflation.of(0.002575705283, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0199946, 2031, {
      note: 'Yearly projections: 2026 2.7%, 2027 2.1%, 2028 1.8%, 2029 1.8%, 2030 1.8%, 2031 1.8%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.027 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.021 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.018 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.018 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.018 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.018 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.8131990451, 2025),
    investment: by.economy.investment.worldBank.of(0.2717957966, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1641288533, 2025),
    exports: by.economy.exports.worldBank.of(0.3204656955, 2025),
    imports: by.economy.imports.worldBank.of(0.5611149689, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.50748, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.0212, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0415, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0054, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.044028,
          mining: 0.0031003,
          utilities: 0.032762,
          construction: 0.082204,
          info_comms: 0.027281,
          real_estate: 0.060216,
          admin_support: 0.046998,
          public_admin: 0.076155,
          education: 0.034991,
        },
        2025,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.2864,
          mining: 0.4059,
          construction: 0.4797,
          info_comms: 0.1591,
          real_estate: 0.02501,
          admin_support: 0.7092,
          public_admin: 0.9592,
          education: 0.8071,
          arts_sport: 0.5823,
          personal_household: 0.2532,
        },
        2023,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.SLV,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.2782, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0818, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0403 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4925 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0027, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.126, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: estimatedBy(method.fillMedian),
    newCapitalTax: by.companies.newCapitalTax.of(0.1893, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3776, employees: 0.4417, employers: 0.09483, helping: 0.08592 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BX:461, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.019,
        d2: 0.0367,
        d3: 0.0483,
        d4: 0.0592,
        d5: 0.0703,
        d6: 0.0841,
        d7: 0.1007,
        d8: 0.1233,
        d9: 0.1619,
        d10: 0.2966,
      },
      2023,
      {
        at: words('PIP pip endpoint, survey EHPM 2023, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.398, 2023, {
      at: 'PIP pip endpoint, survey EHPM 2023, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsFindex),
    mortgages: estimatedBy(method.householdSplit),
    otherDebt: estimatedBy(method.householdSplit),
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
    povertyLine: by.households.povertyLine.of(1531, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 7.524 international dollars of 2021 a day',
      note: '7.52 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.231, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.04461,
        couple_children: 0.4373,
        couple: 0.07751,
        parent_alone: 0.08567,
        wider: 0.3549,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BX:461, ',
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
          alone: 0.9293,
          couple_children: 0.9689,
          couple: 0.9607,
          parent_alone: 0.9143,
          wider: 0.8944,
        },
        women: {
          alone: 0.8067,
          couple_children: 0.5102,
          couple: 0.5776,
          parent_alone: 0.7861,
          wider: 0.6508,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BX:461, ',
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
    online: by.households.online.of(0.8224, 2025),
    electricity: by.households.electricity.of(0.987, 2024),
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
    murders: by.crime.murders.of(7.898, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const paraguay = countryModel({
  name: 'Paraguay',
  code: 'PRY',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(7_013_078, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2837120365, '15_64': 0.6491021239, '65_plus': 0.0671858396 },
      2025,
    ),
    births: by.population.births.of(0.019728, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.05, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.013, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0159, 2024),
    yearsOfLife: by.population.yearsOfLife.of(73.982, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(38.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.7, 2026, {
      note: 'At the age of 38.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(6.36, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.125, christian: 0.874, unaffiliated: 0.0025 },
      2023,
      {
        at: 'The World Factbook, edition of January 2026, south-america/pa, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 80.4%, Protestant 7% (Evangelical (non-specific) 6.7%, Evangelical Pentecostal <0.1%, Adventist <0.1%, Protestant (non-specific) <0.1%), Believer (not belonging to the church) 5.7%, other 0.6%, agnostic <0.1%, none 0.2%, unspecified 6.2% (2023 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.PRY,
    netMigration: by.population.netMigration.of(-0.00209, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(3_657_442, 2025),
    employed: by.work.employed.of(3_487_956, 2025),
    unemployed: by.work.unemployed.of(0.04634, 2025),
    outForAYear: by.work.outForAYear.of(0.23327, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BX:14043',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 12% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.72808, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.1012, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BX:14043',
    }),
    selfEmployed: by.work.selfEmployed.of(0.394112, 2025),
    informal: by.work.informal.of(0.64499, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BX:14043',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.60626, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BX:14043',
    }),
    averagePay: by.work.averagePay.of(5146.128, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BX:14043 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.41, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8653, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:14043',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.0134,
        d2: 0.02906,
        d3: 0.04416,
        d4: 0.06022,
        d5: 0.07792,
        d6: 0.09607,
        d7: 0.107,
        d8: 0.1231,
        d9: 0.1558,
        d10: 0.2933,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0296, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BX:14043, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0095, 2017, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2017, survey BX:534, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.007, 2016, {
      at: 'ILR_CBCT_NOC_RT_A (FX:1568), 2016',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.1173, middle: 0.1449, small: 0.7378 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BX:14043, making, building, mines and power, and market services, 2025',
        note: note.peopleByWorkplaceSize2,
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: estimatedBy(
      method.occupationSplitCluster,
      method.detailPublishedLowered,
      method.detailPublishedNurses,
      method.detailSplitUs,
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursOfGroup),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 140_863,
        '2': 287_407,
        '3': 299_885,
        '4': 183_522,
        '5': 776_337,
        '7': 508_379,
        '8': 214_910,
        '96': 1_076_654,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.228,
        '2': 0.232,
        '3': 0.3871,
        '4': 0.3858,
        '5': 0.6024,
        '6': 0.7422,
        '7': 0.7847,
        '8': 0.4754,
        '9': 0.7796,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, PRY, BX:14043, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    byIsic: table.jobs.byIsic.PRY,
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
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1.731, y5: 2.308, y10: 3.462 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Paraguay, Notice period for redundancy dismissal, ',
        { y1: '1 year of tenure: 7.5', y5: '5 years of tenure: 10', y10: '10 years of tenure: 15' },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.495, y5: 2.473, y10: 9.89 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Paraguay, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.14',
          y5: '5 years of tenure: 10.71',
          y10: '10 years of tenure: 42.86',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.6463, 2025, {
      at: 'EES_XTMP_SEX_RT_A, survey BX:14043, 2025',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.822, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.136, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.136976, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 11.45% of GDP; over IMF WoRLD revenue G1 2024 (15.14% of GDP): 75.7% of the state income; times the state income of the WEO, 18.10% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.19761628, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0463161516, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.01656897, 2025),
    debt: by.state.debt.imfOutlook.of(0.38194161, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.869691, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.049097, 2025, {
      note: "Interest paid by the central government, 1.9% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (4.91% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.8697, banks: 0.06722, central_bank: 0.001276, funds: 0, others: 0.06182 },
      2025,
      {
        note: {
          abroad: 'The record public_debt_held_abroad, 2026.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.87674, own: 0.12326 },
      2026,
    ),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, paraguay, 2021',
      note: note.budgetRuleState5,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00260609,
        consumption: 0.0832219,
        income: 0.00179633,
        profit: 0.0362252,
        property: 4.95122e-7,
        social: 0,
        trade: 0.0131261,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 11.45% of GDP; this kind is ',
          {
            other: '1.9%',
            consumption: '60.8%',
            income: '1.3%',
            profit: '26.4%',
            trade: '9.6%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Paraguayan guarani',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Paraguay, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.03109, 2026, {
      note: 'From December to December: 3.1%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.0906, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1907, 2020),
    badLoans: by.banks.badLoans.of(0.02216639986, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(3_202_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty PY',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(0.1012, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0165, 2025, {
      note: 'Exports of fuel 2.5% of GDP, imports 4.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0023, 2025, {
      note: 'Exports of ores and metals 0.4% of GDP, imports 0.6%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.1251, 2025, {
      note: 'Exports of food 15.5% of GDP, imports 3.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0233003, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0138413, 2025),
    sentHome: by.abroad.sentHome.of(0.0309651, 2025),
    sentAway: by.abroad.sentAway.of(0.00187777, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0168, EUR: 0.002919, own: 0.000003024, USD: 0.9803 },
      2024,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.02417, EUR: 0.03413, own: 0.0008151, USD: 0.9409 },
      2024,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.4238, fuel: 0.0711, metals: 0.0087 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0715, fuel: 0.1137, metals: 0.0135 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.4623,
        bonds: 0.01646,
        derivatives: 0,
        direct: 0.108,
        loans: 0.1143,
        reserves: 0.2235,
        shares: 0.00007711,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.8302,
        bonds: 0.1826,
        derivatives: 0,
        direct: 0.2671,
        loans: 0.3767,
        shares: 0.003874,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01151,
        bonds: 0.0007051,
        direct: 0,
        loans: 0.003932,
        reserves: 0.006446,
        shares: 0.0004302,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.05086, bonds: 0.009708, direct: 0.02825, loans: 0.0129, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.008545, EUR: 0.000584, USD: 0.9909 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecMercosurInterim.of({ eu_mercosur: 2026 }, 2026),
      by.abroad.agreements.wtoRta.of(
        {
          laia: 1981,
          mercosur_egypt: 2017,
          mercosur_india: 2009,
          mercosur_israel: 2010,
          mercosur_sacu: 2016,
          mercosur: 1991,
          mexico_paraguay: 1984,
          ptn: 1973,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              laia: '135,',
              mercosur_egypt: '722,',
              mercosur_india: '520,',
              mercosur_israel: '521,',
              mercosur_sacu: '752,',
              mercosur: '130,',
              mexico_paraguay: '777,',
              ptn: '147,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            laia: 'Latin American Integration Association (LAIA): lower customs on some goods.',
            mercosur_egypt: 'MERCOSUR - Egypt: free trade in goods.',
            mercosur_india: 'MERCOSUR - India: lower customs on some goods.',
            mercosur_israel: 'MERCOSUR - Israel: free trade in goods.',
            mercosur_sacu: 'MERCOSUR - SACU: lower customs on some goods.',
            mercosur: 'Southern Common Market (MERCOSUR): a customs union.',
            mexico_paraguay: 'Mexico - Paraguay: lower customs on some goods.',
            ptn: 'Protocol on Trade Negotiations (PTN): lower customs on some goods.',
          },
        },
      ),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.PRY,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: -8725000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart PRY, sum of 65 small pairs',
        note: 'All pairs come to 1.6 billion dollars, and the total of direct investment abroad in the record by kind to 5.3 billion dollars (2025), a difference of -3.7 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { ARG: 227_000_000, BOL: 94_670_000, BRA: 843_000_000, URY: 455_200_000 },
        2025,
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(49_278_227_550, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(141_533_902_600, 2025),
    growth: by.economy.growth.of(0.06642625112, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.038, 2031, {
      note: 'Middle of the last three years of the forecast: 3.8, 3.8, 3.8%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03372, 2031, {
      note: 'Middle of the last three years of the forecast: 3.4, 3.4, 3.4%',
    }),
    inflation: by.economy.inflation.of(0.04038064233, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0340139, 2031, {
      note: 'Yearly projections: 2026 3.1%, 2027 3.3%, 2028 3.5%, 2029 3.5%, 2030 3.5%, 2031 3.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.03109 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.033 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.035 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.035 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.035 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.035 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.659748819, 2025),
    investment: by.economy.investment.worldBank.of(0.2173870895, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1086051673, 2025),
    exports: by.economy.exports.worldBank.of(0.3717801272, 2025),
    imports: by.economy.imports.worldBank.of(0.3930005761, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.45237, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.5934, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0332, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0135, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        { agri: 0.11948, construction: 0.064722, info_comms: 0.022752, real_estate: 0.055248 },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
            { agri: 'A', construction: 'F', info_comms: 'J', real_estate: 'L' },
            ' over B.1*g, 2025',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts, method.foodFactories),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.111,
          mining: 0.2292,
          construction: 0.4663,
          info_comms: 0.2111,
          real_estate: 0.05695,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
            { agri: 'A,', mining: 'B,', construction: 'F,', info_comms: 'J,', real_estate: 'L,' },
            ' 2024',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.5278, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1251, 2021),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0432, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0236 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5476 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0006, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0708, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.1, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.06999, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.5573, employees: 0.2186, employers: 0.03172, helping: 0.1924 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BX:14043, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0196,
        d2: 0.0333,
        d3: 0.0434,
        d4: 0.0535,
        d5: 0.0645,
        d6: 0.077,
        d7: 0.0926,
        d8: 0.1141,
        d9: 0.1522,
        d10: 0.3499,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey EPHC 2024, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.4425, 2024, {
      at: 'PIP pip endpoint, survey EPHC 2024, welfare_type=income; gini',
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
    povertyLine: by.households.povertyLine.of(1487, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 8.994 international dollars of 2021 a day',
      note: '8.99 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2243, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.05941,
        couple_children: 0.4829,
        couple: 0.07633,
        parent_alone: 0.06145,
        wider: 0.3199,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BX:14043, ',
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
          alone: 0.9282,
          couple_children: 0.9738,
          couple: 0.9607,
          parent_alone: 0.9538,
          wider: 0.9084,
        },
        women: {
          alone: 0.8802,
          couple_children: 0.6712,
          couple: 0.8042,
          parent_alone: 0.8246,
          wider: 0.7345,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BX:14043, ',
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
    online: by.households.online.of(0.8536, 2025),
    electricity: by.households.electricity.of(0.998, 2024),
  },

  homes: {
    tenure: estimatedBy(method.tenantsFilled),
    taxOfGdp: by.homes.taxOfGdp.of(0.001717, 2024),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(6.78, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

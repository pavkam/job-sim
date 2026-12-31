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

export const ecuador = countryModel({
  name: 'Ecuador',
  code: 'ECU',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(18_289_896, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2389897406, '15_64': 0.6750459379, '65_plus': 0.0859643215 },
      2025,
    ),
    births: by.population.births.of(0.01482, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.046, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0094, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0124, 2024),
    yearsOfLife: by.population.yearsOfLife.of(77.579, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(39.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(40.8, 2026, {
      note: 'At the age of 39.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.56, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.023, christian: 0.886, unaffiliated: 0.082 },
      2023,
      {
        at: 'The World Factbook, edition of January 2026, south-america/ec, People and Society: Religions',
        note: "The Factbook lists: Roman Catholic 68.2%, Protestant 19% (Evangelical 18.3%, Adventist 0.6%, other Protestant 0.2%), Jehovah's Witness 1.4%, other 2.3%, none 8.2% don't know/no response 1% (2023 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.ECU,
    netMigration: by.population.netMigration.of(0.00087, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(9_207_015, 2025),
    employed: by.work.employed.of(8_909_444, 2025),
    unemployed: by.work.unemployed.of(0.03232, 2025),
    outForAYear: by.work.outForAYear.of(0.133712, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:19',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.66148, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.068416, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:19',
    }),
    selfEmployed: by.work.selfEmployed.of(0.500454, 2025),
    informal: by.work.informal.of(0.6845, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:19',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.56734, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:19',
    }),
    averagePay: by.work.averagePay.of(6461.436, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:19 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.442, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8729, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:19',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00337,
        d2: 0.0121,
        d3: 0.02503,
        d4: 0.04051,
        d5: 0.05823,
        d6: 0.08032,
        d7: 0.1133,
        d8: 0.1427,
        d9: 0.1785,
        d10: 0.346,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.02, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:19, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.1986, middle: 0.04334, small: 0.758 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:19, making, building, mines and power, and market services, 2025',
        note: 'Everyone at work, by the size of the place where they work, so a branch of a large company can count as small. Without farms and the state. 2% did not know the size and are left out',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.004555 }, 2020),
        by.jobs.workers.of({ primary_teach: 0.0124 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 77,432 primary teachers in 2024 and 33,045 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.ECU, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 87_108,
        '2': 670_939,
        '3': 406_006,
        '4': 257_594,
        '5': 1_693_589,
        '7': 966_220,
        '8': 586_700,
        '96': 4_241_288,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.0651,
        '2': 0.0873,
        '3': 0.1869,
        '4': 0.1894,
        '5': 0.5188,
        '6': 0.8571,
        '7': 0.7281,
        '8': 0.3565,
        '9': 0.7163,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, ECU, BA:19, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.ECU,
    byIsic: table.jobs.byIsic.ECU,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.028, 2019, {
      note: 'ILO also has 2021 (3.8%), a pandemic year, not used',
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Ecuador, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 3.25, y5: 6.25, y10: 12.5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Ecuador, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 14.08',
          y5: '5 years of tenure: 27.08',
          y10: '10 years of tenure: 54.17',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.3267, 2014, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BB:8231, 2014: 569.806 with an end date, 1174.582 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.661, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.417, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.20969, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 21.69% of GDP; over IMF WoRLD revenue G1 2024 (36.80% of GDP): 59.0% of the state income; times the state income of the WEO, 35.57% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.38356481, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.046845336, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.02790139, 2025),
    debt: by.state.debt.imfOutlook.of(0.54510225, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.025242, 2022, {
      note: "Interest paid by the central government, 1.4% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (2.08% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7.5, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.03952, 2024),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, ecuador, 2021',
      note: note.budgetRuleState4,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0553415,
        consumption: 0.0951248,
        income: 0,
        profit: 0,
        property: 0.00356727,
        social: 0.0469943,
        trade: 0.00866181,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 21.69% of GDP; this kind is ',
          {
            other: '26.4%',
            consumption: '45.4%',
            property: '1.7%',
            social: '22.4%',
            trade: '4.1%',
            rest: '0.0%',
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
      'Appendix II.9, pp. 19-23: Ecuador, row "No separate legal tender", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  ),

  money: {
    arrangement: by.money.arrangement.of({ foreign: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Ecuador, row "No separate legal tender", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.02015, 2026, {
      note: note.inflationThisYear,
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0529, 2025),
    capital: by.banks.capital.of(0.1085, 2020),
    capitalForRisk: by.banks.capitalForRisk.of(0.1667, 2019),
    badLoans: by.banks.badLoans.of(0.04451968646, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(9_474_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty EC',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.01172, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.0055, 2025, {
      note: 'Exports of fuel 5.9% of GDP, imports 5.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0225, 2025, {
      note: 'Exports of ores and metals 2.5% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.1371, 2025, {
      note: 'Exports of food 16.7% of GDP, imports 3.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0148229, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0109339, 2025),
    sentHome: by.abroad.sentHome.of(0.0593352, 2025),
    sentAway: by.abroad.sentAway.of(0.00343034, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 1.666e-7, EUR: 0.000001893, USD: 1 },
      2023,
      { note: 'Trade in goods. Its own money is the US dollar.' },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.008283, EUR: 0.04219, USD: 0.9495 },
      2023,
      { note: 'Trade in goods. Its own money is the US dollar.' },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.481, fuel: 0.2273, metals: 0.0672 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1083, fuel: 0.2046, metals: 0.0102 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.6242,
        bonds: 0.05838,
        derivatives: 0,
        direct: 0,
        loans: 0.4676,
        reserves: 0.07518,
        shares: 0.023,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.7467,
        bonds: 0.1119,
        derivatives: 0,
        direct: 0.1888,
        loans: 0.445,
        shares: 0.0008863,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.001976, bonds: 0, direct: 0, loans: 0.0003739, reserves: 0.001602, shares: 0 },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.03055, bonds: 0.005685, direct: 0.006049, loans: 0.01882, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.01466, EUR: 0.003732, USD: 0.9816 },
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
          andean_community: 1988,
          china_ecuador: 2024,
          ecuador_mexico: 1983,
          efta_ecuador: 2020,
          el_salvador_ecuador: 2017,
          gstp: 1989,
          laia: 1981,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              andean_community: '127,',
              china_ecuador: '1213,',
              ecuador_mexico: '775,',
              efta_ecuador: '971,',
              el_salvador_ecuador: '1048,',
              gstp: '146,',
              laia: '135,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            andean_community: 'Andean Community (CAN): a customs union.',
            china_ecuador: 'China - Ecuador: free trade in goods.',
            ecuador_mexico: 'Ecuador - Mexico: lower customs on some goods.',
            efta_ecuador: 'EFTA - Ecuador: free trade in goods.',
            el_salvador_ecuador: 'El Salvador - Ecuador: lower customs on some goods.',
            gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
            laia: 'Latin American Integration Association (LAIA): lower customs on some goods.',
          },
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_colombia_ecuador_and_peru: 2017 }, 2026, {
        at: 'Table "Agreements in place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "has been provisionally applied since 1 January 2017"',
        note: 'EU - Colombia, Ecuador and Peru: free trade in goods.',
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_colombia_ecuador_and_peru: 2021 }, 2026, {
        note: 'United Kingdom - Colombia, Ecuador and Peru: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.ECU,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 1_358_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Ecuador, 2025-12: 1358 million dollars',
    }),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 207_200_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart ECU, sum of 70 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          ESP: 403_000_000,
          GTM: 335_900_000,
          NLD: -450000000,
          PAN: 1_279_000_000,
          USA: -153000000,
        },
        2025,
        {
          note: words('ECU does not report, so this is what ', {
            ESP: 'ESP reports.',
            GTM: 'GTM reports.',
            NLD: 'NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
            PAN: 'PAN reports. Many companies there only pass the money on to other countries.',
            USA: 'USA reports. Below zero: the companies there lent more to their owners than the stake is worth.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(130_320_560_400, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(306_477_458_300, 2025),
    growth: by.economy.growth.of(0.03725948573, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03, 2031, {
      note: 'Middle of the last three years of the forecast: 2.8, 3.0, 3.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01523, 2031, {
      note: 'Middle of the last three years of the forecast: 1.5, 1.5, 1.5%',
    }),
    inflation: by.economy.inflation.of(0.00710469325, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0168552, 2031, {
      note: 'Yearly projections: 2026 2.0%, 2027 2.1%, 2028 1.5%, 2029 1.5%, 2030 1.5%, 2031 1.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.020152 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.021 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.015 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.015 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.015 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.015 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6272155556, 2025),
    investment: by.economy.investment.worldBank.of(0.1993678152, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1281976846, 2025),
    exports: by.economy.exports.worldBank.of(0.3143858212, 2025),
    imports: by.economy.imports.worldBank.of(0.2791819908, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.57409, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.6425, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0387, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.067, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.09703,
          mining: 0.067673,
          utilities: 0.015852,
          construction: 0.040816,
          info_comms: 0.019664,
          real_estate: 0.062927,
          public_admin: 0.067151,
          education: 0.046538,
        },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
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
            ' over B.1*g, 2025',
          ),
        },
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.3507,
          mining: 0.1165,
          construction: 0.3137,
          info_comms: 0.4657,
          real_estate: 0.031,
          public_admin: 0.7268,
          education: 0.8573,
          arts_sport: 0.5233,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
            {
              agri: 'A,',
              mining: 'B,',
              construction: 'F,',
              info_comms: 'J,',
              real_estate: 'L,',
              public_admin: 'O,',
              education: 'P,',
              arts_sport: 'R,',
            },
            ' 2024',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: table.industries.workForThemselves.ECU,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0054, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0023 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4259 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.172, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: estimatedBy(method.fillMedian),
    newCapitalTax: by.companies.newCapitalTax.of(0.18597, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3503, employees: 0.345, employers: 0.01698, helping: 0.2878 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:19, ECO_AGGREGATE_AGR, 2025' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.335, 2014),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0169,
        d2: 0.0309,
        d3: 0.0394,
        d4: 0.0492,
        d5: 0.0606,
        d6: 0.0763,
        d7: 0.0944,
        d8: 0.1176,
        d9: 0.1639,
        d10: 0.3507,
      },
      2025,
      {
        at: words('PIP pip endpoint, survey ENEMDU 2025, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.4592, 2025, {
      at: 'PIP pip endpoint, survey ENEMDU 2025, welfare_type=income; gini',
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
    povertyLine: by.households.povertyLine.of(1466, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 7.651 international dollars of 2021 a day',
      note: '7.65 a day in international dollars of 2021. The newest survey is of 2025, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2633, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2025, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.03998,
        couple_children: 0.4351,
        couple: 0.04417,
        parent_alone: 0.0889,
        wider: 0.3918,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:19, ',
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
          alone: 0.9515,
          couple_children: 0.9719,
          couple: 0.9732,
          parent_alone: 0.9505,
          wider: 0.9345,
        },
        women: {
          alone: 0.8761,
          couple_children: 0.5832,
          couple: 0.6605,
          parent_alone: 0.8011,
          wider: 0.6056,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:19, ',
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
    online: by.households.online.of(0.8007, 2025),
    electricity: by.households.electricity.of(0.985, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.2093 }, 2022),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(45.723, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

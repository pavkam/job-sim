import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { calendarYear, joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const georgia = countryModel({
  name: 'Georgia',
  code: 'GEO',
  region: 'Europe and Central Asia',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(3_935_766, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2048807212, '15_64': 0.6352059319, '65_plus': 0.1599133469 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(74.657, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(47.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(30.4, 2026, {
      note: 'At the age of 47.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(5.1, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.024, christian: 0.863, muslim: 0.107, unaffiliated: 0.005 },
      2014,
      {
        at: 'The World Factbook, edition of January 2026, central-asia/gg, People and Society: Religions',
        note: "The Factbook lists: Eastern Orthodox Christian (official) 83.4%, Muslim 10.7%, Armenian Apostolic Christian 2.9%, other 1.2% (includes Roman Catholic Christian, Jehovah's Witness, Yazidi, Protestant Christian, Jewish), none 0.5%, unspecified/no answer 1.2% (2014 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.GEO,
    netMigration: by.population.netMigration.of(-0.00045, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(2_034_048, 2025),
    employed: by.work.employed.of(1_867_337, 2025),
    unemployed: by.work.unemployed.of(0.08196, 2025),
    outForAYear: by.work.outForAYear.of(0.374601, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:13950',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.67202, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.188434, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:13950',
    }),
    selfEmployed: by.work.selfEmployed.of(0.466885, 2025),
    informal: by.work.informal.of(0.62394, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:13950',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.4509, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:13950',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.53, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.9228, 2023, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16121',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02021,
        d2: 0.03732,
        d3: 0.04891,
        d4: 0.05878,
        d5: 0.06894,
        d6: 0.08061,
        d7: 0.0942,
        d8: 0.113,
        d9: 0.1482,
        d10: 0.3298,
      },
      2025,
      {
        at: words(
          'LAP_2LID_QTL_RT_A; ',
          {
            d1: 'DCL_DECILE_01;',
            d2: 'DCL_DECILE_02;',
            d3: 'DCL_DECILE_03;',
            d4: 'DCL_DECILE_04;',
            d5: 'DCL_DECILE_05;',
            d6: 'DCL_DECILE_06;',
            d7: 'DCL_DECILE_07;',
            d8: 'DCL_DECILE_08;',
            d9: 'DCL_DECILE_09;',
            d10: 'DCL_DECILE_10;',
          },
          ' status I',
        ),
        note: note.payShareByBand2,
      },
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.123, 2018, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2018, survey BA:13950, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.144, 2020, {
      at: 'ILR_CBCT_NOC_RT_A (FI:16049), 2020',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.07622, middle: 0.3219, small: 0.6019 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:13950, making, building, mines and power, and market services, 2025',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 120,109 with unknown size. The shares cover 652,609 with a known size.',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: estimatedBy(
      method.occupationSplitOwn,
      method.detailPublishedLowered,
      method.detailPublishedNurses,
      method.detailSplitUs,
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.GEO, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 88_608,
        '2': 256_461,
        '3': 154_069,
        '4': 69_316,
        '5': 257_203,
        '7': 179_568,
        '8': 111_194,
        '96': 750_919,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.0876,
        '1': 0.2554,
        '2': 0.3949,
        '3': 0.3026,
        '4': 0.2433,
        '5': 0.4074,
        '6': 0.4874,
        '7': 0.564,
        '8': 0.4985,
        '9': 0.6735,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, GEO, BA:13950, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.GEO,
    byIsic: table.jobs.byIsic.GEO,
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
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Georgia, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.29 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 1, y10: 1 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Georgia, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.33 weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.0714, 2024, {
      at: 'EES_XTMP_SEX_RT_A, survey BA:13950, 2024',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.244219, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 25.01% of GDP; over IMF WoRLD revenue G1 2024 (27.62% of GDP): 90.5% of the state income; times the state income of the WEO, 26.98% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.28433803, 2025),
    onWelfare: by.state.onWelfare.of(0.0721202, 2025),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0, 2025),
    onHealth: by.state.onHealth.of(0.0230926275, 2023),
    onPolice: by.state.onPolice.of(0.0138965, 2025),
    onPrisons: by.state.onPrisons.of(0.0026608, 2025),
    balance: by.state.balance.imfOutlook.of(-0.01458785, 2025),
    debt: by.state.debt.imfOutlook.of(0.34266195, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.643515, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.045702, 2025, {
      note: "Interest bill 1.6% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (4.57% in 2025)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    assetsAbroad: by.state.assetsAbroad.of(0.00004437, 2025, {
      note: 'End of 2025. loans and deposits 0.0, bonds -0.0, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.6435, banks: 0.243, central_bank: 0.04175, funds: 0.03869, others: 0.03309 },
      2025,
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.61493, own: 0.38507 },
      2026,
    ),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, georgia, 2021',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.000911232,
        consumption: 0.125681,
        income: 0.0761163,
        profit: 0.0327277,
        property: 0.0073245,
        social: 0,
        trade: 0.00145818,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 25.01% of GDP; this kind is ',
          {
            other: '0.4%',
            consumption: '51.5%',
            income: '31.2%',
            profit: '13.4%',
            property: '3.0%',
            social: '0.0%',
            trade: '0.6%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Georgian lari',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.0825, 2026, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2026-M08',
      }),
      target: measured(
        share(0.03),
        from.cbTargetGeo.at(
          'Central bank page: "The inflation target is 3%"',
          2026,
          "Long-term target. The bank's What We Do page says the target for 2027-2029 is set at 3%.",
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Georgia, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.05372, 2026, {
      note: 'From December to December: 5.5%',
    }),
    targetSince: measured(
      calendarYear(2009),
      from.aimNbg.at('"The NBG embarked on inflation targeting in 2009"', 2009),
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.106, 2025),
    capital: by.banks.capital.of(0.1519, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1759, 2020),
    badLoans: by.banks.badLoans.of(0.02542723828, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(2_727_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty GE',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.1322, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0351, 2025, {
      note: 'Exports of fuel 0.6% of GDP, imports 4.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0232, 2025, {
      note: 'Exports of ores and metals 3.1% of GDP, imports 0.8%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0213, 2025, {
      note: 'Exports of food 8.4% of GDP, imports 6.2%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.118629, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0116559, 2025),
    sentHome: by.abroad.sentHome.of(0.107761, 2025),
    sentAway: by.abroad.sentAway.of(0.00850909, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.007889, EUR: 0.08995, own: 0.005044, USD: 0.8971 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.05887, EUR: 0.2108, own: 0.007163, USD: 0.7232 },
      2023,
      { note: note.importsBilledIn5 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1758, fuel: 0.0127, metals: 0.0689 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1142, fuel: 0.0762, metals: 0.0182 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.5389,
        bonds: 0.08053,
        derivatives: 0.000063,
        direct: 0.1219,
        loans: 0.128,
        reserves: 0.1615,
        shares: 0.04685,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.385,
        bonds: 0.07653,
        derivatives: 0.00008137,
        direct: 0.7385,
        loans: 0.5684,
        shares: 0.001312,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.0251,
        bonds: 0.004911,
        direct: 0.01356,
        loans: 0.00257,
        reserves: 0.00402,
        shares: 0.00004136,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.1066, bonds: 0.004462, direct: 0.08125, loans: 0.02075, shares: 0.0001155 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.04293, EUR: 0.3288, USD: 0.6282 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 1% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_georgia: 2014 }, 2026, {
        at: 'Table "Agreements in place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/georgia_en, "The DCFTA has been provisionally applied since 1 September 2014"',
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_georgia: 2021 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.GEO,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 230_200_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart GEO, sum of 70 small pairs',
        note: 'All pairs come to 0.2 billion dollars, and the total of direct investment abroad in the record by kind to 4.8 billion dollars (2025), a difference of -4.7 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          ARM: 254_700_000,
          AZE: 397_300_000,
          BLR: 51_510_000,
          CAN: 152_500_000,
          CYP: 222_200_000,
          EST: 59_110_000,
          KAZ: 668_300_000,
          KOR: 59_320_000,
          NLD: -1986000000,
          POL: 50_530_000,
        },
        2025,
        {
          note: words('GEO does not report, so this is what ', {
            ARM: 'ARM reports.',
            AZE: 'AZE reports.',
            BLR: 'BLR reports.',
            CAN: 'CAN reports.',
            CYP: 'CYP reports. Many companies there only pass the money on to other countries.',
            EST: 'EST reports.',
            KAZ: 'KAZ reports.',
            KOR: 'KOR reports.',
            NLD: 'NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
            POL: 'POL reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(39_536_648_800, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(116_821_449_000, 2025),
    growth: by.economy.growth.of(0.08439364561, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.05, 2031, { note: note.trendGrowthReal5 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03485, 2031, {
      note: 'Middle of the last three years of the forecast: 3.5, 3.5, 3.5%',
    }),
    inflation: by.economy.inflation.of(0.03869213219, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0347647, 2031, {
      note: 'Yearly projections: 2026 5.4%, 2027 3.6%, 2028 3.0%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.053716 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.03568 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.030012 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.029799 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.029799 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.029799 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6981666799, 2025),
    investment: by.economy.investment.worldBank.of(0.201720833, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1255920273, 2025),
    exports: by.economy.exports.worldBank.of(0.4594833754, 2025),
    imports: by.economy.imports.worldBank.of(0.5131076076, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.51803, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.661, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0445, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0139, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.GEO,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.GEO, estimatedBy(method.kindPayGroup)),
    workForThemselves: table.industries.workForThemselves.GEO,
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
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.6838, 2025, {
      note: 'Each country says for itself what a small or medium-sized company is, some by staff or sales, some by the size of the loan. So countries can’t be held against each other. Counted in another way since 2022',
    }),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1591, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1801, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0868 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.482 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.016, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0813, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.15, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.8281, employees: 0.03906, employers: 0.006307, helping: 0.1265 },
      2020,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:13950, ECO_AGGREGATE_AGR, 2020',
        note: note.farmWorkersByStatus5,
      },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.404, 2021),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0286,
        d2: 0.0443,
        d3: 0.0559,
        d4: 0.0664,
        d5: 0.0768,
        d6: 0.0884,
        d7: 0.103,
        d8: 0.1221,
        d9: 0.1526,
        d10: 0.262,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey HIS 2024, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3385, 2024, {
      at: 'PIP pip endpoint, survey HIS 2024, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0286,
        d2: 0.0443,
        d3: 0.0559,
        d4: 0.0664,
        d5: 0.0768,
        d6: 0.0884,
        d7: 0.103,
        d8: 0.1221,
        d9: 0.1526,
        d10: 0.262,
      },
      2024,
      {
        at: words(
          'PIP pip endpoint, survey HIS 2024, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(1017, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 5.908 international dollars of 2021 a day',
      note: '5.91 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2207, 2025, {
      note: note.belowPovertyLine9,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.838, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0118 }, 2014),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(2.028, 2019),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, ratio, share, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { dollar } from '../money/dollar';

export const guyana = countryModel({
  name: 'Guyana',
  code: 'GUY',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(835_986, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2893331946, '15_64': 0.6408594163, '65_plus': 0.06980738912 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(70.319, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(38.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.4, 2026, {
      note: 'At the age of 38.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(24.78, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.014, christian: 0.64, hindu: 0.248, muslim: 0.068, unaffiliated: 0.031 },
      2012,
      {
        at: 'The World Factbook, edition of January 2026, south-america/gy, People and Society: Religions',
        note: "The Factbook lists: Protestant 34.8% (Pentecostal 22.8%, Seventh Day Adventist 5.4%, Anglican 5.2%, Methodist 1.4%), Hindu 24.8%, other Christian 20.8%, Roman Catholic 7.1%, Muslim 6.8%, Jehovah's Witness 1.3%, Rastafarian 0.5%, other 0.9%, none 3.1% (2012 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.GUY,
    netMigration: by.population.netMigration.of(-0.00369, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(323_520, 2025),
    employed: by.work.employed.of(302_146, 2025),
    unemployed: by.work.unemployed.of(0.066067, 2025),
    outForAYear: by.work.outForAYear.of(0.332619, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1214',
      note: note.longTermUnemployedShare8,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.54455, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.262585, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:1214',
    }),
    selfEmployed: by.work.selfEmployed.of(0.273192, 2025),
    informal: by.work.informal.of(0.49441, 2024, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1214',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.46524, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1214',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.424, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8787, 2024, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1214',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01806,
        d2: 0.0368,
        d3: 0.05136,
        d4: 0.06738,
        d5: 0.08752,
        d6: 0.1038,
        d7: 0.1213,
        d8: 0.1356,
        d9: 0.1643,
        d10: 0.2139,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.014, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey BA:1214, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.1901, middle: 0.2388, small: 0.5711 },
      2024,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:1214, making, building, mines and power, and market services, 2024',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.003707 }, 2020),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.GUY, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 11_014,
        '2': 32_748,
        '3': 21_087,
        '4': 21_353,
        '5': 66_219,
        '7': 43_480,
        '8': 36_752,
        '96': 69_493,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.1402,
        '2': 0.0766,
        '3': 0.1643,
        '4': 0.1313,
        '5': 0.3558,
        '6': 0.828,
        '7': 0.6667,
        '8': 0.5723,
        '9': 0.631,
      },
      2024,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, GUY, BA:1214, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.GUY,
    byIsic: table.jobs.byIsic.GUY,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, { note: note.benefitCoverage3 }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0.231, y5: 1.154, y10: 3.462 }, 2019, {
      at: words('Panel 2003-2019, EW2020, Guyana, Severance pay for redundancy dismissal, ', {
        y1: '1 year of tenure: 1 week',
        y5: '5 years of tenure: 5 weeks',
        y10: '10 years of tenure: 15 weeks',
      }),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.2041, 2024, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1214, 2024: 52.652 with an end date, 205.26 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.451, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.0993379, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 8.43% of GDP; over IMF WoRLD revenue G1 2024 (15.26% of GDP): 55.2% of the state income; times the state income of the WEO, 17.98% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.23516837, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0173029017, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.05536237, 2025),
    debt: by.state.debt.imfOutlook.of(0.28907213, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.014489, 2025, {
      note: 'Interest bill 0.4% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fundAbroad: measured(
      share(1),
      from.guyNrf2024.at(
        'Investment mandate: "the funds be maintained in overnight deposits at the Federal Reserve Bank of New York"',
        2024,
        'Natural Resource Fund.',
      ),
      method.fundRule,
    ),
    assetsAbroad: by.state.assetsAbroad.of(0.09712, 2022, {
      at: 'IMF IIP, assets, GUY, 2022: O_FL1_S13 + P_F3_S13_MV',
      note: 'End of 2022. loans and deposits 1.4, bonds 0.0 billion dollars. Not reported: shares, so the whole may be larger. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
    fundTakesIn: measured(
      share({ all: 1 }),
      from.guyNrf2024.at(
        'Section 4.3: "requires all petroleum revenues to be paid directly into an account denominated in United States dollars"',
        2024,
        'Profit oil and royalties.',
      ),
      method.fundRule,
    ),
    fundGivesOut: measured(
      share({ ceiling: 1 }),
      from.guyNrf2024.at(
        'Section 4.3: "100 percent of the first one billion United States dollars paid into the Fund in the immediately preceding fiscal year"',
        2024,
        'Less of each further billion: 95, 90, 85 and 50%, then a tenth.',
      ),
      method.fundRule,
    ),
    fundGivesPerIncome: measured(
      ratio(0.6176),
      from.guyNrf2024.at(
        'Section 5: "(US$2,567.96 million) for the year 2024"; "withdrawals from the Fund amounted to US$1,586.0 million in 2024"',
        2024,
        'Million dollars.',
      ),
      method.fundOutIn,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0010959,
        consumption: 0.0311494,
        income: 0.0190483,
        profit: 0.0380541,
        property: 0.00203683,
        social: 0,
        trade: 0.00795338,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 8.43% of GDP; this kind is ',
          {
            other: '1.1%',
            consumption: '31.4%',
            income: '19.2%',
            profit: '38.3%',
            property: '2.1%',
            social: '0.0%',
            trade: '8.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 2.00 billion GYD in 2024 for the central government, published by the OECD under heading 1300. That is 0.46% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Guyanaese dollar',
    to: dollar,
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.05, 2026, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2026-M03',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Guyana, row "Stabilized arrangement", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Guyana, row "Stabilized arrangement", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.04065, 2026, {
      note: 'From December to December: 5.7%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.00775, 2025),
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(712_200_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty GY',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(0.002, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.6194, 2025, {
      note: 'Exports of fuel 66.9% of GDP, imports 5.0%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0049, 2025, {
      note: 'Exports of ores and metals 0.8% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0114, 2025, {
      note: 'Exports of food 1.3% of GDP, imports 2.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.023573, 2023),
    travellersSpend: by.abroad.travellersSpend.of(0.00591001, 2023),
    sentHome: by.abroad.sentHome.of(0.0322475, 2023),
    sentAway: by.abroad.sentAway.of(0.0107181, 2023),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.00975, EUR: 0.005968, own: 0.1038, USD: 0.8804 },
      2019,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0516, fuel: 0.7806, metals: 0.0133 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0623, fuel: 0.1424, metals: 0.006 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.2427,
        bonds: 0.03536,
        derivatives: 0,
        direct: 0.002697,
        loans: 0.1411,
        reserves: 0.06351,
        shares: 0,
      },
      2022,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.108, bonds: 0, derivatives: 0, direct: 0.6562, loans: 0.452, shares: 0 },
      2022,
    ),
    earns: by.abroad.earns.of(
      { all: 0.004087, bonds: 0.000608, loans: 0.00229, reserves: 0.001189 },
      2022,
      {
        at: words(
          'IMF BOP, GUY, CD_T, ',
          { all: '_T_F_D4P,', bonds: 'P_F3_D41,', loans: 'O_F_D4P,', reserves: 'R_F_D4P,' },
          ' US dollars, 2022',
        ),
      },
    ),
    pays: by.abroad.pays.of({ all: 0.09274, bonds: 0, direct: 0.08967, loans: 0.003069 }, 2022, {
      at: words(
        'IMF BOP, GUY, DB_T, ',
        { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2022',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1335, EUR: 0.1385, USD: 0.728 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_cariforum_states: 2008 }, 2026, {
        note: note.inTradeAgreement7,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_cariforum_states: 2021 }, 2026, {
        note: note.inTradeAgreement53,
      }),
    ),
  },

  links: {
    sellsTo: estimatedBy(method.tradeCommonYear),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 13_090_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart GUY, sum of 67 small pairs',
        note: 'All pairs come to 1.4 billion dollars, and the total of direct investment abroad in the record by kind to 0.1 billion dollars (2022), a difference of 1.3 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ LUX: 1_939_000_000 }, 2023, {
        at: 'IMF DIP, LUX, reported, INWD_D_NETLA_FALL_ALL, counterpart GUY, 2023',
        note: 'GUY does not report, so this is what LUX reports. Many companies there only pass the money on to other countries.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ NLD: 165_700_000, USA: -706000000 }, 2025, {
        note: words('GUY does not report, so this is what ', {
          NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
          USA: 'USA reports. Below zero: the companies there lent more to their owners than the stake is worth.',
        }),
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(26_764_944_840, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(81_824_050_800, 2025),
    growth: by.economy.growth.of(0.1930950972, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02401, 2031, {
      note: 'Middle of the last three years of the forecast: 4.3, 2.4, 1.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0146, 2031, {
      note: 'Middle of the last three years of the forecast: -0.3, 1.5, 2.3%',
    }),
    inflation: by.economy.inflation.of(0.03329823391, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0513862, 2031, {
      note: 'Yearly projections: 2026 4.1%, 2027 5.1%, 2028 5.2%, 2029 5.4%, 2030 5.5%, 2031 5.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.04065 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.051422 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.05166 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.054083 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.055288 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.055288 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.436865, 2024),
    investment: by.economy.investment.unSnaMainAggregates.of(0.136599, 2024),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.119651, 2024),
    exports: by.economy.exports.unSnaMainAggregates.of(0.833018, 2024),
    imports: by.economy.imports.unSnaMainAggregates.of(0.526134, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.56113, 2025),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.3368, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.077344,
          mining: 0.67285,
          utilities: 0.0031963,
          construction: 0.055847,
          info_comms: 0.0063692,
          real_estate: 0.019355,
          admin_support: 0.025588,
          public_admin: 0.020583,
          education: 0.01097,
        },
        2025,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.GUY,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0823, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1842, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0809 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4389 of GDP)',
    }),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.063, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: estimatedBy(method.fillMedian),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3591, employees: 0.3712, employers: 0.1978, helping: 0.07181 },
      2024,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1214, ECO_AGGREGATE_AGR, 2024' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0115,
        d2: 0.0311,
        d3: 0.0436,
        d4: 0.0546,
        d5: 0.0658,
        d6: 0.0793,
        d7: 0.0957,
        d8: 0.1173,
        d9: 0.1572,
        d10: 0.344,
      },
      1998,
      {
        at: words('PIP pip endpoint, survey GLSMS 1998, welfare_type=income; ', {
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
        note: 'Survey measures income. The newest survey with tenths of the population is from 1998, 28 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.4505, 1998, {
      at: 'PIP pip endpoint, survey GLSMS 1998, welfare_type=income; gini',
      note: 'Survey measures income. The newest survey with tenths of the population is from 1998, 28 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.gapMedianPeers),
    mortgages: estimatedBy(method.fillMedian),
    otherDebt: estimatedBy(method.fillMedian),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(7946, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 39.035 international dollars of 2021 a day',
      note: '39.03 a day in international dollars of 2021. The newest survey is of 1998, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1908, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 1998, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1721,
        couple_children: 0.2035,
        couple: 0.2273,
        parent_alone: 0.06759,
        wider: 0.3295,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:1214, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2024',
        ),
        note: "People aged 25 to 54, at work or not. Handle with care: this edition (BA:1214, 2024) stands for 110,680 people, the one of 2021 (BA:1214) for 263,528 people. We don't know why",
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.819,
          couple_children: 0.9074,
          couple: 0.8839,
          parent_alone: 0.8958,
          wider: 0.7715,
        },
        women: {
          alone: 0.6004,
          couple_children: 0.4538,
          couple: 0.4698,
          parent_alone: 0.6647,
          wider: 0.5508,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:1214, ',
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
          ' 2024',
        ),
        note: "Aged 25 to 54. Handle with care: this edition (BA:1214, 2024) stands for 110,680 people, the one of 2021 (BA:1214) for 263,528 people. We don't know why",
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.83, 2024),
    electricity: by.households.electricity.of(0.93, 2024),
  },

  homes: {
    tenure: estimatedBy(method.tenantsFilled),
    taxOfGdp: by.homes.taxOfGdp.of(0.0003916, 2024),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(19.12, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

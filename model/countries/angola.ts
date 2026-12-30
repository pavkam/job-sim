import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const angola = countryModel({
  name: 'Angola',
  code: 'AGO',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(39_040_039, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4409848366, '15_64': 0.5300659219, '65_plus': 0.02894924143 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(64.805, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38, 2026, {
      note: 'At the age of 33.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.11, 2021),
    beliefs: by.population.beliefs.of(
      { christian: 0.792, unaffiliated: 0.123, other: 0.086 },
      2014,
      {
        at: 'The World Factbook, edition of January 2026, africa/ao, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 41.1%, Protestant 38.1%, other 8.6%, none 12.3% (2014 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        COD: 0.1378,
        GIN: 0.0276,
        CIV: 0.0193,
        CPV: 0.014,
        STP: 0.0104,
        ZAF: 0.0096,
        PRT: 0.0081,
        TCD: 0.0029,
        RWA: 0.0019,
        COG: 0.0016,
        NAM: 0.0014,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.0012, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(16_393_534, 2025),
    employed: by.work.employed.of(14_690_081, 2025),
    unemployed: by.work.unemployed.of(0.10391, 2025),
    outForAYear: by.work.outForAYear.of(0.784544, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:13951',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.75117, 2025),
    forTheState: by.work.forTheState.of(0.07473, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:13951',
    }),
    selfEmployed: by.work.selfEmployed.of(0.730173, 2025),
    informal: by.work.informal.of(0.94488, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:13951',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.90161, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:13951',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.26, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.5364, 2024, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:13951',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00576,
        d2: 0.01527,
        d3: 0.02396,
        d4: 0.03238,
        d5: 0.04188,
        d6: 0.05113,
        d7: 0.06356,
        d8: 0.09289,
        d9: 0.1556,
        d10: 0.5175,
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
    bornAbroad: by.work.bornAbroad.of(0.0124, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:13951, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0151, 2019, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2019, survey BB:16199, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { small: 0.8805, middle: 0.1056, large: 0.01386 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:13951, making, building, mines and power, and market services, 2025',
      },
    ),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000592 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.007383 }, 2023, {
          at: 'SE.PRM.TCHR 2023 + SE.PRE.TCHR 2016 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 96,016 primary teachers in 2023 and 12,440 pre-primary teachers in 2016, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.healthPayRelation, method.payByOccupationUsSpread),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 161_206,
        '2': 808_709,
        '3': 378_925,
        '4': 126_362,
        '5': 3_838_762,
        '7': 1_044_278,
        '8': 685_646,
        '96': 7_646_193,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.AGO,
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
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Angola, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.29 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 2, y5: 2.9, y10: 4.5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Angola, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 8.67',
          y5: '5 years of tenure: 12.57',
          y10: '10 years of tenure: 19.5',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.4403, 2025),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.153, 2022),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.0684175, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 7.66% of GDP; over IMF WoRLD revenue G1 2024 (16.70% of GDP): 45.8% of the state income; times the state income of the WEO, 14.93% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.18984235, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.011340301, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.04057877, 2025),
    debt: by.state.debt.imfOutlook.of(0.52869309, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.08353, 2024, {
      note: "Interest paid by the central government, 4.6% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (7.02% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025.of(0.02012, 2022, {
      note: 'Angolan Sovereign Wealth Fund. As the US State Department reports it.',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.01907, 2025, {
      at: 'IMF IIP, assets, AGO, 2025: O_FL1_S13 + P_F3_S13_MV',
      note: 'End of 2025. loans and deposits 1.5, bonds 1.1 billion dollars. Not reported: shares, so the whole may be larger. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: by.state.invests.wbInvestmentByOwner.of(0.03319, 2024),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        income: 0.0104781,
        social: 0,
        profit: 0.0384787,
        consumption: 0.0144002,
        property: 0.000649914,
        trade: 0.00419,
        other: 0.000220606,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 7.66% of GDP; this kind is ',
          {
            income: '15.3%',
            social: '0.0%',
            profit: '56.2%',
            consumption: '21.0%',
            property: '0.9%',
            trade: '6.1%',
            other: '0.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Angolan kwanza',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.1475, 2026, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2026-M10',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Angola, row "Crawl-like arrangement", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Angola, row "Crawl-like arrangement", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Angola, row "Crawl-like arrangement", column "Monetary aggregate target"',
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.10561, 2026, {
      note: 'From December to December: 9.3%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0798, 2025),
    capital: by.banks.capital.of(0.1195, 2024),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.1413076404, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(24_130_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty AO',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(0.0527, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.1463, 2022),
    fuel: by.abroad.fuel.of(0.2316, 2025, {
      note: 'Exports of fuel 25.4% of GDP, imports 2.3%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0155, 2025, {
      note: 'Exports of ores and metals 1.6% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0201, 2025, {
      note: 'Exports of food 0.1% of GDP, imports 2.2%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.000133199, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0113739, 2025),
    sentHome: by.abroad.sentHome.of(0.000426486, 2025),
    sentAway: by.abroad.sentAway.of(0.0034601, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { USD: 0.9583, EUR: 0.002461, own: 0.001895, other: 0.03735 },
      2024,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { USD: 0.6439, EUR: 0.2942, other: 0.06185 },
      2024,
      { note: note.importsBilledIn6 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { fuel: 0.9328, metals: 0.0486, food: 0.0046 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { fuel: 0.1284, metals: 0.0042, food: 0.1052 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.3893,
        direct: 0.03874,
        shares: 0.01374,
        bonds: 0.009244,
        loans: 0.2144,
        reserves: 0.113,
        derivatives: 0.0002111,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.5084, direct: 0.09418, shares: 0, bonds: 0.06834, loans: 0.3459, derivatives: 0 },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.005263,
        direct: 0.001374,
        shares: 0,
        bonds: 0,
        loans: 0.0002012,
        reserves: 0.003688,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.04524, direct: 0.02118, shares: 0, bonds: 0.005803, loans: 0.01825 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { USD: 0.8332, EUR: 0.1229, other: 0.044 },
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
    agreements: by.abroad.agreements.wtoRta.of(
      { rta_1086: 2019, rta_121: 1994, rta_45: 2000 },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { rta_1086: '1086,', rta_121: '121,', rta_45: '45,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          rta_1086: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
          rta_121: 'Common Market for Eastern and Southern Africa (COMESA): a customs union.',
          rta_45: 'Southern African Development Community (SADC): free trade in goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of(
        { HUN: 534_200_000, MUS: 981_000_000, NLD: 5_116_000_000, PRT: 5_168_000_000 },
        2025,
        {
          note: words('AGO does not report, so this is what ', {
            HUN: 'HUN reports.',
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
            PRT: 'PRT reports.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDipCompaniesOther.of({ other: 409_200_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart AGO, sum of 72 small pairs',
        note: 'All pairs come to 12.2 billion dollars, and the total of direct investment abroad in the record by kind to 4.7 billion dollars (2025), a difference of 7.5 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(121_273_965_500, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(400_212_936_200, 2025),
    growth: by.economy.growth.of(0.03133535425, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03259, 2031, {
      note: 'Middle of the last three years of the forecast: 3.2, 3.3, 3.3%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.09264, 2031, {
      note: 'Middle of the last three years of the forecast: 11.9, 9.3, 8.3%',
    }),
    inflation: by.economy.inflation.of(0.2016201976, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.102859, 2031, {
      note: 'Yearly projections: 2026 10.6%, 2027 10.2%, 2028 11.8%, 2029 11.3%, 2030 9.4%, 2031 8.6%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.10561 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.10151 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.11782 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.11289 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.093752 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.08589 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.667826, 2024),
    investment: by.economy.investment.unSnaMainAggregates.of(0.103941, 2024),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.106815, 2024),
    exports: by.economy.exports.unSnaMainAggregates.of(0.314835, 2024),
    imports: by.economy.imports.unSnaMainAggregates.of(0.193587, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.43971, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.1236, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0436, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.2997, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.799, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.25428,
          mining: 0.15461,
          utilities: 0.013497,
          construction: 0.037536,
          info_comms: 0.0055013,
          real_estate: 0.021943,
        },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D+E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
            },
            ' over B.1*g, 2025',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.AGO,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: withRest(table.industries.soldAbroad.AGO, estimatedBy(method.miningExportShare)),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1937, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.078, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0437 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5603 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0002, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.126, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.21618, 2025),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { employees: 0.02602, employers: 0.1756, alone: 0.4992, helping: 0.2992 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:13951, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0133,
        d2: 0.0243,
        d3: 0.0333,
        d4: 0.0434,
        d5: 0.0558,
        d6: 0.0698,
        d7: 0.0887,
        d8: 0.1157,
        d9: 0.1594,
        d10: 0.3962,
      },
      2018,
      {
        at: words('PIP pip endpoint, survey IDREA 2018.17, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.5126, 2018, {
      at: 'PIP pip endpoint, survey IDREA 2018.17, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0133,
        d2: 0.0243,
        d3: 0.0333,
        d4: 0.0434,
        d5: 0.0558,
        d6: 0.0698,
        d7: 0.0887,
        d8: 0.1157,
        d9: 0.1594,
        d10: 0.3962,
      },
      2018,
      {
        at: words(
          'PIP pip endpoint, survey IDREA 2018.17, welfare_type=consumption; ',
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
    savingsLast: estimatedBy(method.gapMedianPeers),
    mortgages: estimatedBy(method.fillMedian),
    otherDebt: estimatedBy(method.fillMedian),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(533.6, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.08 international dollars of 2021 a day',
      note: '3.08 a day in international dollars of 2021. The newest survey is of 2018, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.4366, 2025, {
      note: note.belowPovertyLine3,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.07456,
        couple: 0.03858,
        couple_children: 0.5407,
        parent_alone: 0.09994,
        wider: 0.2462,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:13951, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple: 'HHT_AGGREGATE_C,',
            couple_children: 'HHT_AGGREGATE_K,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2025',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        women: {
          alone: 0.8853,
          couple: 0.7456,
          couple_children: 0.8022,
          parent_alone: 0.8818,
          wider: 0.7822,
        },
        men: {
          alone: 0.8885,
          couple: 0.9233,
          couple_children: 0.908,
          parent_alone: 0.8877,
          wider: 0.8028,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:13951, ',
          {
            'women.alone': 'SEX_F, HHT_AGGREGATE_O,',
            'men.alone': 'SEX_M, HHT_AGGREGATE_O,',
            'women.couple': 'SEX_F, HHT_AGGREGATE_C,',
            'men.couple': 'SEX_M, HHT_AGGREGATE_C,',
            'women.couple_children': 'SEX_F, HHT_AGGREGATE_K,',
            'men.couple_children': 'SEX_M, HHT_AGGREGATE_K,',
            'women.parent_alone': 'SEX_F, HHT_AGGREGATE_L,',
            'men.parent_alone': 'SEX_M, HHT_AGGREGATE_L,',
            'women.wider': 'SEX_F, HHT_AGGREGATE_E,',
            'men.wider': 'SEX_M, HHT_AGGREGATE_E,',
          },
          ' 2025',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.407, 2024),
    electricity: by.households.electricity.of(0.555, 2024),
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
    murders: by.crime.murders.of(4.098, 2016),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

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

export const zambia = countryModel({
  name: 'Zambia',
  code: 'ZMB',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(21_913_874, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4097102137, '15_64': 0.5702892834, '65_plus': 0.02000050288 },
      2025,
    ),
    births: by.population.births.of(0.032724, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.011, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.031, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0381, 2024),
    yearsOfLife: by.population.yearsOfLife.of(66.528, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(39.2, 2026),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.13, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.027, christian: 0.955, unaffiliated: 0.018 },
      2010,
      {
        at: 'The World Factbook, edition of January 2026, africa/za, People and Society: Religions',
        note: "The Factbook lists: Protestant 75.3%, Roman Catholic 20.2%, other 2.7% (includes Muslim, Buddhist, Hindu, and Baha'i), none 1.8% (2010 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.ZMB,
    netMigration: by.population.netMigration.of(0.00069, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(8_304_239, 2025),
    employed: by.work.employed.of(7_831_530, 2025),
    unemployed: by.work.unemployed.of(0.056924, 2025),
    outForAYear: by.work.outForAYear.of(0.636655, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:2212',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.64197, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.084596, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:2212',
    }),
    selfEmployed: by.work.selfEmployed.of(0.722833, 2025),
    informal: by.work.informal.of(0.82732, 2024, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:2212',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.59813, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:2212',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.371, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.5608, 2024, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:2212',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00531,
        d2: 0.00949,
        d3: 0.01353,
        d4: 0.018,
        d5: 0.02358,
        d6: 0.03149,
        d7: 0.04682,
        d8: 0.08631,
        d9: 0.1507,
        d10: 0.6148,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0065, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:2212, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.005, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:2212, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumFromAverage),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.276, 2020, {
      at: 'ILR_CBCT_NOC_RT_A (BA:2212), 2020',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.1675, middle: 0.1172, small: 0.7152 },
      2017,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:2212, making, building, mines and power, and market services, 2017',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 1,500 with unknown size. The shares cover 1,608,952 with a known size. In manufacturing the total differs from the counts shown by 216 people and the unknown group is blank. We leave that difference unassigned. The survey lacks these sizes in mining and utilities — 2–4 (blank, U). In mining and utilities the total differs from the counts shown by 1,630 people. We leave that difference unassigned. ILO flags 1, 5–9, 10–19 in mining and utilities as unreliable (U). ILO flags unknown size in market services as unreliable (U).',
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
    hours: withRest(table.jobs.hours.ZMB, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 43_519,
        '2': 349_707,
        '3': 173_993,
        '4': 86_106,
        '5': 1_350_549,
        '7': 412_933,
        '8': 279_134,
        '96': 5_135_589,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '2': 0.1265,
        '3': 0.1301,
        '4': 0.1947,
        '5': 0.4368,
        '6': 0.8855,
        '7': 0.61,
        '8': 0.5137,
        '9': 0.7859,
      },
      2024,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, ZMB, BA:2212, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        A: 0.0027,
        D: 0.7321,
        H: 0.0488,
        I: 0,
        J: 0,
        L: 0,
        O: 0.9328,
        P: 0.7389,
        Q: 0.8223,
        R: 0,
        S: 0,
        T: 0,
      },
      2024,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, ZMB, BA:2212, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.ZMB,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 2, y5: 10, y10: 20 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Zambia, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 8.67',
          y5: '5 years of tenure: 43.33',
          y10: '10 years of tenure: 86.67',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.3218, 2024, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:2212, 2024: 625.708 with an end date, 1318.897 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.258, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.209, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.209534, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 17.93% of GDP; over IMF WoRLD revenue G1 2024 (22.16% of GDP): 80.9% of the state income; times the state income of the WEO, 25.89% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.2972112, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0243413329, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.03834342, 2025),
    debt: by.state.debt.imfOutlook.of(1.0058179, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.582704, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.068535, 2025, {
      note: "Interest bill 6.9% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (5.69% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.5827, banks: 0.1123, central_bank: 0.03702, funds: 0.07912, others: 0.1889 },
      2025,
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.45468, own: 0.54532 },
      2026,
      {
        at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.CG.CD and DP.DOD.DECF.CR.CG.CD, 2026Q2',
        note: words(
          '',
          { other: 'All foreign money together: the source does not split it. Debt', own: 'Debt' },
          ' of the central government only.',
        ),
      },
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0230672,
        consumption: 0.090537,
        income: 0.0438551,
        profit: 0.0352898,
        property: 0.00141576,
        social: 0,
        trade: 0.0153693,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 17.93% of GDP; this kind is ',
          {
            other: '11.0%',
            consumption: '43.2%',
            income: '20.9%',
            profit: '16.8%',
            property: '0.7%',
            social: '0.0%',
            trade: '7.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 12.72 billion ZMK in 2024 for the central government, published by the OECD under heading 1300. That is 10.71% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Zambian kwacha',
    bank: {
      target: measured(
        share(0.07),
        from.cbTargetZmb.at(
          'Central bank page: "inflation will fall into the 6-8 percent target band"',
          2026,
          'Range 6% to 8%. PDF, February 2026 report. No centre stated. The newer web pages need JavaScript.',
        ),
        method.targetMidpoint,
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Zambia, row "Floating", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Zambia, row "Floating", column "Other"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.08, 2026, {
      note: 'From December to December: 7.8%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.126, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2009, 2020),
    badLoans: by.banks.badLoans.of(0.02772829607, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(5_113_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty ZM',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(0.1007, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.2496, 2022),
    fuel: by.abroad.fuel.of(-0.0754, 2025, {
      note: 'Exports of fuel 1.0% of GDP, imports 8.6%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.2939, 2025, {
      note: 'Exports of ores and metals 31.8% of GDP, imports 2.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0016, 2025, {
      note: 'Exports of food 3.8% of GDP, imports 3.6%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0340041, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0118018, 2025),
    sentHome: by.abroad.sentHome.of(0.0129012, 2025),
    sentAway: by.abroad.sentAway.of(0.0045091, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.003634, EUR: 0.003709, own: 0.1017, USD: 0.8909 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.1591, EUR: 0.01908, own: 0.1322, USD: 0.6896 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0844, fuel: 0.0278, metals: 0.6538 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0725, fuel: 0.1951, metals: 0.0479 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 0.3141, derivatives: 0.0006714, direct: 0.01163, loans: 0.1034, reserves: 0.1984 },
      2025,
      {
        at: words(
          'IMF IIP, ZMB, A_P, ',
          { all: 'IIP,', derivatives: 'F_F7_T,', direct: 'D,', loans: 'O,', reserves: 'R,' },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.465,
        bonds: 0.1953,
        derivatives: 0.0007447,
        direct: 0.6137,
        loans: 0.6458,
        shares: 0.009362,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.003756, bonds: 0, direct: 0, loans: 0.0006508, reserves: 0.003105, shares: 0 },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.1084, bonds: 0.01311, direct: 0.08097, loans: 0.01435, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1353, EUR: 0.03363, USD: 0.8311 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: table.links.sellsTo.ZMB,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 49_590_000 }, 2025, {
        note: 'All pairs come to 0.3 billion dollars, and the total of direct investment abroad in the record by kind to 0.4 billion dollars (2025), a difference of -0 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { CAN: 186_400_000, CHN: 53_300_000, HKG: 44_540_000 },
        2025,
        {
          at: 'IMF DIP, ZMB, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: {
            HKG: 'Many companies there only pass the money on to other countries.',
            rest: '',
          },
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(31_278_084_480, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(97_472_836_670, 2025),
    growth: by.economy.growth.of(0.05386271466, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.05278, 2031, {
      note: 'Middle of the last three years of the forecast: 5.3, 5.3, 5.3%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.07001, 2031, {
      note: 'Middle of the last three years of the forecast: 7.0, 7.0, 7.0%',
    }),
    inflation: by.economy.inflation.of(0.1390990958, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0724932, 2031, {
      note: 'Yearly projections: 2026 8.0%, 2027 7.5%, 2028 7.0%, 2029 7.0%, 2030 7.0%, 2031 7.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.08 }, 2026, { note: note.inflationExpectedByYear }),
      by.economy.inflationByYear.of({ '2027': 0.075 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.07 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.07 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.07 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.07 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5214738701, 2025),
    investment: by.economy.investment.worldBank.of(0.2945044636, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1276013973, 2025),
    exports: by.economy.exports.worldBank.of(0.4408660677, 2025),
    imports: by.economy.imports.worldBank.of(0.4127105902, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.25929, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.07, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0371, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.3526, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.247, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.022302,
          mining: 0.14303,
          utilities: 0.017097,
          construction: 0.10592,
          info_comms: 0.031238,
          real_estate: 0.023945,
          admin_support: 0.0079206,
          public_admin: 0.043801,
          education: 0.035434,
        },
        2023,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.ZMB,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.ZMB,
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0948, 2020),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0506, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0375 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.7407 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.47661, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(12.24, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 14 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.159, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.3, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(1.58298, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.8906, employees: 0.07833, employers: 0.005474, helping: 0.0256 },
      2024,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:2212, ECO_AGGREGATE_AGR, 2024' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0147,
        d2: 0.0238,
        d3: 0.0321,
        d4: 0.0412,
        d5: 0.0522,
        d6: 0.067,
        d7: 0.0871,
        d8: 0.1178,
        d9: 0.1733,
        d10: 0.3909,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey LCMS-VIII 2022, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.5148, 2022, {
      at: 'PIP pip endpoint, survey LCMS-VIII 2022, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0147,
        d2: 0.0238,
        d3: 0.0321,
        d4: 0.0412,
        d5: 0.0522,
        d6: 0.067,
        d7: 0.0871,
        d8: 0.1178,
        d9: 0.1733,
        d10: 0.3909,
      },
      2022,
      {
        at: words(
          'PIP pip endpoint, survey LCMS-VIII 2022, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(432.3, 2025),
    belowPovertyLine: by.households.belowPovertyLine.of(0.7019, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.04214,
        couple_children: 0.4794,
        couple: 0.0277,
        parent_alone: 0.06686,
        wider: 0.3839,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:2212, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2024',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.92,
          couple_children: 0.9008,
          couple: 0.9157,
          parent_alone: 0.8877,
          wider: 0.771,
        },
        women: {
          alone: 0.9247,
          couple_children: 0.63,
          couple: 0.4999,
          parent_alone: 0.8429,
          wider: 0.6701,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:2212, ',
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
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.297, 2025),
    electricity: by.households.electricity.of(0.536, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.2199 }, 2010),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(5.202, 2015),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const mauritania = countryModel({
  name: 'Mauritania',
  code: 'MRT',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(5_315_065, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4238457501, '15_64': 0.543686911, '65_plus': 0.03246733883 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(68.713, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(39.6, 2026, {
      note: 'At the age of 33.7, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(2.71, 2021),
    beliefs: by.population.beliefs.of({ muslim: 1 }, 2026, {
      at: 'The World Factbook, edition of January 2026, africa/mr, People and Society: Religions',
      note: 'The Factbook lists: Muslim (official) 100%. We add up the groups it names into seven. The Factbook gives no year for these shares; 2026 is the year of its last edition.',
    }),
    cameFrom: table.population.cameFrom.MRT,
    netMigration: by.population.netMigration.of(-0.00031, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(1_244_188, 2025),
    employed: by.work.employed.of(1_117_501, 2025),
    unemployed: by.work.unemployed.of(0.101823, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.40629, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.099063, 2019, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:16077',
    }),
    selfEmployed: by.work.selfEmployed.of(0.576885, 2025),
    informal: by.work.informal.of(0.91635, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:17292',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.85204, 2019, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:16077',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.233, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: by.work.payMedian.of(0.7516, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:17292',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01063,
        d2: 0.02085,
        d3: 0.0309,
        d4: 0.04129,
        d5: 0.05351,
        d6: 0.06803,
        d7: 0.08737,
        d8: 0.1163,
        d9: 0.1758,
        d10: 0.3953,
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
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.02921, middle: 0.04518, small: 0.9256 },
      2017,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:3506, making, building, mines and power, and market services, 2017',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 41,566 with unknown size. The shares cover 335,318 with a known size. The survey lacks these sizes in construction — 50 or more (blank, U). In construction the total differs from the counts shown by 535 people. We leave that difference unassigned. ILO flags 10–19, 20–49 in construction as unreliable (U). ILO flags 5–9 in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.023663 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2015 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 24,560 primary teachers in 2024 and 1,883 pre-primary teachers in 2015, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 27_890,
        '2': 66_767,
        '3': 40_220,
        '4': 66_422,
        '5': 188_714,
        '7': 161_626,
        '8': 64_551,
        '96': 501_310,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.MRT,
    byIsic: table.jobs.byIsic.MRT,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2024),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0.25, y5: 1.25, y10: 2.75 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Mauritania, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1.08',
          y5: '5 years of tenure: 5.42',
          y10: '10 years of tenure: 11.92',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.1901, 2019, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BB:16077, 2019: 48.59 with an end date, 206.97 without, thousand',
    }),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.166, 2024),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.068, 2024),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.136884, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 14.17% of GDP; over IMF WoRLD revenue G1 2024 (23.32% of GDP): 60.8% of the state income; times the state income of the WEO, 22.53% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.22820154, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0148361778, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.00291721, 2025),
    debt: by.state.debt.imfOutlook.of(0.4038086, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.018062, 2025, {
      note: 'Interest bill 0.7% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025.of(0.02011, 2024, {
      at: 'section 6, Sovereign Wealth Funds, MRT: "the FNRH held approximately $220 million in assets"',
      note: 'National Hydrocarbon Revenue Fund. As the US State Department reports it.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.09819, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00190697,
        consumption: 0.0516532,
        income: 0.0231924,
        profit: 0.0303633,
        property: 0.00017311,
        social: 0,
        trade: 0.0295954,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 14.17% of GDP; this kind is ',
          {
            other: '1.4%',
            consumption: '37.7%',
            income: '16.9%',
            profit: '22.2%',
            property: '0.1%',
            social: '0.0%',
            trade: '21.6%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Mauritanian ouguiya',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Mauritania, row "Stabilized arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Mauritania, row "Stabilized arrangement", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Mauritania, row "Stabilized arrangement", column "Other"',
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Mauritania, row "Stabilized arrangement", column "Other"',
      note: note.policySteers,
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.08, 2026, {
      note: 'From December to December: 9.0%',
    }),
    mayLeave: measured(
      share({ rationed: 1 }),
      from.usStateClimateMrt.at(
        '“shortages may require recourse to the Central Bank, which prioritizes government transfers and may introduce delays”',
        2025,
        'Our reading, and not a certain one: the report also says that banks mostly have foreign money',
      ),
      method.moneyMayLeave,
    ),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: by.banks.capitalForRisk.of(0.231, 2015),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(701_900_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty MR',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.02078,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.106, 2025, {
      note: 'Exports of fuel 2.0% of GDP, imports 12.6%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.1154, 2025, {
      note: 'Exports of ores and metals 11.6% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0013, 2025, {
      note: 'Exports of food 9.0% of GDP, imports 9.2%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.000318645, 2024),
    travellersSpend: by.abroad.travellersSpend.of(0.00359962, 2024),
    sentHome: by.abroad.sentHome.of(0.00874285, 2024),
    sentAway: by.abroad.sentAway.of(0.00640849, 2024),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.2373, fuel: 0.0052, metals: 0.3596 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.2191, fuel: 0.3297, metals: 0.0028 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.008275, direct: 0, loans: 0.0004114, reserves: 0.007864 },
      2024,
      {
        at: words(
          'IMF BOP, MRT, CD_T, ',
          { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,', reserves: 'R_F_D4P,' },
          ' US dollars, 2024',
        ),
      },
    ),
    pays: by.abroad.pays.of({ all: 0.01858, direct: 0.01071, loans: 0.007869 }, 2024, {
      at: words(
        'IMF BOP, MRT, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2024',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.4225, EUR: 0.02848, USD: 0.5491 },
      2025,
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.MRT,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 46_190_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart MRT, sum of 69 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          FRA: 29_020_000,
          GHA: 20_090_000,
          GIN: 44_770_000,
          MLI: 18_560_000,
          MUS: 49_000_000,
          NLD: -219700000,
        },
        2025,
        {
          note: words('MRT does not report, so this is what ', {
            FRA: 'FRA reports.',
            GHA: 'GHA reports.',
            GIN: 'GIN reports.',
            MLI: 'MLI reports.',
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
            NLD: 'NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ GNB: 15_440_000 }, 2023, {
        at: 'IMF DIP, GNB, reported, INWD_D_NETLA_FALL_ALL, counterpart MRT, 2023',
        note: 'MRT does not report, so this is what GNB reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(12_358_009_680, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(40_467_294_400, 2025),
    growth: by.economy.growth.of(0.03564499346, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03096, 2031, {
      note: 'Middle of the last three years of the forecast: 4.9, 3.1, 3.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02308, 2031, {
      note: 'Middle of the last three years of the forecast: 3.1, 2.3, 2.1%',
    }),
    inflation: by.economy.inflation.of(0.01547969262, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0530403, 2031, {
      note: 'Yearly projections: 2026 8.0%, 2027 7.2%, 2028 4.8%, 2029 4.0%, 2030 4.0%, 2031 4.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.08 }, 2026, { note: note.inflationExpectedByYear }),
      by.economy.inflationByYear.of({ '2027': 0.0715 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.0475 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.04 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.04 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.04 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5022374173, 2025),
    investment: by.economy.investment.worldBank.of(0.3353176803, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1478667559, 2025),
    exports: by.economy.exports.worldBank.of(0.3892431737, 2025),
    imports: by.economy.imports.worldBank.of(0.5886241468, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.35646, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.7715, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0471, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1145, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.23656,
          mining: 0.099226,
          utilities: 0.023373,
          construction: 0.050377,
          info_comms: 0.028301,
          real_estate: 0.049004,
          admin_support: 0.012406,
          public_admin: 0.062514,
          education: 0.032853,
        },
        2018,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.MRT,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.banksFill),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.17, 2017),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0162, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0104 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6435 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: estimatedBy(method.fillMedian),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.5385, employees: 0.1127, employers: 0.06331, helping: 0.2854 },
      2019,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BB:16077, ECO_AGGREGATE_AGR, 2019',
        note: '3% had no clear status and are spread like the rest',
      },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0313,
        d2: 0.0472,
        d3: 0.0574,
        d4: 0.0676,
        d5: 0.078,
        d6: 0.0901,
        d7: 0.1045,
        d8: 0.1241,
        d9: 0.1539,
        d10: 0.2459,
      },
      2019,
      {
        at: words('PIP pip endpoint, survey EPCV 2019.6, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.32, 2019, {
      at: 'PIP pip endpoint, survey EPCV 2019.6, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0313,
        d2: 0.0472,
        d3: 0.0574,
        d4: 0.0676,
        d5: 0.078,
        d6: 0.0901,
        d7: 0.1045,
        d8: 0.1241,
        d9: 0.1539,
        d10: 0.2459,
      },
      2019,
      {
        at: words(
          'PIP pip endpoint, survey EPCV 2019.6, welfare_type=consumption; ',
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
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(612.6, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.522 international dollars of 2021 a day',
      note: '4.52 a day in international dollars of 2021. The newest survey is of 2019, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2664, 2025, {
      note: note.belowPovertyLine4,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.01577,
        couple_children: 0.3684,
        couple: 0.02427,
        parent_alone: 0.09776,
        wider: 0.4938,
      },
      2017,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:3506, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2017',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9397,
          couple_children: 0.8692,
          couple: 0.8945,
          parent_alone: 0.6857,
          wider: 0.6855,
        },
        women: {
          alone: 0.4921,
          couple_children: 0.3208,
          couple: 0.281,
          parent_alone: 0.4367,
          wider: 0.33,
        },
      },
      2017,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:3506, ',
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
          ' 2017',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.4578, 2024),
    electricity: by.households.electricity.of(0.522, 2024),
  },

  homes: {
    tenure: estimatedBy(method.tenantsFilled),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1, 2020),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

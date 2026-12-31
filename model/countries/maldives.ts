import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { dollar } from '../money/dollar';

export const maldives = countryModel({
  name: 'Maldives',
  code: 'MDV',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(529_676, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1903654309, '15_64': 0.7600523716, '65_plus': 0.04958219742 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(81.285, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(38.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(43.8, 2026, {
      note: 'At the age of 38.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(1.47, 2021),
    cameFrom: table.population.cameFrom.MDV,
    netMigration: by.population.netMigration.of(0.01201, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(307_600, 2025),
    employed: by.work.employed.of(294_419, 2025),
    unemployed: by.work.unemployed.of(0.042851, 2025),
    outForAYear: by.work.outForAYear.of(0.37557, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:17293',
      note: note.longTermUnemployedShare8,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.71728, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.345769, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:17293',
    }),
    selfEmployed: by.work.selfEmployed.of(0.206804, 2025),
    informal: by.work.informal.of(0.51026, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:17293',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.50947, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:17293',
    }),
    averagePay: by.work.averagePay.of(11072.352, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:17293 (monthly average of employees times 12)',
    }),
    readyForAi: estimatedBy(method.aiPreparednessFill),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7733, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:17293',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00584,
        d2: 0.01502,
        d3: 0.03242,
        d4: 0.05431,
        d5: 0.07376,
        d6: 0.0946,
        d7: 0.1169,
        d8: 0.1431,
        d9: 0.1803,
        d10: 0.2837,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0742, 2019, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2019, survey BB:704, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.1944, middle: 0.2779, small: 0.5277 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:17293, making, building, mines and power, and market services, 2025',
        note: 'Everyone at work, by the size of the place where they work, so a branch of a large company can count as small. Without farms and the state. 21% did not know the size and are left out',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.003702 }, 2019),
        by.jobs.workers.of({ primary_teach: 0.020716 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 4,691 primary teachers in 2024 and 1,408 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.MDV, estimatedBy(method.hoursFill, method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 24_032,
        '2': 41_762,
        '3': 47_224,
        '4': 23_019,
        '5': 37_856,
        '7': 27_728,
        '8': 10_621,
        '96': 82_178,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.1499,
        '1': 0.2918,
        '2': 0.3948,
        '3': 0.292,
        '4': 0.2822,
        '5': 0.6412,
        '7': 0.8275,
        '8': 0.657,
        '9': 0.804,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, MDV, BA:17293, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.MDV,
    byIsic: table.jobs.byIsic.MDV,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Maldives, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 8.67',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.387, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:17293, 2025: 188.888 with an end date, 299.169 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.638, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.271094, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 26.25% of GDP; over IMF WoRLD revenue G1 2024 (32.29% of GDP): 81.3% of the state income; times the state income of the WEO, 33.34% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.36984109, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0729846859, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.03643304, 2025),
    debt: by.state.debt.imfOutlook.of(1.293763, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.031163, 2025, {
      note: "Interest bill 4.0% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (2.11% in 2021)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: estimatedBy(method.fillMedian),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.174532,
        income: 0.00375682,
        profit: 0.0528743,
        property: 0.00100986,
        social: 0,
        trade: 0.0389212,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 26.25% of GDP; this kind is ',
          {
            consumption: '64.4%',
            income: '1.4%',
            profit: '19.5%',
            property: '0.4%',
            trade: '14.4%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Maldivian rufiyaa',
    to: dollar,
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.07, 2026, {
        at: 'IMF MFS_IR, DISR_RT_PT_A_PT (discount rate), monthly, 2026-M10',
        note: note.policyRate5,
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Maldives, row "Stabilized arrangement", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Maldives, row "Stabilized arrangement", column "Exchange rate anchor, US dollar"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.03998, 2026, {
      note: 'From December to December: 3.0%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0355, 2025),
    capital: by.banks.capital.of(0.1742, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.4635, 2020),
    badLoans: by.banks.badLoans.of(0.05694488062, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(2_308_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty MV',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.02657,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0921, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 9.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.015, 2025, {
      note: 'Exports of ores and metals 0.2% of GDP, imports 1.7%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0472, 2025, {
      note: 'Exports of food 5.6% of GDP, imports 10.3%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.719566, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0710557, 2025),
    sentHome: by.abroad.sentHome.of(0.00076656, 2025),
    sentAway: by.abroad.sentAway.of(0.0854839, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.00004073, EUR: 5.407e-7, own: 0, USD: 1 },
      2024,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.05313, EUR: 0.04012, own: 0.00002696, USD: 0.9067 },
      2024,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.073, fuel: 0.0001, metals: 0.0025 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1447, fuel: 0.1432, metals: 0.0236 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.1272 }, 2025),
    earns: by.abroad.earns.of(
      { all: 0.005024, bonds: 0.0003099, direct: 0, loans: 0.004714, reserves: 0, shares: 0 },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.107, bonds: 0.007072, direct: 0.07058, loans: 0.02936, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1676, EUR: 0.05295, USD: 0.7795 },
      2025,
    ),
    agreements: by.abroad.agreements.wtoRta.of(
      { china_maldives: 2025, safta: 2006, sapta: 1995 },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { china_maldives: '990,', safta: '188,', sapta: '124,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          china_maldives: 'China - Maldives: free trade in goods.',
          safta: 'South Asian Free Trade Agreement (SAFTA): free trade in goods.',
          sapta: 'South Asian Preferential Trade Arrangement (SAPTA): lower customs on some goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.MDV,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 7_495_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart MDV, sum of 66 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { LKA: 19_320_000, MUS: 86_000_000, NLD: -49350000, SGP: 116_700_000, ZAF: 23_840_000 },
        2025,
        {
          note: words('MDV does not report, so this is what ', {
            LKA: 'LKA reports.',
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
            NLD: 'NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
            SGP: 'SGP reports. Many companies there only pass the money on to other countries.',
            ZAF: 'ZAF reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(7_742_275_185, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(15_168_294_000, 2025),
    growth: by.economy.growth.of(0.0631673234, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.04, 2031, {
      note: 'Middle of the last three years of the forecast: 4.0, 4.0, 4.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02, 2031),
    inflation: by.economy.inflation.of(0.04005784941, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0241384, 2031, {
      note: 'Yearly projections: 2026 4.0%, 2027 2.5%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.039984 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.025002 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4817938567, 2025),
    investment: by.economy.investment.worldBank.of(0.3016952419, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1433283954, 2025),
    exports: by.economy.exports.worldBank.of(0.8064543255, 2025),
    imports: by.economy.imports.worldBank.of(0.683749549, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.42682, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(7.1069, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.046, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.03842,
          construction: 0.054558,
          info_comms: 0.02888,
          real_estate: 0.074518,
          admin_support: 0.025876,
          public_admin: 0.073146,
          education: 0.037539,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
            {
              agri: 'A',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              admin_support: 'N',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g, 2024',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.MDV,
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
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1163, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1309, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.075 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5732 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.159, 2026),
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
      { alone: 0.6274, employees: 0.2308, employers: 0.04034, helping: 0.1015 },
      2016,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BB:704, ECO_AGGREGATE_AGR, 2016',
        note: '2% had no clear status and are spread like the rest. The newer survey of 2025 has too many people without a clear status, or is of another kind',
      },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0378,
        d2: 0.051,
        d3: 0.0612,
        d4: 0.0707,
        d5: 0.0794,
        d6: 0.0908,
        d7: 0.1028,
        d8: 0.121,
        d9: 0.1527,
        d10: 0.2328,
      },
      2019,
      {
        at: words('PIP pip endpoint, survey HIES 2019.6, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.2929, 2019, {
      at: 'PIP pip endpoint, survey HIES 2019.6, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0378,
        d2: 0.051,
        d3: 0.0612,
        d4: 0.0707,
        d5: 0.0794,
        d6: 0.0908,
        d7: 0.1028,
        d8: 0.121,
        d9: 0.1527,
        d10: 0.2328,
      },
      2019,
      {
        at: words(
          'PIP pip endpoint, survey HIES 2019.6, welfare_type=consumption; ',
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
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(2855, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 10.645 international dollars of 2021 a day',
      note: '10.64 a day in international dollars of 2021. The newest survey is of 2019, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.126, 2025, {
      note: note.belowPovertyLine4,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.01749,
        couple_children: 0.2333,
        couple: 0.02688,
        parent_alone: 0.03795,
        wider: 0.6843,
      },
      2019,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:704, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2019',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9849,
          couple_children: 0.945,
          couple: 0.9335,
          parent_alone: 1,
          wider: 0.8817,
        },
        women: {
          alone: 0.7446,
          couple_children: 0.54,
          couple: 0.5715,
          parent_alone: 0.5048,
          wider: 0.5311,
        },
      },
      2019,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:704, ',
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
          ' 2019',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.8524, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1433 }, 2006),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.615, 2019),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

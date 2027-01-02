import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, share, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { dollar } from '../money/dollar';

export const iran = countryModel({
  name: 'Iran',
  code: 'IRN',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(92_417_681, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2202173575, '15_64': 0.693971211, '65_plus': 0.08581143147 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(77.854, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(42.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.3, 2026, {
      note: 'At the age of 42.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.07, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.005, christian: 0.007, muslim: 0.985, unaffiliated: 0.003 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, middle-east/ir, People and Society: Religions',
        note: "The Factbook lists: Muslim (official) 98.5%, Christian 0.7%, Baha'i 0.3%, agnostic 0.3%, other (includes Zoroastrian, Jewish, Hindu) 0.2% (2020 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { AFG: 0.977, AZE: 0.0013, IRQ: 0.0145, PAK: 0.0033 },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.00115, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(29_627_079, 2025),
    employed: by.work.employed.of(27_315_341, 2025),
    unemployed: by.work.unemployed.of(0.078028, 2025),
    outForAYear: by.work.outForAYear.of(0.56312, 2017, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:675',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. A newer survey was passed over: in 2018 the parts add up to 170% of the total.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.41111, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.14218, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:675',
    }),
    selfEmployed: by.work.selfEmployed.of(0.432009, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.378, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00935,
        d2: 0.02198,
        d3: 0.03344,
        d4: 0.04731,
        d5: 0.06168,
        d6: 0.0787,
        d7: 0.1016,
        d8: 0.1341,
        d9: 0.1801,
        d10: 0.3318,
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
    withoutCitizenship: by.work.withoutCitizenship.of(0.0363, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:675, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: withRest(
      by.work.workplaces.iloWorkplaceSize.of({ large: 0.06332 }, 2024, {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:675, making, building, mines and power, and market services, 2024',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 11,841,852 in places with 1–4 people, 3,256,332 with 5–49 and 1,020,716 with 50 or more. Only the large share is observed. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 73.47% and 93.67%, and 10–49 between 0% and 20.20%. We exclude 851,586 with unknown size. The shares cover 16,118,900 with a known size.',
      }),
      estimatedBy(method.workplaceSizeSplit),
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
    hours: withRest(table.jobs.hours.IRN, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 868_030,
        '2': 3_469_977,
        '3': 1_628_677,
        '4': 950_603,
        '5': 4_629_899,
        '7': 5_130_877,
        '8': 3_893_295,
        '96': 6_743_983,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.IRN,
    byIsic: table.jobs.byIsic.IRN,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: measured(
      share(0.55),
      from.benefitLawIrn.at(
        'Unemployment Insurance Law of 1990, article 7. ISSA country profile, page 16, October 2025 file. Single claimant under 55, at least 241 insured months. First payment in month 1. Zero from month 37.',
        1990,
        'An eligible registered worker needs six insured months. The rate is 55% of average covered daily earnings over the preceding 90 days. The unskilled minimum wage is a floor and 80% of reference pay a ceiling. We cannot test the floor at average pay. A single worker with five years gets up to 12 months. Dependants can raise the payment and maximum duration. At 55 or older, payment can extend to retirement.',
      ),
      method.benefitLaws,
    ),
    benefitMonths: measured(
      months(36),
      from.benefitLawIrn.at(
        'Unemployment Insurance Law of 1990, article 7. ISSA country profile, page 16, October 2025 file. Single claimant under 55, at least 241 insured months. First payment in month 1. Zero from month 37.',
        1990,
        'An eligible registered worker needs six insured months. The rate is 55% of average covered daily earnings over the preceding 90 days. The unskilled minimum wage is a floor and 80% of reference pay a ceiling. We cannot test the floor at average pay. A single worker with five years gets up to 12 months. Dependants can raise the payment and maximum duration. At 55 or older, payment can extend to retirement.',
      ),
      method.benefitLaws,
    ),
    benefitPaidMonths: estimatedBy(method.lastPayment),
    benefitReaches: by.jobLoss.benefitReaches.of(0.053, 2023, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: measured(
      share({ m1: 0.55, m37: 0 }),
      from.benefitLawIrn.at(
        'Unemployment Insurance Law of 1990, article 7. ISSA country profile, page 16, October 2025 file. Single claimant under 55, at least 241 insured months. First payment in month 1. Zero from month 37.',
        1990,
        'An eligible registered worker needs six insured months. The rate is 55% of average covered daily earnings over the preceding 90 days. The unskilled minimum wage is a floor and 80% of reference pay a ceiling. We cannot test the floor at average pay. A single worker with five years gets up to 12 months. Dependants can raise the payment and maximum duration. At 55 or older, payment can extend to retirement.',
      ),
      method.benefitLaws,
    ),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Iran, Islamic Rep., Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Iran, Islamic Rep., Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.872, 2019),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.087, 2023),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0487555, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 5.24% of GDP; over IMF WoRLD revenue G1 2024 (9.97% of GDP): 52.6% of the state income; times the state income of the WEO, 9.27% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.14574318, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0281532979, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.05301157, 2025),
    debt: by.state.debt.imfOutlook.of(0.35578461, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.05655, 2025, {
      note: 'Interest bill 2.0% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: 'It has rules on revenue, debt. We have not read their numbers',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 1.85986e-9,
        consumption: 0.016206,
        income: 0.00779098,
        profit: 0.0173431,
        property: 0.0017651,
        social: 0,
        trade: 0.00565026,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 5.24% of GDP; this kind is ',
          {
            consumption: '33.2%',
            income: '16.0%',
            profit: '35.6%',
            property: '3.6%',
            trade: '11.6%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Iranian rial',
    to: dollar,
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Iran, row "Other managed arrangement", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ managed: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Iran, row "Other managed arrangement", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.78588, 2026, {
      note: 'From December to December: 58.8%',
    }),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(778_300_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty IR',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.005156,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.1423, 2023, {
      note: 'Exports of fuel 14.5% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0072, 2023, {
      note: 'Exports of ores and metals 1.0% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0255, 2023, {
      note: 'Exports of food 1.2% of GDP, imports 3.8%. Positive: the country loses when the price falls.',
    }),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.055, fuel: 0.4994, metals: 0.0494 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / NE.EXP.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1678, fuel: 0.0103, metals: 0.0108 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / NE.IMP.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.04705, EUR: 0.4968, USD: 0.4561 },
      2025,
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.IRN,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 1_761_000_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart IRN, sum of 81 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { AZE: 1_030_000_000, CYP: 457_100_000, DEU: 1_653_000_000 },
        2025,
        {
          note: words('IRN does not report, so this is what ', {
            AZE: 'AZE reports.',
            CYP: 'CYP reports. Many companies there only pass the money on to other countries.',
            DEU: 'DEU reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(443_227_989_300, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_856_256_847_000, 2025),
    growth: by.economy.growth.of(-0.009824726881, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02047, 2031, {
      note: 'Middle of the last three years of the forecast: 1.8, 2.0, 2.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.24538, 2031, {
      note: 'Middle of the last three years of the forecast: 27.3, 24.5, 24.5%',
    }),
    inflation: by.economy.inflation.of(0.421712245, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.387165, 2031, {
      note: 'Yearly projections: 2026 78.6%, 2027 42.0%, 2028 38.0%, 2029 30.3%, 2030 25.0%, 2031 25.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.78588 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.42049 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.38 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.3025 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.25 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.25 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4573551376, 2025),
    investment: by.economy.investment.worldBank.of(0.2567223558, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1220581976, 2025),
    exports: by.economy.exports.worldBank.of(0.2453038801, 2025),
    imports: by.economy.imports.worldBank.of(0.2813336926, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.34953, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(6.2692, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0365, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.3045, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareImf),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.10417,
          mining: 0.099069,
          utilities: 0.0053982,
          construction: 0.049884,
          info_comms: 0.0071217,
          real_estate: 0.10848,
          admin_support: 0.00046883,
          public_admin: 0.058,
          education: 0.022239,
        },
        2024,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.1322,
          mining: 0.08113,
          construction: 0.6001,
          info_comms: 0.2472,
          real_estate: 0.003085,
          admin_support: 0.3564,
          public_admin: 0.8025,
          education: 0.7999,
          arts_sport: 0.5711,
          personal_household: 0.1886,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: table.industries.workForThemselves.IRN,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShareFill),
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.banksFill),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.18, 2016),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadFill),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadFill),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.418827, 2025),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.139, 2026),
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
      { alone: 0.5736, employees: 0.2232, employers: 0.04024, helping: 0.1629 },
      2024,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:675, ECO_AGGREGATE_AGR, 2024' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0277,
        d2: 0.0425,
        d3: 0.0533,
        d4: 0.0639,
        d5: 0.0742,
        d6: 0.0856,
        d7: 0.1003,
        d8: 0.1198,
        d9: 0.1511,
        d10: 0.2816,
      },
      2023,
      {
        at: words('PIP pip endpoint, survey HEIS 2023.23, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3588, 2023, {
      at: 'PIP pip endpoint, survey HEIS 2023.23, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0277,
        d2: 0.0425,
        d3: 0.0533,
        d4: 0.0639,
        d5: 0.0742,
        d6: 0.0856,
        d7: 0.1003,
        d8: 0.1198,
        d9: 0.1511,
        d10: 0.2816,
      },
      2023,
      {
        at: words(
          'PIP pip endpoint, survey HEIS 2023.23, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(538, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 6.435 international dollars of 2021 a day',
      note: '6.43 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2175, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02301,
        couple_children: 0.8159,
        couple: 0.09601,
        parent_alone: 0.03034,
        wider: 0.0347,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:675, ',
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
          alone: 0.804,
          couple_children: 0.9004,
          couple: 0.8839,
          parent_alone: 0.7431,
          wider: 0.7595,
        },
        women: {
          alone: 0.3577,
          couple_children: 0.1263,
          couple: 0.1635,
          parent_alone: 0.2873,
          wider: 0.2147,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:675, ',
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
    online: by.households.online.of(0.8534, 2024),
    electricity: by.households.electricity.of(1, 2024),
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
    murders: by.crime.murders.of(2.375, 2014),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

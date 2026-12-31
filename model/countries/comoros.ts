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
import { euro } from '../money/euro';

export const comoros = countryModel({
  name: 'Comoros',
  code: 'COM',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(882_847, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3686984445, '15_64': 0.5867587551, '65_plus': 0.04454280043 },
      2025,
    ),
    births: by.population.births.of(0.028232, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.032, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0318, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.038, 2024),
    yearsOfLife: by.population.yearsOfLife.of(67.023, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(36.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.4, 2026, {
      note: 'At the age of 36.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(6, 2021),
    beliefs: by.population.beliefs.of({ other: 0.014, christian: 0.006, muslim: 0.981 }, 2020, {
      at: 'The World Factbook, edition of January 2026, africa/cn, People and Society: Religions',
      note: 'The Factbook lists: Muslim 98.1% (overwhelmingly Sunni Muslim, small Shia Muslim and Ahmadiyya Muslim populations), ethnic religionist 1.1%, Christian 0.6%, other 0.3% (2020 est.). We add up the groups it names into seven.',
    }),
    cameFrom: by.population.cameFrom.of(
      { FRA: 0.0383, KEN: 0.0059, MDG: 0.7687, REU: 0.0676, TZA: 0.0114 },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00303, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(305_712, 2025),
    employed: by.work.employed.of(294_740, 2025),
    unemployed: by.work.unemployed.of(0.03589, 2025),
    outForAYear: by.work.outForAYear.of(0.800289, 2021, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:14125',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 19% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.54852, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.169435, 2021, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:14125',
    }),
    selfEmployed: by.work.selfEmployed.of(0.573906, 2025),
    informal: by.work.informal.of(0.88809, 2021, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:14125',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.83917, 2021, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:14125',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.254, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7119, 2021, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:14125',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00513,
        d2: 0.01106,
        d3: 0.01726,
        d4: 0.02473,
        d5: 0.03609,
        d6: 0.05322,
        d7: 0.07903,
        d8: 0.1197,
        d9: 0.1908,
        d10: 0.463,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0146, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey BA:14125, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0062, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey BA:14125, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.0012 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.01522 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 3,952 primary teachers in 2024 and 534 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursOfGroup, method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 2944,
        '2': 24_413,
        '3': 9315,
        '4': 22_689,
        '5': 47_314,
        '7': 19_263,
        '8': 10_154,
        '96': 158_648,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '0': 0.5633, '1': 0.4534, '2': 0.4282, '3': 0.6632, '4': 0.5057, '6': 0.9564, '9': 0.9102 },
      2021,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, COM, BA:14125, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.COM,
    byIsic: table.jobs.byIsic.COM,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Comoros, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.2, y5: 1, y10: 2.25 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Comoros, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 0.87',
          y5: '5 years of tenure: 4.33',
          y10: '10 years of tenure: 9.75',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.8648, 2021, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:14125, 2021: 24.402 with an end date, 3.816 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.071, 2022),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.109981, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 8.86% of GDP; over IMF WoRLD revenue G1 2024 (16.17% of GDP): 54.8% of the state income; times the state income of the WEO, 20.08% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.21398085, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0084639359, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.01321922, 2025),
    debt: by.state.debt.imfOutlook.of(0.30506738, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.010887, 2025, {
      note: 'Interest bill 0.3% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.019131,
        consumption: 0.0712684,
        income: 0,
        profit: 0,
        property: 0,
        social: 1.24158e-10,
        trade: 0.0195811,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 8.86% of GDP; this kind is ',
          { other: '17.4%', consumption: '64.8%', trade: '17.8%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'The IMF does not split income taxes between people and companies for this country: they are here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Comorian franc',
    to: euro,
    bank: {
      rate: by.currency.rate.policyRatesPolicyRateAnchor.of(0.025, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, euro area (XM), the rate of the euro area for a member',
        note: 'The money is held to the euro and we found no published rate of its own bank, so we took the rate of the anchor.',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Comoros, row "Conventional peg", column "Exchange rate anchor, euro"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Comoros, row "Conventional peg", column "Exchange rate anchor, euro"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.0395, 2026, {
      note: 'From December to December: 7.4%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.0885, 2022),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.140994125, 2022),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(98_040_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty KM',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.0003129,
      2023,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0028, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0011, 2025, {
      note: 'Exports of ores and metals 0.0% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0663, 2025, {
      note: 'Exports of food 2.2% of GDP, imports 8.8%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0585533, 2023),
    travellersSpend: by.abroad.travellersSpend.of(0.0560567, 2023),
    sentHome: by.abroad.sentHome.of(0.210881, 2023),
    sentAway: by.abroad.sentAway.of(0.00400562, 2023),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1899, fuel: 0.0001, metals: 0.0072 },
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
      { food: 0.279, fuel: 0.111, metals: 0.0031 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.2278 }, 2025),
    earns: by.abroad.earns.of({ all: 0.007949, loans: 0.007566, shares: 0.0003831 }, 2023, {
      at: words(
        'IMF BOP, COM, CD_T, ',
        { all: '_T_F_D4P,', loans: 'O_F_D4P,', shares: 'P_F5_D4S,' },
        ' US dollars, 2023',
      ),
    }),
    pays: by.abroad.pays.of({ all: 0.005809, direct: 0.002914, loans: 0.002894 }, 2023, {
      at: words(
        'IMF BOP, COM, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2023',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.5368, EUR: 0.04978, USD: 0.4134 },
      2025,
    ),
    agreements: joined(
      by.abroad.agreements.wtoRta.of({ afcfta: 2019, comesa: 1994, sadc: 2000 }, 2026, {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { afcfta: '1086,', comesa: '121,', sadc: '45,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
          comesa: 'Common Market for Eastern and Southern Africa (COMESA): a customs union.',
          sadc: 'Southern African Development Community (SADC): free trade in goods.',
        },
      }),
      by.abroad.agreements.ecTradeAgreements.of(
        { eu_eastern_and_southern_africa_states: 2019 },
        2026,
        { note: note.inTradeAgreement65 },
      ),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.COM,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 1_039_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart COM, sum of 66 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { AZE: 36_330_000, CIV: 6_221_000, LKA: 7_321_000, ZAF: 23_840_000 },
        2025,
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_795_766_564, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(3_740_225_182, 2025),
    growth: by.economy.growth.of(0.03700000009, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03602, 2031, {
      note: 'Middle of the last three years of the forecast: 3.6, 3.6, 3.6%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0132, 2031, {
      note: 'Middle of the last three years of the forecast: 1.3, 1.3, 1.3%',
    }),
    inflation: by.economy.inflation.of(0.03249093323, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0270522, 2031, {
      note: 'Yearly projections: 2026 4.0%, 2027 3.2%, 2028 2.8%, 2029 2.1%, 2030 2.1%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.0395 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.031954 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.028472 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.020965 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.021088 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.020477 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(1.001093583, 2025),
    investment: by.economy.investment.worldBank.of(0.1117564598, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.07625275954, 2025),
    exports: by.economy.exports.worldBank.of(0.09386135676, 2025),
    imports: by.economy.imports.worldBank.of(0.2829667167, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.42333, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.0068, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0298, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0163, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.34501, construction: 0.015626 }, 2024),
      estimatedBy(method.sectorUn),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.COM,
      estimatedBy(method.kindPayGroup, method.fillMedian),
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0803, 2022),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0039, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0022 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5767 of GDP)',
    }),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: estimatedBy(method.fillMedian),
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
      { alone: 0.8231, employees: 0.03794, employers: 0.02785, helping: 0.1112 },
      2021,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:14125, ECO_AGGREGATE_AGR, 2021' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0371,
        d2: 0.0509,
        d3: 0.0605,
        d4: 0.0691,
        d5: 0.0785,
        d6: 0.0889,
        d7: 0.1019,
        d8: 0.1201,
        d9: 0.1471,
        d10: 0.246,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey EHCVM 2024, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3031, 2024, {
      at: 'PIP pip endpoint, survey EHCVM 2024, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0371,
        d2: 0.0509,
        d3: 0.0605,
        d4: 0.0691,
        d5: 0.0785,
        d6: 0.0889,
        d7: 0.1019,
        d8: 0.1201,
        d9: 0.1471,
        d10: 0.246,
      },
      2024,
      {
        at: words(
          'PIP pip endpoint, survey EHCVM 2024, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(1156, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.574 international dollars of 2021 a day',
      note: '4.57 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.224, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.0151,
        couple_children: 0.3732,
        couple: 0.02989,
        parent_alone: 0.03822,
        wider: 0.5436,
      },
      2021,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:14125, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2021',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9113,
          couple_children: 0.9429,
          couple: 0.918,
          parent_alone: 0.9774,
          wider: 0.8048,
        },
        women: {
          alone: 0.6997,
          couple_children: 0.6579,
          couple: 0.6711,
          parent_alone: 0.7566,
          wider: 0.594,
        },
      },
      2021,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:14125, ',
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
          ' 2021',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.3252, 2024),
    electricity: by.households.electricity.of(0.917, 2024),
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
    murders: estimatedBy(method.gapMedianPeers),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

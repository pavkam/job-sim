import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { euro } from '../money/euro';

export const newCaledonia = countryModel({
  name: 'New Caledonia',
  code: 'NCL',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(295_333, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2108941432, '15_64': 0.6713286358, '65_plus': 0.117777221 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(78.921, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(44.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.3, 2026, {
      note: 'At the age of 44.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: estimatedBy(method.gapMedianPeers),
    beliefs: by.population.beliefs.of(
      { other: 0.016, christian: 0.852, muslim: 0.028, unaffiliated: 0.104 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, australia-oceania/nc, People and Society: Religions',
        note: 'The Factbook lists: Christian 85.2%, Muslim 2.8%, other 1.6%, unaffiliated 10.4% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.NCL,
    netMigration: by.population.netMigration.of(-0.00479, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(137_455, 2025),
    employed: by.work.employed.of(123_227, 2025),
    unemployed: by.work.unemployed.of(0.10351, 2025),
    outForAYear: by.work.outForAYear.of(0.427143, 2014, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey AA:92',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.58981, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.267714, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:15961',
    }),
    selfEmployed: by.work.selfEmployed.of(0.179344, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(24999.6, 2017, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:15961 (monthly average of employees times 12)',
    }),
    readyForAi: estimatedBy(method.aiPreparednessFill),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupRich),
    payMedian: by.work.payMedian.of(0.8725, 2017, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:15961',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01173,
        d2: 0.02931,
        d3: 0.04397,
        d4: 0.05991,
        d5: 0.07478,
        d6: 0.09003,
        d7: 0.1097,
        d8: 0.1401,
        d9: 0.179,
        d10: 0.2615,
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
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: withRest(
      by.work.workplaces.iloWorkplaceSize.of({ large: 0.3119 }, 2020, {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:15961, making, building, mines and power, and market services, 2020',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 11,857 in places with 1–4 people, 16,190 with 5–49 and 12,713 with 50 or more. Only the large share is observed. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 29.09% and 68.81%, and 10–49 between 0% and 39.72%. We exclude 2,051 with unknown size. The shares cover 40,760 with a known size. ILO flags unknown size in manufacturing as unreliable (U). ILO flags unknown size in construction as unreliable (U). ILO flags 1–4, unknown size in mining and utilities as unreliable (U).',
      }),
      estimatedBy(method.workplaceSizeSplit),
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: estimatedBy(method.occupationSplitCluster, method.detailSplitUs),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 8504,
        '2': 24_343,
        '3': 29_683,
        '4': 7687,
        '5': 15_107,
        '7': 8991,
        '8': 6880,
        '96': 22_032,
      },
      2025,
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        A: 0,
        B: 0,
        C: 0,
        G: 0,
        H: 0.172,
        J: 0.2694,
        K: 0.3453,
        L: 0,
        O: 0.8706,
        P: 0.8488,
        Q: 0.3002,
      },
      2020,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, NCL, BA:15961, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.NCL,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.16, 2018, {
      note: 'ILO also has 2020 (14.6%), a pandemic year, not used',
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    notice: estimatedBy(method.fillMedian),
    severance: estimatedBy(method.fillMedian),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.2716, 2020, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:15961, 2020: 13.466 with an end date, 36.106 without, thousand',
    }),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.988, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.599, 2017),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: estimatedBy(method.fillMedian),
    spends: estimatedBy(method.fillMedian),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: estimatedBy(method.fillMedian),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: estimatedBy(method.fillMedian),
    debt: estimatedBy(method.fillMedian),
    interestPaid: estimatedBy(method.fillMedian),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({ brings: estimatedBy(method.fillMedian) }),

  // Money and banks

  currency: peggedCurrency({
    name: 'CFP franc',
    to: euro,
    bank: {
      rate: measured(
        share(0.0275),
        from.ieomRates.at(
          '“2,75 % Taux de la facilité de dépôt”',
          2026,
          'What the French institute for the Pacific pays banks on money left overnight, since 24 December 2026',
        ),
      ),
    },
    seen: from.ieom60Years.at(
      '“Backed by its fixed peg to the euro”',
      2026,
      'The French institute for the Pacific issues this franc for New Caledonia, French Polynesia and Wallis and Futuna',
    ),
  }),

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.gapMedianPeers),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(6_250_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty NC',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0182308, 2016),
    travellersSpend: by.abroad.travellersSpend.of(0.0175859, 2016),
    sentHome: by.abroad.sentHome.of(0.0711854, 2016),
    sentAway: by.abroad.sentAway.of(0.00686082, 2016),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0114, fuel: 0.0001, metals: 0.247 },
      2015,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2013, 2014, 2015',
        ),
        note: 'Old: the country has not reported its trade since 2015.',
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1046, fuel: 0.1836, metals: 0.0168 },
      2015,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2013, 2014, 2015',
        ),
        note: 'Old: the country has not reported its trade since 2015.',
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    agreements: by.abroad.agreements.ecOverseasTerritories.of({ eu_oct: 2021 }, 2026),
  },

  links: {
    sellsTo: table.links.sellsTo.NCL,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 15_990_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart NCL, sum of 66 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ THA: 68_220_000 }, 2025, {
        at: 'IMF DIP, THA, reported, INWD_D_NETLA_FALL_ALL, counterpart NCL, 2025',
        note: 'NCL does not report, so this is what THA reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(8_643_129_545, 2025),
    growth: by.economy.growth.of(0.007, 2025),
    inflation: by.economy.inflation.of(0.005783174355, 2016),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.651251, 2024),
    investment: by.economy.investment.unSnaMainAggregates.of(0.294679, 2024),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.243829, 2024),
    exports: by.economy.exports.unSnaMainAggregates.of(0.199117, 2024),
    imports: by.economy.imports.unSnaMainAggregates.of(0.388986, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.52942, 2025),
    wearsOutWithoutHomes: estimatedBy(method.fillMedian),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1679, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.01966, construction: 0.096771 }, 2024),
      estimatedBy(method.sectorUn),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.NCL,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitCluster),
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
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadFill),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadFill),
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
    workers: estimatedBy(method.farmStatus),
  },

  // Households and homes

  households: {
    income: estimatedBy(method.fillMedian),
    inequality: estimatedBy(method.fillMedian),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.gapMedianPeers),
    mortgages: estimatedBy(method.fillMedian),
    otherDebt: estimatedBy(method.fillMedian),
    shortOfMoney: estimatedBy(method.fillMedian),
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
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.8201, 2017),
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
    murders: by.crime.murders.of(3.11, 2009),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

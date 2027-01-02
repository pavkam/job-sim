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

export const frenchPolynesia = countryModel({
  name: 'French Polynesia',
  code: 'PYF',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(282_465, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1845272866, '15_64': 0.6959853433, '65_plus': 0.1194873701 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(84.192, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(45, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(40.4, 2026, {
      note: 'At the age of 45.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: estimatedBy(method.gapMedianPeers),
    beliefs: by.population.beliefs.of({ other: 0.1, christian: 0.84, unaffiliated: 0.06 }, 2026, {
      at: 'The World Factbook, edition of January 2026, australia-oceania/fp, People and Society: Religions',
      note: 'The Factbook lists: Protestant 54%, Roman Catholic 30%, other 10%, no religion 6%. We add up the groups it names into seven. The Factbook gives no year for these shares; 2026 is the year of its last edition.',
    }),
    cameFrom: table.population.cameFrom.PYF,
    netMigration: by.population.netMigration.of(-0.00688, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(121_195, 2025),
    employed: by.work.employed.of(107_008, 2025),
    unemployed: by.work.unemployed.of(0.117059, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.52615, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.191724, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: estimatedBy(method.aiPreparednessFill),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupRich),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01144,
        d2: 0.0283,
        d3: 0.04246,
        d4: 0.05818,
        d5: 0.07313,
        d6: 0.08898,
        d7: 0.1096,
        d8: 0.1405,
        d9: 0.1806,
        d10: 0.2669,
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
    fullTimeHours: estimatedBy(method.fullTimeHoursFill),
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
        '1': 7068,
        '2': 18_648,
        '3': 17_518,
        '4': 8270,
        '5': 15_497,
        '7': 12_109,
        '8': 5582,
        '96': 22_316,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.fillMedian),
    byIsic: table.jobs.byIsic.PYF,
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
    benefitReaches: estimatedBy(method.fillMedian),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    notice: estimatedBy(method.fillMedian),
    severance: estimatedBy(method.fillMedian),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pension: estimatedBy(method.fillMedian),
    pensionReaches: estimatedBy(method.fillMedian),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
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
    invests: by.state.invests.wbInvestmentByOwner.of(0.05389, 2025),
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
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(2_252_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty PF',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0576, 2022, {
      note: 'Exports of fuel 0.0% of GDP, imports 5.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0015, 2024),
    food: by.abroad.food.of(-0.0574, 2025, {
      note: 'Exports of food 0.3% of GDP, imports 6.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0887979, 2016),
    travellersSpend: by.abroad.travellersSpend.of(0.0276331, 2016),
    sentHome: by.abroad.sentHome.of(0.105795, 2016),
    sentAway: by.abroad.sentAway.of(0.00412212, 2016),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0253, fuel: 0, metals: 0.0006 },
      2016,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2014, 2015, 2016',
        ),
        note: 'Old: the country has not reported its trade since 2016.',
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.2005, fuel: 0.0972, metals: 0.0056 },
      2016,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2014, 2015, 2016',
        ),
        note: 'Old: the country has not reported its trade since 2016.',
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    agreements: by.abroad.agreements.ecOverseasTerritories.of({ eu_oct: 2021 }, 2026),
  },

  links: {
    sellsTo: by.links.sellsTo.of(
      {
        CHE: 3.8322e-8,
        CHN: 0.00012697,
        FRA: 0.0014369,
        JPN: 0.0027835,
        NCL: 0.000040724,
        USA: 0.0021574,
        VNM: 0.000027626,
      },
      2025,
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 1_364_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart PYF, sum of 63 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { BEL: 11_750_000, ESP: -8225000, HRV: 8_350_000, THA: 87_940_000 },
        2025,
        {
          note: words('PYF does not report, so this is what ', {
            BEL: 'BEL reports. Many companies there only pass the money on to other countries.',
            ESP: 'ESP reports. Below zero: the companies there lent more to their owners than the stake is worth.',
            HRV: 'HRV reports.',
            THA: 'THA reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(6_888_999_319, 2025),
    growth: by.economy.growth.of(0.012, 2025),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7135609489, 2025),
    investment: by.economy.investment.worldBank.of(0.07154805978, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.3231866173, 2025),
    exports: by.economy.exports.worldBank.of(0.1730426436, 2025),
    imports: by.economy.imports.worldBank.of(0.4354860825, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.5148, 2025),
    wearsOutWithoutHomes: estimatedBy(method.fillMedian),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.025838, construction: 0.032141 }, 2024),
      estimatedBy(method.sectorUn),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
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
    online: by.households.online.of(0.727, 2017),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.2152 }, 2022),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.371, 2009),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

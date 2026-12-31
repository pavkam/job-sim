import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, ofGdp, words } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const cuba = countryModel({
  name: 'Cuba',
  code: 'CUB',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(10_937_203, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1502376727, '15_64': 0.6794122465, '65_plus': 0.1703500808 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(78.264, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(51, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(29.9, 2026, {
      note: 'At the age of 51.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(13.79, 2021),
    beliefs: by.population.beliefs.of(
      {
        other: 0.181,
        buddhist: 0.005,
        christian: 0.589,
        hindu: 0.005,
        jewish: 0.005,
        muslim: 0.005,
        unaffiliated: 0.232,
      },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/cu, People and Society: Religions',
        note: 'The Factbook lists: Christian 58.9%, folk religion 17.6%, Buddhist <1%, Hindu <1%, Jewish <1%, Muslim <1%, other <1%, none 23.2% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.CUB,
    netMigration: by.population.netMigration.of(-0.0019, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(4_811_544, 2025),
    employed: by.work.employed.of(4_706_941, 2025),
    unemployed: by.work.unemployed.of(0.02174, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.5177, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.776496, 2012, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey AA:1034',
    }),
    selfEmployed: by.work.selfEmployed.of(0.27747, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: estimatedBy(method.aiPreparednessFill),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01016,
        d2: 0.02422,
        d3: 0.03808,
        d4: 0.05195,
        d5: 0.06605,
        d6: 0.08232,
        d7: 0.1027,
        d8: 0.1279,
        d9: 0.1678,
        d10: 0.3288,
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
    fullTimeHours: estimatedBy(method.hoursFill),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.768, 2018, {
      at: 'ILR_CBCT_NOC_RT_A (FI:797), 2018',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: estimatedBy(
      method.occupationSplitCluster,
      method.detailPublishedLowered,
      method.detailPublishedNurses,
      method.detailSplitUs,
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 278_466,
        '2': 922_351,
        '3': 709_163,
        '4': 302_054,
        '5': 924_619,
        '7': 291_825,
        '8': 550_349,
        '96': 728_114,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.CUB,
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
    notice: estimatedBy(method.fillMedian),
    severance: estimatedBy(method.fillMedian),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.609, 2022),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
  },

  // The state

  state: {
    income: measured(
      ofGdp(0.229067),
      from.oecdTaxes.at(
        'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13 general government, % of GDP, revenue code _T (total taxes including social contributions)',
        2024,
        'All levels of government',
      ),
    ),
    spends: estimatedBy(method.fillMedian),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0782557917, 2023),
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

  taxation: normalTaxation.adjusted({
    brings: withRest(
      joined(
        measured(
          ofGdp({ other: 0.0367609 }),
          from.oecdTaxes.at(
            'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13 general government, % of GDP, revenue code T_3000 + T_6000 + T_1300',
            2024,
            'Payroll taxes, other taxes and income taxes that the country does not split',
          ),
          method.taxTypes,
        ),
        measured(
          ofGdp({ income: 0.0166483, profit: 0.0750796, property: 0, social: 0.0328432 }),
          from.oecdTaxes.at(
            words(
              'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13 general government, % of GDP, revenue code ',
              { income: 'T_1100', profit: 'T_1200', property: 'T_4000', social: 'T_2000' },
            ),
            2024,
          ),
        ),
      ),
      estimatedBy(method.taxUnsplit),
    ),
  }),

  // Money and banks

  currency: stillCurrency({ name: 'Cuban peso', bank: {} }),

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.gapMedianPeers),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_559_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty CU',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0134, 2020, {
      note: 'Exports of fuel 0.2% of GDP, imports 1.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.006, 2020, {
      note: 'Exports of ores and metals 0.7% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0121, 2020, {
      note: 'Exports of food 0.5% of GDP, imports 1.7%. Positive: the country loses when the price falls.',
    }),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0581, fuel: 0.0108, metals: 0.0528 },
      2020,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / NE.EXP.GNFS.CD, mean of 2018, 2019, 2020',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.2044, fuel: 0.2326, metals: 0.0117 },
      2020,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / NE.IMP.GNFS.CD, mean of 2018, 2019, 2020',
        ),
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    agreements: by.abroad.agreements.wtoRta.of(
      { el_salvador_cuba: 2012, gstp: 1989, laia: 1999, mexico_cuba: 2001 },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { el_salvador_cuba: '881,', gstp: '146,', laia: '135,', mexico_cuba: '659,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: words(
          '',
          {
            el_salvador_cuba: 'El Salvador - Cuba:',
            gstp: 'Global System of Trade Preferences among Developing Countries (GSTP):',
            laia: 'Latin American Integration Association (LAIA):',
            mexico_cuba: 'Mexico - Cuba:',
          },
          ' lower customs on some goods.',
        ),
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.CUB,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 235_900_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart CUB, sum of 73 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ CHN: 293_200_000, VEN: 240_000_000 }, 2025),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ NZL: 1_770_000_000 }, 2023, {
        at: 'IMF DIP, NZL, reported, INWD_D_NETLA_FALL_ALL, counterpart CUB, 2023',
        note: 'CUB does not report, so this is what NZL reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(107_352_000_000, 2020),
    growth: by.economy.growth.of(-0.01061732732, 2024),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.9088489571, 2024),
    investment: by.economy.investment.worldBank.of(0.1275635223, 2024),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2482369014, 2024),
    exports: by.economy.exports.worldBank.of(0.424701633, 2024),
    imports: by.economy.imports.worldBank.of(0.8239307556, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.41306, 2025),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0057, 2020),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.028885, construction: 0.099958 }, 2024),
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
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.198, 2026),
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
    livesAs: by.households.livesAs.of(
      {
        alone: 0.07861,
        couple_children: 0.3677,
        couple: 0.1031,
        parent_alone: 0.07502,
        wider: 0.3755,
      },
      2012,
      {
        at: words(
          'GED_TWAP_HHT_NB, AA:1034, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2012',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8256,
          couple_children: 0.8899,
          couple: 0.8659,
          parent_alone: 0.8132,
          wider: 0.8443,
        },
        women: {
          alone: 0.5817,
          couple_children: 0.4922,
          couple: 0.4684,
          parent_alone: 0.6045,
          wider: 0.5865,
        },
      },
      2012,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, AA:1034, ',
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
          ' 2012',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.7048, 2024),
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
    murders: by.crime.murders.of(4.463, 2019),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

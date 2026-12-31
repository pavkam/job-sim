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

export const venezuela = countryModel({
  name: 'Venezuela',
  code: 'VEN',
  region: 'Americas',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(28_516_896, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2491599542, '15_64': 0.6506574909, '65_plus': 0.1001825549 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(72.673, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(42.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.1, 2026, {
      note: 'At the age of 42.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.63, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.053, christian: 0.811, unaffiliated: 0.137 },
      2023,
      {
        at: 'The World Factbook, edition of January 2026, south-america/ve, People and Society: Religions',
        note: "The Factbook lists: Roman Catholic 48.1%, Protestant 31.6% (Evangelical 31.4%, Adventist 0.2%), Jehovah's Witness 1.4%, African American/umbanda 0.7%, other 0.1%, believer 3.5%, agnostic 0.1%, atheist, 0.4%, none 13.6%, unspecified 0.6% (2023 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.VEN,
    netMigration: by.population.netMigration.of(-0.01617, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(12_831_261, 2025),
    employed: by.work.employed.of(12_118_709, 2025),
    unemployed: by.work.unemployed.of(0.055532, 2025),
    outForAYear: by.work.outForAYear.of(0.178625, 2017, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:382',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 30% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.59927, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.213606, 2017, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:382',
    }),
    selfEmployed: by.work.selfEmployed.of(0.455668, 2025),
    informal: by.work.informal.of(0.5831, 2017, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:382',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.55524, 2017, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:382',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.275, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: by.work.payMedian.of(0.9202, 2017, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:382',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00524,
        d2: 0.01412,
        d3: 0.0246,
        d4: 0.03752,
        d5: 0.05258,
        d6: 0.07628,
        d7: 0.1069,
        d8: 0.1337,
        d9: 0.1817,
        d10: 0.3673,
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
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.234, 2016, {
      at: 'ILR_CBCT_NOC_RT_A (FF:386), 2016',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.1336, middle: 0.197, small: 0.6694 },
      2017,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:382, making, building, mines and power, and market services, 2017',
        note: 'Everyone at work, by the size of the place where they work, so a branch of a large company can count as small. Without farms and the state. 1% did not know the size and are left out',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.004197 }, 2017),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 453_816,
        '2': 696_938,
        '3': 454_803,
        '4': 753_774,
        '5': 4_533_955,
        '7': 1_020_744,
        '8': 3_151_714,
        '96': 1_052_966,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.VEN,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.051, 2016, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: estimatedBy(method.highestOfSimilar),
    severance: estimatedBy(method.highestOfSimilar),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2019),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.283, 2015),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.129588, 2025, {
      at: 'IMF WoRLD, sector S13, 2017: taxes G11 + social security contributions G121, 6.66% of GDP; over IMF WoRLD revenue G1 2017 (8.49% of GDP): 78.4% of the state income; times the state income of the WEO, 16.53% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.21060726, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0119817746, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlookModelled.of(-0.04532214, 2025),
    debt: estimatedBy(method.fillMedian),
    interestPaid: estimatedBy(method.fillMedian),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7.3, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0550738,
        consumption: 0.0617026,
        income: 0,
        profit: 0,
        property: 0,
        social: 0.0105989,
        trade: 0.00221271,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2017: taxes G11 + social security contributions G121, 6.66% of GDP; this kind is ',
          { other: '42.5%', consumption: '47.6%', social: '8.2%', trade: '1.7%', rest: '0.0%' },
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

  currency: stillCurrency({
    name: 'Venezuelan bolívar',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Venezuela, row "Other managed arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ managed: 1 }, 2021, {
      at: 'Appendix II.9, pp. 19-23: Venezuela, row "Other managed arrangement", column "Other"',
      note: "Preliminary, by the table's note 1. The IMF classified it as of April 2021",
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2021, {
      at: 'Appendix II.9, pp. 19-23: Venezuela, row "Other managed arrangement", column "Other"',
      note: 'The table marks no currency that it follows. The IMF classified it as of April 2021',
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2021, {
      at: 'Appendix II.9, pp. 19-23: Venezuela, row "Other managed arrangement", column "Other"',
      note: 'Table, note 2: no stated anchor, it watches various indicators. The IMF classified it as of April 2021',
    }),
    inflationThisYear: by.money.inflationThisYear.of(4.67858, 2026, {
      note: 'From December to December: 336.7%',
    }),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(5_032_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty VE',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00177602, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00973297, 2025),
    sentHome: by.abroad.sentHome.of(0.0431963, 2025),
    sentAway: by.abroad.sentAway.of(0.00486649, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0003, fuel: 0.8573, metals: 0.0045 },
      2013,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2011, 2012, 2013',
        ),
        note: 'Old: the country has not reported its trade since 2013.',
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1067, fuel: 0.0053, metals: 0.0089 },
      2013,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2011, 2012, 2013',
        ),
        note: 'Old: the country has not reported its trade since 2013.',
      },
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.00535,
        bonds: 0.0007784,
        direct: 0.002178,
        loans: 0.001793,
        reserves: 0,
        shares: 0.000601,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.06218, bonds: 0.03914, direct: 0.01217, loans: 0.01088, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    agreements: by.abroad.agreements.wtoRta.of(
      { gstp: 1989, laia: 1981, turkey_venezuela: 2020 },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { gstp: '146,', laia: '135,', turkey_venezuela: '1175,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
          laia: 'Latin American Integration Association (LAIA): lower customs on some goods.',
          turkey_venezuela: 'Türkiye - Venezuela, Bolivarian Republic of: free trade in goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.VEN,
    holdsStateBondsOf: joined(
      by.links.holdsStateBondsOf.imfHoldings.of({ other: 2_000_000 }, 2025, {
        at: 'Sum of 2 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of VEN, 2 of them, added up.',
      }),
      by.links.holdsStateBondsOf.usTicHolders.of({ USA: 690_000_000 }, 2025, {
        at: 'US Treasury TIC, table 3, column for_treas_pos, Venezuela, 2025-12: 690 million dollars',
      }),
    ),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 4_000_000 }, 2025, {
        at: 'Sum of 4 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of VEN, 4 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of({ USA: 4_709_000_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), VEN on USA, debt securities, all issuers, end of 2025',
      }),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 13_000_000 }, 2025, {
        at: 'Sum of 1 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of VEN, 1 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of({ USA: 3_644_000_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), VEN on USA, equity and investment fund shares, all issuers, end of 2025',
      }),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 338_400_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart VEN, sum of 66 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BOL: 239_500_000,
          CRI: 536_300_000,
          DOM: 769_200_000,
          ESP: 312_600_000,
          MEX: 455_300_000,
          NLD: 1_345_000_000,
          PAN: 1_623_000_000,
          USA: 5_498_000_000,
        },
        2025,
        {
          note: words('VEN does not report, so this is what ', {
            BOL: 'BOL reports.',
            CRI: 'CRI reports.',
            DOM: 'DOM reports.',
            ESP: 'ESP reports.',
            MEX: 'MEX reports.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
            PAN: 'PAN reports. Many companies there only pass the money on to other countries.',
            USA: 'USA reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(99_661_244_160, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(621_138_359_500, 2011),
    growth: by.economy.growth.of(0.01570680628, 2025),
    inflation: by.economy.inflation.of(2.520401949, 2025),
    inflationExpected: by.economy.inflationExpected.of(2.94952, 2031, {
      note: 'Only 2 of 6 years projected by the IMF. Yearly projections: 2026 467.9%, 2027 174.7%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 4.6786 }, 2026, {
        note: "The IMF's own projection, October 2026. It stops after 2027",
      }),
      by.economy.inflationByYear.of({ '2027': 1.7469 }, 2027, {
        note: "The IMF's own projection, October 2026. It stops after 2027",
      }),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.883446, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 95.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.11367, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 95.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.081208, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 95.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.193757, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 95.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.321058, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 95.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.09691, 2025, {
      note: 'Based on national data, harmonised by ILO. Far below every other country, the next lowest has 19%. We have no second source for it, so results for Venezuela are weak',
    }),
    capitalPerGdp: by.economy.capitalPerGdp.of(22.6095, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0327, 2023),
    wearsOutWithoutHomes: estimatedBy(method.fillMedian),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.042969, construction: 0.019711 }, 2024),
      estimatedBy(method.sectorUn),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.1435,
          mining: 0.05085,
          construction: 0.6539,
          info_comms: 0.9173,
          real_estate: 0.03856,
          admin_support: 0.1995,
          public_admin: 0.9461,
          education: 0.8726,
          arts_sport: 0.5202,
          personal_household: 0.1201,
        },
        2016,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShareFill),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.banksFill),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.2106, 2017),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0223, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0202 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.9031 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0028, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.309, 2026),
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
    workers: by.farms.workers.of(
      { alone: 0.5803, employees: 0.3605, employers: 0.05671, helping: 0.002552 },
      2017,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:382, ECO_AGGREGATE_AGR, 2017',
        note: note.farmWorkersByStatus,
      },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0125,
        d2: 0.0303,
        d3: 0.042,
        d4: 0.0537,
        d5: 0.0659,
        d6: 0.0801,
        d7: 0.0978,
        d8: 0.1228,
        d9: 0.1634,
        d10: 0.3317,
      },
      2006,
      {
        at: words('PIP pip endpoint, survey EHM 2006, welfare_type=income; ', {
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
        note: 'Survey measures income. The newest survey with tenths of the population is from 2006, 20 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.447, 2006, {
      at: 'PIP pip endpoint, survey EHM 2006, welfare_type=income; gini',
      note: 'Survey measures income. The newest survey with tenths of the population is from 2006, 20 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsFindex),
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
    povertyLine: estimatedBy(method.povertyLineGdp),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2572, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2006, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.03489,
        couple_children: 0.4142,
        couple: 0.04967,
        parent_alone: 0.05979,
        wider: 0.4415,
      },
      2017,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:382, ',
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
          alone: 0.9464,
          couple_children: 0.9591,
          couple: 0.9492,
          parent_alone: 0.9043,
          wider: 0.8953,
        },
        women: {
          alone: 0.8356,
          couple_children: 0.5982,
          couple: 0.6586,
          parent_alone: 0.8465,
          wider: 0.6767,
        },
      },
      2017,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:382, ',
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
    online: by.households.online.of(0.7668, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1046 }, 2011),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(12.647, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

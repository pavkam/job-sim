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

export const guinea = countryModel({
  name: 'Guinea',
  code: 'GIN',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(15_099_727, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4054836885, '15_64': 0.5597860478, '65_plus': 0.03473026367 },
      2025,
    ),
    births: by.population.births.of(0.033325, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.045, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0532, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.066, 2024),
    yearsOfLife: by.population.yearsOfLife.of(60.904, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.5, 2026),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.82, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.002, christian: 0.134, muslim: 0.852, unaffiliated: 0.012 },
      2018,
      {
        at: 'The World Factbook, edition of January 2026, africa/gv, People and Society: Religions',
        note: 'The Factbook lists: Muslim 85.2%, Christian 13.4%, animist 0.2%, none 1.2% (2018 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.GIN,
    netMigration: by.population.netMigration.of(-0.00064, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(4_567_674, 2025),
    employed: by.work.employed.of(4_340_769, 2025),
    unemployed: by.work.unemployed.of(0.049676, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.50882, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.033378, 2014, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey AA:14067',
    }),
    selfEmployed: by.work.selfEmployed.of(0.815611, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(2026.02, 2019, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:15631 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.324, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.906, 2019, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:15631',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00426,
        d2: 0.01056,
        d3: 0.01697,
        d4: 0.02338,
        d5: 0.03211,
        d6: 0.04083,
        d7: 0.0526,
        d8: 0.08176,
        d9: 0.1479,
        d10: 0.5896,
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
    bornAbroad: by.work.bornAbroad.of(0.01, 2019, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2019, survey BA:15631, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0032, 2019, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2019, survey BA:15631, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.hoursFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.00068 }, 2022),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 25_824,
        '2': 265_598,
        '3': 32_934,
        '4': 53_803,
        '5': 1_417_157,
        '7': 455_109,
        '8': 143_832,
        '96': 1_946_513,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.GIN,
    byIsic: table.jobs.byIsic.GIN,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, {
      note: 'Zero means no unemployment benefit scheme or none paying out, as reported to ILO. ILO also has 2021 (0.0%), a pandemic year, not used',
    }),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Guinea, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.29 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.25, y5: 1.25, y10: 2.5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Guinea, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1.08',
          y5: '5 years of tenure: 5.42',
          y10: '10 years of tenure: 10.83',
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
    pensionReaches: by.leavingWork.pensionReaches.of(0.025, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.10956, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 13.60% of GDP; over IMF WoRLD revenue G1 2024 (15.57% of GDP): 87.3% of the state income; times the state income of the WEO, 12.55% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.18934632, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0080672276, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.06385746, 2025),
    debt: by.state.debt.imfOutlook.of(0.36300673, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.026236, 2025, {
      note: 'Interest bill 1.0% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.00000555, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00241714,
        consumption: 0.05367,
        income: 0.00773167,
        profit: 0.0152244,
        property: 0.000558762,
        social: 0,
        trade: 0.0299578,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 13.60% of GDP; this kind is ',
          {
            other: '2.2%',
            consumption: '49.0%',
            income: '7.1%',
            profit: '13.9%',
            property: '0.5%',
            social: '0.0%',
            trade: '27.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Guinean franc',
    bank: {
      rate: measured(share(0.095), from.cbRateGin.at('"9,50% Taux directeur"', 2026, 'Key rate')),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Guinea, row "Stabilized arrangement", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Guinea, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Guinea, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Guinea, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.06333, 2026, {
      note: 'From December to December: 6.9%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.1135, 2021),
    capitalForRisk: by.banks.capitalForRisk.of(0.1402, 2020),
    badLoans: by.banks.badLoans.of(0.06690116062, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(2_691_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty GN',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.01089,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    visitorsSpend: by.abroad.visitorsSpend.of(0.000178694, 2025),
    travellersSpend: by.abroad.travellersSpend.of(7.27732e-7, 2025),
    sentHome: by.abroad.sentHome.of(0.0176761, 2025),
    sentAway: by.abroad.sentAway.of(0.00766672, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0394, fuel: 0.0031, metals: 0.3127 },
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
      { food: 0.2086, fuel: 0.1662, metals: 0.0034 },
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
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.4843,
        bonds: 0.000659,
        derivatives: 0,
        direct: 0.0004693,
        loans: 0.4072,
        reserves: 0.07596,
        shares: 0.000005575,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.6133,
        bonds: 0.002514,
        derivatives: 0,
        direct: 0.352,
        loans: 0.2573,
        shares: 0.001459,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.0003076,
        bonds: 0.00007536,
        direct: 0.00009296,
        loans: 0.00009259,
        reserves: 0.00004374,
        shares: 0,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.03699, bonds: 0.001604, direct: 0.0318, loans: 0.001218, shares: 0.002366 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1453, EUR: 0.4201, USD: 0.4346 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of({ afcfta: 2019, ecowas: 1995, gstp: 1989 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { afcfta: '1086,', ecowas: '36,', gstp: '146,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: {
        afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
        ecowas: 'Economic Community of West African States (ECOWAS): a customs union.',
        gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
      },
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.GIN,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 104_100_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart GIN, sum of 68 small pairs',
        note: 'All pairs come to 0.9 billion dollars, and the total of direct investment abroad in the record by kind to 0 billion dollars (2025), a difference of 0.9 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ NLD: 45_830_000, USA: 766_000_000 }, 2025, {
        note: words('GIN does not report, so this is what ', {
          NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
          USA: 'USA reports.',
        }),
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(42_451_085_900, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(117_574_597_400, 2025),
    growth: by.economy.growth.of(0.07270038959, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.09801, 2031, {
      note: 'Middle of the last three years of the forecast: 10.2, 9.8, 8.9%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03064, 2031, {
      note: 'Middle of the last three years of the forecast: 4.3, 3.0, 3.1%',
    }),
    inflation: by.economy.inflation.of(0.03570965734, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0483642, 2031, {
      note: 'Yearly projections: 2026 6.3%, 2027 5.8%, 2028 4.9%, 2029 4.0%, 2030 4.0%, 2031 4.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.063328 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.058389 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.048859 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.039624 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.040241 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.04 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.601789644, 2025),
    investment: by.economy.investment.worldBank.of(0.1889010814, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.09709244106, 2025),
    exports: by.economy.exports.worldBank.of(0.3091831362, 2025),
    imports: by.economy.imports.worldBank.of(0.202665686, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.36183, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(1.5613, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0685, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0452, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.31497,
          mining: 0.22208,
          utilities: 0.005955,
          construction: 0.042268,
          info_comms: 0.01756,
          real_estate: 0.018933,
          admin_support: 0.0017289,
          public_admin: 0.026081,
          education: 0.01123,
        },
        2024,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: estimatedBy(method.fillMedian),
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
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.003, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0019 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6382 of GDP)',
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
    profitTax: estimatedBy(method.fillMedian),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.8018, employees: 0.0175, employers: 0.003113, helping: 0.1775 },
      2014,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, AA:14067, ECO_AGGREGATE_AGR, 2014' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0348,
        d2: 0.0502,
        d3: 0.0603,
        d4: 0.0702,
        d5: 0.0811,
        d6: 0.0923,
        d7: 0.1059,
        d8: 0.1236,
        d9: 0.1509,
        d10: 0.2308,
      },
      2018,
      {
        at: words('PIP pip endpoint, survey EHCVM 2018.5, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.2959, 2018, {
      at: 'PIP pip endpoint, survey EHCVM 2018.5, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0348,
        d2: 0.0502,
        d3: 0.0603,
        d4: 0.0702,
        d5: 0.0811,
        d6: 0.0923,
        d7: 0.1059,
        d8: 0.1236,
        d9: 0.1509,
        d10: 0.2308,
      },
      2018,
      {
        at: words(
          'PIP pip endpoint, survey EHCVM 2018.5, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(834.6, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.509 international dollars of 2021 a day',
      note: '4.51 a day in international dollars of 2021. The newest survey is of 2018, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2555, 2025, {
      note: note.belowPovertyLine3,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.333, 2024),
    electricity: by.households.electricity.of(0.538, 2024),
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
    murders: estimatedBy(method.gapMedianPeers),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

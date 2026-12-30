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

export const afghanistan = countryModel({
  name: 'Afghanistan',
  code: 'AFG',
  region: 'Asia and the Pacific',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(43_844_111, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4256092406, '15_64': 0.5501349708, '65_plus': 0.0242557886 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(66.289, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(32, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(40.4, 2026, {
      note: 'At the age of 32.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(3.6, 2021),
    beliefs: by.population.beliefs.of({ muslim: 0.997, other: 0.0015 }, 2009, {
      at: 'The World Factbook, edition of January 2026, south-asia/af, People and Society: Religions',
      note: 'The Factbook lists: Muslim 99.7% (Sunni 84.7 - 89.7%, Shia 10 - 15%), other <0.3% (2009 est.). We add up the groups it names into seven.',
    }),
    cameFrom: by.population.cameFrom.of({ PAK: 0.7113, TJK: 0.0307, UZB: 0.0015 }, 2024),
    netMigration: by.population.netMigration.of(-0.00438, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(9_314_926, 2021),
    employed: by.work.employed.of(8_194_040, 2021),
    unemployed: by.work.unemployed.of(0.120332, 2021),
    outForAYear: by.work.outForAYear.of(0.274983, 2021, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:15715',
      note: note.longTermUnemployedShare6,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.41516, 2021),
    forTheState: by.work.forTheState.of(0.083708, 2021, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:15715',
    }),
    selfEmployed: by.work.selfEmployed.of(0.865913, 2021),
    informal: by.work.informal.of(0.86135, 2021),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.73732, 2021),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: estimatedBy(method.aiPreparednessFill),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7733, 2020, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:15715',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00517,
        d2: 0.01159,
        d3: 0.02044,
        d4: 0.03293,
        d5: 0.04779,
        d6: 0.0684,
        d7: 0.09685,
        d8: 0.1351,
        d9: 0.1891,
        d10: 0.3926,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { small: 0.9074, middle: 0.07016, large: 0.02239 },
      2021,
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.001604 }, 2023),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.healthPayRelation, method.payByOccupationUsSpread),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 149_403,
        '2': 443_542,
        '3': 106_583,
        '4': 12_483,
        '5': 943_558,
        '7': 843_358,
        '8': 415_885,
        '96': 5_279_230,
      },
      2021,
    ),
    byIsic: table.jobs.byIsic.AFG,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.017, 2019, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 2, y5: 4, y10: 6 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Afghanistan, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 8.67',
          y5: '5 years of tenure: 17.33',
          y10: '10 years of tenure: 26',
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
    pensionReaches: by.leavingWork.pensionReaches.of(0.247, 2019),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.136, 2019),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.117619, 2025),
    spends: by.state.spends.imfOutlook.of(0.20932635, 2025),
    onWelfare: by.state.onWelfare.of(0.0184451, 2017),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0, 2017, {
      note: 'The country itself reports 0 to the IMF, although 2% of the unemployed get benefits there. The money is probably booked under another heading, so read this as not shown separately',
    }),
    onHealth: by.state.onHealth.of(0.0024774949, 2023),
    onPolice: by.state.onPolice.of(0.0790541, 2017),
    onPrisons: by.state.onPrisons.of(0.00209107, 2017),
    balance: by.state.balance.imfOutlook.of(-0.00537774, 2025),
    debt: by.state.debt.imfOutlook.of(0.07629434, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.006033, 2025, {
      note: 'Interest bill 0.0% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.06641, 2024),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        income: 0,
        social: 0,
        profit: 0,
        consumption: 0.0326697,
        property: 0,
        trade: 0.0477162,
        other: 0.0372333,
      },
      2025,
      {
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
    name: 'Afghan afghani',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Afghanistan, row "Crawl-like arrangement", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2021, {
      at: 'Appendix II.9, pp. 19-23: Afghanistan, row "Crawl-like arrangement", column "Monetary aggregate target"',
      note: "Preliminary, by the table's note 1. The IMF classified it as of April 2021",
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2021, {
      at: 'Appendix II.9, pp. 19-23: Afghanistan, row "Crawl-like arrangement", column "Monetary aggregate target"',
      note: 'Marked by note 5 of the table. The IMF classified it as of April 2021',
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2021, {
      note: 'The table calls it a monetary aggregate target. The IMF classified it as of April 2021',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03593, 2025, {
      note: 'From December to December: 7.6%',
    }),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.08886660184, 2018),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(11_660_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty AF',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(0.0249, 2024),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0781, 2019, {
      note: 'Exports of fuel 0.4% of GDP, imports 8.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0051, 2019, {
      note: 'Exports of ores and metals 0.1% of GDP, imports 0.6%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0677, 2019, {
      note: 'Exports of food 2.9% of GDP, imports 9.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00323453, 2020, {
      note: 'Newest year is 2020, when travel had collapsed: not a normal year.',
    }),
    travellersSpend: by.abroad.travellersSpend.of(0.00150437, 2020, {
      note: 'Newest year is 2020, when travel had collapsed: not a normal year.',
    }),
    sentHome: by.abroad.sentHome.of(0.039533, 2020),
    sentAway: by.abroad.sentAway.of(0.0112959, 2020),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { fuel: 0.0447, metals: 0.0081, food: 0.3895 },
      2019,
      {
        at: words(
          'World Bank ',
          { fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN', food: 'TX.VAL.FOOD.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2017, 2018, 2019',
        ),
        note: 'Old: the country has not reported its trade since 2019.',
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { fuel: 0.1451, metals: 0.018, food: 0.2966 },
      2019,
      {
        at: words(
          'World Bank ',
          { fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN', food: 'TM.VAL.FOOD.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2017, 2018, 2019',
        ),
        note: 'Old: the country has not reported its trade since 2019.',
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { USD: 0.716, EUR: 0.01377, other: 0.2702 },
      2025,
    ),
    agreements: by.abroad.agreements.wtoRta.of({ rta_188: 2011, rta_389: 2003 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { rta_188: '188,', rta_389: '389,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: {
        rta_188: 'South Asian Free Trade Agreement (SAFTA): free trade in goods.',
        rta_389: 'India - Afghanistan: lower customs on some goods.',
      },
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.AFG,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of(
        { ITA: 432_200_000, NLD: 668_600_000, TUR: 101_000_000 },
        2025,
        {
          note: words('AFG does not report, so this is what ', {
            ITA: 'ITA reports.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
            TUR: 'TUR reports.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDip.of({ SAU: 79_470_000 }, 2023, {
        at: 'IMF DIP, SAU, reported, INWD_D_NETLA_FALL_ALL, counterpart AFG, 2023',
        note: 'AFG does not report, so this is what SAU reports.',
      }),
      by.links.ownsCompaniesIn.imfDipCompaniesOther.of({ other: 70_630_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart AFG, sum of 68 small pairs',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(17_778_508_880, 2024),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(95_368_282_080, 2024),
    growth: by.economy.growth.of(0.018731928, 2024),
    inflation: by.economy.inflation.of(-0.06601185641, 2024),
    householdsBuy: by.economy.householdsBuy.worldBank.of(1.116967913, 2024),
    investment: by.economy.investment.worldBank.of(0.170345351, 2024),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2362619581, 2024),
    exports: by.economy.exports.worldBank.of(0.1570275185, 2024),
    imports: by.economy.imports.worldBank.of(0.6806027324, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.40771, 2025),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0043, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.34293,
          mining: 0.019872,
          utilities: 0.026109,
          construction: 0.015045,
          info_comms: 0.034537,
          real_estate: 0.05305,
          public_admin: 0.13292,
          education: 0.012514,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D+E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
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
      table.industries.workForThemselves.AFG,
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
    debt: by.companies.debt.of(0.0202, 2020),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1484, 2017),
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
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { employees: 0.0316, employers: 0.02983, alone: 0.8697, helping: 0.06886 },
      2021,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:15715, ECO_AGGREGATE_AGR, 2021' },
    ),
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
    mortgages: estimatedBy(method.householdSplit),
    otherDebt: estimatedBy(method.householdSplit),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.0002703,
        couple: 0.01236,
        couple_children: 0.5393,
        parent_alone: 0.004629,
        wider: 0.4434,
      },
      2020,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:15715, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple: 'HHT_AGGREGATE_C,',
            couple_children: 'HHT_AGGREGATE_K,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2020',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        women: {
          alone: 0.3778,
          couple: 0.1702,
          couple_children: 0.1535,
          parent_alone: 0.417,
          wider: 0.1473,
        },
        men: {
          alone: 0.4168,
          couple: 0.6967,
          couple_children: 0.7808,
          parent_alone: 0.8652,
          wider: 0.732,
        },
      },
      2020,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:15715, ',
          {
            'women.alone': 'SEX_F, HHT_AGGREGATE_O,',
            'men.alone': 'SEX_M, HHT_AGGREGATE_O,',
            'women.couple': 'SEX_F, HHT_AGGREGATE_C,',
            'men.couple': 'SEX_M, HHT_AGGREGATE_C,',
            'women.couple_children': 'SEX_F, HHT_AGGREGATE_K,',
            'men.couple_children': 'SEX_M, HHT_AGGREGATE_K,',
            'women.parent_alone': 'SEX_F, HHT_AGGREGATE_L,',
            'men.parent_alone': 'SEX_M, HHT_AGGREGATE_L,',
            'women.wider': 'SEX_F, HHT_AGGREGATE_E,',
            'men.wider': 'SEX_M, HHT_AGGREGATE_E,',
          },
          ' 2020',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.1609, 2024),
    electricity: by.households.electricity.of(0.878, 2024),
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
    murders: by.crime.murders.of(4.032, 2021),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

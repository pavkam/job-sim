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

export const haiti = countryModel({
  name: 'Haiti',
  code: 'HTI',
  region: 'Americas',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(11_906_095, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3078705357, '15_64': 0.6442122441, '65_plus': 0.04791722022 },
      2025,
    ),
    births: by.population.births.of(0.021944, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.031, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0347, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0431, 2024),
    yearsOfLife: by.population.yearsOfLife.of(65.119, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(36.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.7, 2026, {
      note: 'At the age of 36.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.81, 2021),
    beliefs: by.population.beliefs.of({ other: 0.067, christian: 0.84, unaffiliated: 0.1 }, 2018, {
      at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/ha, People and Society: Religions',
      note: 'The Factbook lists: Catholic 55%, Protestant 29%, Vodou 2.1%, other 4.6%, none 10% (2018 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.HTI,
    netMigration: by.population.netMigration.of(-0.00299, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(5_290_238, 2025),
    employed: by.work.employed.of(4_524_357, 2025),
    unemployed: by.work.unemployed.of(0.144773, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.64198, 2025),
    forTheState: by.work.forTheState.of(0.048622, 2012, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:7725',
    }),
    selfEmployed: by.work.selfEmployed.of(0.766979, 2025),
    informal: by.work.informal.of(0.91607, 2012, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:7725',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.88261, 2012, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:7725',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.268, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00516,
        d2: 0.00936,
        d3: 0.01682,
        d4: 0.02587,
        d5: 0.03819,
        d6: 0.05605,
        d7: 0.08005,
        d8: 0.1078,
        d9: 0.1613,
        d10: 0.4994,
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
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.000742 }, 2022),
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
        '1': 20_847,
        '2': 245_124,
        '3': 250_229,
        '4': 58_862,
        '5': 1_205_718,
        '7': 473_485,
        '8': 49_108,
        '96': 2_220_983,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.HTI,
    byIsic: table.jobs.byIsic.HTI,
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
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 4 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Haiti, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 17.33',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.5677, 2012, {
      at: 'EES_XTMP_SEX_RT_A, survey BB:7725, 2012',
    }),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.01, 2022),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0214387, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 5.00% of GDP; over IMF WoRLD revenue G1 2024 (11.93% of GDP): 41.9% of the state income; times the state income of the WEO, 5.12% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.05401686, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0029809323, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.00286632, 2025),
    debt: by.state.debt.imfOutlook.of(0.12349627, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.023224, 2025, {
      note: 'Interest bill 0.3% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: by.state.invests.wbInvestmentByOwner.of(0.00996, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.00896395,
        consumption: 0.0047325,
        income: 0,
        profit: 0,
        property: 0,
        social: 0,
        trade: 0.0077422,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 5.00% of GDP; this kind is ',
          { other: '41.8%', consumption: '22.1%', trade: '36.1%', rest: '0.0%' },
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
    name: 'Haitian gourde',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Haiti, row "Stabilized arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Haiti, row "Stabilized arrangement", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Haiti, row "Stabilized arrangement", column "Other"',
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Haiti, row "Stabilized arrangement", column "Other"',
      note: note.policySteers,
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.21525, 2026, {
      note: 'From December to December: 16.0%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0428, 2025),
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(220_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty HT',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.001032,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00150128, 2024),
    travellersSpend: by.abroad.travellersSpend.of(0.000549448, 2024),
    sentHome: by.abroad.sentHome.of(0.169486, 2024),
    sentAway: by.abroad.sentAway.of(0.0317452, 2024),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1114, fuel: 0.0043, metals: 0.0613 },
      2017,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2015, 2016, 2017',
        ),
        note: 'Old: the country has not reported its trade since 2017.',
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.2942, fuel: 0.1285, metals: 0.0051 },
      2017,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2015, 2016, 2017',
        ),
        note: 'Old: the country has not reported its trade since 2017.',
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 0.1592, loans: 0.05356, reserves: 0.1056 },
      2024,
      {
        at: words(
          'IMF IIP, HTI, A_P, ',
          { all: 'IIP,', loans: 'O,', reserves: 'R,' },
          ' US dollars, 2024',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.1376, direct: 0.08186, loans: 0.05577 },
      2024,
      {
        at: words(
          'IMF IIP, HTI, L_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,' },
          ' US dollars, 2024',
        ),
      },
    ),
    earns: by.abroad.earns.of({ all: 0.00126, loans: 0.00126 }, 2024, {
      at: words(
        'IMF BOP, HTI, CD_T, ',
        { all: '_T_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2024',
      ),
    }),
    pays: by.abroad.pays.of({ all: 0.001117, loans: 0.001117 }, 2024, {
      at: words(
        'IMF BOP, HTI, DB_T, ',
        { all: '_T_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2024',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of({ other: 0.1491, EUR: 0, USD: 0.8509 }, 2025),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of({ caricom: 2002, uk_cariforum_states: 2021 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { caricom: '141,', uk_cariforum_states: '1097,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: {
        caricom: 'Caribbean Community and Common Market (CARICOM): a customs union.',
        uk_cariforum_states: 'United Kingdom - CARIFORUM States: free trade in goods.',
      },
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.HTI,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 18_960_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart HTI, sum of 67 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ DOM: 45_900_000 }, 2025, {
        at: 'IMF DIP, DOM, reported, INWD_D_NETLA_FALL_ALL, counterpart HTI, 2025',
        note: 'HTI does not report, so this is what DOM reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(32_077_278_490, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(37_310_409_450, 2025),
    growth: by.economy.growth.of(-0.02712910758, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.012, 2031, {
      note: 'Middle of the last three years of the forecast: 0.9, 1.2, 1.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.11833, 2031, {
      note: 'Middle of the last three years of the forecast: 12.4, 11.8, 11.0%',
    }),
    inflation: by.economy.inflation.of(0.2864279767, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.124631, 2031, {
      note: 'Yearly projections: 2026 21.5%, 2027 15.7%, 2028 12.7%, 2029 9.4%, 2030 8.0%, 2031 8.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.21525 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.15748 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.12722 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.094372 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.079823 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.079823 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.9517998601, 2025),
    investment: by.economy.investment.worldBank.of(0.1205957654, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.05525946242, 2025),
    exports: by.economy.exports.worldBank.of(0.0155997335, 2025),
    imports: by.economy.imports.worldBank.of(0.1432550599, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.52182, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(13.3057, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0121, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0033, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.1586,
          mining: 0.012667,
          utilities: 0.0033629,
          construction: 0.055244,
          info_comms: 0.021811,
          real_estate: 0.046582,
          admin_support: 0.020817,
          public_admin: 0.020893,
          education: 0.025114,
        },
        2024,
      ),
      estimatedBy(method.sectorAccounts),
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
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1301, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadIncome),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.172, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.3, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.7713, employees: 0.05558, employers: 0.009993, helping: 0.1631 },
      2012,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BB:7725, ECO_AGGREGATE_AGR, 2012' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.021,
        d2: 0.0344,
        d3: 0.0455,
        d4: 0.057,
        d5: 0.0694,
        d6: 0.0822,
        d7: 0.0988,
        d8: 0.1207,
        d9: 0.1589,
        d10: 0.312,
      },
      2012,
      {
        at: words('PIP pip endpoint, survey ECVMAS 2012, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2012, 14 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.411, 2012, {
      at: 'PIP pip endpoint, survey ECVMAS 2012, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2012, 14 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.021,
        d2: 0.0344,
        d3: 0.0455,
        d4: 0.057,
        d5: 0.0694,
        d6: 0.0822,
        d7: 0.0988,
        d8: 0.1207,
        d9: 0.1589,
        d10: 0.312,
      },
      2012,
      {
        at: words(
          'PIP pip endpoint, survey ECVMAS 2012, welfare_type=consumption; ',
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
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2012, 14 years old: it may no longer show how income is shared today',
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
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(1320, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2012, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.4834, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2012, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.0251,
        couple_children: 0.3068,
        couple: 0.02728,
        parent_alone: 0.05599,
        wider: 0.5848,
      },
      2012,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:14099, ',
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
          alone: 0.8644,
          couple_children: 0.8787,
          couple: 0.8825,
          parent_alone: 0.9439,
          wider: 0.7377,
        },
        women: {
          alone: 0.7361,
          couple_children: 0.5943,
          couple: 0.6851,
          parent_alone: 0.6464,
          wider: 0.5261,
        },
      },
      2012,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:14099, ',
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
    online: by.households.online.of(0.4786, 2024),
    electricity: by.households.electricity.of(0.539, 2024),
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
    murders: by.crime.murders.of(41.152, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

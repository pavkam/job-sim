import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { basketCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const morocco = countryModel({
  name: 'Morocco',
  code: 'MAR',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(38_430_770, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2519947297, '15_64': 0.6635022015, '65_plus': 0.08450306876 },
      2025,
    ),
    births: by.population.births.of(0.016402, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.047, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0131, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0162, 2024),
    yearsOfLife: by.population.yearsOfLife.of(75.493, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(41.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.9, 2026, {
      note: 'At the age of 41.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(2.91, 2021),
    beliefs: by.population.beliefs.of({ other: 0.01, jewish: 0.03, muslim: 0.99 }, 2020, {
      at: 'The World Factbook, edition of January 2026, africa/mo, People and Society: Religions',
      note: "The Factbook lists: Muslim 99% (official; virtually all Sunni, <0.1% Shia), other 1% (includes Christian, Jewish, and Baha'i); note - Jewish about 3,000-3,500 (2020 est.). We add up the groups it names into seven.",
    }),
    cameFrom: table.population.cameFrom.MAR,
    netMigration: by.population.netMigration.of(-0.00156, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(12_646_841, 2025),
    employed: by.work.employed.of(11_521_584, 2025),
    unemployed: by.work.unemployed.of(0.088975, 2025),
    outForAYear: by.work.outForAYear.of(0.688114, 2022, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:615',
      note: note.longTermUnemployedShare9,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.43994, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.109118, 2014, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey AA:1383',
    }),
    selfEmployed: by.work.selfEmployed.of(0.415401, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.429, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00699,
        d2: 0.01883,
        d3: 0.02911,
        d4: 0.03903,
        d5: 0.04954,
        d6: 0.05982,
        d7: 0.07367,
        d8: 0.1036,
        d9: 0.164,
        d10: 0.4554,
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
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.03, 2020, {
      at: 'ILR_CBCT_NOC_RT_A (FX:16063), 2020',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.002373 }, 2021),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill, method.hoursOfGroup),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 158_796,
        '2': 778_811,
        '3': 350_080,
        '4': 279_324,
        '5': 2_320_173,
        '7': 2_633_390,
        '8': 510_690,
        '96': 4_490_320,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.MAR,
    byIsic: table.jobs.byIsic.MAR,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Morocco, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 8.67',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.508, y5: 2.515, y10: 6.3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Morocco, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.2',
          y5: '5 years of tenure: 10.9',
          y10: '10 years of tenure: 27.3',
        },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.234, 2019),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.065, 2022),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.209167, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 22.13% of GDP; over IMF WoRLD revenue G1 2024 (29.12% of GDP): 76.0% of the state income; times the state income of the WEO, 27.52% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.31041069, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0342813945, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.03517095, 2025),
    debt: by.state.debt.imfOutlook.of(0.66560179, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.275575, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.03621, 2025, {
      note: "Interest bill 2.4% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.62% in 2025)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(8.2, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.2756, banks: 0.3438, central_bank: 0.001172, funds: 0.3795, others: 0 },
      2025,
      {
        note: {
          abroad: 'The record public_debt_held_abroad, 2026.',
          funds: '',
          others:
            'The other holders together report 106% of the debt, so nothing is left here and the holders at home were scaled down.',
          rest: 'Scaled down, as all holders together report 106% of the debt.',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.27953, own: 0.72047 },
      2026,
      {
        at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.CG.CD and DP.DOD.DECF.CR.CG.CD, 2026Q2',
        note: words(
          '',
          { other: 'All foreign money together: the source does not split it. Debt', own: 'Debt' },
          ' of the central government only.',
        ),
      },
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00058481,
        consumption: 0.104147,
        income: 0.038024,
        profit: 0.0479716,
        property: 0.0078963,
        social: 0,
        trade: 0.0105436,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 22.13% of GDP; this kind is ',
          {
            other: '0.3%',
            consumption: '49.8%',
            income: '18.2%',
            profit: '22.9%',
            property: '3.8%',
            social: '0.0%',
            trade: '5.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: basketCurrency({
    name: 'Moroccan dirham',
    bank: {
      rate: by.currency.rate.policyRates.of(0.0225, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-08, MA Morocco',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Morocco, row "Pegged exchange rate within horizontal bands", column "Exchange rate anchor, composite"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ band: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Morocco, row "Pegged exchange rate within horizontal bands", column "Exchange rate anchor, composite"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.00902, 2026, {
      note: 'From December to December: 2.1%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0268, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    capital: by.banks.capital.of(0.0843, 2024),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.08187764331, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(11_760_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty MA',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.04556, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.3793, 2022),
    fuel: by.abroad.fuel.of(-0.0474, 2025, {
      note: 'Exports of fuel 0.2% of GDP, imports 4.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0233, 2025, {
      note: 'Exports of ores and metals 1.0% of GDP, imports 3.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0194, 2025, {
      note: 'Exports of food 3.3% of GDP, imports 5.2%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0812085, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0194059, 2025),
    sentHome: by.abroad.sentHome.of(0.0742316, 2025),
    sentAway: by.abroad.sentAway.of(0.00119662, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.1243, EUR: 0.578, own: 0.03274, USD: 0.2649 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.01189, EUR: 0.5289, own: 0.01835, USD: 0.4409 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0962, fuel: 0.006, metals: 0.0251 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1121, fuel: 0.1218, metals: 0.0537 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.4127,
        bonds: 0.008852,
        derivatives: 0.0002386,
        direct: 0.06677,
        loans: 0.06637,
        reserves: 0.2637,
        shares: 0.006684,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.8841,
        bonds: 0.08793,
        derivatives: 0.000127,
        direct: 0.4507,
        loans: 0.3155,
        shares: 0.0299,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.00803,
        bonds: 0.00006489,
        direct: 0.004169,
        loans: 0.000005781,
        reserves: 0.003783,
        shares: 0.000007221,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.02296, bonds: 0.003635, direct: 0.01301, loans: 0.006315, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.165, EUR: 0.3664, USD: 0.4686 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 1% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          afcfta: 2019,
          agadir_agreement: 2007,
          efta_morocco: 1999,
          gstp: 1989,
          morocco_emirates: 2003,
          pafta: 1998,
          turkey_morocco: 2006,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              afcfta: '1086,',
              agadir_agreement: '583,',
              efta_morocco: '96,',
              gstp: '146,',
              morocco_emirates: '665,',
              pafta: '16,',
              turkey_morocco: '29,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
            agadir_agreement: 'Agadir Agreement: free trade in goods.',
            efta_morocco: 'EFTA - Morocco: free trade in goods.',
            gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
            morocco_emirates: 'Morocco - United Arab Emirates: free trade in goods.',
            pafta: 'Pan-Arab Free Trade Area (PAFTA): free trade in goods.',
            turkey_morocco: 'Türkiye - Morocco: free trade in goods.',
          },
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_morocco: 2000 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_morocco: 2021 }, 2026),
      by.abroad.agreements.usaCustomsAgreements.of({ usa_morocco: 2006 }, 2026, {
        at: 'www.cbp.gov/trade/free-trade-agreements/morocco, "went into effect on January 1, 2006"',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.MAR,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 4_063_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Morocco, 2025-12: 4063 million dollars',
    }),
    ownsCompaniesIn: table.links.ownsCompaniesIn.MAR,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(183_972_813_700, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(437_752_924_400, 2025),
    growth: by.economy.growth.of(0.04858819908, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.04141, 2031, {
      note: 'Middle of the last three years of the forecast: 4.4, 4.1, 4.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0201, 2031),
    inflation: by.economy.inflation.of(0.007019021548, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0166121, 2031, {
      note: 'Yearly projections: 2026 0.9%, 2027 1.4%, 2028 1.7%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.0090174 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.013563 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.016795 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.020001 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.020102 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.020245 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5701915067, 2025),
    investment: by.economy.investment.worldBank.of(0.2801788861, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1828786287, 2025),
    exports: by.economy.exports.worldBank.of(0.4194195911, 2025),
    imports: by.economy.imports.worldBank.of(0.5082830437, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.40955, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.1011, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0513, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0039, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.007, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.MAR, estimatedBy(method.tivaSplit)),
    paysEmployees: withRest(table.industries.paysEmployees.MAR, estimatedBy(method.kindPayGroup)),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.MAR,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.3583, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0217, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0128 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5904 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0041, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.619704, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(24.53, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 58 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0747, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.35, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.422, employees: 0.3125, employers: 0.03703, helping: 0.2285 },
      2014,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, AA:1383, ECO_AGGREGATE_AGR, 2014',
        note: note.farmWorkersByStatus,
      },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.027,
        d2: 0.04,
        d3: 0.0494,
        d4: 0.0581,
        d5: 0.0678,
        d6: 0.0791,
        d7: 0.0938,
        d8: 0.1148,
        d9: 0.1511,
        d10: 0.3188,
      },
      2013,
      {
        at: words('PIP pip endpoint, survey ENCDM 2013.5, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2013, 13 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.3955, 2013, {
      at: 'PIP pip endpoint, survey ENCDM 2013.5, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2013, 13 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.027,
        d2: 0.04,
        d3: 0.0494,
        d4: 0.0581,
        d5: 0.0678,
        d6: 0.0791,
        d7: 0.0938,
        d8: 0.1148,
        d9: 0.1511,
        d10: 0.3188,
      },
      2013,
      {
        at: words(
          'PIP pip endpoint, survey ENCDM 2013.5, welfare_type=consumption; ',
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
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2013, 13 years old: it may no longer show how income is shared today',
      },
    ),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsFindex),
    mortgages: estimatedBy(method.householdSplit),
    otherDebt: estimatedBy(method.householdSplit),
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
    povertyLine: by.households.povertyLine.of(1122, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 6.101 international dollars of 2021 a day',
      note: '6.10 a day in international dollars of 2021. The newest survey is of 2013, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2165, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2013, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02449,
        couple_children: 0.5045,
        couple: 0.04073,
        parent_alone: 0.02534,
        wider: 0.4049,
      },
      2014,
      {
        at: words(
          'GED_TWAP_HHT_NB, AA:1383, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2014',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8661,
          couple_children: 0.9328,
          couple: 0.9269,
          parent_alone: 0.8483,
          wider: 0.8309,
        },
        women: {
          alone: 0.6145,
          couple_children: 0.1295,
          couple: 0.2423,
          parent_alone: 0.3593,
          wider: 0.1756,
        },
      },
      2014,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, AA:1383, ',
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
          ' 2014',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.9118, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1863 }, 2004),
    taxOfGdp: by.homes.taxOfGdp.of(0.004979, 2025),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.705, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

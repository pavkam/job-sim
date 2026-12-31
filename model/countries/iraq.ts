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
import { dollar } from '../money/dollar';

export const iraq = countryModel({
  name: 'Iraq',
  code: 'IRQ',
  region: 'Arab States',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(47_020_774, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3602699841, '15_64': 0.6052381443, '65_plus': 0.03449187161 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(72.424, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(34.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(40.5, 2026, {
      note: 'At the age of 34.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(2.97, 2021),
    beliefs: by.population.beliefs.of({ other: 0.025, christian: 0.01, muslim: 0.965 }, 2015, {
      at: 'The World Factbook, edition of January 2026, middle-east/iz, People and Society: Religions',
      note: 'The Factbook lists: Muslim (official) 95-98% (Shia 61-64%, Sunni 29-34%), Christian 1% (includes Catholic, Orthodox, Protestant, Assyrian Church of the East), other 1-4% (2015 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.IRQ,
    netMigration: by.population.netMigration.of(-0.00021, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(12_525_773, 2025),
    employed: by.work.employed.of(10_576_873, 2025),
    unemployed: by.work.unemployed.of(0.155591, 2025),
    outForAYear: by.work.outForAYear.of(0.313686, 2021, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:16073',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.41641, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.374334, 2021, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:16073',
    }),
    selfEmployed: by.work.selfEmployed.of(0.318403, 2025),
    informal: by.work.informal.of(0.67639, 2021, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:16073',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.64855, 2021, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:16073',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.27, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01145,
        d2: 0.02519,
        d3: 0.03961,
        d4: 0.05531,
        d5: 0.07009,
        d6: 0.08674,
        d7: 0.1046,
        d8: 0.1255,
        d9: 0.1692,
        d10: 0.3123,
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
    bornAbroad: by.work.bornAbroad.of(0.0047, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey BA:16073, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0033, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey BA:16073, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.004258 }, 2022),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.IRQ, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 93_937,
        '2': 1_914_916,
        '3': 657_592,
        '4': 205_811,
        '5': 2_673_353,
        '7': 2_301_085,
        '8': 1_190_361,
        '96': 1_539_817,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.1189,
        '1': 0.4494,
        '2': 0.2097,
        '3': 0.43,
        '4': 0.2886,
        '5': 0.4881,
        '6': 0.9486,
        '7': 0.9691,
        '8': 0.783,
        '9': 0.818,
      },
      2021,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, IRQ, BA:16073, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.IRQ,
    byIsic: table.jobs.byIsic.IRQ,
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
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Iraq, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.462, y5: 2.308, y10: 4.615 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Iraq, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 2', y5: '5 years of tenure: 10', y10: '10 years of tenure: 20' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.484, 2021, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:16073, 2021: 2740.152 with an end date, 2921.517 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.489, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.319, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0155314, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 1.66% of GDP; over IMF WoRLD revenue G1 2024 (38.74% of GDP): 4.3% of the state income; times the state income of the WEO, 36.32% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.42558703, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0254604125, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.06233964, 2025),
    debt: by.state.debt.imfOutlook.of(0.52786291, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.009809, 2025, {
      note: "Interest bill 0.5% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (0.01% in 2019)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, IRQ: "Iraq does not currently have a sovereign wealth fund."',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: estimatedBy(method.fillMedian),
    fundTakesIn: measured(
      share({ none: 1 }),
      from.irqNoFund.at(
        'Text: "Baghdad has no such cushion"',
        2026,
        'The state spends what oil brings in.',
      ),
      method.fundRule,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.000614958,
        consumption: 0.000221437,
        income: 0.00182953,
        profit: 0.00691538,
        property: 0.000802892,
        social: 0,
        trade: 0.00514724,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 1.66% of GDP; this kind is ',
          {
            other: '4.0%',
            consumption: '1.4%',
            income: '11.8%',
            profit: '44.5%',
            property: '5.2%',
            social: '0.0%',
            trade: '33.1%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Iraqi dinar',
    to: dollar,
    bank: { rate: by.currency.rate.policyRatesPolicyRateAnchor.of(0.03875, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Iraq, row "Conventional peg", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Iraq, row "Conventional peg", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.035, 2026, {
      note: note.inflationThisYear5,
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.1386, 2024),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.1653981343, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(3_798_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty IQ',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.006734,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.3737, 2024, {
      note: 'Exports of fuel 39.2% of GDP, imports 1.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0121, 2024, {
      note: 'Exports of ores and metals 0.0% of GDP, imports 1.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0467, 2024, {
      note: 'Exports of food 0.2% of GDP, imports 4.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0326701, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0382157, 2025),
    sentHome: by.abroad.sentHome.of(0.00330243, 2025),
    sentAway: by.abroad.sentAway.of(0.00260181, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0034, fuel: 0.9135, metals: 0.0002 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1271, fuel: 0.1268, metals: 0.0129 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.4295 }, 2025),
    earns: by.abroad.earns.of(
      {
        all: 0.01305,
        bonds: 0.000006814,
        direct: 0.0004565,
        loans: 0.000756,
        reserves: 0.01183,
        shares: 0,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.0136, bonds: 0, direct: 0.01193, loans: 0.00167, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.4303, EUR: 0.08567, USD: 0.4841 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 43% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    agreements: by.abroad.agreements.wtoRta.of({ gstp: 1989, pafta: 1998 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { gstp: '146,', pafta: '16,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: {
        gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
        pafta: 'Pan-Arab Free Trade Area (PAFTA): free trade in goods.',
      },
    }),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 484_200_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart IRQ, sum of 80 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ NLD: -394800000 }, 2025, {
        at: 'IMF DIP, NLD, reported, INWD_D_NETLA_FALL_ALL, counterpart IRQ, 2025',
        note: 'IRQ does not report, so this is what NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(229_225_210_900, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(604_529_297_600, 2025),
    growth: by.economy.growth.of(-0.02155742191, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03402, 2031, {
      note: 'Middle of the last three years of the forecast: 3.4, 3.4, 3.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.00804, 2031, {
      note: 'Middle of the last three years of the forecast: -0.0, 0.8, 1.1%',
    }),
    inflation: by.economy.inflation.of(0.003034547152, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0329503, 2031, {
      note: 'Yearly projections: 2026 3.5%, 2027 3.0%, 2028 2.7%, 2029 3.2%, 2030 3.6%, 2031 3.8%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.035 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.03 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.026744 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.032 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.036 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.038 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5489709201, 2025),
    investment: by.economy.investment.worldBank.of(0.1533162077, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2485450228, 2025),
    exports: by.economy.exports.worldBank.of(0.4238589891, 2025),
    imports: by.economy.imports.worldBank.of(0.4330057252, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.41377, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.7947, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0463, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.4345, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareImf),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.033699, construction: 0.070356 }, 2024),
      estimatedBy(method.sectorUn, method.foodFactories),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.IRQ,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1229, 2015),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0163, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0096 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5862 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0002, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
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
      { alone: 0.4241, employees: 0.1632, employers: 0.06375, helping: 0.349 },
      2021,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:16073, ECO_AGGREGATE_AGR, 2021' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.096, 2012),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0368,
        d2: 0.0518,
        d3: 0.0613,
        d4: 0.07,
        d5: 0.0791,
        d6: 0.0896,
        d7: 0.1028,
        d8: 0.1199,
        d9: 0.1465,
        d10: 0.2421,
      },
      2023,
      {
        at: words('PIP pip endpoint, survey IHSES 2023, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.2977, 2023, {
      at: 'PIP pip endpoint, survey IHSES 2023, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0368,
        d2: 0.0518,
        d3: 0.0613,
        d4: 0.07,
        d5: 0.0791,
        d6: 0.0896,
        d7: 0.1028,
        d8: 0.1199,
        d9: 0.1465,
        d10: 0.2421,
      },
      2023,
      {
        at: words(
          'PIP pip endpoint, survey IHSES 2023, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(1191, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 6.533 international dollars of 2021 a day',
      note: '6.53 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1554, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.001832,
        couple_children: 0.5851,
        couple: 0.03011,
        parent_alone: 0.01612,
        wider: 0.3669,
      },
      2021,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:16073, ',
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
          alone: 0.6309,
          couple_children: 0.885,
          couple: 0.7855,
          parent_alone: 0.6762,
          wider: 0.7828,
        },
        women: {
          alone: 0.04231,
          couple_children: 0.09941,
          couple: 0.1543,
          parent_alone: 0.1705,
          wider: 0.1128,
        },
      },
      2021,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:16073, ',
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
    online: by.households.online.of(0.8147, 2024),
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
    murders: by.crime.murders.of(9.464, 2013),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

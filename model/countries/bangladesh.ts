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

export const bangladesh = countryModel({
  name: 'Bangladesh',
  code: 'BGD',
  region: 'Asia and the Pacific',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(175_686_899, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2764574316, '15_64': 0.6568583334, '65_plus': 0.06668423504 },
      2025,
    ),
    births: by.population.births.of(0.019988, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.049, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0227, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0261, 2024),
    yearsOfLife: by.population.yearsOfLife.of(74.93, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(37.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(40.5, 2026, {
      note: 'At the age of 37.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(2.81, 2021),
    beliefs: by.population.beliefs.of({ other: 0.01, hindu: 0.08, muslim: 0.91 }, 2022, {
      at: 'The World Factbook, edition of January 2026, south-asia/bg, People and Society: Religions',
      note: 'The Factbook lists: Muslim 91%, Hindu 8%, other 1% (2022 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.BGD,
    netMigration: by.population.netMigration.of(-0.00511, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(74_391_312, 2025),
    employed: by.work.employed.of(71_570_126, 2025),
    unemployed: by.work.unemployed.of(0.037924, 2025),
    outForAYear: by.work.outForAYear.of(0.167204, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:673',
      note: note.longTermUnemployedShare7,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.58522, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.040054, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:673',
    }),
    selfEmployed: by.work.selfEmployed.of(0.620112, 2025),
    informal: by.work.informal.of(0.84037, 2024, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:673',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.73672, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:673',
    }),
    averagePay: by.work.averagePay.of(1610.664, 2024, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:673 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.384, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.9023, 2024, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:673',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.02509,
        d2: 0.03985,
        d3: 0.05221,
        d4: 0.06389,
        d5: 0.07799,
        d6: 0.09201,
        d7: 0.1082,
        d8: 0.1278,
        d9: 0.1592,
        d10: 0.2538,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0009, 2017, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2017, survey BA:673, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.016, 2020, {
      at: 'ILR_CBCT_NOC_RT_A (XX:16045), 2020',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.1542, middle: 0.07678, small: 0.769 },
      2017,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:673, making, building, mines and power, and market services, 2017',
        note: 'Everyone at work, by the size of the place where they work, so a branch of a large company can count as small. Without farms and the state. 10% did not know the size and are left out',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.00173 }, 2023),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.BGD, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 946_108,
        '2': 3_262_644,
        '3': 1_887_722,
        '4': 710_251,
        '5': 10_535_461,
        '7': 10_564_617,
        '8': 6_297_849,
        '96': 37_365_473,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.1086,
        '1': 0.7043,
        '2': 0.6356,
        '3': 0.7802,
        '4': 0.5668,
        '5': 0.8666,
        '6': 0.9469,
        '7': 0.9668,
        '8': 0.973,
        '9': 0.9774,
      },
      2024,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, BGD, BA:673, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.BGD,
    byIsic: table.jobs.byIsic.BGD,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Bangladesh Dhaka, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.33 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1.154, y5: 5.769, y10: 11.538 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Bangladesh Dhaka, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 5', y5: '5 years of tenure: 25', y10: '10 years of tenure: 50' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.1544, 2024, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:673, 2024: 1374.159 with an end date, 7523.77 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.569, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.435, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.0647476, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 6.72% of GDP; over IMF WoRLD revenue G1 2024 (8.28% of GDP): 81.3% of the state income; times the state income of the WEO, 7.97% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.11107164, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0031430635, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.03139387, 2025),
    debt: by.state.debt.imfOutlook.of(0.42032811, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.673951, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.056168, 2021, {
      note: "Interest paid by the central government, 2.0% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (5.38% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.06513, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.67395, own: 0.32605 },
      2026,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.000705131,
        consumption: 0.0352271,
        income: 0.00531895,
        profit: 0.0168489,
        property: 0,
        social: 0,
        trade: 0.00664751,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 6.72% of GDP; this kind is ',
          {
            other: '1.1%',
            consumption: '54.4%',
            income: '8.2%',
            profit: '26.0%',
            trade: '10.3%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Bangladeshi taka',
    bank: {
      rate: measured(
        share(0.095),
        from.cbRateBgd.at(
          '"Policy Rate (Repo Rate) 9.50%"',
          2026,
          'The repo rate. The IMF files the Bank Rate instead, 4% for years, which steers nothing',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Bangladesh, row "Stabilized arrangement", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Bangladesh, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Bangladesh, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Bangladesh, row "Stabilized arrangement", column "Monetary aggregate target"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.0868, 2026, {
      note: 'From December to December: 9.2%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0935, 2025),
    capital: by.banks.capital.of(0.0229, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1164, 2020),
    badLoans: by.banks.badLoans.of(0.1896078211, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(19_630_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BD',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.03081, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.168, 2022),
    fuel: by.abroad.fuel.of(-0.0177, 2018, {
      note: 'Exports of fuel 0.1% of GDP, imports 1.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0068, 2018, {
      note: 'Exports of ores and metals 0.0% of GDP, imports 0.7%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0203, 2018, {
      note: 'Exports of food 0.4% of GDP, imports 2.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00108737, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00443697, 2025),
    sentHome: by.abroad.sentHome.of(0.0742442, 2025),
    sentAway: by.abroad.sentAway.of(0.000361472, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.02443, EUR: 0.006043, USD: 0.9695 },
      2023,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.1303, EUR: 0.03874, USD: 0.831 },
      2023,
      { note: note.importsBilledIn6 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0289, fuel: 0.0078, metals: 0.0023 },
      2018,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2016, 2017, 2018',
        ),
        note: 'Old: the country has not reported its trade since 2018.',
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1459, fuel: 0.0961, metals: 0.0327 },
      2018,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2016, 2017, 2018',
        ),
        note: note.worldPriceShareImports2,
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.08212,
        bonds: 0,
        derivatives: 0,
        direct: 0.001662,
        loans: 0.01783,
        reserves: 0.06243,
        shares: 0.0002032,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.289, bonds: 0.001404, direct: 0.04385, loans: 0.2418, shares: 0.001997 },
      2025,
      {
        at: words(
          'IMF IIP, BGD, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.003231,
        bonds: 0,
        direct: 0.004104,
        loans: 0.0002036,
        reserves: -0.001078,
        shares: 8.839e-7,
      },
      2025,
      {
        note: {
          reserves: 'Below zero, as losses or loans the other way round are taken off.',
          rest: '',
        },
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.01501, bonds: 0.0004738, direct: 0.009358, loans: 0.005022, shares: 0.0001551 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.25, EUR: 0.02566, USD: 0.7243 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 16% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of(
      { apta: 1976, gstp: 1989, ptn: 1973, safta: 2006, sapta: 1995 },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { apta: '140,', gstp: '146,', ptn: '147,', safta: '188,', sapta: '124,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          apta: 'Asia Pacific Trade Agreement (APTA): lower customs on some goods.',
          gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
          ptn: 'Protocol on Trade Negotiations (PTN): lower customs on some goods.',
          safta: 'South Asian Free Trade Agreement (SAFTA): free trade in goods.',
          sapta: 'South Asian Preferential Trade Arrangement (SAPTA): lower customs on some goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.BGD,
    holdsSharesOf: by.links.holdsSharesOf.imfHoldings.of({ other: 93_070_000 }, 2025, {
      at: 'Sum of 3 smaller pairs of the same source',
      note: 'All partners each below 0.1% of the GDP of BGD, 3 of them, added up.',
    }),
    ownsCompaniesIn: by.links.ownsCompaniesIn.imfDip.of({ other: 315_500_000 }, 2025, {
      note: 'All pairs come to 0.3 billion dollars, and the total of direct investment abroad in the record by kind to 0.8 billion dollars (2025), a difference of -0.4 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(456_319_229_300, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_783_873_538_000, 2025),
    growth: by.economy.growth.of(0.03489906718, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02949, 2031, {
      note: 'Middle of the last three years of the forecast: 2.8, 2.9, 3.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.06934, 2031, {
      note: 'Middle of the last three years of the forecast: 8.0, 6.9, 6.9%',
    }),
    inflation: by.economy.inflation.of(0.08768762812, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0826395, 2031, {
      note: 'Yearly projections: 2026 8.7%, 2027 10.9%, 2028 10.1%, 2029 7.6%, 2030 6.8%, 2031 5.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.086804 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.10912 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.10117 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.07642 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.068283 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.055 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7222016434, 2025),
    investment: by.economy.investment.worldBank.of(0.2854110038, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.05801658077, 2025),
    exports: by.economy.exports.worldBank.of(0.1111610857, 2025),
    imports: by.economy.imports.worldBank.of(0.1683447547, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.49029, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.0153, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0397, 2023),
    wearsOutWithoutHomes: estimatedBy(method.fillMedian),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0061, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.942, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.BGD, estimatedBy(method.tivaSplit)),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: table.industries.workForThemselves.BGD,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.BGD,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.2892, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0862, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0085, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0043 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5097 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0006, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.0574541, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(23.6, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 240 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.113, 2026),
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
      { alone: 0.7232, employees: 0.1409, employers: 0.02634, helping: 0.1096 },
      2024,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:673, ECO_AGGREGATE_AGR, 2024' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.455, 2010),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0373,
        d2: 0.0507,
        d3: 0.0598,
        d4: 0.0682,
        d5: 0.0773,
        d6: 0.0879,
        d7: 0.1005,
        d8: 0.1178,
        d9: 0.146,
        d10: 0.2547,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey HIES 2022, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3093, 2022, {
      at: 'PIP pip endpoint, survey HIES 2022, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0373,
        d2: 0.0507,
        d3: 0.0598,
        d4: 0.0682,
        d5: 0.0773,
        d6: 0.0879,
        d7: 0.1005,
        d8: 0.1178,
        d9: 0.146,
        d10: 0.2547,
      },
      2022,
      {
        at: words(
          'PIP pip endpoint, survey HIES 2022, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(562.2, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.6 international dollars of 2021 a day',
      note: '4.60 a day in international dollars of 2021. The newest survey is of 2022, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2197, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.008554,
        couple_children: 0.6075,
        couple: 0.04902,
        parent_alone: 0.04307,
        wider: 0.2919,
      },
      2017,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:673, ',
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
          alone: 0.8794,
          couple_children: 0.9714,
          couple: 0.9595,
          parent_alone: 0.7728,
          wider: 0.9269,
        },
        women: {
          alone: 0.5989,
          couple_children: 0.4206,
          couple: 0.4217,
          parent_alone: 0.4963,
          wider: 0.4056,
        },
      },
      2017,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:673, ',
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
    online: by.households.online.of(0.5342, 2024),
    electricity: by.households.electricity.of(0.995, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1729 }, 2022),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(2.342, 2018),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

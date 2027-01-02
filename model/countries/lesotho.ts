import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { rand } from '../money/rand';

export const lesotho = countryModel({
  name: 'Lesotho',
  code: 'LSO',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(2_363_325, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3410206681, '15_64': 0.6201746734, '65_plus': 0.03880465844 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(57.798, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(34.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31.8, 2026, {
      note: 'At the age of 34.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(28.66, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.014, christian: 0.962, unaffiliated: 0.023 },
      2014,
      {
        at: 'The World Factbook, edition of January 2026, africa/lt, People and Society: Religions',
        note: 'The Factbook lists: Protestant 47.8% (Pentecostal 23.1%, Lesotho Evangelical 17.3%, Anglican 7.4%), Roman Catholic 39.3%, other Christian 9.1%, non-Christian 1.4%, none 2.3% (2014 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.LSO,
    netMigration: by.population.netMigration.of(-0.0026, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(1_031_890, 2025),
    employed: by.work.employed.of(838_805, 2025),
    unemployed: by.work.unemployed.of(0.187118, 2025),
    outForAYear: by.work.outForAYear.of(0.570716, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:13',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.66258, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.089529, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:13',
    }),
    selfEmployed: by.work.selfEmployed.of(0.49791, 2025),
    informal: by.work.informal.of(0.89134, 2024, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:13',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.80845, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:13',
    }),
    averagePay: by.work.averagePay.of(1633.008, 2024, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:13 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.355, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.5613, 2024, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:13',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.0013,
        d2: 0.00279,
        d3: 0.00616,
        d4: 0.01832,
        d5: 0.03489,
        d6: 0.05688,
        d7: 0.08187,
        d8: 0.1032,
        d9: 0.182,
        d10: 0.5125,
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
    workplaces: withRest(
      by.work.workplaces.iloWorkplaceSize.of({ large: 0.09482 }, 2024, {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:13, making, building, mines and power, and market services, 2024',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 145,565 in places with 1–4 people, 39,682 with 5–49 and 19,404 with 50 or more. Only the large share is observed. All four activities lack the 5–9 count. The earlier 71.13% used only 1–4 for the smallest band. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 71.13% and 90.52%, and 10–49 between 0% and 19.39%. We exclude 66,997 with unknown size. The shares cover 204,651 with a known size. ILO flags 10–19, 20–49 in mining and utilities as unreliable (U).',
      }),
      estimatedBy(method.workplaceSizeSplit),
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.015858 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2016 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 10,388 primary teachers in 2024 and 2,914 pre-primary teachers in 2016, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.LSO, estimatedBy(method.hoursFill, method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 13_141,
        '2': 29_750,
        '3': 30_168,
        '4': 7499,
        '5': 95_678,
        '7': 73_856,
        '8': 62_065,
        '96': 526_648,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.4871,
        '2': 0.2937,
        '3': 0.4728,
        '4': 0.5916,
        '5': 0.8001,
        '7': 0.9158,
        '8': 0.6695,
        '9': 0.968,
      },
      2024,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, LSO, BA:13, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.LSO,
    byIsic: table.jobs.byIsic.LSO,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, { note: note.benefitCoverage3 }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0.462, y5: 2.308, y10: 4.615 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Lesotho, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 2', y5: '5 years of tenure: 10', y10: '10 years of tenure: 20' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.1711, 2024, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:13, 2024: 68.355 with an end date, 331.069 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.19876, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 22.71% of GDP; over IMF WoRLD revenue G1 2024 (62.52% of GDP): 36.3% of the state income; times the state income of the WEO, 54.72% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.49826674, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0584427834, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(0.04891072, 2025),
    debt: by.state.debt.imfOutlook.of(0.49351072, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.034091, 2024, {
      note: "Interest paid by the central government, 1.8% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (3.12% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, LSO: "Lesotho does not have a sovereign wealth fund or asset management bureau."',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.000758948,
        consumption: 0.0984132,
        income: 0.0801083,
        profit: 0.0194794,
        property: 0,
        social: 0,
        trade: 0,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 22.71% of GDP; this kind is ',
          { other: '0.4%', consumption: '49.5%', income: '40.3%', profit: '9.8%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 39.8 million LSL in 2024 for the whole state, published by the OECD under heading 1300. That is 0.38% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Lesotho loti',
    to: rand,
    bank: {
      rate: by.currency.rate.policyRatesPolicyRateAnchor.of(0.0725, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, ZA South Africa',
        note: 'The money is held to the South African rand and we found no published rate of its own bank, so we took the rate of the anchor.',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Lesotho, row "Conventional peg", column "Exchange rate anchor, other"',
      2026,
      note.monetaryRegime,
    ),
    price: from.imfErAnchor.at(
      'IMF ER, XDC_USD, PA_RT, monthly, LSO over ZAF, 2024-M01 to 2026-M10',
      2026,
      note.anchorCurrency,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Lesotho, row "Conventional peg", column "Exchange rate anchor, other"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.0462, 2026, {
      note: 'From December to December: 5.5%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0246, 2024),
    capital: by.banks.capital.of(0.1116, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.2295, 2020),
    badLoans: by.banks.badLoans.of(0.04268428854, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(214_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty LS',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.0001313,
      2024,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.1187, 2024, {
      note: 'Exports of fuel 0.0% of GDP, imports 11.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0023, 2024, {
      note: 'Exports of ores and metals 0.6% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0813, 2024, {
      note: 'Exports of food 9.7% of GDP, imports 17.8%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00559689, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.14195, 2025),
    sentHome: by.abroad.sentHome.of(0.212391, 2025),
    sentAway: by.abroad.sentAway.of(0.00123768, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1599, fuel: 0.0002, metals: 0.0059 },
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
      { food: 0.1965, fuel: 0.1384, metals: 0.0038 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 0.8863, bonds: 0.2274, direct: 0.018, loans: 0.2122, reserves: 0.4287 },
      2025,
      {
        at: words(
          'IMF IIP, LSO, A_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', reserves: 'R,' },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.8491, direct: 0.3885, loans: 0.4565, shares: 0.004166 },
      2025,
      {
        at: words(
          'IMF IIP, LSO, L_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of({ all: 0.04823, bonds: 0.01421, loans: 0.03402 }, 2025, {
      at: words(
        'IMF BOP, LSO, CD_T, ',
        { all: '_T_F_D4P,', bonds: 'P_F3_D41,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    pays: by.abroad.pays.of({ all: 0.03754, bonds: 0, direct: 0.03264, loans: 0.004904 }, 2025, {
      at: words(
        'IMF BOP, LSO, DB_T, ',
        { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.3577, EUR: 0.07152, USD: 0.5708 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_sadc: 2016 }, 2026, {
        note: note.inTradeAgreement40,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_sacu_and_mozambique: 2021 }, 2026, {
        note: note.inTradeAgreement56,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.LSO,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 3_513_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart LSO, sum of 69 small pairs',
        note: 'All pairs come to 0.1 billion dollars, and the total of direct investment abroad in the record by kind to 0 billion dollars (2025), a difference of 0 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { MUS: 46_000_000, NLD: 4_700_000, USA: -58000000, ZAF: 61_780_000 },
        2025,
        {
          note: words('LSO does not report, so this is what ', {
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
            USA: 'USA reports. Below zero: the companies there lent more to their owners than the stake is worth.',
            ZAF: 'ZAF reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(2_518_975_653, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(7_664_191_838, 2025),
    growth: by.economy.growth.of(0.03873866628, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.01496, 2031, {
      note: 'Middle of the last three years of the forecast: 1.5, 1.5, 1.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03893, 2031, {
      note: 'Middle of the last three years of the forecast: 3.9, 3.9, 3.8%',
    }),
    inflation: by.economy.inflation.of(0.04270111407, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0407913, 2031, {
      note: 'Yearly projections: 2026 4.6%, 2027 3.9%, 2028 4.0%, 2029 4.0%, 2030 4.0%, 2031 4.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.046203 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.038562 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.04 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.04 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.04 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.04 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.9885861497, 2025),
    investment: by.economy.investment.worldBank.of(0.3155921529, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.3722038948, 2025),
    exports: by.economy.exports.worldBank.of(0.506052086, 2025),
    imports: by.economy.imports.worldBank.of(1.067150363, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.54583, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.9424, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0435, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0432, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.066242,
          mining: 0.06015,
          utilities: 0.076611,
          construction: 0.023567,
          info_comms: 0.020525,
          real_estate: 0.030343,
          admin_support: 0.014122,
          public_admin: 0.17602,
          education: 0.0061313,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 300, ISIC rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D+E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              admin_support: 'N',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g, 2024',
          ),
        },
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(
      joined(
        by.industries.paysEmployees.of(
          {
            agri: 0.057,
            construction: 1.251,
            admin_support: 0.2851,
            public_admin: 1.013,
            education: 0.1457,
            arts_sport: 0.4686,
          },
          2024,
          {
            at: words(
              'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
              {
                agri: 'A,',
                construction: 'F,',
                admin_support: 'N,',
                public_admin: 'O,',
                education: 'P,',
                arts_sport: 'R,',
              },
              ' 2024',
            ),
          },
        ),
        by.industries.paysEmployees.of(
          { mining: 0.3849, info_comms: 0.3717, real_estate: 0.03168 },
          2023,
          {
            at: words(
              'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
              { mining: 'B,', info_comms: 'J,', real_estate: 'L,' },
              ' 2023',
            ),
          },
        ),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.LSO,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.0627, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1121, 2024),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0959, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0435 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4542 of GDP)',
    }),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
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
    workers: by.farms.workers.of(
      { alone: 0.7659, employees: 0.2209, employers: 0.004942, helping: 0.008312 },
      2024,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:13, ECO_AGGREGATE_AGR, 2024' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0172,
        d2: 0.0292,
        d3: 0.039,
        d4: 0.0495,
        d5: 0.0627,
        d6: 0.0791,
        d7: 0.0999,
        d8: 0.1259,
        d9: 0.1686,
        d10: 0.3289,
      },
      2017,
      {
        at: words('PIP pip endpoint, survey CMSHBS 2017.14, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.4488, 2017, {
      at: 'PIP pip endpoint, survey CMSHBS 2017.14, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0172,
        d2: 0.0292,
        d3: 0.039,
        d4: 0.0495,
        d5: 0.0627,
        d6: 0.0791,
        d7: 0.0999,
        d8: 0.1259,
        d9: 0.1686,
        d10: 0.3289,
      },
      2017,
      {
        at: words(
          'PIP pip endpoint, survey CMSHBS 2017.14, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(448.6, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2017, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.4483, 2025, {
      note: note.belowPovertyLine2,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.518, 2024),
    electricity: by.households.electricity.of(0.606, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1868 }, 2016),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(38.24, 2008),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

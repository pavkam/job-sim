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

export const fiji = countryModel({
  name: 'Fiji',
  code: 'FJI',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(933_154, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2682851554, '15_64': 0.6653662389, '65_plus': 0.06634860572 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(67.463, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(39.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(30.8, 2026, {
      note: 'At the age of 39.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.27, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.006, christian: 0.645, hindu: 0.279, muslim: 0.063, unaffiliated: 0.008 },
      2007,
      {
        at: 'The World Factbook, edition of January 2026, australia-oceania/fj, People and Society: Religions',
        note: 'The Factbook lists: Protestant 45% (Methodist 34.6%, Assembly of God 5.7%, Seventh Day Adventist 3.9%, and Anglican 0.8%), Hindu 27.9%, other Christian 10.4%, Roman Catholic 9.1%, Muslim 6.3%, Sikh 0.3%, other 0.3%, none 0.8% (2007 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.FJI,
    netMigration: by.population.netMigration.of(-0.00851, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(374_476, 2025),
    employed: by.work.employed.of(353_939, 2025),
    unemployed: by.work.unemployed.of(0.054842, 2025),
    outForAYear: by.work.outForAYear.of(0.47288, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1135',
      note: note.longTermUnemployedShare6,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.54844, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.166224, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:1135',
    }),
    selfEmployed: by.work.selfEmployed.of(0.398625, 2025),
    informal: by.work.informal.of(0.45702, 2024, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1135',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.26962, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1135',
    }),
    averagePay: by.work.averagePay.of(7364.688, 2024, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:1135 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.449, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7776, 2024, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1135',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00332,
        d2: 0.00691,
        d3: 0.0133,
        d4: 0.04184,
        d5: 0.07286,
        d6: 0.09213,
        d7: 0.1095,
        d8: 0.1319,
        d9: 0.1689,
        d10: 0.3593,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0097, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:1135, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0051, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:1135, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.2122, middle: 0.3507, small: 0.437 },
      2024,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:1135, making, building, mines and power, and market services, 2024',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. The survey lacks these sizes in mining and utilities — 1 (blank, U). In mining and utilities the total differs from the counts shown by 90 people. We leave that difference unassigned. ILO flags 2–4 in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: estimatedBy(
      method.occupationSplitOwn,
      method.detailPublishedLowered,
      method.detailPublishedNurses,
      method.detailSplitUs,
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.FJI, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 18_845,
        '2': 37_208,
        '3': 26_492,
        '4': 22_274,
        '5': 59_756,
        '7': 36_882,
        '8': 29_362,
        '96': 123_119,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.179,
        '2': 0.1024,
        '3': 0.1056,
        '4': 0.0951,
        '5': 0.1718,
        '6': 0.4864,
        '7': 0.2182,
        '8': 0.2357,
        '9': 0.3799,
      },
      2024,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, FJI, BA:1135, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.FJI,
    byIsic: table.jobs.byIsic.FJI,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0.231, y5: 1.154, y10: 2.308 }, 2019, {
      at: words('Panel 2003-2019, EW2020, Fiji, Severance pay for redundancy dismissal, ', {
        y1: '1 year of tenure: 1 week',
        y5: '5 years of tenure: 5 weeks',
        y10: '10 years of tenure: 10 weeks',
      }),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.2158, 2024, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1135, 2024: 35.842 with an end date, 130.265 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.456, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.26, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 24.00% of GDP; over IMF WoRLD revenue G1 2024 (26.30% of GDP): 91.3% of the state income; times the state income of the WEO, 28.49% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.30902337, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0270261335, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.02413258, 2025),
    debt: by.state.debt.imfOutlook.of(0.77141511, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.358249, 2025, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.GG.CD / (DP.DOD.DECX.CR.GG.CD + DP.DOD.DECD.CR.GG.CD), general government, 2025Q1',
    }),
    interestPaid: by.state.interestPaid.worldBank.of(0.049197, 2024, {
      note: "Interest paid by the central government, 3.9% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (4.85% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.3582, banks: 0.05173, central_bank: 0.06369, funds: 0.5263, others: 0 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, FJI, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: public_debt_held_abroad 2025',
        note: {
          abroad: 'The record public_debt_held_abroad, 2025.',
          funds: '',
          others:
            'The other holders together report 103% of the debt, so nothing is left here and the holders at home were scaled down.',
          rest: 'Scaled down, as all holders together report 103% of the debt.',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.35825, own: 0.64175 },
      2025,
      { at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.GG.CD and DP.DOD.DECF.CR.GG.CD, 2025Q1' },
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.14427,
        income: 0.023894,
        profit: 0.0605995,
        property: 0.00000250166,
        social: 0,
        trade: 0.0312338,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 24.00% of GDP; this kind is ',
          { consumption: '55.5%', income: '9.2%', profit: '23.3%', trade: '12.0%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Fijian dollar',
    to: 'a basket',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.0025, 2024, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2024-M12',
        note: 'Old: the newest month the IMF has.',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Fiji, row "Conventional peg", column "Exchange rate anchor, composite"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Fiji, row "Conventional peg", column "Exchange rate anchor, composite"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.042, 2026, {
      note: note.inflationThisYear9,
    }),
    aim: measured(
      share({ promise: 1 }),
      from.rbfBasket.at(
        '“The Fiji dollar is pegged to a weighted basket of currencies of Fiji’s main trading partners”',
        2026,
        'Held against a mix of five currencies',
      ),
      method.moneyAim,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0171, 2024),
    capital: by.banks.capital.of(0.1078, 2021),
    capitalForRisk: by.banks.capitalForRisk.of(0.1914, 2020),
    badLoans: by.banks.badLoans.of(0.08484028661, 2021),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(299_900_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty FJ',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(0.242, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.1117, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 11.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0025, 2025, {
      note: 'Exports of ores and metals 0.8% of GDP, imports 0.5%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0024, 2025, {
      note: 'Exports of food 9.9% of GDP, imports 10.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.200482, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0441887, 2025),
    sentHome: by.abroad.sentHome.of(0.0644024, 2025),
    sentAway: by.abroad.sentAway.of(0.0017408, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.2697, EUR: 0.02809, own: 0.2361, USD: 0.4661 },
      2023,
      { note: note.exportsBilledIn5 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.005683, EUR: 0.004244, own: 0.9559, USD: 0.03422 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1831, fuel: 0.0002, metals: 0.0091 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1533, fuel: 0.1861, metals: 0.0075 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 0.5307, direct: 0.04067, loans: 0.1265, reserves: 0.2642, shares: 0.09928 },
      2025,
      {
        at: words(
          'IMF IIP, FJI, A_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,', reserves: 'R,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.662, bonds: 0, direct: 0.9912, loans: 0.6707 },
      2025,
      {
        at: words(
          'IMF IIP, FJI, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.01388, bonds: 0.0001118, direct: 0, loans: 0.00969, reserves: 0.004079, shares: 0 },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.0836, bonds: 0, direct: 0.07165, loans: 0.01195, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1604, EUR: 0, USD: 0.8396 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 9% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_pacific_states: 2014 }, 2026, {
        at: 'Table "Agreements in place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/pacific_en, "the entry into force of the agreement with Papua New Guinea in 2009"',
        note: 'EU - Pacific States: free trade in goods.',
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_pacific_states: 2021 }, 2026, {
        note: note.inTradeAgreement55,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.FJI,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 8_735_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart FJI, sum of 66 small pairs',
        note: 'All pairs come to 0.2 billion dollars, and the total of direct investment abroad in the record by kind to 0.3 billion dollars (2025), a difference of -0 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { GBR: 6_728_000, KIR: 17_850_000, SGP: 185_200_000 },
        2025,
        {
          note: words('FJI does not report, so this is what ', {
            GBR: 'GBR reports.',
            KIR: 'KIR reports.',
            SGP: 'SGP reports. Many companies there only pass the money on to other countries.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(6_175_050_853, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(15_198_297_990, 2025),
    growth: by.economy.growth.of(0.02523605069, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03219, 2031, {
      note: 'Middle of the last three years of the forecast: 3.1, 3.2, 3.4%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.025, 2031, {
      note: note.trendGrowthPrices2,
    }),
    inflation: by.economy.inflation.of(-0.01383268339, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0286479, 2031, {
      note: 'Yearly projections: 2026 4.2%, 2027 3.0%, 2028 2.5%, 2029 2.5%, 2030 2.5%, 2031 2.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.042 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.03 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.025 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.025 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.025 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.025 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7002336142, 2024),
    investment: by.economy.investment.worldBank.of(0.1998609623, 2024),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1880871423, 2024),
    exports: by.economy.exports.worldBank.of(0.5413017428, 2024),
    imports: by.economy.imports.worldBank.of(0.6422978943, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.42636, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.591, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0823, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0225, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.13193,
          mining: 0.0073133,
          utilities: 0.017286,
          construction: 0.026668,
          info_comms: 0.027628,
          real_estate: 0.030435,
          admin_support: 0.015365,
          public_admin: 0.077787,
          education: 0.058654,
        },
        2024,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.FJI,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0456, 2024),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1054, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0605 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5736 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.101, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3072, employees: 0.1633, employers: 0.002937, helping: 0.5265 },
      2016,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1135, ECO_AGGREGATE_AGR, 2016',
        note: 'The newer survey of 2024 has too many people without a clear status, or is of another kind',
      },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0347,
        d2: 0.0491,
        d3: 0.0601,
        d4: 0.0691,
        d5: 0.0788,
        d6: 0.0893,
        d7: 0.1031,
        d8: 0.1218,
        d9: 0.1518,
        d10: 0.2423,
      },
      2019,
      {
        at: words('PIP pip endpoint, survey HIES 2019.15, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3071, 2019, {
      at: 'PIP pip endpoint, survey HIES 2019.15, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0347,
        d2: 0.0491,
        d3: 0.0601,
        d4: 0.0691,
        d5: 0.0788,
        d6: 0.0893,
        d7: 0.1031,
        d8: 0.1218,
        d9: 0.1518,
        d10: 0.2423,
      },
      2019,
      {
        at: words(
          'PIP pip endpoint, survey HIES 2019.15, welfare_type=consumption; ',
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
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(864.4, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 5.149 international dollars of 2021 a day',
      note: '5.15 a day in international dollars of 2021. The newest survey is of 2019, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2144, 2025, {
      note: note.belowPovertyLine4,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02294,
        couple_children: 0.3277,
        couple: 0.06877,
        parent_alone: 0.03478,
        wider: 0.5458,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:1135, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2024',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9056,
          couple_children: 0.8962,
          couple: 0.9128,
          parent_alone: 0.7984,
          wider: 0.834,
        },
        women: {
          alone: 0.9064,
          couple_children: 0.3878,
          couple: 0.569,
          parent_alone: 0.5614,
          wider: 0.4699,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:1135, ',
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
          ' 2024',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.7471, 2024),
    electricity: by.households.electricity.of(0.959, 2024),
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
    murders: by.crime.murders.of(2.056, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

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
import { dollar } from '../money/dollar';

export const djibouti = countryModel({
  name: 'Djibouti',
  code: 'DJI',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(1_184_076, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.288031221, '15_64': 0.662248174, '65_plus': 0.04972060505 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(66.202, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(37, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.7, 2026, {
      note: 'At the age of 37.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.96, 2021),
    beliefs: by.population.beliefs.of({ other: 0.06, muslim: 0.94 }, 2026, {
      at: 'The World Factbook, edition of January 2026, africa/dj, People and Society: Religions',
      note: "The Factbook lists: Sunni Muslim 94% (nearly all Djiboutians), other 6% (mainly foreign-born residents - Shia Muslim, Christian, Hindu, Jewish, Baha'i, and atheist). We add up the groups it names into seven. The Factbook gives no year for these shares; 2026 is the year of its last edition.",
    }),
    cameFrom: by.population.cameFrom.of({ ETH: 0.105, SOM: 0.7932, YEM: 0.0444 }, 2024),
    netMigration: by.population.netMigration.of(0.00102, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(387_942, 2025),
    employed: by.work.employed.of(237_490, 2025),
    unemployed: by.work.unemployed.of(0.387821, 2025),
    outForAYear: by.work.outForAYear.of(0.646076, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:16955',
      note: note.longTermUnemployedShare9,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.46018, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.143342, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:16955',
    }),
    selfEmployed: by.work.selfEmployed.of(0.235458, 2025),
    informal: by.work.informal.of(0.55444, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:16955',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.5233, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:16955',
    }),
    averagePay: by.work.averagePay.of(6448.596, 2017, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BX:15732 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.319, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8377, 2017, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:15732',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.0051,
        d2: 0.01311,
        d3: 0.02162,
        d4: 0.0378,
        d5: 0.06295,
        d6: 0.0867,
        d7: 0.1137,
        d8: 0.1488,
        d9: 0.1964,
        d10: 0.3139,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0589, 2017, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2017, survey BX:15732, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.2543, middle: 0.175, small: 0.5707 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:16955, making, building, mines and power, and market services, 2025',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. ILO flags 2–4, 5–9, 10–19, 20–49 in manufacturing as unreliable (U). ILO flags 1, 2–4, 5–9, 10–19, 20–49 in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.00101 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.012417 }, 2023, {
          at: 'SE.PRM.TCHR 2023 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 2,739 primary teachers in 2023 and 210 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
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
        '1': 11_083,
        '2': 35_833,
        '3': 33_071,
        '4': 34_329,
        '5': 67_718,
        '7': 23_118,
        '8': 4089,
        '96': 28_251,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.2603,
        '1': 0.1922,
        '2': 0.1759,
        '3': 0.2996,
        '4': 0.4526,
        '5': 0.7273,
        '7': 0.5817,
        '9': 0.6304,
      },
      2017,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, DJI, BX:15732, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.DJI,
    byIsic: table.jobs.byIsic.DJI,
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
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.2672, 2025, {
      at: 'EES_XTMP_SEX_RT_A, survey BA:16955, 2025',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.142, 2019),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.113882, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 11.03% of GDP; over IMF WoRLD revenue G1 2024 (18.02% of GDP): 61.2% of the state income; times the state income of the WEO, 18.60% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.20006125, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0105232239, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.01402836, 2025),
    debt: by.state.debt.imfOutlook.of(0.31333239, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.0078368, 2025),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.441, banks: 0.0336, central_bank: 0.1889, funds: 0, others: 0.3365 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, DJI, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2024',
        note: {
          abroad:
            'What the state owes abroad at the end of 2024, from external debt statistics, over all its debt.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: by.state.invests.wbInvestmentByOwner.of(0.05828, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0119946,
        consumption: 0.0548227,
        income: 0.0259561,
        profit: 0.0177475,
        property: 0.00336057,
        social: 0,
        trade: 0,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 11.03% of GDP; this kind is ',
          {
            other: '10.5%',
            consumption: '48.1%',
            income: '22.8%',
            profit: '15.6%',
            property: '3.0%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Djiboutian franc',
    to: dollar,
    bank: { rate: by.currency.rate.policyRatesPolicyRateAnchor.of(0.03875, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Djibouti, row "Currency board", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ board: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Djibouti, row "Currency board", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.02324, 2026, {
      note: 'From December to December: 3.4%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.0792, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1516, 2020),
    badLoans: by.banks.badLoans.of(0.03069462171, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_425_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty DJ',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.115, 2024),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0952, 2023, {
      note: 'Exports of fuel 1.2% of GDP, imports 10.7%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0001, 2023, {
      note: 'Exports of ores and metals 0.6% of GDP, imports 0.7%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0147, 2023, {
      note: 'Exports of food 50.9% of GDP, imports 52.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0120946, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0049191, 2025),
    sentHome: by.abroad.sentHome.of(0.0196393, 2025),
    sentAway: by.abroad.sentAway.of(0.0044138, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.3422, fuel: 0.007, metals: 0.0047 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.35, fuel: 0.0701, metals: 0.005 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      { all: 0.5727, loans: 0.4188, reserves: 0.1431, shares: 0.01081 },
      2025,
      {
        at: words(
          'IMF IIP, DJI, A_P, ',
          { all: 'IIP,', loans: 'O,', reserves: 'R,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.402, direct: 0.5566, loans: 0.8449, shares: 0 },
      2025,
      {
        at: words(
          'IMF IIP, DJI, L_P, ',
          { all: 'IIP,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of({ all: 0.02207, loans: 0.02207 }, 2025, {
      at: words(
        'IMF BOP, DJI, CD_T, ',
        { all: '_T_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    pays: by.abroad.pays.of({ all: 0.03706, direct: 0.02347, loans: 0.01359 }, 2025, {
      at: words(
        'IMF BOP, DJI, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.243, EUR: 0.06128, USD: 0.6957 },
      2025,
    ),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: table.links.sellsTo.DJI,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 4_317_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart DJI, sum of 62 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { BEL: 4_700_000, EST: 15_590_000, KOR: 58_100_000, MUS: 20_000_000 },
        2025,
        {
          note: words('DJI does not report, so this is what ', {
            BEL: 'BEL reports. Many companies there only pass the money on to other countries.',
            EST: 'EST reports.',
            KOR: 'KOR reports.',
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(4_489_378_395, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(9_853_290_668, 2025),
    growth: by.economy.growth.of(0.04851459255, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.055, 2031, {
      note: 'Middle of the last three years of the forecast: 5.4, 5.5, 5.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.012, 2031, {
      note: 'Middle of the last three years of the forecast: 1.2, 1.2, 1.2%',
    }),
    inflation: by.economy.inflation.of(-0.003137317995, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0183892, 2031, {
      note: 'Yearly projections: 2026 2.3%, 2027 2.7%, 2028 1.7%, 2029 1.4%, 2030 1.4%, 2031 1.4%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.023242 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.027447 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.016857 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.014494 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.014287 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.014086 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.637532795, 2025),
    investment: by.economy.investment.worldBank.of(0.227680628, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1402670949, 2025),
    exports: by.economy.exports.worldBank.of(1.23557153, 2025),
    imports: by.economy.imports.worldBank.of(1.151787427, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.42731, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.6013, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.049, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0028, 2021),
    slumpsLast: estimatedBy(method.fillMedian),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.025119, construction: 0.059307 }, 2024),
      estimatedBy(method.sectorUn, method.foodFactories),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.DJI,
      estimatedBy(method.kindPayGroup),
    ),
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
    loanRate: estimatedBy(method.loanRateUsualGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0574, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0328 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5727 of GDP)',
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
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: estimatedBy(method.farmStatus),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0194,
        d2: 0.0345,
        d3: 0.047,
        d4: 0.0572,
        d5: 0.0688,
        d6: 0.0817,
        d7: 0.0976,
        d8: 0.1179,
        d9: 0.1526,
        d10: 0.3231,
      },
      2017,
      {
        at: words('PIP pip endpoint, survey EDAM 2017, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.4159, 2017, {
      at: 'PIP pip endpoint, survey EDAM 2017, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0194,
        d2: 0.0345,
        d3: 0.047,
        d4: 0.0572,
        d5: 0.0688,
        d6: 0.0817,
        d7: 0.0976,
        d8: 0.1179,
        d9: 0.1526,
        d10: 0.3231,
      },
      2017,
      {
        at: words(
          'PIP pip endpoint, survey EDAM 2017, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(901.5, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.17 international dollars of 2021 a day',
      note: '4.17 a day in international dollars of 2021. The newest survey is of 2017, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3226, 2025, {
      note: note.belowPovertyLine2,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.01261,
        couple_children: 0.5617,
        couple: 0.04799,
        parent_alone: 0.062,
        wider: 0.3157,
      },
      2017,
      {
        at: words(
          'GED_TWAP_HHT_NB, BX:15732, ',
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
          alone: 0.7926,
          couple_children: 0.6712,
          couple: 0.6013,
          parent_alone: 0.5752,
          wider: 0.4893,
        },
        women: {
          alone: 0.4047,
          couple_children: 0.1259,
          couple: 0.2089,
          parent_alone: 0.2979,
          wider: 0.1728,
        },
      },
      2017,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BX:15732, ',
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
    online: by.households.online.of(0.653, 2024),
    electricity: by.households.electricity.of(0.692, 2024),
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
    murders: estimatedBy(method.gapMedianPeers),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

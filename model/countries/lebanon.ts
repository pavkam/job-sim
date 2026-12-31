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

export const lebanon = countryModel({
  name: 'Lebanon',
  code: 'LBN',
  region: 'Arab States',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(5_849_421, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2558768001, '15_64': 0.639693197, '65_plus': 0.1044300029 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(77.945, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(42.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.9, 2026, {
      note: 'At the age of 42.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(0.7, 2021),
    beliefs: by.population.beliefs.of({ other: 0.045, christian: 0.324, muslim: 0.678 }, 2020, {
      at: 'The World Factbook, edition of January 2026, middle-east/le, People and Society: Religions',
      note: "The Factbook lists: Muslim 67.8% (31.9% Sunni, 31.2% Shia, smaller percentages of Alawites and Ismailis), Christian 32.4% (Maronite Catholics are the largest Christian group), Druze 4.5%, very small numbers of Jews, Baha'is, Buddhists, and Hindus (2020 est.). We add up the groups it names into seven.",
    }),
    cameFrom: by.population.cameFrom.of(
      {
        BGD: 0.0214,
        EGY: 0.0075,
        ETH: 0.0355,
        IRQ: 0.0036,
        PHL: 0.0048,
        PSE: 0.3449,
        SDN: 0.0081,
        SYR: 0.5517,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.02391, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(2_066_651, 2023),
    employed: by.work.employed.of(1_841_448, 2023),
    unemployed: by.work.unemployed.of(0.10897, 2023),
    outForAYear: by.work.outForAYear.of(0.565796, 2019, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:14074',
      note: note.longTermUnemployedShare5,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.48845, 2023),
    forTheState: by.work.forTheState.workSurveys.of(0.140672, 2019, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:14074',
    }),
    selfEmployed: by.work.selfEmployed.of(0.298051, 2023),
    informal: by.work.informal.of(0.55448, 2019, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:14074',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.54169, 2019, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:14074',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.418, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8504, 2019, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:14074',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.2184, 2019, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2019, survey BA:14074, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.09938, middle: 0.1727, small: 0.7279 },
      2019,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:14074, making, building, mines and power, and market services, 2019',
        note: 'Everyone at work, by the size of the place where they work, so a branch of a large company can count as small. Without farms and the state. 13% did not know the size and are left out',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.008299 }, 2020),
        by.jobs.workers.of({ primary_teach: 0.027969 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 36,699 primary teachers in 2024 and 14,805 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.LBN, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 132_629,
        '2': 319_725,
        '3': 97_578,
        '4': 79_209,
        '5': 389_252,
        '7': 307_750,
        '8': 164_623,
        '96': 350_682,
      },
      2023,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.1375,
        '2': 0.2835,
        '3': 0.311,
        '4': 0.238,
        '5': 0.4927,
        '6': 0.8266,
        '7': 0.7245,
        '8': 0.5421,
        '9': 0.8719,
      },
      2019,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, LBN, BA:14074, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.LBN,
    byIsic: table.jobs.byIsic.LBN,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Lebanon, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.1, 2018),
    disabilityReaches: estimatedBy(method.fillMedian),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.120409, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 10.28% of GDP; over IMF WoRLD revenue G1 2024 (16.00% of GDP): 64.2% of the state income; times the state income of the WEO, 18.75% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.15495293, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0211316371, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlookModelled.of(0.03255292, 2025),
    debt: by.state.debt.imfOutlookModelled.of(1.3941373, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.232551, 2024, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.GG.CD / (DP.DOD.DECX.CR.GG.CD + DP.DOD.DECD.CR.GG.CD), general government, 2024Q1',
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.0046945, 2025, {
      note: "Interest bill 0.7% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (0.41% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.13844, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.97714, own: 0.02286 },
      2024,
      { at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.GG.CD and DP.DOD.DECF.CR.GG.CD, 2024Q1' },
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.00744824,
        consumption: 0.0826413,
        income: 0.000229293,
        profit: 0.00893655,
        property: 0.0063323,
        social: 7.03068e-9,
        trade: 0.0148213,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 10.28% of GDP; this kind is ',
          {
            other: '6.2%',
            consumption: '68.6%',
            income: '0.2%',
            profit: '7.4%',
            property: '5.3%',
            social: '0.0%',
            trade: '12.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Lebanese pound',
    to: dollar,
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Lebanon, row "Stabilized arrangement", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Lebanon, row "Stabilized arrangement", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.14598, 2025, {
      note: 'From December to December: 12.2%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.0856, 2019),
    capitalForRisk: by.banks.capitalForRisk.of(0.1055, 2019),
    badLoans: by.banks.badLoans.of(0.1519379845, 2019),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(2_823_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty LB',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(0.576, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.1366, 2024, {
      note: 'Exports of fuel 1.0% of GDP, imports 14.6%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0013, 2024, {
      note: 'Exports of ores and metals 1.2% of GDP, imports 1.0%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0816, 2024, {
      note: 'Exports of food 2.4% of GDP, imports 10.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.126498, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.083767, 2025),
    sentHome: by.abroad.sentHome.of(0.174795, 2025),
    sentAway: by.abroad.sentAway.of(0.0506349, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0694, fuel: 0.0226, metals: 0.0356 },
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
      { food: 0.1296, fuel: 0.2196, metals: 0.0121 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 1.092 }, 2024),
    earns: by.abroad.earns.of(
      { all: 0.02228, bonds: 0.00006589, direct: 0.009378, loans: 0.01263, shares: 0.0001976 },
      2025,
      {
        at: words(
          'IMF BOP, LBN, CD_T, ',
          {
            all: '_T_F_D4P,',
            bonds: 'P_F3_D41,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            shares: 'P_F5_D4S,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.03272, bonds: 0.0193, direct: 0.009653, loans: 0.003745, shares: 0.00002514 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.02221, EUR: 0.004761, USD: 0.973 },
      2025,
    ),
    agreements: joined(
      by.abroad.agreements.wtoRta.of({ efta_lebanon: 2007, pafta: 1998 }, 2026, {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { efta_lebanon: '15,', pafta: '16,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: words(
          '',
          { efta_lebanon: 'EFTA - Lebanon:', pafta: 'Pan-Arab Free Trade Area (PAFTA):' },
          ' free trade in goods.',
        ),
      }),
      by.abroad.agreements.ecTradeAgreements.of({ eu_lebanon: 2006 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_lebanon: 2021 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.LBN,
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 173_100_000 }, 2025, {
        at: 'Sum of 70 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of LBN, 70 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        { CHE: 119_500_000, FRA: 136_900_000, GBR: 364_200_000, NLD: 95_710_000, USA: 377_700_000 },
        2025,
        {
          note: words('Bonds of the state, banks and companies of ', {
            CHE: 'CHE held by residents of LBN as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CHE only pass the money on to other countries.',
            FRA: 'FRA held by residents of LBN as portfolio (stakes under 10%), end of 2025.',
            GBR: 'GBR held by residents of LBN as portfolio (stakes under 10%), end of 2025.',
            NLD: 'NLD held by residents of LBN as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of NLD only pass the money on to other countries.',
            USA: 'USA held by residents of LBN as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 226_200_000 }, 2025, {
        at: 'Sum of 71 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of LBN, 71 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        { GBR: 47_570_000, JOR: 58_700_000, LUX: 50_580_000, USA: 220_600_000 },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            GBR: 'GBR held by residents of LBN as portfolio (stakes under 10%), end of 2025.',
            JOR: 'JOR held by residents of LBN as portfolio (stakes under 10%), end of 2025.',
            LUX: 'LUX held by residents of LBN as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            USA: 'USA held by residents of LBN as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 108_200_000 }, 2025),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          ARE: 452_300_000,
          AUS: 224_700_000,
          CHE: 94_090_000,
          CYP: 206_000_000,
          DZA: 109_700_000,
          FRA: 1_174_000_000,
          GBR: 166_300_000,
          IRQ: 50_000_000,
          OMN: 122_700_000,
          QAT: 130_800_000,
          SAU: 72_460_000,
        },
        2025,
        {
          at: 'IMF DIP, LBN, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: words('', {
            'CHE CYP': 'Many companies there only pass the money on to other countries.',
            rest: '',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(36_878_382_490, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(70_103_592_870, 2025),
    growth: by.economy.growth.of(0.04224200028, 2025),
    inflation: by.economy.inflation.of(0.1459759587, 2025),
    householdsBuy: by.economy.householdsBuy.worldBank.of(1.001180712, 2025),
    investment: by.economy.investment.worldBank.of(0.3097685167, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.126530448, 2025),
    exports: by.economy.exports.worldBank.of(0.2128396482, 2025),
    imports: by.economy.imports.worldBank.of(0.6503193243, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.43973, 2023),
    capitalPerGdp: by.economy.capitalPerGdp.of(6.5194, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0338, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.079756,
          mining: 0.0032735,
          utilities: 0.021735,
          construction: 0.02821,
          info_comms: 0.016962,
          real_estate: 0.14904,
          admin_support: 0.022985,
          public_admin: 0.12793,
          education: 0.066721,
        },
        2020,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.LBN,
      estimatedBy(method.kindPayGroup),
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
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.banksFill),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1051, 2019),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0123, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0069 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5603 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0017, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.539979, 2021, {
      note: 'Newest year published is 2021',
    }),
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
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.4933, employees: 0.2916, employers: 0.175, helping: 0.04011 },
      2019,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:14074, ECO_AGGREGATE_AGR, 2019' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0278,
        d2: 0.0406,
        d3: 0.0501,
        d4: 0.0616,
        d5: 0.0732,
        d6: 0.0888,
        d7: 0.1052,
        d8: 0.1294,
        d9: 0.1676,
        d10: 0.2556,
      },
      2022,
      {
        at: words('PIP pip endpoint, survey LHS 2022.8, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3548, 2022, {
      at: 'PIP pip endpoint, survey LHS 2022.8, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0278,
        d2: 0.0406,
        d3: 0.0501,
        d4: 0.0616,
        d5: 0.0732,
        d6: 0.0888,
        d7: 0.1052,
        d8: 0.1294,
        d9: 0.1676,
        d10: 0.2556,
      },
      2022,
      {
        at: words(
          'PIP pip endpoint, survey LHS 2022.8, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(1493, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 5.265 international dollars of 2021 a day',
      note: '5.26 a day in international dollars of 2021. The newest survey is of 2022, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2888, 2025, {
      note: note.belowPovertyLine7,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02865,
        couple_children: 0.6726,
        couple: 0.05241,
        parent_alone: 0.02852,
        wider: 0.2178,
      },
      2019,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:14074, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2019',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8955,
          couple_children: 0.9041,
          couple: 0.911,
          parent_alone: 0.8675,
          wider: 0.8237,
        },
        women: {
          alone: 0.5457,
          couple_children: 0.196,
          couple: 0.3079,
          parent_alone: 0.3363,
          wider: 0.3006,
        },
      },
      2019,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:14074, ',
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
          ' 2019',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.8063, 2024),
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
    murders: by.crime.murders.of(2.245, 2020),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

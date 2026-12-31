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

export const unitedArabEmirates = countryModel({
  name: 'United Arab Emirates',
  code: 'ARE',
  region: 'Arab States',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(11_513_149, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1597739732, '15_64': 0.8223028821, '65_plus': 0.01792314472 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(83.069, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(35.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(48.6, 2026, {
      note: 'At the age of 35.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(1.71, 2021),
    beliefs: by.population.beliefs.of(
      {
        other: 0.019,
        buddhist: 0.032,
        christian: 0.129,
        hindu: 0.062,
        muslim: 0.745,
        unaffiliated: 0.013,
      },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, middle-east/ae, People and Society: Religions',
        note: 'The Factbook lists: Muslim 74.5% (official) (Sunni 63.3%, Shia 6.7%, other 4.4%), Christian 12.9%, Hindu 6.2%, Buddhist 3.2%, agnostic 1.3%, other 1.9% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.ARE,
    netMigration: by.population.netMigration.of(0.01955, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(7_750_105, 2025),
    employed: by.work.employed.of(7_614_943, 2025),
    unemployed: by.work.unemployed.of(0.01744, 2025),
    outForAYear: by.work.outForAYear.of(0.437688, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:716',
      note: note.longTermUnemployedShare5,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.81296, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.068075, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:716',
    }),
    selfEmployed: by.work.selfEmployed.of(0.037913, 2025),
    informal: by.work.informal.of(0.03975, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:716',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.0382, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:716',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.628, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadFill),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01462,
        d2: 0.03485,
        d3: 0.05333,
        d4: 0.07149,
        d5: 0.08665,
        d6: 0.1004,
        d7: 0.1128,
        d8: 0.1303,
        d9: 0.1638,
        d10: 0.2319,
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
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.iloMinimumWageGuide.of(0, 2015),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.004119 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.005911 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2016 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 39,735 primary teachers in 2024 and 5,274 pre-primary teachers in 2016, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.ARE, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 721_431,
        '2': 1_109_308,
        '3': 921_070,
        '4': 445_697,
        '5': 973_009,
        '7': 1_292_744,
        '8': 659_189,
        '96': 1_492_494,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.0524,
        '1': 0.0142,
        '2': 0.0262,
        '3': 0.0182,
        '4': 0.0135,
        '5': 0.0377,
        '6': 0.2143,
        '7': 0.044,
        '8': 0.0415,
        '9': 0.0519,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, ARE, BA:716, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.ARE,
    byIsic: table.jobs.byIsic.ARE,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.004, 2022, { note: '' }),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0.989, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, United Arab Emirates, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.29 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.0064, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:716, 2025: 31.692 with an end date, 4896.901 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.197, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.041, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: estimatedBy(method.stateTaxCoverage),
    spends: by.state.spends.imfOutlook.of(0.21813366, 2025),
    onWelfare: by.state.onWelfare.of(0.019207, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00000531085, 2024),
    onHealth: by.state.onHealth.of(0.0331956935, 2023),
    onPolice: by.state.onPolice.of(0.0196578, 2024),
    onPrisons: by.state.onPrisons.of(0.0000372096, 2024),
    balance: by.state.balance.imfOutlook.of(0.03945884, 2025),
    debt: by.state.debt.imfOutlook.of(0.33862951, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.020087, 2025, {
      note: "Interest bill 0.7% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (0.33% in 2024)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(2.6, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: estimatedBy(method.swfOutsideEstimate),
    fundAbroad: estimatedBy(method.fundAbroadRead),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: estimatedBy(method.fillMedian),
    fundTakesIn: measured(
      share({ surplus: 1 }),
      from.ifswfAre.at(
        'Principle 4: "provides ADIA with funds that are allocated for investment and surplus to its budgetary requirements"',
        2025,
        'Abu Dhabi, which has nearly all of the oil. The other emirates have budgets of their own.',
      ),
      method.fundRule,
    ),
    fundGivesOut: measured(
      share({ need: 1 }),
      from.ifswfAre.at(
        'Principle 4: "make available, as needed, to the Government of the Emirate of Abu Dhabi the necessary financial resources"',
        2025,
        'No number is published. The fund wrote in 2016 that this happened rarely.',
      ),
      method.fundRule,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: withRest(
      by.taxation.brings.imfWorld.of(
        { other: 0.168503, consumption: 0, income: 0, profit: 0, property: 0, trade: 0 },
        2025,
        {
          at: words(
            'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions estimated as 29% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 23.52% of GDP; this kind is ',
            { other: '77.4%', rest: '0.0%' },
            ' of the taxes, applied to tax_revenue',
          ),
        },
      ),
      estimatedBy(method.stateTaxCoverage),
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'United Arab Emirates dirham',
    to: dollar,
    bank: {
      rate: measured(
        share(0.0415),
        from.cbuaeRate2026.at(
          'Press release of 9 December 2026',
          2026,
          'The base rate, "from 3.9% to 4.15%, effective from Thursday, 10 December".',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: United Arab Emirates, row "Conventional peg", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: United Arab Emirates, row "Conventional peg", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.045, 2026, {
      note: 'From December to December: 4.5%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.1128, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1814, 2020),
    badLoans: by.banks.badLoans.of(0.04137227302, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(351_600_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty AE',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.4891, 2022),
    fuel: by.abroad.fuel.of(0.7038, 2023, {
      note: 'Exports of fuel 74.4% of GDP, imports 4.0%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0178, 2023, {
      note: 'Exports of ores and metals 3.7% of GDP, imports 2.0%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0134, 2023, {
      note: 'Exports of food 3.2% of GDP, imports 4.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.122763, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0535726, 2025),
    sentAway: by.abroad.sentAway.of(0.101122, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0284, fuel: 0.6704, metals: 0.0337 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2023',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0499, fuel: 0.0449, metals: 0.0218 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2023',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.4758 }, 2025),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          australia_emirates: 2025,
          efta_gcc: 2014,
          emirates_indonesia: 2023,
          gcc_singapore: 2013,
          gcc: 2003,
          india_emirates: 2022,
          morocco_emirates: 2003,
          pafta: 1998,
          turkey_emirates: 2023,
          ukraine_emirates: 2026,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              australia_emirates: '1276,',
              efta_gcc: '462,',
              emirates_indonesia: '1229,',
              gcc_singapore: '921,',
              gcc: '17,',
              india_emirates: '1198,',
              morocco_emirates: '665,',
              pafta: '16,',
              turkey_emirates: '1241,',
              ukraine_emirates: '1251,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            australia_emirates: 'Australia - United Arab Emirates: free trade in goods.',
            efta_gcc: 'EFTA - GCC: free trade in goods.',
            emirates_indonesia: 'United Arab Emirates - Indonesia: free trade in goods.',
            gcc_singapore: 'GCC - Singapore: free trade in goods.',
            gcc: 'Gulf Cooperation Council (GCC): a customs union.',
            india_emirates: 'India - United Arab Emirates: free trade in goods.',
            morocco_emirates: 'Morocco - United Arab Emirates: free trade in goods.',
            pafta: 'Pan-Arab Free Trade Area (PAFTA): free trade in goods.',
            turkey_emirates: 'Türkiye - United Arab Emirates: free trade in goods.',
            ukraine_emirates: 'Ukraine - United Arab Emirates: free trade in goods.',
          },
        },
      ),
      by.abroad.agreements.nzTradeAgreements.of({ new_zealand_emirates: 2025 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.ARE,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 95_660_000_000 }, 2025),
    ownsCompaniesIn: table.links.ownsCompaniesIn.ARE,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(614_398_363_900, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(975_507_873_100, 2025),
    growth: by.economy.growth.of(0.06234299979, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03679, 2031, {
      note: 'Middle of the last three years of the forecast: 5.9, 3.7, 3.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.01299, 2031, {
      note: 'Middle of the last three years of the forecast: 0.4, 1.3, 1.5%',
    }),
    inflation: by.economy.inflation.of(0.01250865246, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0249597, 2031, {
      note: 'Yearly projections: 2026 4.5%, 2027 2.5%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.045 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.025 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.545453, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 96.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.176981, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 96.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.113551, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 96.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(1.05293, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 96.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.927797, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 96.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.36838, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(7.5139, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0362, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1763, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.841, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareImf),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.0069504,
          mining: 0.1833,
          utilities: 0.041534,
          construction: 0.092232,
          info_comms: 0.026943,
          real_estate: 0.058189,
          public_admin: 0.062769,
          education: 0.01679,
        },
        2025,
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
            ' over B.1*g, 2025',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.2959,
          mining: 0.04819,
          construction: 0.4088,
          info_comms: 0.3463,
          real_estate: 0.134,
          public_admin: 0.7647,
          education: 0.7439,
          arts_sport: 0.6519,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
            {
              agri: 'A,',
              mining: 'B,',
              construction: 'F,',
              info_comms: 'J,',
              real_estate: 'L,',
              public_admin: 'O,',
              education: 'P,',
              arts_sport: 'R,',
            },
            ' 2024',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: table.industries.workForThemselves.ARE,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: withRest(table.industries.soldAbroad.ARE, estimatedBy(method.miningExportShare)),
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.7623, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadFill),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadFill),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(1.80898, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(14.08, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 107 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0487, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.09, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ employees: 0.9839, employers: 0.0161 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:716, ECO_AGGREGATE_AGR, 2025',
      note: note.farmWorkersByStatus,
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0283,
        d2: 0.0536,
        d3: 0.0684,
        d4: 0.0796,
        d5: 0.0895,
        d6: 0.0992,
        d7: 0.1098,
        d8: 0.1231,
        d9: 0.1437,
        d10: 0.2048,
      },
      2018,
      {
        at: words('PIP pip endpoint, survey HIES 2018, welfare_type=income; ', {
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
        note: note.incomeShareByBand3,
      },
    ),
    inequality: by.households.inequality.of(0.264, 2018, {
      at: 'PIP pip endpoint, survey HIES 2018, welfare_type=income; gini',
      note: note.gini3,
    }),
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
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(15_770, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 53.056 international dollars of 2021 a day',
      note: '53.06 a day in international dollars of 2021. The newest survey is of 2018, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.12, 2025, {
      note: note.belowPovertyLine3,
    }),
    online: by.households.online.of(1, 2025),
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
    murders: by.crime.murders.of(0.693, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

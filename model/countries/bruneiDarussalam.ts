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
import { singaporeDollar } from '../money/singaporeDollar';

export const bruneiDarussalam = countryModel({
  name: 'Brunei Darussalam',
  code: 'BRN',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(466_330, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2062592946, '15_64': 0.7213553478, '65_plus': 0.0723853576 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(75.501, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(41.2, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.6, 2026, {
      note: 'At the age of 41.2, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(3.05, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.049, buddhist: 0.063, christian: 0.067, muslim: 0.821 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/bx, People and Society: Religions',
        note: 'The Factbook lists: Muslim (official) 82.1%, Christian 6.7%, Buddhist 6.3%, other 4.9% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.BRN,
    netMigration: by.population.netMigration.of(0.00058, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(237_757, 2025),
    employed: by.work.employed.of(225_028, 2025),
    unemployed: by.work.unemployed.of(0.053538, 2025),
    outForAYear: by.work.outForAYear.of(0.514931, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:8230',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.64233, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.301069, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:8230',
    }),
    selfEmployed: by.work.selfEmployed.of(0.084261, 2025),
    informal: by.work.informal.of(0.33368, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:8230',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.33097, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:8230',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.495, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.6196, 2014, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:8230',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01266,
        d2: 0.03209,
        d3: 0.04793,
        d4: 0.06461,
        d5: 0.0796,
        d6: 0.09408,
        d7: 0.1122,
        d8: 0.1417,
        d9: 0.1775,
        d10: 0.2375,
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
    bornAbroad: by.work.bornAbroad.of(0.3089, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:8230, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.333, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:8230, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.iloMinimumWageGuide.of(0, 2015),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.003786 }, 2021),
        by.jobs.workers.of({ primary_teach: 0.021011 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 3,846 primary teachers in 2024 and 882 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.BRN, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 19_641,
        '2': 39_531,
        '3': 28_755,
        '4': 23_548,
        '5': 45_057,
        '7': 23_757,
        '8': 8517,
        '96': 36_223,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.2428,
        '2': 0.0787,
        '3': 0.2035,
        '4': 0.0589,
        '5': 0.3291,
        '7': 0.7027,
        '8': 0.4527,
        '9': 0.7292,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, BRN, BA:8230, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.BRN,
    byIsic: table.jobs.byIsic.BRN,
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
    notice: by.jobLoss.notice.of({ y1: 0.231, y5: 0.923, y10: 0.923 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Brunei Darussalam, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1 week',
          y5: '5 years of tenure: 4 weeks',
          y10: '10 years of tenure: 4 weeks',
        },
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.3909, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:8230, 2025: 79.762 with an end date, 124.278 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: estimatedBy(method.stateTaxCoverage),
    spends: by.state.spends.imfOutlook.of(0.32861718, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0206224728, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.17681345, 2025),
    debt: by.state.debt.imfOutlook.of(0.01643173, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0, 2020, {
      note: 'Interest bill 0.0% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: estimatedBy(method.swfOutsideEstimate),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.01378, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: withRest(
      by.taxation.brings.imfWorld.of(
        {
          other: 0.000245084,
          consumption: 0.000700411,
          income: 0,
          profit: 0.0463105,
          property: 0.000776708,
          trade: 0.00582071,
        },
        2025,
        {
          at: words(
            'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions estimated as 0% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 6.07% of GDP; this kind is ',
            {
              other: '0.5%',
              consumption: '1.3%',
              income: '0.0%',
              profit: '85.9%',
              property: '1.4%',
              trade: '10.8%',
            },
            ' of the taxes, applied to tax_revenue',
          ),
        },
      ),
      estimatedBy(method.stateTaxCoverage),
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Brunei dollar',
    to: singaporeDollar,
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Brunei Darussalam, row "Currency board", column "Exchange rate anchor, other"',
      2026,
      note.monetaryRegime,
    ),
    price: from.imfErAnchor.at(
      'IMF ER, XDC_USD, PA_RT, monthly, BRN over SGP, 2024-M01 to 2026-M11',
      2026,
      'In 35 months one unit of the anchor cost 1 of its own money, never more than 0.20% away from that.',
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ board: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Brunei Darussalam, row "Currency board", column "Exchange rate anchor, other"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.008, 2026, {
      note: 'From December to December: 0.8%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.00314, 2025),
    capital: by.banks.capital.of(0.0974, 2022),
    capitalForRisk: by.banks.capitalForRisk.of(0.2079, 2020),
    badLoans: by.banks.badLoans.of(0.02818753468, 2022),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(2_441_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BN',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.367, 2022),
    fuel: by.abroad.fuel.of(0.2265, 2025, {
      note: 'Exports of fuel 51.4% of GDP, imports 28.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0001, 2025, {
      note: 'Exports of ores and metals 0.1% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0358, 2025, {
      note: 'Exports of food 0.1% of GDP, imports 3.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0107632, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0373679, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.003222, EUR: 0.001895, own: 0.005611, USD: 0.9893 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.1508, EUR: 0.01587, own: 0.0412, USD: 0.7921 },
      2023,
      { note: note.importsBilledIn5 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0012, fuel: 0.7363, metals: 0.0016 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0679, fuel: 0.5351, metals: 0.0026 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.366 }, 2025),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          afta: 2010,
          asean_australia_new_zealand: 2010,
          asean_china: 2010,
          asean_hong_kong: 2020,
          asean_india: 2010,
          asean_japan: 2009,
          asean_korea: 2010,
          brunei_japan: 2008,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              afta: '1170,',
              asean_australia_new_zealand: '437,',
              asean_china: '42,',
              asean_hong_kong: '994,',
              asean_india: '438,',
              asean_japan: '176,',
              asean_korea: '169,',
              brunei_japan: '567,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: words(
            '',
            {
              afta: 'ASEAN Free Trade Area (AFTA):',
              asean_australia_new_zealand: 'ASEAN - Australia - New Zealand:',
              asean_china: 'ASEAN - China:',
              asean_hong_kong: 'ASEAN - Hong Kong, China:',
              asean_india: 'ASEAN - India:',
              asean_japan: 'ASEAN - Japan:',
              asean_korea: 'ASEAN - Korea, Republic of:',
              brunei_japan: 'Brunei Darussalam - Japan:',
            },
            ' free trade in goods.',
          ),
        },
      ),
      by.abroad.agreements.nzTradeAgreements.of({ cptpp: 2023, trans_pacific_p4: 2006 }, 2026, {
        at: {
          cptpp:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/cptpp/information-for-exporters, "The agreement is in force for all Members"',
          trans_pacific_p4:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/trans-pacific-strategic-economic-partnership-p4, "came into force for all countries in 2006"',
        },
        note: words(
          '',
          {
            cptpp: 'Comprehensive and Progressive Agreement for Trans-Pacific Partnership (CPTPP):',
            trans_pacific_p4: 'Trans-Pacific Strategic Economic Partnership:',
          },
          ' free trade in goods.',
        ),
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.BRN,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 25_440_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart BRN, sum of 63 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          CHN: 1_477_000_000,
          IDN: 30_000_000,
          IND: 17_760_000,
          ITA: 102_500_000,
          KHM: 22_520_000,
          NLD: 1_606_000_000,
          PAK: 21_560_000,
          SGP: 391_200_000,
          THA: 20_180_000,
          USA: 455_000_000,
        },
        2025,
        {
          note: words('BRN does not report, so this is what ', {
            CHN: 'CHN reports.',
            IDN: 'IDN reports.',
            IND: 'IND reports.',
            ITA: 'ITA reports.',
            KHM: 'KHM reports.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
            PAK: 'PAK reports.',
            SGP: 'SGP reports. Many companies there only pass the money on to other countries.',
            THA: 'THA reports.',
            USA: 'USA reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(14_997_074_780, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(43_237_474_800, 2025),
    growth: by.economy.growth.of(0.009839930946, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.04105, 2031, {
      note: 'Middle of the last three years of the forecast: 2.2, 6.6, 4.1%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(-0.00879, 2031, {
      note: 'Middle of the last three years of the forecast: -1.9, -0.9, -0.8%',
    }),
    inflation: by.economy.inflation.of(-0.003029944144, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.00949971, 2031, {
      note: 'Yearly projections: 2026 0.8%, 2027 0.9%, 2028 1.0%, 2029 1.0%, 2030 1.0%, 2031 1.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.008 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.009 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.01 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.01 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.01 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.01 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.2943466589, 2025),
    investment: by.economy.investment.worldBank.of(0.2797239176, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2555672368, 2025),
    exports: by.economy.exports.worldBank.of(0.7173787924, 2025),
    imports: by.economy.imports.worldBank.of(0.5215895022, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.3321, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(7.7051, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0434, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.2428, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.709, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.011814,
          mining: 0.39661,
          utilities: 0.0098064,
          construction: 0.023236,
          info_comms: 0.024176,
          real_estate: 0.032318,
          admin_support: 0.0062756,
          public_admin: 0.11685,
          education: 0.029161,
        },
        2025,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 1.251,
          mining: 0.07444,
          construction: 0.47,
          info_comms: 0.3071,
          real_estate: 0.02168,
          admin_support: 0.7612,
          public_admin: 0.8751,
          education: 0.8519,
          personal_household: 0.6857,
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
              admin_support: 'N,',
              public_admin: 'O,',
              education: 'P,',
              personal_household: 'S,',
            },
            ' 2024',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.BRN,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.BRN,
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.055, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: estimatedBy(method.profitOwnedAbroadIncome),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0501, 2026, {
      at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Equity Risk Premium, row Brunei',
    }),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.185, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.5864, employees: 0.2608, employers: 0.129, helping: 0.0238 },
      2020,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:8230, ECO_AGGREGATE_AGR, 2020',
        note: note.farmWorkersByStatus5,
      },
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
    povertyLine: by.households.povertyLine.of(5147, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 29.429 international dollars of 2021 a day',
      note: '29.43 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1335, 2025, {
      note: note.belowPovertyLine10,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.963, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.2464 }, 2011),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.486, 2013),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

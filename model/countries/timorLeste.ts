import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { foreignMoney } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { dollar } from '../money/dollar';

export const timorLeste = countryModel({
  name: 'Timor-Leste',
  code: 'TLS',
  region: 'Asia and the Pacific',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(1_418_517, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3311506555, '15_64': 0.6165563696, '65_plus': 0.05229297488 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(67.904, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(34.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(38.8, 2026, {
      note: 'At the age of 34.4, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(3.56, 2021),
    beliefs: by.population.beliefs.of({ other: 0.071, christian: 0.926, muslim: 0.005 }, 2022, {
      at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/tt, People and Society: Religions',
      note: 'The Factbook lists: Catholic 90.7%, other 7.1%, Protestant Evangelical 1.9%; less than 1%: Islam, Buddhist, Hindu (2022 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.TLS,
    netMigration: by.population.netMigration.of(0.00016, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(332_713, 2025),
    employed: by.work.employed.of(327_662, 2025),
    unemployed: by.work.unemployed.of(0.015181, 2025),
    outForAYear: by.work.outForAYear.of(0.051114, 2021, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:3050',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 35% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.35068, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.327425, 2021, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:3050',
    }),
    selfEmployed: by.work.selfEmployed.of(0.574845, 2025),
    informal: by.work.informal.of(0.80572, 2021, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:3050',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.70519, 2021, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:3050',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.428, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7764, 2021, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:3050',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00558,
        d2: 0.01185,
        d3: 0.01723,
        d4: 0.02284,
        d5: 0.03109,
        d6: 0.04976,
        d7: 0.09021,
        d8: 0.1401,
        d9: 0.211,
        d10: 0.4203,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0139, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey AA:7002, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0105, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey AA:7002, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.002149 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 29 primary teachers in 2024 and 675 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.TLS, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 331,
        '2': 57_244,
        '3': 8762,
        '4': 1638,
        '5': 80_579,
        '7': 17_614,
        '8': 9551,
        '96': 151_944,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.7296,
        '2': 0.3862,
        '3': 0.5069,
        '5': 0.6791,
        '6': 0.7662,
        '7': 0.8704,
        '8': 0.8038,
        '9': 0.8117,
      },
      2021,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, TLS, BA:3050, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.TLS,
    byIsic: table.jobs.byIsic.TLS,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0.495, y5: 0.989, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Timor-Leste, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.14',
          y5: '5 years of tenure: 4.29',
          y10: '10 years of tenure: 4.29',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 2, y5: 6, y10: 6 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Timor-Leste, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 8.67',
          y5: '5 years of tenure: 26',
          y10: '10 years of tenure: 26',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.2518, 2021, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:3050, 2021: 26.344 with an end date, 78.291 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.216, 2019),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.0928261, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 10.02% of GDP; over IMF WoRLD revenue G1 2024 (46.47% of GDP): 21.6% of the state income; times the state income of the WEO, 43.05% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.89289616, 2025),
    onWelfare: by.state.onWelfare.of(0.138314, 2012),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.074576478, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlookModelled.of(-0.46239595, 2025),
    debt: by.state.debt.imfOutlookModelled.of(0.1325064, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.031818, 2025, {
      note: "Interest bill 0.4% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (0.92% in 2022)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025.of(9.793, 2024, {
      at: 'section 6, Sovereign Wealth Funds, TLS: "the value of the fund stood at $18.27 billion"',
    }),
    fundAbroad: estimatedBy(method.fundAbroadRead),
    fundSpends: measured(
      share(0.03),
      from.ifswfTls.at(
        'Principle 2: "3% of the sum of the value of the Fund\'s holdings and the net present value of expected petroleum revenue"',
        2025,
        'Of the fund and of the oil still in the ground. Parliament may take out more.',
      ),
      method.fundRule,
    ),
    assetsAbroad: by.state.assetsAbroad.of(9.17, 2025, {
      note: 'End of 2025. loans and deposits 0.0, bonds 12.6, shares 6.3 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.18703, 2025),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: 'It has rules on revenue, debt. We have not read their numbers',
    }),
    fundTakesIn: measured(
      share({ all: 1 }),
      from.ifswfTls.at(
        'Principle 4: "All petroleum revenues initially enter the Fund before any transfers are made to the State Budget"',
        2025,
        'Oil production ended in 2025, so little comes in.',
      ),
      method.fundRule,
    ),
    fundGivesOut: measured(
      share({ return: 1 }),
      from.ifswfTls.at(
        'Principle 4: "Withdrawals are guided by the ESI"; "The National Parliament may approve an excess transfer"',
        2025,
        'A guide and no limit: parliament may take out more.',
      ),
      method.fundRule,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00882278,
        consumption: 0.046382,
        income: 0.00872015,
        profit: 0.017726,
        property: 0,
        social: 0,
        trade: 0.0111751,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 10.02% of GDP; this kind is ',
          {
            other: '9.5%',
            consumption: '50.0%',
            income: '9.4%',
            profit: '19.1%',
            trade: '12.0%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 17.2 million USD in 2024 for the central government, published by the OECD under heading 1300. That is 9.20% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: foreignMoney(
    dollar,
    from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Timor-Leste, row "No separate legal tender", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  ),

  money: {
    arrangement: by.money.arrangement.of({ foreign: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Timor-Leste, row "No separate legal tender", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.021, 2026, {
      note: 'From December to December: 2.6%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.00465, 2025),
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(51_960_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty TL',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.008688,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0388, 2023, {
      note: 'Exports of fuel 5.3% of GDP, imports 9.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0015, 2023),
    food: by.abroad.food.of(-0.113, 2023, {
      note: 'Exports of food 0.8% of GDP, imports 12.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0548002, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.101644, 2025),
    sentHome: by.abroad.sentHome.of(0.0949441, 2025),
    sentAway: by.abroad.sentAway.of(0.0619042, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of({ other: 0, EUR: 0, USD: 1 }, 2023, {
      note: 'Trade in goods. Its own money is the US dollar.',
    }),
    importsBilledIn: by.abroad.importsBilledIn.of({ other: 0, EUR: 0, USD: 1 }, 2023, {
      note: 'Trade in goods. Its own money is the US dollar.',
    }),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0361, fuel: 0.1779, metals: 0.0001 },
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
      { food: 0.2264, fuel: 0.1718, metals: 0.0026 },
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
      {
        all: 10.41,
        bonds: 6.116,
        derivatives: 0,
        direct: 0.005331,
        loans: 0.8017,
        reserves: 0.3908,
        shares: 3.099,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.04, bonds: 0, derivatives: 0, direct: 0.7345, loans: 0.3052, shares: 0 },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.2629,
        bonds: 0.2087,
        direct: 0,
        loans: 0.0005562,
        reserves: 0.009759,
        shares: 0.04386,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.1695, bonds: 0, direct: 0.1574, loans: 0.0121, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.08063, EUR: 0, USD: 0.9194 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other: 'guarantees. 8% is in yen.',
            EUR: 'guarantees.',
            USD: 'guarantees. This is its own money.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
  },

  links: {
    sellsTo: table.links.sellsTo.TLS,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: -1100000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart TLS, sum of 66 small pairs',
        note: 'All pairs come to 0 billion dollars, and the total of direct investment abroad in the record by kind to 0 billion dollars (2025), a difference of -0 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ PRT: 6_380_000 }, 2025, {
        at: 'IMF DIP, PRT, reported, INWD_D_NETLA_FALL_ALL, counterpart TLS, 2025',
        note: 'TLS does not report, so this is what PRT reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(2_000_599_600, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(6_983_806_447, 2025),
    growth: by.economy.growth.of(0.0691593204, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.033, 2031, {
      note: 'Middle of the last three years of the forecast: 3.5, 3.3, 3.2%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.028, 2031, {
      note: 'Middle of the last three years of the forecast: 2.8, 2.8, 2.8%',
    }),
    inflation: by.economy.inflation.of(0.004283228483, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0204997, 2031),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.021 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.022 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.8076114781, 2025),
    investment: by.economy.investment.worldBank.of(0.2594969528, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.6080277633, 2025),
    exports: by.economy.exports.worldBank.of(0.10560359, 2025),
    imports: by.economy.imports.worldBank.of(0.7880823829, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.31095, 2025, { note: note.labourShare }),
    wearsOutWithoutHomes: estimatedBy(method.fillMedian),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.3473, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.16988,
          mining: 0.13146,
          utilities: 0.0001812,
          construction: 0.088113,
          info_comms: 0.013948,
          real_estate: 0.097639,
        },
        2023,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1200, ISIC rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D+E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
            },
            ' over B.1*g, 2023',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.TLS,
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShareFill),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1041, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1713, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.118 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.689 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.037, 2023),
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
      { alone: 0.6878, employees: 0.05684, employers: 0.006363, helping: 0.249 },
      2021,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:3050, ECO_AGGREGATE_AGR, 2021',
        note: note.farmWorkersByStatus3,
      },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.745, 2008),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0404,
        d2: 0.0538,
        d3: 0.0629,
        d4: 0.0713,
        d5: 0.08,
        d6: 0.0891,
        d7: 0.1006,
        d8: 0.1177,
        d9: 0.1442,
        d10: 0.2398,
      },
      2014,
      {
        at: words('PIP pip endpoint, survey TLSLS 2014.31, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2014, 12 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.2865, 2014, {
      at: 'PIP pip endpoint, survey TLSLS 2014.31, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2014, 12 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0404,
        d2: 0.0538,
        d3: 0.0629,
        d4: 0.0713,
        d5: 0.08,
        d6: 0.0891,
        d7: 0.1006,
        d8: 0.1177,
        d9: 0.1442,
        d10: 0.2398,
      },
      2014,
      {
        at: words(
          'PIP pip endpoint, survey TLSLS 2014.31, welfare_type=consumption; ',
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
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2014, 12 years old: it may no longer show how income is shared today',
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
    povertyLine: by.households.povertyLine.of(728.9, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2014, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.4859, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2014, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.004911,
        couple_children: 0.4945,
        couple: 0.01544,
        parent_alone: 0.01523,
        wider: 0.4699,
      },
      2016,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:3050, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2016',
        ),
        note: words('People aged 25 to 54, at work or ', {
          alone: 'not. The ILO marks it as unreliable (U)',
          rest: 'not',
        }),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8177,
          couple_children: 0.9724,
          couple: 0.7822,
          parent_alone: 1,
          wider: 0.8259,
        },
        women: { couple_children: 0.798, couple: 0.9647, parent_alone: 0.937, wider: 0.6804 },
      },
      2016,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:3050, ',
          {
            'men.alone': 'SEX_M, HHT_AGGREGATE_O,',
            'men.couple_children': 'SEX_M, HHT_AGGREGATE_K,',
            'men.couple': 'SEX_M, HHT_AGGREGATE_C,',
            'men.parent_alone': 'SEX_M, HHT_AGGREGATE_L,',
            'men.wider': 'SEX_M, HHT_AGGREGATE_E,',
            'women.couple_children': 'SEX_F, HHT_AGGREGATE_K,',
            'women.couple': 'SEX_F, HHT_AGGREGATE_C,',
            'women.parent_alone': 'SEX_F, HHT_AGGREGATE_L,',
            'women.wider': 'SEX_F, HHT_AGGREGATE_E,',
          },
          ' 2016',
        ),
        note: {
          'men.alone': 'Aged 25 to 54. The ILO marks it as unreliable (U)',
          rest: 'Aged 25 to 54',
        },
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.3504, 2021),
    electricity: by.households.electricity.of(0.943, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0301 }, 2022),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(4.066, 2015),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

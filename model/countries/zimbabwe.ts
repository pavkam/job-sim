import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const zimbabwe = countryModel({
  name: 'Zimbabwe',
  code: 'ZWE',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(16_950_795, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4028358552, '15_64': 0.5615493846, '65_plus': 0.03561476025 },
      2025,
    ),
    births: by.population.births.of(0.029891, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.025, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0558, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0686, 2024),
    yearsOfLife: by.population.yearsOfLife.of(63.064, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(34.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.1, 2026, {
      note: 'At the age of 34.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(17.34, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.065, christian: 0.853, unaffiliated: 0.083 },
      2022,
      {
        at: 'The World Factbook, edition of January 2026, africa/zi, People and Society: Religions',
        note: 'The Factbook lists: Apostolic Sect 40.3%, Pentecostal 17%, Protestant 13.8%, other Christian 7.8%, Roman Catholic 6.4%, African traditionalist 5%, other 1.5% (includes Muslim, Jewish, Hindu), none 8.3% (2022 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { BWA: 0.0093, GBR: 0.0305, MOZ: 0.2954, MWI: 0.2607, ZAF: 0.0474, ZMB: 0.0762 },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00697, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(6_321_810, 2025),
    employed: by.work.employed.of(5_742_479, 2025),
    unemployed: by.work.unemployed.of(0.09164, 2025),
    outForAYear: by.work.outForAYear.of(0.482014, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1823',
      note: note.longTermUnemployedShare4,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.62454, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.0711, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:1823',
    }),
    selfEmployed: by.work.selfEmployed.of(0.704777, 2025),
    informal: by.work.informal.of(0.84306, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1823',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.68044, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1823',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.305, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.4963, 2023, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1823',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00153,
        d2: 0.0034,
        d3: 0.00571,
        d4: 0.0081,
        d5: 0.0109,
        d6: 0.01578,
        d7: 0.02515,
        d8: 0.05527,
        d9: 0.1732,
        d10: 0.701,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0113, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:1823, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0057, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:1823, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.08552, middle: 0.09201, small: 0.8225 },
      2019,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:1823, making, building, mines and power, and market services, 2019',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 105,627 with unknown size. The shares cover 1,176,207 with a known size. ILO flags 10–19, 20–49 in construction as unreliable (U).',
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
    hours: withRest(table.jobs.hours.ZWE, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 119_692,
        '2': 293_824,
        '3': 110_681,
        '4': 52_403,
        '5': 784_106,
        '7': 381_470,
        '8': 179_923,
        '96': 3_820_381,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.2208,
        '2': 0.1404,
        '3': 0.1639,
        '4': 0.1832,
        '5': 0.5931,
        '7': 0.526,
        '8': 0.6108,
        '9': 0.7815,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, ZWE, BA:1823, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        C: 0.031,
        E: 0.6356,
        F: 0.0529,
        G: 0.0169,
        J: 0,
        M: 0.4239,
        N: 0.1682,
        O: 0.9273,
        P: 0.7339,
        Q: 0.4842,
        T: 0,
      },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, ZWE, BA:1823, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.ZWE,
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
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 3, y5: 3, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Zimbabwe, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 13 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 2.5, y10: 5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Zimbabwe, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 10.83',
          y10: '10 years of tenure: 21.67',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.1609, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1823, 2025: 172.02 with an end date, 896.778 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.196, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.009, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: estimatedBy(method.stateTaxCoverage),
    spends: by.state.spends.imfOutlook.of(0.14198524, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0094662845, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(0.00124699, 2025),
    debt: by.state.debt.imfOutlook.of(0.37964443, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.013661, 2025, {
      note: 'Interest bill 0.5% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.03232, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: withRest(
      by.taxation.brings.imfWorld.of(
        {
          other: 0.00610198,
          consumption: 0.0720721,
          income: 0.0278627,
          profit: 0.0132988,
          property: 0,
          trade: 0.00875842,
        },
        2025,
        {
          at: words(
            'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions estimated as 0% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 11.59% of GDP; this kind is ',
            {
              other: '4.8%',
              consumption: '56.2%',
              income: '21.7%',
              profit: '10.4%',
              property: '0.0%',
              trade: '6.8%',
            },
            ' of the taxes, applied to tax_revenue',
          ),
        },
      ),
      estimatedBy(method.stateTaxCoverage),
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Zimbabwean gold',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Zimbabwe, row "Other managed arrangement", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ managed: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Zimbabwe, row "Other managed arrangement", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Zimbabwe, row "Other managed arrangement", column "Monetary aggregate target"',
      note: note.managedAgainst3,
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Zimbabwe, row "Other managed arrangement", column "Monetary aggregate target"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.04018, 2026, {
      note: note.inflationThisYear7,
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0624, 2025),
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(502_800_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty ZW',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.09629,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0403, 2025, {
      note: 'Exports of fuel 0.5% of GDP, imports 4.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0493, 2025, {
      note: 'Exports of ores and metals 5.1% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0053, 2025, {
      note: 'Exports of food 3.3% of GDP, imports 3.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00573582, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0106273, 2025),
    sentHome: by.abroad.sentHome.of(0.0690657, 2025),
    sentAway: by.abroad.sentAway.of(0.00125488, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.007923, EUR: 0.001087, own: 0.0001851, USD: 0.9908 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.283, EUR: 0.06578, own: 0.011, USD: 0.6402 },
      2023,
      { note: note.importsBilledIn5 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1783, fuel: 0.0249, metals: 0.3134 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1515, fuel: 0.1859, metals: 0.0075 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.01168 }, 2024),
    earns: by.abroad.earns.of({ all: 0.0001305, direct: 0.0001305 }, 2025, {
      at: words(
        'IMF BOP, ZWE, CD_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    pays: by.abroad.pays.of({ all: 0.01043, direct: 0.006154, loans: 0.004281 }, 2025, {
      at: words(
        'IMF BOP, ZWE, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.2828, EUR: 0.1631, USD: 0.5541 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 2% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of(
        { eu_eastern_and_southern_africa_states: 2012 },
        2026,
        { note: note.inTradeAgreement16 },
      ),
      by.abroad.agreements.ukPreferentialTariffs.of(
        { uk_eastern_and_southern_africa_states: 2021 },
        2026,
        {
          note: 'United Kingdom - Eastern and Southern Africa States: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
        },
      ),
    ),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 152_200_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart ZWE, sum of 69 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { MUS: 914_100_000, NLD: -96350000, ZAF: 634_900_000 },
        2025,
        {
          note: words('ZWE does not report, so this is what ', {
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
            NLD: 'NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
            ZAF: 'ZAF reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(48_763_723_500, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(109_932_484_800, 2025),
    growth: by.economy.growth.of(0.08287030053, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.04202, 2031, {
      note: 'Middle of the last three years of the forecast: 4.2, 4.2, 4.2%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.06931, 2031, {
      note: 'Middle of the last three years of the forecast: 6.9, 6.9, 6.9%',
    }),
    inflation: by.economy.inflation.of(1.047051706, 2022),
    inflationExpected: by.economy.inflationExpected.of(0.061358, 2031, {
      note: 'Yearly projections: 2026 4.0%, 2027 5.0%, 2028 7.0%, 2029 6.9%, 2030 6.9%, 2031 6.9%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.040182 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.049986 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.070457 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.069309 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.069309 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.069309 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.8068542034, 2025),
    investment: by.economy.investment.worldBank.of(0.06954621118, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.127532452, 2025),
    exports: by.economy.exports.worldBank.of(0.1893322447, 2025),
    imports: by.economy.imports.worldBank.of(0.1988806358, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.60333, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.3884, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0613, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.064, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.11108793761249915,
          mining: 0.15939928958368182,
          utilities: 0.03388216799102882,
          construction: 0.021022667867379743,
          info_comms: 0.017083010207046258,
          real_estate: 0.04820673507584347,
          admin_support: 0.00881605701792366,
          public_admin: 0.0504993993436222,
          education: 0.03424606650265481,
          arts_sport: 0.0015965434405264822,
          personal_household: 0.023176769538541815,
        },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, 2025, ISIC Rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D and E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              admin_support: 'N',
              public_admin: 'O',
              education: 'P',
              arts_sport: 'R',
              personal_household: 'S and T',
            },
            ' over B.1*g.',
          ),
        },
      ),
      estimatedBy(method.industryAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.ZWE,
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
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.4636, 2025, {
      note: note.lendingRateCompanies4,
    }),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0203, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.008 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.3967 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0001, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.159, 2026),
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
      { alone: 0.8558, employees: 0.1183, employers: 0.01483, helping: 0.01107 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1823, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0194,
        d2: 0.0283,
        d3: 0.0358,
        d4: 0.0436,
        d5: 0.0534,
        d6: 0.0663,
        d7: 0.0828,
        d8: 0.109,
        d9: 0.1559,
        d10: 0.4055,
      },
      2019,
      {
        at: words('PIP pip endpoint, survey PICES 2019, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.5026, 2019, {
      at: 'PIP pip endpoint, survey PICES 2019, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0194,
        d2: 0.0283,
        d3: 0.0358,
        d4: 0.0436,
        d5: 0.0534,
        d6: 0.0663,
        d7: 0.0828,
        d8: 0.109,
        d9: 0.1559,
        d10: 0.4055,
      },
      2019,
      {
        at: words(
          'PIP pip endpoint, survey PICES 2019, welfare_type=consumption; ',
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
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(407.6, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2019, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.4653, 2025, {
      note: note.belowPovertyLine4,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.4164, 2024),
    electricity: by.households.electricity.of(0.62, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.2226 }, 2002),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(6.758, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { westAfricanFranc } from '../money/westAfricanFranc';

export const benin = countryModel({
  name: 'Benin',
  code: 'BEN',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(14_814_460, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4125953768, '15_64': 0.5558740769, '65_plus': 0.03153054622 },
      2025,
    ),
    births: by.population.births.of(0.033419, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.042, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0402, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0498, 2024),
    yearsOfLife: by.population.yearsOfLife.of(60.961, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.3, 2026, {
      note: note.yearsLeftAtMiddleAge2,
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.12, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.168, christian: 0.485, muslim: 0.277, unaffiliated: 0.058 },
      2013,
      {
        at: 'The World Factbook, edition of January 2026, africa/bn, People and Society: Religions',
        note: 'The Factbook lists: Muslim 27.7%, Roman Catholic 25.5%, Protestant 13.5% (Celestial 6.7%, Methodist 3.4%, other Protestant 3.4%), Vodoun 11.6%, other Christian 9.5%, other traditional religions 2.6%, other 2.6%, none 5.8% (2013 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        BFA: 0.0328,
        CIV: 0.0871,
        COG: 0.0103,
        FRA: 0.0036,
        GHA: 0.0412,
        MLI: 0.0089,
        NER: 0.1981,
        NGA: 0.221,
        TCD: 0.0026,
        TGO: 0.2879,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.0001, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(6_595_059, 2025),
    employed: by.work.employed.of(6_488_546, 2025),
    unemployed: by.work.unemployed.of(0.01615, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.75787, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.023414, 2022, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BB:426',
    }),
    selfEmployed: by.work.selfEmployed.of(0.798023, 2025),
    informal: by.work.informal.of(0.96347, 2022, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BB:426',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.93754, 2022, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:426',
    }),
    averagePay: by.work.averagePay.of(1628.316, 2022, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BB:426 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.363, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7098, 2022, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:426',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00707,
        d2: 0.01407,
        d3: 0.02207,
        d4: 0.03397,
        d5: 0.04897,
        d6: 0.06655,
        d7: 0.08762,
        d8: 0.1172,
        d9: 0.1721,
        d10: 0.4304,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.1841, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BB:426, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0138, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BB:426, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.hoursFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.00047 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.010042 }, 2022, {
          at: 'SE.PRM.TCHR 2022 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 59,742 primary teachers in 2022 and 5,418 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 43_480,
        '2': 180_292,
        '3': 91_851,
        '4': 67_178,
        '5': 1_942_371,
        '7': 946_247,
        '8': 235_616,
        '96': 2_981_513,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.4888,
        '2': 0.5422,
        '3': 0.739,
        '4': 0.4666,
        '5': 0.9421,
        '6': 1,
        '7': 0.9768,
        '8': 0.9077,
        '9': 0.9383,
      },
      2022,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, BEN, BB:426, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.BEN,
    byIsic: table.jobs.byIsic.BEN,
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
    severance: by.jobLoss.severance.of({ y1: 0.3, y5: 1.5, y10: 3.25 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Benin, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1.3',
          y5: '5 years of tenure: 6.5',
          y10: '10 years of tenure: 14.08',
        },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.091, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.001, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.140604, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 13.22% of GDP; over IMF WoRLD revenue G1 2024 (14.99% of GDP): 88.2% of the state income; times the state income of the WEO, 15.95% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.18640279, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.004894892, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.02695174, 2025),
    debt: by.state.debt.imfOutlook.of(0.5930222, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.033723, 2025, {
      note: 'Interest bill 2.0% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0, 2023),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: by.state.invests.wbInvestmentByOwner.of(0.02509, 2025),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: note.budgetRuleState3,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0209156,
        consumption: 0.0488244,
        income: 0.00427847,
        profit: 0.0193343,
        property: 0,
        social: 0,
        trade: 0.0472508,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 13.22% of GDP; this kind is ',
          {
            other: '14.9%',
            consumption: '34.7%',
            income: '3.0%',
            profit: '13.8%',
            trade: '33.6%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: westAfricanFranc,

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Benin, row "Conventional peg", column "Exchange rate anchor, euro", WAEMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.00788, 2026),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(6_521_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BJ',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.05496,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0259, 2024, {
      note: 'Exports of fuel 0.0% of GDP, imports 2.6%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0015, 2024),
    food: by.abroad.food.of(-0.1049, 2025, {
      note: 'Exports of food 2.6% of GDP, imports 13.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0104751, 2024),
    travellersSpend: by.abroad.travellersSpend.of(0.00233075, 2024),
    sentHome: by.abroad.sentHome.of(0.0146488, 2023),
    sentAway: by.abroad.sentAway.of(0.00467994, 2023),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.00801, EUR: 0.9383, USD: 0.05365 },
      2023,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 9.537e-9, EUR: 0.947, USD: 0.05296 },
      2023,
      { note: note.importsBilledIn6 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.2857, fuel: 0, metals: 0.002 },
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
      { food: 0.277, fuel: 0.1432, metals: 0.0064 },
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
      {
        all: 0.3693,
        bonds: 0.1884,
        derivatives: 0,
        direct: 0.03294,
        loans: 0.1171,
        reserves: 0.02301,
        shares: 0.007912,
      },
      2023,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.8185,
        bonds: 0.1939,
        derivatives: 0,
        direct: 0.2236,
        loans: 0.4007,
        shares: 0.0003023,
      },
      2023,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01104,
        bonds: 0.01056,
        direct: 0.0001259,
        loans: 0.0002219,
        reserves: 0,
        shares: 0.0001325,
      },
      2023,
    ),
    pays: by.abroad.pays.of(
      { all: 0.02539, bonds: 0.0105, direct: 0.006222, loans: 0.008535, shares: 0.0001357 },
      2023,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1631, EUR: 0.5604, USD: 0.2765 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of({ ecowas: 1995, gstp: 1989, waemu: 2000 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { ecowas: '36,', gstp: '146,', waemu: '97,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: {
        ecowas: 'Economic Community of West African States (ECOWAS): a customs union.',
        gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
        waemu: 'West African Economic and Monetary Union (WAEMU): a customs union.',
      },
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.BEN,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 52_290_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart BEN, sum of 67 small pairs',
        note: 'All pairs come to 0.1 billion dollars, and the total of direct investment abroad in the record by kind to 1 billion dollars (2023), a difference of -0.8 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ CIV: 45_780_000, NLD: -34080000 }, 2025, {
        note: words('BEN does not report, so this is what ', {
          CIV: 'CIV reports.',
          NLD: 'NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
        }),
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ FRA: 80_330_000 }, 2023, {
        at: 'IMF DIP, FRA, reported, INWD_D_NETLA_FALL_ALL, counterpart BEN, 2023',
        note: 'BEN does not report, so this is what FRA reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(29_088_701_140, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(84_234_647_630, 2025),
    growth: by.economy.growth.of(0.08072392431, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.06721, 2031, {
      note: 'Middle of the last three years of the forecast: 6.7, 6.7, 6.7%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02046, 2031),
    inflation: by.economy.inflation.of(0.01101552479, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0179703, 2031, {
      note: 'Yearly projections: 2026 0.8%, 2027 2.0%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.0078819 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.02 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.636640908, 2025),
    investment: by.economy.investment.worldBank.of(0.2710973253, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1067301209, 2025),
    exports: by.economy.exports.worldBank.of(0.2201908721, 2025),
    imports: by.economy.imports.worldBank.of(0.2895312383, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.39954, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.0669, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0504, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.023, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.28123,
          mining: 0.0033834,
          utilities: 0.0075369,
          construction: 0.044728,
          info_comms: 0.023428,
          real_estate: 0.042028,
          admin_support: 0.0047481,
          public_admin: 0.062184,
          education: 0.042057,
        },
        2025,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        { agri: 0.009457, mining: 0.08499, construction: 0.1561, public_admin: 0.7256 },
        2016,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
            { agri: 'A,', mining: 'B,', construction: 'F,', public_admin: 'O,' },
            ' 2016',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.BEN,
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
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0625, 2021),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0091, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0055 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6005 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0004, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.101, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.3, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.24276, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.5148, employees: 0.0292, employers: 0.004055, helping: 0.4519 },
      2022,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BB:426, ECO_AGGREGATE_AGR, 2022' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.381, 2019),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0311,
        d2: 0.0452,
        d3: 0.0548,
        d4: 0.0643,
        d5: 0.0743,
        d6: 0.0863,
        d7: 0.1011,
        d8: 0.1197,
        d9: 0.1517,
        d10: 0.2716,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey EHCVM 2021.75, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.344, 2021, {
      at: 'PIP pip endpoint, survey EHCVM 2021.75, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0311,
        d2: 0.0452,
        d3: 0.0548,
        d4: 0.0643,
        d5: 0.0743,
        d6: 0.0863,
        d7: 0.1011,
        d8: 0.1197,
        d9: 0.1517,
        d10: 0.2716,
      },
      2021,
      {
        at: words(
          'PIP pip endpoint, survey EHCVM 2021.75, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(527.3, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.604 international dollars of 2021 a day',
      note: '3.60 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3321, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02933,
        couple_children: 0.5452,
        couple: 0.02386,
        parent_alone: 0.05826,
        wider: 0.3433,
      },
      2022,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:426, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2022',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9224,
          couple_children: 0.9823,
          couple: 0.956,
          parent_alone: 0.9647,
          wider: 0.9107,
        },
        women: {
          alone: 0.9121,
          couple_children: 0.8594,
          couple: 0.877,
          parent_alone: 0.9702,
          wider: 0.8622,
        },
      },
      2022,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:426, ',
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
          ' 2022',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.3398, 2024),
    electricity: by.households.electricity.of(0.59, 2024),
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
    murders: by.crime.murders.of(1.127, 2017),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

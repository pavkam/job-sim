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

export const papuaNewGuinea = countryModel({
  name: 'Papua New Guinea',
  code: 'PNG',
  region: 'Asia and the Pacific',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(10_762_817, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3314560212, '15_64': 0.6326632702, '65_plus': 0.03588070855 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(66.256, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(36.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.5, 2026, {
      note: 'At the age of 36.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(1.82, 2021),
    beliefs: by.population.beliefs.of({ other: 0.045, christian: 0.956 }, 2011, {
      at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/pp, People and Society: Religions',
      note: 'The Factbook lists: Protestant 64.3% (Evangelical Lutheran 18.4%, Seventh Day Adventist 12.9%, Pentecostal 10.4%, United Church 10.3%, Evangelical Alliance 5.9%, Anglican 3.2%, Baptist 2.8%, Salvation Army 0.4%), Roman Catholic 26%, other Christian 5.3%, non-Christian 1.4%, unspecified 3.1% (2011 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.PNG,
    netMigration: by.population.netMigration.of(0.00157, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(3_810_696, 2025),
    employed: by.work.employed.of(3_711_180, 2025),
    unemployed: by.work.unemployed.of(0.026115, 2025),
    outForAYear: estimatedBy(method.fillClusterMedian),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.5296, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.738663, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.29, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: estimatedBy(method.payFromTenths),
    bestPaidTenthFrom: estimatedBy(method.payFromTenths),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00586,
        d2: 0.01153,
        d3: 0.01831,
        d4: 0.02848,
        d5: 0.04131,
        d6: 0.05852,
        d7: 0.08242,
        d8: 0.1159,
        d9: 0.171,
        d10: 0.4667,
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
    bornAbroad: by.work.bornAbroad.of(0.004, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BX:16221, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.hoursFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000171 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.016677 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2016 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 53,286 primary teachers in 2024 and 8,607 pre-primary teachers in 2016, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 81_605,
        '2': 377_652,
        '3': 103_667,
        '4': 67_070,
        '5': 891_165,
        '7': 208_223,
        '8': 161_386,
        '96': 1_820_412,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.PNG,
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
    notice: by.jobLoss.notice.of({ y1: 0.462, y5: 0.923, y10: 0.923 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Papua New Guinea, Notice period for redundancy dismissal, ',
        { y1: '1 year of tenure: 2', y5: '5 years of tenure: 4', y10: '10 years of tenure: 4' },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.4, y5: 2, y10: 4 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Papua New Guinea, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1.73',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 17.33',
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
    pensionReaches: by.leavingWork.pensionReaches.of(0.019, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.157816, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 15.54% of GDP; over IMF WoRLD revenue G1 2024 (16.77% of GDP): 92.7% of the state income; times the state income of the WEO, 17.02% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.19133939, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0210291815, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.02110465, 2025),
    debt: by.state.debt.imfOutlook.of(0.51624346, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.486903, 2024),
    interestPaid: by.state.interestPaid.worldBank.of(0.047968, 2025, {
      note: "Interest paid by the central government, 2.5% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (4.78% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.4869, banks: 0.2448, central_bank: 0.02942, funds: 0.1503, others: 0.08862 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, PNG, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: public_debt_held_abroad 2024',
        note: {
          abroad: 'The record public_debt_held_abroad, 2024.',
          others: 'What is left of the debt.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of({ other: 0.4869, own: 0.5131 }, 2024),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00000234669,
        consumption: 0.0448106,
        income: 0.0376133,
        profit: 0.0681611,
        property: 0.000631901,
        social: 0,
        trade: 0.00659646,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 15.54% of GDP; this kind is ',
          {
            consumption: '28.4%',
            income: '23.8%',
            profit: '43.2%',
            property: '0.4%',
            trade: '4.2%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Papua new Guinean kina',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.04, 2025, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2025-M03',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Papua New Guinea, row "Crawl-like arrangement", column "Monetary aggregate target"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Papua New Guinea, row "Crawl-like arrangement", column "Monetary aggregate target"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Papua New Guinea, row "Crawl-like arrangement", column "Monetary aggregate target"',
    }),
    bankSteers: by.money.bankSteers.of({ money: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.048, 2026, {
      note: 'From December to December: 6.3%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.00263, 2024),
    capital: by.banks.capital.of(0.1234, 2023),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.05418901926, 2023),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_233_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty PG',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.01594,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(0.1807, 2024, {
      note: 'Exports of fuel 20.8% of GDP, imports 2.8%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.1448, 2024, {
      note: 'Exports of ores and metals 14.6% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0437, 2024, {
      note: 'Exports of food 7.1% of GDP, imports 2.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00000440969, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00295533, 2025),
    sentHome: by.abroad.sentHome.of(0.000263141, 2025),
    sentAway: by.abroad.sentAway.of(0.00054046, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.186, EUR: 0.0026, own: 0.2724, USD: 0.539 },
      2024,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.4666, EUR: 0.0199, own: 0.0206, USD: 0.4929 },
      2024,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1824, fuel: 0.4304, metals: 0.3048 },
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
      { food: 0.1172, fuel: 0.1104, metals: 0.0068 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.1249 }, 2025),
    earns: by.abroad.earns.of(
      { all: 0.002617, bonds: 0, direct: 0.000003056, loans: 0.002614, reserves: 0, shares: 0 },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.03138, bonds: 0, direct: 0.02575, loans: 0.005638, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.411, EUR: 0.01543, USD: 0.5735 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 6% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        { australia_papua_new_guinea: 1977, msg: 1994, picta: 2003 },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            { australia_papua_new_guinea: '139,', msg: '98,', picta: '582,' },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            australia_papua_new_guinea:
              'Australia - Papua New Guinea (PATCRA): free trade in goods.',
            msg: 'Melanesian Spearhead Group (MSG): lower customs on some goods.',
            picta: 'Pacific Island Countries Trade Agreement (PICTA): free trade in goods.',
          },
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_pacific_states: 2009 }, 2026, {
        at: 'Table "Agreements in place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/pacific_en, "the entry into force of the agreement with Papua New Guinea in 2009"',
        note: 'EU - Pacific States: free trade in goods.',
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_pacific_states: 2021 }, 2026, {
        note: note.inTradeAgreement127,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.PNG,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 31_880_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart PNG, sum of 67 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ SLB: 260_300_000 }, 2025, {
        at: 'IMF DIP, SLB, reported, INWD_D_NETLA_FALL_ALL, counterpart PNG, 2025',
        note: 'PNG does not report, so this is what SLB reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(33_105_616_140, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(56_431_939_920, 2025),
    growth: by.economy.growth.of(0.06213934002, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.031, 2031, {
      note: 'Middle of the last three years of the forecast: 3.1, 3.1, 3.1%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.04134, 2031, {
      note: 'Middle of the last three years of the forecast: 4.1, 4.1, 4.1%',
    }),
    inflation: by.economy.inflation.of(0.04421413642, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0464975, 2031, {
      note: 'Yearly projections: 2026 4.8%, 2027 5.1%, 2028 4.5%, 2029 4.5%, 2030 4.5%, 2031 4.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.048 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.051 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.045 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.045 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.045 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.045 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.583958, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.0753251, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.227642, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.476082, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.367239, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.32566, 2025),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.2739, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.16974,
          mining: 0.27864,
          utilities: 0.0099494,
          construction: 0.063411,
          info_comms: 0.014695,
          real_estate: 0.059712,
          admin_support: 0.074607,
          public_admin: 0.047869,
          education: 0.02661,
        },
        2018,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: estimatedBy(method.fillMedian),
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
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0829, 2024),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0652, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.044 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6743 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0003, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.0739393, 2017, {
      note: 'Newest year published is 2017',
    }),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.113, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.3, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.44163, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0187,
        d2: 0.0321,
        d3: 0.0441,
        d4: 0.0558,
        d5: 0.0685,
        d6: 0.0831,
        d7: 0.0999,
        d8: 0.1245,
        d9: 0.1635,
        d10: 0.3099,
      },
      2009,
      {
        at: words('PIP pip endpoint, survey HIES 2009.67, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2009, 17 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.4185, 2009, {
      at: 'PIP pip endpoint, survey HIES 2009.67, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2009, 17 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0187,
        d2: 0.0321,
        d3: 0.0441,
        d4: 0.0558,
        d5: 0.0685,
        d6: 0.0831,
        d7: 0.0999,
        d8: 0.1245,
        d9: 0.1635,
        d10: 0.3099,
      },
      2009,
      {
        at: words(
          'PIP pip endpoint, survey HIES 2009.67, welfare_type=consumption; ',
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
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2009, 17 years old: it may no longer show how income is shared today',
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
    povertyLine: by.households.povertyLine.of(872.1, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.001 international dollars of 2021 a day',
      note: '3.00 a day in international dollars of 2021. The newest survey is of 2009, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.4343, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2009, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02112,
        couple_children: 0.502,
        couple: 0.03386,
        parent_alone: 0.03498,
        wider: 0.4081,
      },
      2022,
      {
        at: words(
          'GED_TWAP_HHT_NB, BX:16221, ',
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
          alone: 0.655,
          couple_children: 0.6851,
          couple: 0.6963,
          parent_alone: 0.7764,
          wider: 0.637,
        },
        women: {
          alone: 0.7111,
          couple_children: 0.6188,
          couple: 0.6284,
          parent_alone: 0.6975,
          wider: 0.5962,
        },
      },
      2022,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BX:16221, ',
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
    online: by.households.online.of(0.1881, 2024),
    electricity: by.households.electricity.of(0.433, 2024),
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
    murders: by.crime.murders.of(9.34, 2010),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

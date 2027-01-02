import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { calendarYear, joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const ukraine = countryModel({
  name: 'Ukraine',
  code: 'UKR',
  region: 'Europe and Central Asia',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(38_980_376, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1369438671, '15_64': 0.6733387503, '65_plus': 0.1897173825 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(74.692, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(48.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(30, 2026, {
      note: 'At the age of 48.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(21.21, 2021),
    cameFrom: table.population.cameFrom.UKR,
    netMigration: by.population.netMigration.of(-0.01153, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(22_750_457, 2021),
    employed: by.work.employed.of(20_513_177, 2021),
    unemployed: by.work.unemployed.of(0.09834, 2021),
    outForAYear: by.work.outForAYear.of(0.250642, 2021, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:475',
      note: note.longTermUnemployedShare6,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.60523, 2021),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.220684, 2021),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.512, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    bornAbroad: by.work.bornAbroad.of(0.0098, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey BA:475, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.402, 2020, {
      at: 'ILR_CBCT_NOC_RT_A (DA:5913), 2020',
    }),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.4847, middle: 0.1227, small: 0.3926 },
      2024,
      {
        at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, UA, 2024',
        note: 'Everyone who works in a company, by the size of the whole company. Without farms and the state. The published size classes add to 98.7% of the published total. The shares use the sum of those classes. The reason for the difference is unknown.',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.006495 }, 2023),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursOfGroup, method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 1_654_870,
        '2': 3_694_294,
        '3': 2_421_857,
        '4': 643_508,
        '5': 3_363_435,
        '7': 2_504_032,
        '8': 2_310_609,
        '96': 3_920_572,
      },
      2021,
    ),
    stateByIsic: estimatedBy(method.fillMedian),
    byIsic: table.jobs.byIsic.UKR,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: estimatedBy(method.benefitLaws),
    benefitMonths: estimatedBy(method.benefitLaws),
    benefitPaidMonths: estimatedBy(method.lastPayment),
    benefitReaches: by.jobLoss.benefitReaches.of(0.17, 2018, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: withRest(
      measured(
        share({ m4: 0 }),
        from.benefitLawUkr.at(
          '"від 18 до 24 років - 70 відсотків"; "тривалість виплати допомоги по безробіттю не може перевищувати 90 календарних днів"; "максимальний розмір допомоги по безробіттю не може перевищувати розміру мінімальної заробітної плати"',
          2022,
          'The rule under martial law. The minimum wage is the most that is paid and decides at average pay. Before the war it was a year. The same at five years',
        ),
        method.benefitLaws,
      ),
      estimatedBy(method.benefitLaws),
    ),
    notice: by.jobLoss.notice.of({ y1: 2, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Ukraine, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 8.67 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 1, y10: 1 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Ukraine, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 4.33 weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.962, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.352373, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 33.66% of GDP; over IMF WoRLD revenue G1 2024 (54.06% of GDP): 62.3% of the state income; times the state income of the WEO, 56.60% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.74184935, 2025),
    onWelfare: by.state.onWelfare.of(0.144942, 2023),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00133288, 2023),
    onHealth: by.state.onHealth.of(0.0427551651, 2021),
    onPolice: by.state.onPolice.of(0.0551314, 2023),
    onPrisons: by.state.onPrisons.of(0.00134154, 2023),
    balance: by.state.balance.imfOutlook.of(-0.17587251, 2025),
    debt: by.state.debt.imfOutlook.of(1.0711901, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.044243, 2024, {
      note: "Interest paid by the central government, 4.0% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (3.73% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(6.1, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, UKR: "Ukraine does not currently operate a sovereign wealth fund."',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.7255, banks: 0.11, central_bank: 0.07322, funds: 0.01484, others: 0.07644 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, UKR, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          others: 'What is left of the debt.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0000562637,
        consumption: 0.143329,
        income: 0.0797421,
        profit: 0.04086,
        property: 0.00683321,
        social: 0.0749557,
        trade: 0.00659651,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 33.66% of GDP; this kind is ',
          {
            other: '0.0%',
            consumption: '40.7%',
            income: '22.6%',
            profit: '11.6%',
            social: '21.3%',
            rest: '1.9%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Ukrainian hryvnia',
    bank: {
      rate: measured(
        share(0.165),
        from.cbNbuUkraine.at(
          'National Bank of Ukraine, monetary policy decisions: key policy rate, 17 Dec 2026',
          2026,
        ),
      ),
      target: measured(
        share(0.05),
        from.cbTargetUkr.at(
          'Central bank page: "The NBU has set for itself an inflation target of 5%"',
          2026,
          'CPI, to be reached within three years at most. Was 5% +/-1 point before the full-scale war, now a point.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Ukraine, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    inflationThisYear: by.money.inflationThisYear.of(0.08853, 2026, {
      note: 'From December to December: 10.5%',
    }),
    targetSince: measured(
      calendarYear(2015),
      from.aimNbu.at(
        '"December 2016: 12 +/- 3 % YoY"',
        2015,
        'The strategy of August 2015, with an aim for each year from 2016 on and 5% from 2019',
      ),
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0995, 2025),
    capital: by.banks.capital.of(0.069, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2198, 2020),
    badLoans: by.banks.badLoans.of(0.1392248511, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(4_441_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty UA',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.06368, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.3345, 2022),
    fuel: by.abroad.fuel.of(-0.0456, 2024, {
      note: 'Exports of fuel 0.1% of GDP, imports 4.7%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0137, 2024, {
      note: 'Exports of ores and metals 1.8% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0895, 2024, {
      note: 'Exports of food 12.8% of GDP, imports 3.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00573674, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.054562, 2025),
    sentHome: by.abroad.sentHome.of(0.0458379, 2025),
    sentAway: by.abroad.sentAway.of(0.00119496, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.007, EUR: 0.376, own: 0.031, USD: 0.586 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.018, EUR: 0.479, own: 0.004, USD: 0.499 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.4261, fuel: 0.0098, metals: 0.0554 },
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
      { food: 0.0735, fuel: 0.1195, metals: 0.0084 },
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
        all: 0.9943,
        bonds: 0.0233,
        direct: 0.01438,
        loans: 0.6876,
        reserves: 0.2675,
        shares: 0.001629,
      },
      2025,
      {
        at: words(
          'IMF IIP, UKR, A_P, ',
          {
            all: 'IIP,',
            bonds: 'P_F3_MV,',
            direct: 'D,',
            loans: 'O,',
            reserves: 'R,',
            shares: 'P_F5_MV,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.328, bonds: 0.1284, derivatives: 0, direct: 0.3016, loans: 0.8735, shares: 0.02458 },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.005937, bonds: 0.0003174, direct: 0.0001494, loans: 0.005471, shares: 0 },
      2025,
      {
        at: words(
          'IMF BOP, UKR, CD_T, ',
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
      { all: 0.04203, bonds: 0.003646, direct: 0.02303, loans: 0.01535, shares: 0.000009336 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.06578, EUR: 0.6087, USD: 0.3255 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_ukraine: 2016 }, 2026, {
        at: 'Table "Agreements in place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/ukraine_en, "The DCFTA has provisionally applied since 1 January 2016"',
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_ukraine: 2021 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.UKR,
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 586_600_000 }, 2025, {
        at: 'Sum of 16 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of UKR, 16 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        { AUT: 262_700_000, DEU: 836_300_000, FRA: 441_700_000, USA: 2_841_000_000 },
        2025,
        {
          note: 'Bonds of the state, banks and companies of {cell} held by residents of UKR as portfolio (stakes under 10%), end of 2025.',
        },
      ),
    ),
    holdsSharesOf: by.links.holdsSharesOf.imfHoldings.of({ other: 20_490_000 }, 2025, {
      at: 'Sum of 6 smaller pairs of the same source',
      note: 'All partners each below 0.1% of the GDP of UKR, 6 of them, added up.',
    }),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 1_464_000_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart UKR, sum of 80 small pairs',
        note: 'All pairs come to 17.6 billion dollars, and the total of direct investment abroad in the record by kind to 3.1 billion dollars (2025), a difference of 14.5 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BGR: 311_100_000,
          CYP: 13_760_000_000,
          EST: 1_061_000_000,
          HUN: 411_300_000,
          LTU: 219_000_000,
          LVA: 352_500_000,
        },
        2025,
        {
          note: words('UKR does not report, so this is what ', {
            BGR: 'BGR reports.',
            CYP: 'CYP reports. Many companies there only pass the money on to other countries.',
            EST: 'EST reports.',
            HUN: 'HUN reports.',
            LTU: 'LTU reports.',
            LVA: 'LVA reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(214_233_312_800, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(690_445_995_600, 2025),
    growth: by.economy.growth.of(0.01821523769, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.037, 2031, {
      note: 'Middle of the last three years of the forecast: 3.9, 3.7, 3.6%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.05, 2031, {
      note: 'Middle of the last three years of the forecast: 5.0, 5.0, 5.0%',
    }),
    inflation: by.economy.inflation.of(0.127303341, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0661227, 2031, {
      note: 'Yearly projections: 2026 8.9%, 2027 8.7%, 2028 6.7%, 2029 5.5%, 2030 5.0%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.08853 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.087221 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.067225 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.054531 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.049997 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.049982 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6679231243, 2025),
    investment: by.economy.investment.worldBank.of(0.1936493598, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.3894172493, 2025),
    exports: by.economy.exports.worldBank.of(0.2533353323, 2025),
    imports: by.economy.imports.worldBank.of(0.5184674076, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.50208, 2021),
    capitalPerGdp: by.economy.capitalPerGdp.of(18.8536, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0257, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0751, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.49, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.UKR, estimatedBy(method.tivaSplit)),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.3111,
          mining: 0.2269,
          construction: 0.4858,
          info_comms: 0.3654,
          real_estate: 0.1257,
          admin_support: 0.7774,
          public_admin: 0.8784,
          education: 0.8832,
          arts_sport: 0.8289,
          personal_household: 0.4751,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: table.industries.workForThemselves.UKR,
    peopleInLarge: by.industries.peopleInLarge.of(
      {
        mfg_elec_veh: 0.6813,
        construction: 0.139,
        hotels: 0.1094,
        food_service: 0.09609,
        real_estate: 0.08211,
        legal_account: 0.04851,
      },
      2024,
      {
        at: words(
          'sbs_sc_ovw, UA, EMP_NR, ',
          {
            mfg_elec_veh: 'C26 C27 C29 C30,',
            construction: 'F41 F42 F43,',
            hotels: 'I55,',
            food_service: 'I56,',
            real_estate: 'L68,',
            legal_account: 'M69,',
          },
          ' GE250 over TOTAL, 2024',
        ),
      },
    ),
    salesOfLarge: by.industries.salesOfLarge.of(
      {
        mfg_elec_veh: 0.6127,
        construction: 0.1954,
        hotels: 0.1654,
        food_service: 0.5676,
        real_estate: 0.08977,
        legal_account: 0.1304,
      },
      2024,
      {
        at: words(
          'sbs_sc_ovw, UA, NETTUR_MEUR, ',
          {
            mfg_elec_veh: 'C26 C27 C29 C30,',
            construction: 'F41 F42 F43,',
            hotels: 'I55,',
            food_service: 'I56,',
            real_estate: 'L68,',
            legal_account: 'M69,',
          },
          ' GE250 over TOTAL, 2024',
        ),
      },
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.UKR,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.4108, 2023),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.5533, 2025),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.197, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0715, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0356 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4979 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0003, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.0337337, 2018, {
      note: note.stockMarketCapShareGdp,
    }),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.198, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.18, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.11235, 2025),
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
        d1: 0.0426,
        d2: 0.0576,
        d3: 0.0678,
        d4: 0.0753,
        d5: 0.0835,
        d6: 0.0928,
        d7: 0.1033,
        d8: 0.1178,
        d9: 0.1422,
        d10: 0.2172,
      },
      2020,
      {
        at: words('PIP pip endpoint, survey HLCS 2020, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.2563, 2020, {
      at: 'PIP pip endpoint, survey HLCS 2020, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0426,
        d2: 0.0576,
        d3: 0.0678,
        d4: 0.0753,
        d5: 0.0835,
        d6: 0.0928,
        d7: 0.1033,
        d8: 0.1178,
        d9: 0.1422,
        d10: 0.2172,
      },
      2020,
      {
        at: words(
          'PIP pip endpoint, survey HLCS 2020, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(1023, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 8.28 international dollars of 2021 a day',
      note: '8.28 a day in international dollars of 2021. The newest survey is of 2020, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1019, 2025, {
      note: note.belowPovertyLine5,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.8247, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: estimatedBy(method.tenantsFilled),
    taxOfGdp: by.homes.taxOfGdp.of(0.001318, 2025),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(3.777, 2021),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

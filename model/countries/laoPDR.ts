import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, share, words } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const laoPDR = countryModel({
  name: 'Lao PDR',
  code: 'LAO',
  region: 'Asia and the Pacific',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(7_873_046, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2983967259, '15_64': 0.6535227696, '65_plus': 0.04808050455 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(69.225, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(36.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.2, 2026, {
      note: note.yearsLeftAtMiddleAge3,
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.58, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.021, buddhist: 0.647, christian: 0.017, unaffiliated: 0.314 },
      2015,
      {
        at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/la, People and Society: Religions',
        note: 'The Factbook lists: Buddhist 64.7%, Christian 1.7%, none 31.4%, other/not stated 2.1% (2015 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { AUS: 0.0045, CHN: 0.2942, KHM: 0.0752, MMR: 0.0622, THA: 0.0723, VNM: 0.416 },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00146, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(3_673_962, 2025),
    employed: by.work.employed.of(3_631_770, 2025),
    unemployed: by.work.unemployed.of(0.011484, 2025),
    outForAYear: by.work.outForAYear.of(0.39953, 2022, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:6651',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.66512, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.104725, 2022, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:6651',
    }),
    selfEmployed: by.work.selfEmployed.of(0.776105, 2025),
    informal: by.work.informal.of(0.90489, 2022, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:6651',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.8622, 2022, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:6651',
    }),
    averagePay: by.work.averagePay.of(2140.896, 2022, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:6651 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.33, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7987, 2022, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:6651',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00877,
        d2: 0.01589,
        d3: 0.02177,
        d4: 0.03043,
        d5: 0.05239,
        d6: 0.08418,
        d7: 0.1114,
        d8: 0.1394,
        d9: 0.1761,
        d10: 0.3596,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0017, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BA:6651, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0056, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BA:6651, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: withRest(
      by.work.workplaces.iloWorkplaceSize.of({ large: 0.06829 }, 2022, {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:6651, making, building, mines and power, and market services, 2022',
        note: note.peopleByWorkplaceSize4,
      }),
      estimatedBy(method.workplaceSizeSplit),
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000689 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.009933 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 23,894 primary teachers in 2024 and 12,182 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.LAO, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 26_788,
        '2': 79_764,
        '3': 235_774,
        '4': 12_996,
        '5': 470_706,
        '7': 113_724,
        '8': 73_936,
        '96': 2_618_082,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.2514,
        '1': 0.2899,
        '2': 0.3345,
        '3': 0.3803,
        '5': 0.7632,
        '6': 0.8586,
        '7': 0.8455,
        '8': 0.8923,
        '9': 0.957,
      },
      2022,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, LAO, BA:6651, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.LAO,
    byIsic: table.jobs.byIsic.LAO,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: measured(
      share(0.6),
      from.benefitLawLao.at(
        '"60 percents of the average of the last six months before being unemployed"; "12 months period, If the length of the insured period is 145 months and more"',
        2013,
        'After 12 years of insurance. After one to three years: 3 months. Text of 2013',
      ),
      method.benefitLaws,
    ),
    benefitMonths: measured(
      months(12),
      from.benefitLawLao.at(
        '"60 percents of the average of the last six months before being unemployed"; "12 months period, If the length of the insured period is 145 months and more"',
        2013,
        'After 12 years of insurance. After one to three years: 3 months. Text of 2013',
      ),
      method.benefitLaws,
    ),
    benefitReaches: by.jobLoss.benefitReaches.of(0.076, 2019, {
      note: 'ILO also has 2021 (30.8%), a pandemic year, not used',
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: measured(
      share({ m1: 0.6, m13: 0 }),
      from.benefitLawLao.at(
        '"60 percents of the average of the last six months before being unemployed"; "12 months period, If the length of the insured period is 145 months and more"',
        2013,
        'After 12 years of insurance. After one to three years: 3 months. Text of 2013',
      ),
      method.benefitLaws,
    ),
    notice: by.jobLoss.notice.of({ y1: 1.484, y5: 1.484, y10: 1.484 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Lao PDR, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 6.43 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1.2, y5: 6, y10: 12 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Lao PDR, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 5.2', y5: '5 years of tenure: 26', y10: '10 years of tenure: 52' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.2236, 2022, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:6651, 2022: 49.38 with an end date, 171.463 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.07, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.003, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.153264, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 12.73% of GDP; over IMF WoRLD revenue G1 2024 (17.99% of GDP): 70.8% of the state income; times the state income of the WEO, 21.66% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.19731534, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0052790278, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(0.01925284, 2025),
    debt: by.state.debt.imfOutlook.of(0.88777867, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.035209, 2025, {
      note: "Interest bill 3.1% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (1.51% in 2022)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, LAO: "Laos does not have a sovereign wealth fund."',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.07857, 2016),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.0948479,
        income: 0.0163161,
        profit: 0.0243466,
        property: 0.00074785,
        social: 0,
        trade: 0.0170055,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 12.73% of GDP; this kind is ',
          {
            consumption: '61.9%',
            income: '10.6%',
            profit: '15.9%',
            property: '0.5%',
            trade: '11.1%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: stillCurrency({
    name: 'Laotian kip',
    bank: {
      rate: measured(
        share(0.06),
        from.cbRateLao.at(
          '"04/12/2026 -- 6 %"',
          2026,
          'Rate for a week, since 4 December 2026. It was 9.5% in June 2025',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Lao P.D.R., row "Crawl-like arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Lao P.D.R., row "Crawl-like arrangement", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Lao P.D.R., row "Crawl-like arrangement", column "Other"',
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Lao P.D.R., row "Crawl-like arrangement", column "Other"',
      note: note.policySteers,
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.09209, 2026, {
      note: 'From December to December: 12.7%',
    }),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(14_820_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty LA',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.04098,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.3647, 2022),
    fuel: by.abroad.fuel.of(-0.0812, 2023, {
      note: 'Exports of fuel 1.0% of GDP, imports 9.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.1005, 2023, {
      note: 'Exports of ores and metals 10.7% of GDP, imports 0.6%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0615, 2023, {
      note: 'Exports of food 12.3% of GDP, imports 6.1%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0811581, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0589767, 2025),
    sentHome: by.abroad.sentHome.of(0.0258421, 2025),
    sentAway: by.abroad.sentAway.of(0.00872373, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1769, fuel: 0.1744, metals: 0.1488 },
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
      { food: 0.1415, fuel: 0.1602, metals: 0.0101 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.2029 }, 2025),
    earns: by.abroad.earns.of(
      { all: 0.004508, bonds: 0, direct: 0, loans: 0.004155, reserves: 0.0003528, shares: 0 },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.06295, bonds: 0.004144, direct: 0.01413, loans: 0.04468, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.2616, EUR: 0.02165, USD: 0.7168 },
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
    agreements: by.abroad.agreements.wtoRta.of(
      {
        afta: 2010,
        apta: 1976,
        asean_australia_new_zealand: 2011,
        asean_china: 2010,
        asean_hong_kong: 2019,
        asean_india: 2011,
        asean_japan: 2010,
        asean_korea: 2010,
        laos_thailand: 1991,
      },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          {
            afta: '1170,',
            apta: '140,',
            asean_australia_new_zealand: '437,',
            asean_china: '42,',
            asean_hong_kong: '994,',
            asean_india: '438,',
            asean_japan: '176,',
            asean_korea: '169,',
            laos_thailand: '131,',
          },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          afta: 'ASEAN Free Trade Area (AFTA): free trade in goods.',
          apta: 'Asia Pacific Trade Agreement (APTA): lower customs on some goods.',
          asean_australia_new_zealand: 'ASEAN - Australia - New Zealand: free trade in goods.',
          asean_china: 'ASEAN - China: free trade in goods.',
          asean_hong_kong: 'ASEAN - Hong Kong, China: free trade in goods.',
          asean_india: 'ASEAN - India: free trade in goods.',
          asean_japan: 'ASEAN - Japan: free trade in goods.',
          asean_korea: 'ASEAN - Korea, Republic of: free trade in goods.',
          laos_thailand:
            "Lao People's Democratic Republic - Thailand: lower customs on some goods.",
        },
      },
    ),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 25_770_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart LAO, sum of 67 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { NLD: -21150000, SGP: 46_340_000, THA: 131_300_000 },
        2025,
        {
          note: words('LAO does not report, so this is what ', {
            NLD: 'NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
            SGP: 'SGP reports. Many companies there only pass the money on to other countries.',
            THA: 'THA reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(18_302_970_220, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(81_973_631_960, 2025),
    growth: by.economy.growth.of(0.04828922565, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0304, 2031, {
      note: 'Middle of the last three years of the forecast: 3.5, 3.0, 3.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.08492, 2031, {
      note: 'Middle of the last three years of the forecast: 8.3, 8.5, 8.5%',
    }),
    inflation: by.economy.inflation.of(0.07742269366, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.08751, 2031, {
      note: 'Yearly projections: 2026 9.2%, 2027 9.8%, 2028 8.2%, 2029 8.3%, 2030 8.5%, 2031 8.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.092085 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.098064 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.082 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.083 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.085 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.085 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6569453142, 2016),
    investment: by.economy.investment.worldBank.of(0.290076541, 2016),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1397094291, 2016),
    exports: by.economy.exports.worldBank.of(0.3320942746, 2016),
    imports: by.economy.imports.worldBank.of(0.4188246346, 2016),
    goesToWorkers: by.economy.goesToWorkers.of(0.48703, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.1987, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0475, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0538, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.121, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.21445,
          mining: 0.028587,
          utilities: 0.090194,
          construction: 0.082352,
          info_comms: 0.012039,
          real_estate: 0.046797,
          public_admin: 0.066496,
          education: 0.013807,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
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
            ' over B.1*g, 2024',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.LAO,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: withRest(table.industries.soldAbroad.LAO, estimatedBy(method.miningExportShare)),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.banksFill),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0388, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0199 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.513 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.159, 2026, {
      at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Equity Risk Premium, row Laos',
    }),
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
      { alone: 0.4263, employees: 0.1512, employers: 0.006165, helping: 0.4163 },
      2022,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:6651, ECO_AGGREGATE_AGR, 2022' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0327,
        d2: 0.0467,
        d3: 0.0555,
        d4: 0.0641,
        d5: 0.0734,
        d6: 0.084,
        d7: 0.0971,
        d8: 0.1155,
        d9: 0.1464,
        d10: 0.2846,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey LECS 2024, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3475, 2024, {
      at: 'PIP pip endpoint, survey LECS 2024, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0327,
        d2: 0.0467,
        d3: 0.0555,
        d4: 0.0641,
        d5: 0.0734,
        d6: 0.084,
        d7: 0.0971,
        d8: 0.1155,
        d9: 0.1464,
        d10: 0.2846,
      },
      2024,
      {
        at: words(
          'PIP pip endpoint, survey LECS 2024, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(552.1, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.431 international dollars of 2021 a day',
      note: '4.43 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2504, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.00571,
        couple_children: 0.4271,
        couple: 0.03169,
        parent_alone: 0.02124,
        wider: 0.5142,
      },
      2022,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:6651, ',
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
          alone: 0.7484,
          couple_children: 0.8475,
          couple: 0.7796,
          parent_alone: 0.7642,
          wider: 0.7985,
        },
        women: {
          alone: 0.8019,
          couple_children: 0.7275,
          couple: 0.6996,
          parent_alone: 0.7546,
          wider: 0.7149,
        },
      },
      2022,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:6651, ',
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
    online: by.households.online.of(0.6559, 2024),
    electricity: by.households.electricity.of(0.965, 2024),
  },

  homes: {
    tenure: estimatedBy(method.tenantsFilled),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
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

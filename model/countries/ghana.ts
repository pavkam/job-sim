import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { count, joined, measured, modelled, months, ofGdp, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const ghana = countryModel({
  name: 'Ghana',
  code: 'GHA',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(35_064_272, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3542967703, '15_64': 0.607826271, '65_plus': 0.03787695866 },
      2025,
    ),
    births: by.population.births.of(0.02592, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.038, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0241, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0307, 2024),
    yearsOfLife: by.population.yearsOfLife.of(65.695, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(35.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37, 2026, {
      note: 'At the age of 35.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(5.32, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.077, christian: 0.713, muslim: 0.199, unaffiliated: 0.011 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, africa/gh, People and Society: Religions',
        note: 'The Factbook lists: Christian 71.3% (Pentecostal/Charismatic 31.6%, Protestant 17.4%, Catholic 10%, other 12.3%), Muslim 19.9%, traditionalist 3.2%, other 4.5%, none 1.1% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.GHA,
    netMigration: by.population.netMigration.of(-0.00031, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(14_661_143, 2025),
    employed: by.work.employed.of(14_187_441, 2025),
    unemployed: by.work.unemployed.of(0.03231, 2025),
    outForAYear: by.work.outForAYear.of(0.562363, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1163',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.64755, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.050411, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:1163',
    }),
    selfEmployed: by.work.selfEmployed.of(0.717904, 2025),
    informal: by.work.informal.of(0.89952, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1163',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.84536, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1163',
    }),
    averagePay: by.work.averagePay.of(2607.492, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:1163 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.425, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.6348, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1163',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00143,
        d2: 0.00414,
        d3: 0.00836,
        d4: 0.01407,
        d5: 0.02144,
        d6: 0.03281,
        d7: 0.05461,
        d8: 0.09576,
        d9: 0.1886,
        d10: 0.5788,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0122, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:1163, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0043, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:1163, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    artisanalMining: modelled(
      share(0.6),
      from.eitiGhaAsm2020.at(
        'GHEITI ASM report, executive summary, p. 2',
        2020,
        'Share of the mining labour force in artisanal and small-scale mining.',
      ),
    ),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.384, 2020, {
      at: 'ILR_CBCT_NOC_RT_A (EA:13414), 2020',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.03007, middle: 0.05836, small: 0.9116 },
      2015,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:1163, making, building, mines and power, and market services, 2015',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 141,141 with unknown size. The shares cover 4,200,205 with a known size. ILO flags 10–19, 20–49, unknown size in manufacturing as unreliable (U). In construction the total differs from the counts shown by 2,100 people and the unknown group is blank. We leave that difference unassigned. ILO flags 50 or more in construction as unreliable (U). ILO flags 2–4, 5–9, 10–19, 20–49, unknown size in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.012997 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 122,558 primary teachers in 2024 and 61,841 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.GHA, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 291_713,
        '2': 736_839,
        '3': 212_937,
        '4': 218_544,
        '5': 3_600_397,
        '7': 2_321_161,
        '8': 647_873,
        '96': 6_157_978,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.223,
        '2': 0.2783,
        '3': 0.3314,
        '4': 0.5777,
        '5': 0.7064,
        '6': 0.8465,
        '7': 0.8757,
        '8': 0.7642,
        '9': 0.7985,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, GHA, BA:1163, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.GHA,
    byIsic: table.jobs.byIsic.GHA,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2023),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0.462, y5: 1, y10: 1 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Ghana, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2',
          y5: '5 years of tenure: 4.33',
          y10: '10 years of tenure: 4.33',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 2, y5: 10, y10: 20 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Ghana, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 8.67',
          y5: '5 years of tenure: 43.33',
          y10: '10 years of tenure: 86.67',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.1048, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1163, 2025: 305.185 with an end date, 2607.028 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.157, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.001, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
    payInRate: measured(
      share(0.185),
      from.gnaSsnit2025.at(
        'Ghana News Agency, 31 October 2025, quoting the SSNIT Director-General: 13.5% to SSNIT Tier One, 5% to Tier Two',
        2025,
        'Of basic salary, worker and employer together. SSNIT says that of the 13.5% it keeps 11%; the rest goes to the National Health Insurance Scheme (SSNIT Omnibus, p. 1).',
      ),
    ),
    payIn: measured(
      share(0.148),
      from.gnaSsnit2025.at(
        'Close to 2.1 million active members (contributed for at least a year), October 2025, over employment of 14187441 (ILO modelled)',
        2025,
        'About 80% of the workforce is informal (same article). Most people who lose a job have no pension account to fall back on.',
      ),
      method.pensionActiveShare,
    ),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.12579, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 12.52% of GDP; over IMF WoRLD revenue G1 2024 (15.60% of GDP): 80.2% of the state income; times the state income of the WEO, 15.68% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.17026546, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0186317766, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.01345536, 2025),
    debt: by.state.debt.imfOutlook.of(0.48809523, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.071275, 2025, {
      note: "Interest bill 3.5% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (4.18% in 2023)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    cashTransfers: measured(
      count(346_000),
      from.mofepLeapIndexing2023.at(
        'Paragraph 2, p. 3: about 346,019 LEAP households by end 2022',
        2022,
        'About 4.1% of the 8356966 households of the 2021 census (Table 5.6). LEAP targets poor households with orphans, severe disability, people over 65 or young children, not people who lost a job. From 2023 it pays GH¢64 a month for one person, up to GH¢106 for four or more (Table 1).',
      ),
    ),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00215613,
        consumption: 0.0484367,
        income: 0.020055,
        profit: 0.0364999,
        property: 0.00171977,
        social: 0,
        trade: 0.0169224,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 12.52% of GDP; this kind is ',
          {
            other: '1.7%',
            consumption: '38.5%',
            income: '15.9%',
            profit: '29.0%',
            property: '1.4%',
            social: '0.0%',
            trade: '13.5%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 2.54 billion GHS in 2024 for the central government, published by the OECD under heading 1300. That is 1.71% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Ghanaian cedi',
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.14, 2026, {
        at: 'IMF MFS_IR, MFS166_RT_PT_A_PT (monetary policy-related interest rate), monthly, 2026-M10',
      }),
      target: measured(
        share(0.08),
        from.cbTargetGha.at(
          'Central bank page: "The current target is 8 percent with a symmetric band of ±2 percentage points"',
          2026,
          'Band 6% to 10%. Medium-term target, set jointly with the Government.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Ghana, row "Crawl-like arrangement", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Ghana, row "Crawl-like arrangement", column "Inflation-targeting framework"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ USD: 1 }, 2026),
    inflationThisYear: by.money.inflationThisYear.of(0.0481, 2026, {
      note: 'From December to December: 7.0%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.105, 2025),
    capital: by.banks.capital.of(0.066, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1983, 2020),
    badLoans: by.banks.badLoans.of(0.1891780995, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    credit: measured(
      ofGdp(0.0746),
      from.bogAr2025.at(
        "Section 3.5.3, printed p. 17: banks' credit to the private sector GH¢106.99 billion; GDP from section 3.8.2, p. 18 (debt GH¢641.1 billion = 44.7% of GDP)",
        2025,
        'Credit of deposit money banks only, all kinds. Home loans are a part of it, so they are well below this.',
      ),
      method.privateCreditShareGdp,
    ),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(5_829_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty GH',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.02555,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0151, 2025, {
      note: 'Exports of fuel 2.4% of GDP, imports 3.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0034, 2025, {
      note: 'Exports of ores and metals 0.5% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0339, 2025, {
      note: 'Exports of food 5.4% of GDP, imports 2.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0147637, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0117437, 2025),
    sentHome: by.abroad.sentHome.of(0.0212143, 2025),
    sentAway: by.abroad.sentAway.of(0.0114511, 2025),
    goods: measured(
      share({ cocoa: 0.128, gold: 0.6714, oil: 0.08384 }),
      from.bogAr2025.at(
        words(
          'Section 3.9, merchandise exports, printed p. 19: ',
          { cocoa: 'cocoa US$4', gold: 'gold US$20.98', oil: 'oil US$2.62' },
          ' billion of US$31.25 billion',
        ),
        2025,
        {
          gold: 'Gold receipts doubled in 2025 with prices (US$3,400 an ounce, +49.9%) and volume (+35.7%); in 2024 gold was 10.32 of 19.16 billion.',
          rest: '',
        },
      ),
      method.goodsExportShare,
    ),
    artisanalGold: modelled(
      share(0.31),
      from.eitiGhaAsm2020.at(
        'GHEITI ASM report, executive summary, p. 2 (footnote 1 cites the Minerals Commission)',
        2020,
        'About 31% of gold produced. The report says most artisanal and small-scale miners work without a licence, so the true share is uncertain.',
      ),
    ),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0124, EUR: 0.0554, own: 0.0002, USD: 0.932 },
      2019,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.0262, EUR: 0.0786, own: 0.0004, USD: 0.8948 },
      2019,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1262, fuel: 0.1185, metals: 0.019 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0758, fuel: 0.1559, metals: 0.0067 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.1908,
        bonds: 0.02353,
        derivatives: 0.01975,
        direct: 0.001433,
        loans: 0.04329,
        reserves: 0.1028,
        shares: 0,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.5726,
        bonds: 0.01121,
        derivatives: 0.01838,
        direct: 0.1911,
        loans: 0.3517,
        shares: 0.0002196,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.004885,
        bonds: 0,
        direct: 0.0007549,
        loans: 0.0003802,
        reserves: 0.003667,
        shares: 0.00008304,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.04797, bonds: 0.004807, direct: 0.03182, loans: 0.01022, shares: 0.00112 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.08366, EUR: 0.1793, USD: 0.737 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_ghana: 2016 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_ghana: 2021 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.GHA,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 316_400_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart GHA, sum of 71 small pairs',
        note: 'All pairs come to 0.5 billion dollars, and the total of direct investment abroad in the record by kind to 0.2 billion dollars (2025), a difference of 0.4 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ NGA: 213_500_000 }, 2025, {
        at: 'IMF DIP, NGA, reported, INWD_D_NETLA_FALL_ALL, counterpart GHA, 2025',
        note: 'GHA does not report, so this is what NGA reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(114_209_908_300, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(301_913_189_100, 2025),
    growth: by.economy.growth.of(0.05954417158, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.04977, 2031, { note: note.trendGrowthReal5 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0822, 2031, {
      note: 'Middle of the last three years of the forecast: 7.8, 8.2, 8.2%',
    }),
    inflation: by.economy.inflation.of(0.1420467555, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0742388, 2031, {
      note: 'Yearly projections: 2026 4.8%, 2027 7.8%, 2028 8.0%, 2029 8.0%, 2030 8.0%, 2031 8.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.048096 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.077928 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.080013 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.079787 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.08 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.08 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7967955212, 2025),
    investment: by.economy.investment.worldBank.of(0.07997735395, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.04340400776, 2025),
    exports: by.economy.exports.worldBank.of(0.356871552, 2025),
    imports: by.economy.imports.worldBank.of(0.278178989, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.42497, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.7917, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.042, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1335, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.21276,
          mining: 0.13815,
          utilities: 0.0097253,
          construction: 0.043584,
          info_comms: 0.027785,
          real_estate: 0.01634,
          public_admin: 0.029582,
          education: 0.017074,
        },
        2025,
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
            ' over B.1*g, 2025',
          ),
        },
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.GHA,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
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
    loanRate: estimatedBy(method.loanRateUsualGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0444, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0255 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.575 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0053, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.143985, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(14.92, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 12 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.139, 2026),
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
      { alone: 0.7288, employees: 0.03163, employers: 0.03891, helping: 0.2006 },
      2015,
      {
        at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1163, ECO_AGGREGATE_AGR, 2015',
        note: '4% had no clear status and are spread like the rest. The newer survey of 2025 has too many people without a clear status, or is of another kind',
      },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.587, 2017),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0161,
        d2: 0.0306,
        d3: 0.042,
        d4: 0.0542,
        d5: 0.0669,
        d6: 0.0811,
        d7: 0.0986,
        d8: 0.1244,
        d9: 0.1639,
        d10: 0.3221,
      },
      2016,
      {
        at: words('PIP pip endpoint, survey GLSS-VII 2016.75, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.4351, 2016, {
      at: 'PIP pip endpoint, survey GLSS-VII 2016.75, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0161,
        d2: 0.0306,
        d3: 0.042,
        d4: 0.0542,
        d5: 0.0669,
        d6: 0.0811,
        d7: 0.0986,
        d8: 0.1244,
        d9: 0.1639,
        d10: 0.3221,
      },
      2016,
      {
        at: words(
          'PIP pip endpoint, survey GLSS-VII 2016.75, welfare_type=consumption; ',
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
    ownTheirHome: measured(
      share(0.484),
      from.gssPhc2021Vol3k.at(
        'Table 5.6, tenure or holding arrangement of dwelling unit, all locality types (PDF p. 68)',
        2021,
        'Households living in a dwelling owned by one of them. Renting 34.6%, rent-free 14.8% (urban: owners 37.6%, renting 46.0%). Table 5.7: 14.9% live in family property; estate developers own 0.3%.',
      ),
    ),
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
    rentAdvance: measured(
      months(6),
      from.graphicRentAct2026.at(
        'Graphic Online, 23 November 2026, quoting Rent Act 1963 (Act 220), section 25(5)',
        1963,
        'Legal maximum for tenancies of more than six months. The Rent Control Department proposed one year in November 2026. We did not open the Act itself; what landlords really ask is not measured here.',
      ),
    ),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(632.4, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.44 international dollars of 2021 a day',
      note: '3.44 a day in international dollars of 2021. The newest survey is of 2016, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3889, 2025, {
      note: note.belowPovertyLine,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.06813,
        couple_children: 0.4933,
        couple: 0.03199,
        parent_alone: 0.1198,
        wider: 0.2868,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:1163, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2025',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9313,
          couple_children: 0.9724,
          couple: 0.9751,
          parent_alone: 0.9756,
          wider: 0.8868,
        },
        women: {
          alone: 0.8857,
          couple_children: 0.8825,
          couple: 0.8603,
          parent_alone: 0.9054,
          wider: 0.8611,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:1163, ',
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
          ' 2025',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.7218, 2024),
    electricity: by.households.electricity.of(0.919, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.3108 }, 2010),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.831, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

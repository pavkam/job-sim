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

export const jordan = countryModel({
  name: 'Jordan',
  code: 'JOR',
  region: 'Arab States',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(11_520_684, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3019620492, '15_64': 0.6505020166, '65_plus': 0.04753593417 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(77.981, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(37.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(42.4, 2026, {
      note: 'At the age of 37.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(0.6, 2021),
    beliefs: by.population.beliefs.of(
      {
        other: 0.001,
        buddhist: 0.004,
        christian: 0.021,
        hindu: 0.001,
        jewish: 0.0005,
        muslim: 0.971,
        unaffiliated: 0.0005,
      },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, middle-east/jo, People and Society: Religions',
        note: 'The Factbook lists: Muslim 97.1% (official; predominantly Sunni), Christian 2.1% (majority Greek Orthodox, but some Greek and Roman Catholics, Syrian Orthodox, Coptic Orthodox, Armenian Orthodox, and Protestant denominations), Buddhist 0.4%, Hindu 0.1%, Jewish <0.1%, folk <0.1%, other <0.1%, unaffiliated <0.1% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        BGD: 0.005,
        EGY: 0.1454,
        IRQ: 0.0415,
        LBY: 0.0055,
        PHL: 0.0043,
        PSE: 0.4507,
        SYR: 0.3018,
        YEM: 0.0074,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.00341, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(3_272_416, 2025),
    employed: by.work.employed.of(2_722_390, 2025),
    unemployed: by.work.unemployed.of(0.168079, 2025),
    outForAYear: by.work.outForAYear.of(0.487569, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:682',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.40692, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.21833, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:682',
    }),
    selfEmployed: by.work.selfEmployed.of(0.11709, 2025),
    informal: by.work.informal.of(0.54956, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:682',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.53588, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:682',
    }),
    averagePay: by.work.averagePay.of(6172.248, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:682 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.483, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8543, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:682',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.04958,
        d2: 0.06269,
        d3: 0.07317,
        d4: 0.07854,
        d5: 0.08787,
        d6: 0.09168,
        d7: 0.1066,
        d8: 0.1184,
        d9: 0.1363,
        d10: 0.1952,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.452, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:682, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.1311, middle: 0.1042, small: 0.7647 },
      2019,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:682, making, building, mines and power, and market services, 2019',
        note: 'Everyone at work, by the size of the place where they work, so a branch of a large company can count as small. Without farms and the state. 24% did not know the size and are left out',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.026644 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 64,348 primary teachers in 2024 and 8,188 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.JOR, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 5633,
        '2': 506_143,
        '3': 110_070,
        '4': 96_940,
        '5': 1_027_616,
        '7': 388_538,
        '8': 169_833,
        '96': 417_616,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '2': 0.05,
        '3': 0.1155,
        '4': 0.1314,
        '5': 0.7084,
        '6': 0.9715,
        '7': 0.7621,
        '8': 0.4471,
        '9': 0.7349,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, JOR, BA:682, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.JOR,
    byIsic: table.jobs.byIsic.JOR,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.055, 2022, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.4735, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:682, 2025: 1228.594 with an end date, 1366.359 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.575, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.203, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.185917, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 15.40% of GDP; over IMF WoRLD revenue G1 2024 (22.68% of GDP): 67.9% of the state income; times the state income of the WEO, 27.38% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.33553879, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0344745827, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.06172172, 2025),
    debt: by.state.debt.imfOutlook.of(0.83578599, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.067071, 2025, {
      note: "Interest bill 5.6% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (5.27% in 2023)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.411, banks: 0.4536, central_bank: 0.01402, funds: 0, others: 0.1214 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, JOR, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.00503545,
        consumption: 0.122933,
        income: 0.0114922,
        profit: 0.0356687,
        property: 0.00316746,
        social: 0.00014213,
        trade: 0.00747776,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 15.40% of GDP; this kind is ',
          {
            other: '2.7%',
            consumption: '66.1%',
            income: '6.2%',
            profit: '19.2%',
            property: '1.7%',
            social: '0.1%',
            trade: '4.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Jordanian dinar',
    to: dollar,
    bank: { rate: by.currency.rate.imfMfsIrMonthly.of(0.0575, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Jordan, row "Conventional peg", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Jordan, row "Conventional peg", column "Exchange rate anchor, US dollar"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.02454, 2026, {
      note: 'From December to December: 2.4%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0547, 2025),
    capital: by.banks.capital.of(0.1049, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1615, 2019),
    badLoans: by.banks.badLoans.of(0.06871768119, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(7_694_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty JO',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.314, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.3882, 2022),
    fuel: by.abroad.fuel.of(-0.0501, 2024, {
      note: 'Exports of fuel 0.1% of GDP, imports 5.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0128, 2024, {
      note: 'Exports of ores and metals 2.3% of GDP, imports 1.0%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0488, 2024, {
      note: 'Exports of food 4.8% of GDP, imports 9.6%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.129178, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0332075, 2025),
    sentHome: by.abroad.sentHome.of(0.0901429, 2025),
    sentAway: by.abroad.sentAway.of(0.0286649, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.08595, EUR: 0.01249, own: 0.03704, USD: 0.8645 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.3054, EUR: 0.06071, own: 0.1331, USD: 0.5008 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0931, fuel: 0.0036, metals: 0.0631 },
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
      { food: 0.1885, fuel: 0.1197, metals: 0.0198 },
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
        all: 0.8232,
        bonds: 0.02535,
        direct: 0.1603,
        loans: 0.2054,
        reserves: 0.4285,
        shares: 0.003582,
      },
      2025,
      {
        at: words(
          'IMF IIP, JOR, A_P, ',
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
      { all: 1.581, bonds: 0.1058, direct: 0.7456, loans: 0.6376, shares: 0.09199 },
      2025,
      {
        at: words(
          'IMF IIP, JOR, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of({ all: 0.02865, loans: 0.01719, reserves: 0.01146 }, 2025, {
      at: words(
        'IMF BOP, JOR, CD_T, ',
        { all: '_T_F_D4P,', loans: 'O_F_D4P,', reserves: 'R_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    pays: by.abroad.pays.of({ all: 0.04938, direct: 0.01955, loans: 0.02345 }, 2025, {
      at: words(
        'IMF BOP, JOR, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
      note: { all: 'The kinds given leave 0.6% of GDP without a name.', rest: '' },
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.0884, EUR: 0.1524, USD: 0.7592 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 3% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          agadir_agreement: 2007,
          canada_jordan: 2012,
          efta_jordan: 2002,
          jordan_singapore: 2005,
          pafta: 1998,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              agadir_agreement: '583,',
              canada_jordan: '568,',
              efta_jordan: '75,',
              jordan_singapore: '23,',
              pafta: '16,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: words(
            '',
            {
              agadir_agreement: 'Agadir Agreement:',
              canada_jordan: 'Canada - Jordan:',
              efta_jordan: 'EFTA - Jordan:',
              jordan_singapore: 'Jordan - Singapore:',
              pafta: 'Pan-Arab Free Trade Area (PAFTA):',
            },
            ' free trade in goods.',
          ),
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_jordan: 2002 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_jordan: 2021 }, 2026),
      by.abroad.agreements.usaCustomsAgreements.of({ usa_jordan: 2001 }, 2026, {
        at: 'www.cbp.gov/trade/free-trade-agreements/Jordan, "went into effect on December 17, 2001"',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.JOR,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 358_700_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart JOR, sum of 73 small pairs',
        note: 'All pairs come to 8.8 billion dollars, and the total of direct investment abroad in the record by kind to 9.9 billion dollars (2025), a difference of -1.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BHR: 247_200_000,
          CHN: 70_270_000,
          CYP: 588_500_000,
          DZA: 542_200_000,
          MAR: 154_100_000,
          NLD: -1350000000,
          USA: -79000000,
        },
        2025,
        {
          note: words('JOR does not report, so this is what ', {
            BHR: 'BHR reports.',
            CHN: 'CHN reports.',
            CYP: 'CYP reports. Many companies there only pass the money on to other countries.',
            DZA: 'DZA reports.',
            MAR: 'MAR reports.',
            NLD: 'NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
            USA: 'USA reports. Below zero: the companies there lent more to their owners than the stake is worth.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ GBR: 1_508_000_000 }, 2024, {
        at: 'IMF DIP, GBR, reported, INWD_D_NETLA_FALL_ALL, counterpart JOR, 2024',
        note: 'JOR does not report, so this is what GBR reports.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ SAU: 6_743_000_000 }, 2023, {
        at: 'IMF DIP, SAU, reported, INWD_D_NETLA_FALL_ALL, counterpart JOR, 2023',
        note: 'JOR does not report, so this is what SAU reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(61_610_052_540, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(145_525_016_900, 2025),
    growth: by.economy.growth.of(0.02826608398, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03042, 2031, { note: note.trendGrowthReal3 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02406, 2031, {
      note: 'Middle of the last three years of the forecast: 2.4, 2.4, 2.4%',
    }),
    inflation: by.economy.inflation.of(0.01766464909, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0225123, 2031, {
      note: 'Yearly projections: 2026 2.5%, 2027 2.3%, 2028 2.2%, 2029 2.2%, 2030 2.2%, 2031 2.2%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.024542 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.0231 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.021751 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.021842 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.021921 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.021921 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.710205, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 93.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.197901, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 93.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.145234, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 93.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.434305, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 93.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.556413, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 93.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.459, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(6.5502, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0251, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0008, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.457, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.JOR, estimatedBy(method.tivaSplit)),
    paysEmployees: withRest(
      joined(
        by.industries.paysEmployees.of(
          { agri: 0.1043, construction: 0.6593, real_estate: 0.07908 },
          2022,
          {
            at: words(
              'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
              { agri: 'A,', construction: 'F,', real_estate: 'L,' },
              ' 2022',
            ),
          },
        ),
        by.industries.paysEmployees.of({ info_comms: 0.2336 }, 2016, {
          at: 'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 J, 2016',
        }),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.JOR,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.JOR,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.39, 2023),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.081, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0065, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0035 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.541 of GDP)',
    }),
    profitsFromAbroad: estimatedBy(method.profitReceivedAbroadIncome),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.606511, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(14.36, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 99 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0889, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.2, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.09036, employees: 0.8706, employers: 0.0269, helping: 0.01211 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:682, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0345,
        d2: 0.0474,
        d3: 0.0564,
        d4: 0.0647,
        d5: 0.074,
        d6: 0.0844,
        d7: 0.0974,
        d8: 0.1171,
        d9: 0.1496,
        d10: 0.2745,
      },
      2010,
      {
        at: words('PIP pip endpoint, survey HEIS 2010.24, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2010, 16 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.3366, 2010, {
      at: 'PIP pip endpoint, survey HEIS 2010.24, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2010, 16 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0345,
        d2: 0.0474,
        d3: 0.0564,
        d4: 0.0647,
        d5: 0.074,
        d6: 0.0844,
        d7: 0.0974,
        d8: 0.1171,
        d9: 0.1496,
        d10: 0.2745,
      },
      2010,
      {
        at: words(
          'PIP pip endpoint, survey HEIS 2010.24, welfare_type=consumption; ',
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
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2010, 16 years old: it may no longer show how income is shared today',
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
    povertyLine: by.households.povertyLine.of(1481, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 7.614 international dollars of 2021 a day',
      note: '7.61 a day in international dollars of 2021. The newest survey is of 2010, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.151, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2010, and the World Bank carries it on to 2025.',
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9562, 2024),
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
    murders: by.crime.murders.of(0.988, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

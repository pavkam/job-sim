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
import { rand } from '../money/rand';

export const kingdomOfESwatini = countryModel({
  name: 'Kingdom of eSwatini',
  code: 'SWZ',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(1_256_174, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3299586681, '15_64': 0.6265827823, '65_plus': 0.04345854953 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(64.264, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(35.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.4, 2026, {
      note: 'At the age of 35.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(27.23, 2021),
    beliefs: by.population.beliefs.of({ other: 0.08, christian: 0.9, muslim: 0.02 }, 2015, {
      at: 'The World Factbook, edition of January 2026, africa/wz, People and Society: Religions',
      note: "The Factbook lists: Christian 90% (Zionist - a blend of Christianity and traditional African religions - 40%, Roman Catholic 20%, other Christian 30% - includes Anglican, Methodist, Church of Jesus Christ, Jehovah's Witness), Muslim 2%, other 8% (includes Baha'i, Buddhist, Hindu, indigenous, Jewish) (2015 est.). We add up the groups it names into seven.",
    }),
    cameFrom: table.population.cameFrom.SWZ,
    netMigration: by.population.netMigration.of(-0.00698, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(437_347, 2025),
    employed: by.work.employed.of(287_909, 2025),
    unemployed: by.work.unemployed.of(0.341692, 2025),
    outForAYear: by.work.outForAYear.of(0.586027, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:1672',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.51961, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.226529, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:1672',
    }),
    selfEmployed: by.work.selfEmployed.of(0.300043, 2025),
    informal: by.work.informal.of(0.58346, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:1672',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.57374, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:1672',
    }),
    averagePay: by.work.averagePay.of(7658.112, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:1672 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.306, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.3504, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1672',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00361,
        d2: 0.0095,
        d3: 0.01707,
        d4: 0.02599,
        d5: 0.03622,
        d6: 0.04816,
        d7: 0.06642,
        d8: 0.1086,
        d9: 0.2133,
        d10: 0.4712,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0244, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:1672, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0133, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:1672, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.284, 2016, {
      at: 'ILR_CBCT_NOC_RT_A (BA:1672), 2016',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.1741, middle: 0.1602, small: 0.6657 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:1672, making, building, mines and power, and market services, 2025',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: estimatedBy(
      method.occupationSplitOwn,
      method.detailPublishedLowered,
      method.detailPublishedNurses,
      method.detailSplitUs,
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.SWZ, estimatedBy(method.hoursOfGroup, method.hoursFill)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 10_572,
        '2': 33_914,
        '3': 10_717,
        '4': 10_821,
        '5': 76_377,
        '7': 35_577,
        '8': 18_285,
        '96': 91_645,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '2': 0.0818, '3': 0.3513, '5': 0.2842, '6': 0.4155, '7': 0.3501, '8': 0.2777, '9': 0.4842 },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, SWZ, BA:1672, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      { A: 0.1363, B: 0, F: 0.1213, H: 0, K: 0.3208, N: 0.2376, O: 0.6306, P: 0.7773, Q: 0.51 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, SWZ, BA:1672, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.SWZ,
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
    notice: by.jobLoss.notice.of({ y1: 0.791, y5: 1.319, y10: 1.978 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Eswatini, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 3.43',
          y5: '5 years of tenure: 5.71',
          y10: '10 years of tenure: 8.57',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 1.846, y10: 4.154 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Eswatini, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 0', y5: '5 years of tenure: 8', y10: '10 years of tenure: 18' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.2527, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:1672, 2025: 48.132 with an end date, 142.344 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.138, 2019),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.150992, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 16.78% of GDP; over IMF WoRLD revenue G1 2024 (32.08% of GDP): 52.3% of the state income; times the state income of the WEO, 28.87% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.36636528, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0320377994, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.07765608, 2025),
    debt: by.state.debt.imfOutlook.of(0.44836214, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.072723, 2024, {
      note: "Interest paid by the central government, 2.9% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (6.74% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.0677715,
        income: 0.0511423,
        profit: 0.0312625,
        property: 0.000710367,
        social: 0,
        trade: 0.000105212,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 16.78% of GDP; this kind is ',
          {
            consumption: '44.9%',
            income: '33.9%',
            profit: '20.7%',
            property: '0.5%',
            trade: '0.1%',
            rest: '0.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Swazi lilangeni',
    to: rand,
    bank: {
      rate: by.currency.rate.imfMfsIrMonthly.of(0.0675, 2025, {
        at: 'IMF MFS_IR, DISR_RT_PT_A_PT (discount rate), monthly, 2025-M09',
        note: note.policyRate5,
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Eswatini, row "Conventional peg", column "Exchange rate anchor, other"',
      2026,
      note.monetaryRegime,
    ),
    price: from.imfErAnchor.at(
      'IMF ER, XDC_USD, PA_RT, monthly, SWZ over ZAF, 2024-M01 to 2026-M10',
      2026,
      note.anchorCurrency,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Eswatini, row "Conventional peg", column "Exchange rate anchor, other"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.02878, 2026, {
      note: note.inflationThisYear6,
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.039, 2024),
    capital: by.banks.capital.of(0.114, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1697, 2020),
    badLoans: by.banks.badLoans.of(0.06739109984, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(619_500_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SZ',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.01121,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0662, 2023, {
      note: 'Exports of fuel 1.6% of GDP, imports 8.3%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0006, 2023, {
      note: 'Exports of ores and metals 0.3% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0483, 2023, {
      note: 'Exports of food 13.5% of GDP, imports 8.6%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00943708, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0126235, 2025),
    sentHome: by.abroad.sentHome.of(0.00716333, 2025),
    sentAway: by.abroad.sentAway.of(0.00802313, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.4216, EUR: 0.09478, own: 0, USD: 0.4837 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.9119, EUR: 0.005943, own: 0, USD: 0.08219 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.2748, fuel: 0.0243, metals: 0.0041 },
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
      { food: 0.1765, fuel: 0.1612, metals: 0.0079 },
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
        all: 0.9247,
        bonds: 0.03849,
        direct: 0.04588,
        loans: 0.3121,
        reserves: 0.1425,
        shares: 0.3857,
      },
      2025,
      {
        at: words(
          'IMF IIP, SWZ, A_P, ',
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
      { all: 0.5824, bonds: 0.004999, direct: 0.2242, loans: 0.3531, shares: 0.0001093 },
      2025,
      {
        at: words(
          'IMF IIP, SWZ, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2025',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.02097, direct: 0.003795, loans: 0.004905, reserves: 0.005797, shares: 0.006475 },
      2025,
      {
        at: words(
          'IMF BOP, SWZ, CD_T, ',
          {
            all: '_T_F_D4P,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            reserves: 'R_F_D4P,',
            shares: 'P_F5_D4S,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of({ all: 0.1006, direct: 0.08882, loans: 0.01176 }, 2025, {
      at: words(
        'IMF BOP, SWZ, DB_T, ',
        { all: '_T_F_D4P,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
        ' US dollars, 2025',
      ),
    }),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.3901, EUR: 0.04676, USD: 0.5631 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          afcfta: 2019,
          comesa: 1994,
          efta_sacu: 2008,
          mercosur_sacu: 2016,
          sacu: 2004,
          sadc: 2000,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              afcfta: '1086,',
              comesa: '121,',
              efta_sacu: '621,',
              mercosur_sacu: '752,',
              sacu: '7,',
              sadc: '45,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
            comesa: 'Common Market for Eastern and Southern Africa (COMESA): a customs union.',
            efta_sacu: 'EFTA - SACU: free trade in goods.',
            mercosur_sacu: 'MERCOSUR - SACU: lower customs on some goods.',
            sacu: 'Southern African Customs Union (SACU): a customs union.',
            sadc: 'Southern African Development Community (SADC): free trade in goods.',
          },
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_sadc: 2016 }, 2026, {
        note: note.inTradeAgreement89,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_sacu_and_mozambique: 2021 }, 2026, {
        note: note.inTradeAgreement128,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.SWZ,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 82_900_000 }, 2023, {
        note: 'All pairs come to 0.1 billion dollars, and the total of direct investment abroad in the record by kind to 0.2 billion dollars (2025), a difference of -0.2 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ MOZ: 24_720_000, ZAF: -25220000 }, 2023, {
        at: 'IMF DIP, SWZ, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2023',
        note: {
          MOZ: '',
          ZAF: 'Below zero: the companies there lent more to their owners than the stake is worth.',
        },
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(5_400_996_516, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(15_830_642_160, 2025),
    growth: by.economy.growth.of(0.04841455482, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03304, 2031, {
      note: 'Middle of the last three years of the forecast: 3.3, 3.3, 3.3%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02459, 2031, {
      note: 'Middle of the last three years of the forecast: 2.2, 2.5, 2.6%',
    }),
    inflation: by.economy.inflation.of(0.02598016203, 2019),
    inflationExpected: by.economy.inflationExpected.of(0.0301293, 2031, {
      note: 'Yearly projections: 2026 2.9%, 2027 3.2%, 2028 3.0%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.028779 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.032 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.03 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.03 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.03 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.03 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6348920491, 2025),
    investment: by.economy.investment.worldBank.of(0.1236622576, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1979858825, 2025),
    exports: by.economy.exports.worldBank.of(0.5342482767, 2025),
    imports: by.economy.imports.worldBank.of(0.5416485541, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.41159, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.6694, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.059, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.03, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.064772,
          mining: 0.012561,
          utilities: 0.012921,
          construction: 0.030662,
          info_comms: 0.013056,
          real_estate: 0.051335,
          admin_support: 0.013954,
          public_admin: 0.079907,
          education: 0.045279,
        },
        2024,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of({ mining: 0.1659, construction: 0.1902 }, 2024, {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
          { mining: 'B,', construction: 'F,' },
          ' 2024',
        ),
      }),
      estimatedBy(method.fillMedian, method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.SWZ,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1088, 2024),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.147, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0865 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5884 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0078, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.113, 2026, {
      at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Equity Risk Premium, row Swaziland',
    }),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.21369, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.3649, employees: 0.5255, employers: 0.04101, helping: 0.06861 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:1672, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0141,
        d2: 0.0229,
        d3: 0.0301,
        d4: 0.0376,
        d5: 0.0471,
        d6: 0.0601,
        d7: 0.0778,
        d8: 0.1078,
        d9: 0.1752,
        d10: 0.4272,
      },
      2016,
      {
        at: words('PIP pip endpoint, survey HIES 2016.17, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.5458, 2016, {
      at: 'PIP pip endpoint, survey HIES 2016.17, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0141,
        d2: 0.0229,
        d3: 0.0301,
        d4: 0.0376,
        d5: 0.0471,
        d6: 0.0601,
        d7: 0.0778,
        d8: 0.1078,
        d9: 0.1752,
        d10: 0.4272,
      },
      2016,
      {
        at: words(
          'PIP pip endpoint, survey HIES 2016.17, welfare_type=consumption; ',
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
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(469, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.149 international dollars of 2021 a day',
      note: '3.15 a day in international dollars of 2021. The newest survey is of 2016, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.4299, 2025, {
      note: note.belowPovertyLine,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.1521,
        couple_children: 0.22,
        couple: 0.05346,
        parent_alone: 0.09948,
        wider: 0.475,
      },
      2023,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:1672, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2023',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.6904,
          couple_children: 0.6499,
          couple: 0.5688,
          parent_alone: 0.5069,
          wider: 0.3892,
        },
        women: {
          alone: 0.6894,
          couple_children: 0.3625,
          couple: 0.5505,
          parent_alone: 0.5661,
          wider: 0.3419,
        },
      },
      2023,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:1672, ',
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
          ' 2023',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.634, 2024),
    electricity: by.households.electricity.of(0.893, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1853 }, 2007),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(12.515, 2021),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const newZealand = countryModel({
  name: 'New Zealand',
  code: 'NZL',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(5_324_700, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1787754296, '15_64': 0.6451315039, '65_plus': 0.1760930665 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(82.01, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(47.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.6, 2026, {
      note: 'At the age of 47.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(11.92, 2021),
    beliefs: by.population.beliefs.of(
      {
        other: 0.096,
        buddhist: 0.011,
        christian: 0.373,
        hindu: 0.027,
        muslim: 0.013,
        unaffiliated: 0.486,
      },
      2018,
      {
        at: 'The World Factbook, edition of January 2026, australia-oceania/nz, People and Society: Religions',
        note: "The Factbook lists: Christian 37.3% (Catholic 10.1%, Anglican 6.8%, Presbyterian and Congregational 5.2%, Pentecostal 1.8%, Methodist 1.6%, Church of Jesus Christ 1.2%, other 10.7%), Hindu 2.7%, Maori 1.3%, Muslim, 1.3%, Buddhist 1.1%, other religion 1.6% (includes Judaism, Spiritualism and New Age religions, Baha'i, Asian religions other than Buddhism), no religion 48.6%, objected to answering 6.7% (2018 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.NZL,
    netMigration: by.population.netMigration.of(0.00869, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(3_007_956, 2025),
    employed: by.work.employed.of(2_849_737, 2025),
    unemployed: by.work.unemployed.of(0.0526, 2025),
    outForAYear: by.work.outForAYear.of(0.285258, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:117',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 17% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.69742, 2025),
    forTheState: estimatedBy(method.fillClusterMedian),
    selfEmployed: by.work.selfEmployed.of(0.230032, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(45574.92, 2022, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey FX:118 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.754, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupRich),
    payMedian: estimatedBy(method.payMedianDecile),
    bestPaidTenthFrom: estimatedBy(method.payMedianDecile),
    paySpreadWithin: estimatedBy(method.paySpreadFill),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01173,
        d2: 0.02922,
        d3: 0.0438,
        d4: 0.05969,
        d5: 0.07456,
        d6: 0.08984,
        d7: 0.1095,
        d8: 0.1399,
        d9: 0.1788,
        d10: 0.263,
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
    bornAbroad: by.work.bornAbroad.of(0.322, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BA:117, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: by.work.lowestPay.oecdMinimumWage.of(0.64, 2025),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.oecdAgreements.of(0.189, 2025),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.tenureBands),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.006439 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.01458 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 26,733 primary teachers in 2024 and 14,815 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: withRest(
      by.jobs.pay.of({ doctors: 2.62, nurses: 1.13 }, 2024, {
        at: words('OECD DF_REMUN, factor of average annual wage, employees: ', {
          doctors: 'specialists',
          nurses: 'hospital nurses',
        }),
      }),
      estimatedBy(method.payByOccupationUsSpread),
    ),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 580_112,
        '2': 599_010,
        '3': 304_559,
        '4': 250_738,
        '5': 392_332,
        '7': 225_995,
        '8': 221_898,
        '96': 275_092,
      },
      2025,
    ),
    stateByIsic: estimatedBy(method.stateStaffAll),
    byIsic: table.jobs.byIsic.NZL,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: by.jobLoss.benefit.of(0.29, 2025),
    benefitMonths: by.jobLoss.benefitMonths.of(60, 2025),
    benefitReaches: by.jobLoss.benefitReaches.of(1, 2023, { note: '' }),
    assistance: by.jobLoss.assistance.of(0.38, 2025),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: by.jobLoss.benefitSteps.of({ m1: 0.29 }, 2025, {
      at: 'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month 1',
      note: note.benefitSteps,
    }),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, New Zealand, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    temporary: by.jobLoss.temporary.oecdTemporary.of(0.0721, 2025),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(65, 2024),
    pension: by.leavingWork.pension.of(0.395, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.989, 2023),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.32234, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 33.17% of GDP; over IMF WoRLD revenue G1 2024 (38.69% of GDP): 85.7% of the state income; times the state income of the WEO, 37.59% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.41547311, 2025),
    onWelfare: by.state.onWelfare.of(0.125637, 2025),
    onUnemployment: by.state.onUnemployment.oecdSocx.of(0.00533, 2022),
    onHealth: by.state.onHealth.of(0.0786917591, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.03954553, 2025),
    debt: by.state.debt.imfOutlook.of(0.54731847, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.032406, 2025, {
      note: "Interest paid by the central government, 1.8% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (1.71% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7.2, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), New Zealand',
      note: note.debtMaturity,
    }),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.044725, 2025),
    trusted: by.state.trusted.of(0.459, 2023),
    fund: by.state.fund.usIcs2025.of(0.18, 2024, {
      at: 'section 6, Sovereign Wealth Funds, NZL: "Worth NZ$77 billion"',
      note: 'New Zealand Superannuation Fund. New Zealand dollars. It saves for the pensions of the state. As the US State Department reports it.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.5392, banks: 0.2147, central_bank: 0.0953, funds: 0.1157, others: 0.03513 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, NZL, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          others: 'What is left of the debt.',
          rest: '',
        },
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.04852, 2024),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: note.budgetRuleState3,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0116831,
        consumption: 0.103066,
        income: 0.135026,
        profit: 0.0422677,
        property: 0.0211751,
        social: 0,
        trade: 0.0091216,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 33.17% of GDP; this kind is ',
          {
            other: '3.6%',
            consumption: '32.0%',
            income: '41.9%',
            profit: '13.1%',
            property: '6.6%',
            social: '0.0%',
            trade: '2.8%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 5.24 billion NZD in 2024 for the whole state, published by the OECD under heading 1300. That is 3.62% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  taxLaw: {
    fullTimePay: estimatedBy(method.taxAveragePay),
    incomeTaxFrom: estimatedBy(method.taxStepsLaw),
    incomeTaxTakes: estimatedBy(method.taxStepsLaw),
    workerPaysFrom: by.taxLaw.workerPaysFrom.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE has no rate, DF_PIT_AV has 0, NZL, 2025, over the average wage 83073',
      note: 'No contribution to the state. Payments that the law asks for into private funds are not counted by the OECD',
    }),
    workerPays: by.taxLaw.workerPays.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE has no rate, DF_PIT_AV has 0, NZL, 2025, over the average wage 83073',
      note: 'No contribution to the state. Payments that the law asks for into private funds are not counted by the OECD',
    }),
    companyPaysFrom: by.taxLaw.companyPaysFrom.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER has no rate, DF_PIT_AV has 0, NZL, 2025, over the average wage 83073',
      note: 'No contribution to the state. Payments that the law asks for into private funds are not counted by the OECD',
    }),
    companyPays: by.taxLaw.companyPays.of({ s1: 0 }, 2025, {
      at: 'DSD_TAX_SSC@DF_SSC_EMPLOYER has no rate, DF_PIT_AV has 0, NZL, 2025, over the average wage 83073',
      note: 'No contribution to the state. Payments that the law asks for into private funds are not counted by the OECD',
    }),
  },

  // Money and banks

  currency: floatingCurrency({
    name: 'New Zealand dollar',
    bank: {
      rate: by.currency.rate.policyRates.of(0.0275, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, NZ New Zealand',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: New Zealand, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    inflationThisYear: by.money.inflationThisYear.of(0.04077, 2026, {
      note: note.inflationThisYear8,
    }),
    heldDown: by.money.heldDown.imfInterventions.of({ no: 1 }, 2021, {
      note: 'Its rate was near zero from 2020-03 to 2021-10. It bought 0% of GDP a year',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0394, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    capital: estimatedBy(method.banksFill),
    capitalForRisk: by.banks.capitalForRisk.of(0.135, 2015),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(37_660_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty NZ',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.198, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.2449, 2022),
    fuel: by.abroad.fuel.of(-0.02, 2025, {
      note: 'Exports of fuel 0.2% of GDP, imports 2.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.002, 2025, {
      note: 'Exports of ores and metals 0.6% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0981, 2025, {
      note: 'Exports of food 12.1% of GDP, imports 2.3%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0378008, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0169085, 2025),
    sentHome: by.abroad.sentHome.of(0.00163063, 2022),
    sentAway: by.abroad.sentAway.of(0.0043501, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.1233, EUR: 0.04986, own: 0.1908, USD: 0.6361 },
      2023,
      { note: note.exportsBilledIn6 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.1834, EUR: 0.08456, own: 0.2054, USD: 0.5266 },
      2023,
      { note: note.importsBilledIn5 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.464, fuel: 0.0079, metals: 0.0228 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0867, fuel: 0.0946, metals: 0.0133 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.076,
        bonds: 0.1946,
        derivatives: 0.04803,
        direct: 0.09891,
        loans: 0.1133,
        reserves: 0.1085,
        shares: 0.5121,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.51,
        bonds: 0.6359,
        derivatives: 0.05508,
        direct: 0.3978,
        loans: 0.2249,
        shares: 0.1966,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.04171,
        bonds: 0.005522,
        direct: 0.003533,
        loans: 0.02064,
        reserves: 0.003384,
        shares: 0.00863,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.06774, bonds: 0.02012, direct: 0.02733, loans: 0.01663, shares: 0.003668 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: table.abroad.agreements.NZL,
  },

  links: {
    sellsTo: table.links.sellsTo.NZL,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 16_950_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, New Zealand, 2025-12: 16953 million dollars',
    }),
    holdsBondsOf: table.links.holdsBondsOf.NZL,
    holdsSharesOf: table.links.holdsSharesOf.NZL,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 11_800_000_000 }, 2025, {
        note: 'All pairs come to 18.7 billion dollars, and the total of direct investment abroad in the record by kind to 26.1 billion dollars (2025), a difference of -7.4 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { GBR: 921_000_000, SGP: 555_700_000, USA: 5_431_000_000 },
        2025,
        {
          at: 'IMF DIP, NZL, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: {
            SGP: 'Many companies there only pass the money on to other countries.',
            rest: '',
          },
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(264_057_413_700, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(305_373_476_600, 2025),
    growth: by.economy.growth.of(0.004628718307, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02407, 2031, {
      note: 'Middle of the last three years of the forecast: 2.5, 2.4, 2.4%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02013, 2031),
    inflation: by.economy.inflation.of(0.02839796318, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0249537, 2031, {
      note: 'Yearly projections: 2026 4.1%, 2027 2.8%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.040773 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.028492 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.020177 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.020151 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.020151 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.020151 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5695760448, 2024),
    investment: by.economy.investment.worldBank.of(0.233735425, 2024),
    stateBuys: by.economy.stateBuys.worldBank.of(0.2105842981, 2024),
    exports: by.economy.exports.worldBank.of(0.2470525882, 2024),
    imports: by.economy.imports.worldBank.of(0.2595550762, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.54068, 2025),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.0955, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0392, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0149, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.523, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.NZL,
      estimatedBy(method.foodFactories, method.sectorSplit),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.NZL, estimatedBy(method.kindPayGroup)),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster, method.timSplit),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.NZL,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.6979, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.613, 2025, {
      note: 'Each country says for itself what a small or medium-sized company is, some by staff or sales, some by the size of the loan. So countries can’t be held against each other. Counted in another way since 2016',
    }),
    loanRate: estimatedBy(method.loanRateOwnGap),
    cash: by.companies.cash.oecdFinBs.of(0.1666, 2024),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0714, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0328 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4593 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0134, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.390706, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(18.4, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 105 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0423, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: by.companies.borrowed.of(0.257, 2024, {
      at: 'DSD_NASEC20@DF_T720R_A, NZL, S11, liabilities F3, F4 and F5, 2024',
      note: note.companyCapitalBorrowed3,
    }),
    profitTax: by.companies.profitTax.of(0.28, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.28326, 2025),
    employersClose: table.companies.employersClose.NZL,
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
    employersOpen: table.companies.employersOpen.NZL,
    employersLeftAfter1: table.companies.employersLeftAfter1.NZL,
    employersLeftAfter3: table.companies.employersLeftAfter3.NZL,
    employersLeftAfter5: table.companies.employersLeftAfter5.NZL,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
  },

  // Households and homes

  households: {
    income: estimatedBy(method.fillMedian),
    inequality: estimatedBy(method.fillMedian),
    wealth: withRest(
      by.households.wealth.of({ d10: 0.5291 }, 2018),
      estimatedBy(method.wealthDeciles),
    ),
    spend: by.households.spend.oecdDna.of(
      {
        d1: 0.05091,
        d2: 0.08566,
        d3: 0.0742,
        d4: 0.0873,
        d5: 0.09275,
        d6: 0.10747,
        d7: 0.1032,
        d8: 0.12235,
        d9: 0.10445,
        d10: 0.17171,
      },
      2015,
    ),
    save: by.households.save.of(
      {
        d1: -1.0759,
        d2: -1.0759,
        d3: -0.3136,
        d4: -0.3136,
        d5: -0.1451,
        d6: -0.1451,
        d7: 0.0243,
        d8: 0.0243,
        d9: 0.3509,
        d10: 0.3509,
      },
      2015,
    ),
    payTaxes: by.households.payTaxes.of(
      {
        d1: 0.025348,
        d2: 0.042652,
        d3: 0.054181,
        d4: 0.063748,
        d5: 0.085542,
        d6: 0.099118,
        d7: 0.11255,
        d8: 0.13343,
        d9: 0.14502,
        d10: 0.23841,
      },
      2015,
    ),
    savingsLast: estimatedBy(method.savingsMonthsOecd),
    mortgages: estimatedBy(method.householdSplit),
    otherDebt: estimatedBy(method.householdSplit),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: estimatedBy(method.wealthLargeHomes),
    holds: estimatedBy(method.wealthLargeHomes),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRunningRule),
    povertyLine: by.households.povertyLine.of(9502, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 23.974 international dollars of 2021 a day',
      note: '23.97 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1371, 2025, {
      note: note.belowPovertyLine10,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.9352, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.oecdHm13.of(
      {
        other: 0.01147,
        own_mortgage: 0.4641,
        own_outright: 0.1104,
        rent_market: 0.05686,
        rent_reduced: 0.3572,
      },
      2023,
      {
        note: {
          rent_market:
            'Share of households. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
          rest: 'Share of households.',
        },
      },
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "Landlords can increase the rent freely, however not more often than once every 12 months."',
    }),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: table.baskets.incomeFrom.NZL,
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.461, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { euro } from '../money/euro';

export const bosniaAndHerzegovina = countryModel({
  name: 'Bosnia and Herzegovina',
  code: 'BIH',
  region: 'Europe and Central Asia',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(3_140_095, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1284854235, '15_64': 0.6429157967, '65_plus': 0.2285987799 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(78.044, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(52.2, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(28.2, 2026, {
      note: 'At the age of 52.2, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.97, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.023, christian: 0.459, muslim: 0.507, unaffiliated: 0.011 },
      2013,
      {
        at: 'The World Factbook, edition of January 2026, europe/bk, People and Society: Religions',
        note: 'The Factbook lists: Muslim 50.7%, Orthodox 30.7%, Roman Catholic 15.2%, atheist 0.8%, agnostic 0.3%, other 1.2%, undeclared/no answer 1.1% (2013 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.BIH,
    netMigration: by.population.netMigration.of(-0.00637, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(1_360_578, 2025),
    employed: by.work.employed.of(1_214_561, 2025),
    unemployed: by.work.unemployed.of(0.10732, 2025),
    outForAYear: by.work.outForAYear.of(0.767534, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:493',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0133, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 2 quarters (quarterly 4%)',
    }),
    takePart: by.work.takePart.of(0.49717, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.25959, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:493',
    }),
    selfEmployed: by.work.selfEmployed.of(0.207397, 2025),
    informal: by.work.informal.of(0.14098, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:493',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.05024, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:493',
    }),
    averagePay: by.work.averagePay.of(11985.528, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:493 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.428, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8011, 2023, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:493',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01796,
        d2: 0.03936,
        d3: 0.06127,
        d4: 0.07928,
        d5: 0.08578,
        d6: 0.1084,
        d7: 0.1359,
        d8: 0.1401,
        d9: 0.1476,
        d10: 0.1844,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0147, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:493, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0002, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:493, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumFromAverage),
    fullTimeHours: by.work.fullTimeHours.of(1.002, 2025, {
      at: 'lfsa_ewhuis, BA, 2025, employees, all occupations: full-time 41.6 over all 41.5 hours',
    }),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.5, 2012, {
      at: 'ILR_CBCT_NOC_RT_A (XX:8244), 2012',
    }),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.519, middle: 0.2179, small: 0.2631 },
      2024,
      {
        at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, BA, 2024',
        note: 'Everyone who works in a company, by the size of the whole company. Without farms and the state. The comparison survey BA:493 (2025) counts workplaces. Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 195,826 with unknown size. The shares cover 667,243 with a known size.',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.007118 }, 2019),
        by.jobs.workers.of({ primary_teach: 0.009308 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 9,634 primary teachers in 2024 and 1,671 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.BIH, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 30_978,
        '2': 204_754,
        '3': 100_981,
        '4': 76_470,
        '5': 230_063,
        '7': 208_610,
        '8': 121_479,
        '96': 241_227,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '2': 0.017,
        '3': 0.0281,
        '4': 0.0303,
        '5': 0.0326,
        '6': 0.115,
        '7': 0.0442,
        '8': 0.0181,
        '9': 0.062,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, BIH, BA:493, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.BIH,
    byIsic: table.jobs.byIsic.BIH,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.053, 2019, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0.462, y5: 0.462, y10: 0.462 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Bosnia and Herzegovina, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 2 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 1.667, y10: 3.333 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Bosnia and Herzegovina, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 0',
          y5: '5 years of tenure: 7.22',
          y10: '10 years of tenure: 14.44',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.1035, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 112.5 of 1087 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(5.7, 2025, {
      at: 'lfsa_etgadc, BA, 2025, 15 to 64 years, both sexes; 100% of them said how long',
    }),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.753, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.411353, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 37.29% of GDP; over IMF WoRLD revenue G1 2024 (37.76% of GDP): 98.8% of the state income; times the state income of the WEO, 41.65% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.44120339, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0600363779, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.02474719, 2025),
    debt: by.state.debt.imfOutlook.of(0.28763174, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.450421, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.032187, 2025, {
      note: "Interest bill 0.9% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.15% in 2024)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, BIH: "BiH does not have a sovereign wealth fund."',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.4504, banks: 0.2954, central_bank: 0.000004289, funds: 0.05091, others: 0.2033 },
      2025,
    ),
    invests: estimatedBy(method.fillMedian),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.53196, own: 0.46804 },
      2026,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.00850621,
        consumption: 0.182873,
        income: 0.0243452,
        profit: 0.0234224,
        property: 0,
        social: 0.161588,
        trade: 0.0106179,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 37.29% of GDP; this kind is ',
          {
            other: '2.1%',
            consumption: '44.5%',
            income: '5.9%',
            profit: '5.7%',
            property: '0.0%',
            social: '39.3%',
            trade: '2.6%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Bosnia-Herzegovina convertible mark',
    to: euro,
    bank: {
      rate: by.currency.rate.policyRatesPolicyRateAnchor.of(0.025, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, euro area (XM), the rate of the euro area for a member',
        note: 'The money is held to the euro and we found no published rate of its own bank, so we took the rate of the anchor.',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Bosnia and Herzegovina, row "Currency board", column "Exchange rate anchor, euro"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ board: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Bosnia and Herzegovina, row "Currency board", column "Exchange rate anchor, euro"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.05026, 2026, {
      note: note.inflationThisYear5,
    }),
    aim: measured(
      share({ promise: 1 }),
      from.cbbhBoard.at(
        '“As KM is tied to the “peg” currency, euro, the purchase of KM is carried out at the fixed exchange rate”',
        2026,
        'At 1.95583 marks to the euro. The page also speaks of its law, which we have not read',
      ),
      method.moneyAim,
    ),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0189, 2025),
    capital: by.banks.capital.of(0.1065, 2024),
    capitalForRisk: by.banks.capitalForRisk.of(0.1918, 2020),
    badLoans: by.banks.badLoans.of(0.031522459, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(749_500_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BA',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.107, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0407, 2025, {
      note: 'Exports of fuel 1.9% of GDP, imports 6.0%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0007, 2025, {
      note: 'Exports of ores and metals 2.8% of GDP, imports 2.9%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0723, 2025, {
      note: 'Exports of food 2.2% of GDP, imports 9.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0634678, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0186128, 2025),
    sentHome: by.abroad.sentHome.of(0.104294, 2025),
    sentAway: by.abroad.sentAway.of(0.00567724, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.006844, EUR: 0.8462, own: 0.1027, USD: 0.04431 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.007637, EUR: 0.8971, own: 0.02236, USD: 0.0729 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0512, fuel: 0.0559, metals: 0.0617 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.171, fuel: 0.1217, metals: 0.0531 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.5933,
        bonds: 0.04984,
        derivatives: 0.00001097,
        direct: 0.04295,
        loans: 0.1719,
        reserves: 0.326,
        shares: 0.002553,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.8011,
        bonds: 0.01192,
        derivatives: 0.00004868,
        direct: 0.4052,
        loans: 0.3821,
        shares: 0.001871,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01304,
        bonds: 0.002114,
        direct: 0.002267,
        loans: 0.002168,
        reserves: 0.006484,
        shares: 0.000004304,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.04914, bonds: 0.0002482, direct: 0.04153, loans: 0.007305, shares: 0.00004933 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.05352, EUR: 0.7082, USD: 0.2383 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 1% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.ecTradeAgreements.of(
      { eu_bosnia_and_herzegovina: 2015 },
      2026,
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.BIH,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 203_500_000 }, 2025, {
        note: 'All pairs come to 1.2 billion dollars, and the total of direct investment abroad in the record by kind to 1.4 billion dollars (2025), a difference of -0.3 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { DEU: 58_230_000, HRV: 377_000_000, MNE: 215_600_000, SRB: 243_500_000, SVN: 57_480_000 },
        2025,
        { at: 'IMF DIP, BIH, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025', note: '' },
      ),
    ),
    profitsControlledFrom: table.links.profitsControlledFrom.BIH,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(33_509_972_470, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(83_381_618_410, 2025),
    growth: by.economy.growth.of(0.02429123549, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03, 2031, { note: note.trendGrowthReal3 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02639, 2031, {
      note: 'Middle of the last three years of the forecast: 2.7, 2.6, 2.5%',
    }),
    inflation: by.economy.inflation.of(0.03978212719, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0271218, 2031, {
      note: 'Yearly projections: 2026 5.0%, 2027 3.3%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.050262 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.032935 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.020342 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.019899 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.020081 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.019585 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6867432228, 2025),
    investment: by.economy.investment.worldBank.of(0.2382751021, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1992579524, 2025),
    exports: by.economy.exports.worldBank.of(0.3985475358, 2025),
    imports: by.economy.imports.worldBank.of(0.5254153135, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.56168, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.1754, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0577, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0081, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.04496,
          mining: 0.011806,
          utilities: 0.038615,
          construction: 0.04701,
          info_comms: 0.046408,
          real_estate: 0.040875,
          admin_support: 0.014644,
          public_admin: 0.069027,
          education: 0.043263,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D+E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              admin_support: 'N',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g, 2024',
          ),
        },
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.BIH, estimatedBy(method.kindPayGroup)),
    workForThemselves: table.industries.workForThemselves.BIH,
    peopleInLarge: joined(
      by.industries.peopleInLarge.of(
        {
          mining: 0.7737,
          hotels: 0,
          food_service: 0,
          real_estate: 0,
          legal_account: 0,
          admin_support: 0.4306,
          education: 0,
          social_care: 0,
          arts_sport: 0.4633,
          personal_household: 0,
        },
        2024,
        {
          at: words(
            'sbs_sc_ovw, BA, EMP_NR, ',
            {
              mining: 'B05 B06 B07 B08 B09,',
              hotels: 'I55,',
              food_service: 'I56,',
              real_estate: 'L68,',
              legal_account: 'M69,',
              admin_support: 'N77 N78 N79 N80 N81 N82,',
              education: 'P85,',
              social_care: 'Q87 Q88,',
              arts_sport: 'R90 R91 R92 R93,',
              personal_household: 'S95 S96,',
            },
            ' GE250 over TOTAL, 2024',
          ),
          note: words('Companies with 250 people or ', {
            personal_household: 'more. Clubs, unions and home help are not in the survey',
            rest: 'more',
          }),
        },
      ),
      by.industries.peopleInLarge.of({ logistics: 0.6431 }, 2023, {
        at: 'sbs_sc_ovw, BA, EMP_NR, H52 H53, GE250 over TOTAL, 2023',
      }),
    ),
    salesOfLarge: joined(
      by.industries.salesOfLarge.of(
        {
          mining: 0.6367,
          hotels: 0,
          food_service: 0,
          real_estate: 0,
          legal_account: 0,
          admin_support: 0.2964,
          education: 0,
          social_care: 0,
          arts_sport: 0.3446,
          personal_household: 0,
        },
        2024,
        {
          at: words(
            'sbs_sc_ovw, BA, NETTUR_MEUR, ',
            {
              mining: 'B05 B06 B07 B08 B09,',
              hotels: 'I55,',
              food_service: 'I56,',
              real_estate: 'L68,',
              legal_account: 'M69,',
              admin_support: 'N77 N78 N79 N80 N81 N82,',
              education: 'P85,',
              social_care: 'Q87 Q88,',
              arts_sport: 'R90 R91 R92 R93,',
              personal_household: 'S95 S96,',
            },
            ' GE250 over TOTAL, 2024',
          ),
          note: words('Companies with 250 people or ', {
            personal_household: 'more. Clubs, unions and home help are not in the survey',
            rest: 'more',
          }),
        },
      ),
      by.industries.salesOfLarge.of({ logistics: 0.4027 }, 2023, {
        at: 'sbs_sc_ovw, BA, NETTUR_MEUR, H52 H53, GE250 over TOTAL, 2023',
      }),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySector),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.624, state: 0.182 }, 2022),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.041, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0863, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0378 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4383 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.001, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.126, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.1, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.0525, 2025),
    businessesClose: table.companies.businessesClose.BIH,
    businessesOpen: table.companies.businessesOpen.BIH,
    businessesLeftAfter1: table.companies.businessesLeftAfter1.BIH,
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.7258, employees: 0.1506, employers: 0.04161, helping: 0.08198 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:493, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0333,
        d2: 0.0491,
        d3: 0.0598,
        d4: 0.0701,
        d5: 0.0804,
        d6: 0.0921,
        d7: 0.1056,
        d8: 0.123,
        d9: 0.1504,
        d10: 0.2363,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey HBS 2021, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3031, 2021, {
      at: 'PIP pip endpoint, survey HBS 2021, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0333,
        d2: 0.0491,
        d3: 0.0598,
        d4: 0.0701,
        d5: 0.0804,
        d6: 0.0921,
        d7: 0.1056,
        d8: 0.123,
        d9: 0.1504,
        d10: 0.2363,
      },
      2021,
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
    rent: by.households.rent.eurostatRentsPaid.of(0.0046, 2023),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(2076, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 10.297 international dollars of 2021 a day',
      note: '10.30 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1497, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.03447,
        couple_children: 0.5396,
        couple: 0.06708,
        parent_alone: 0.02974,
        wider: 0.3291,
      },
      2014,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:493, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2014',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.5778,
          couple_children: 0.7389,
          couple: 0.6393,
          parent_alone: 0.6783,
          wider: 0.6473,
        },
        women: {
          alone: 0.5535,
          couple_children: 0.3763,
          couple: 0.3421,
          parent_alone: 0.4187,
          wider: 0.4,
        },
      },
      2014,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:493, ',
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
          ' 2014',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.9011, 2025),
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
    murders: by.crime.murders.of(1.224, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
    police: by.crime.police.of(435.6, 2012),
  },
});

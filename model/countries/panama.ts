import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { foreignMoney } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { dollar } from '../money/dollar';

export const panama = countryModel({
  name: 'Panama',
  code: 'PAN',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(4_571_189, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2452616814, '15_64': 0.6581678202, '65_plus': 0.0965704984 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(79.775, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(41.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(41, 2026, {
      note: 'At the age of 41.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(3.29, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.015, christian: 0.884, unaffiliated: 0.101 },
      2023,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/pm, People and Society: Religions',
      },
    ),
    cameFrom: table.population.cameFrom.PAN,
    netMigration: by.population.netMigration.of(0.00199, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(2_157_145, 2025),
    employed: by.work.employed.of(1_980_092, 2025),
    unemployed: by.work.unemployed.of(0.082077, 2025),
    outForAYear: by.work.outForAYear.of(0.382369, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:511',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 18% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.62525, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.164314, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:511',
    }),
    selfEmployed: by.work.selfEmployed.of(0.38237, 2025),
    informal: by.work.informal.of(0.55729, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:511',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.50314, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:511',
    }),
    averagePay: by.work.averagePay.of(11142.816, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:511 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.501, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.7538, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:511',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00292,
        d2: 0.01131,
        d3: 0.02197,
        d4: 0.03651,
        d5: 0.05999,
        d6: 0.09156,
        d7: 0.1043,
        d8: 0.127,
        d9: 0.1718,
        d10: 0.3727,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0561, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:511, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0682, 2023, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2023, survey AA:1527, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.02, 2017, {
      at: 'ILR_CBCT_NOC_RT_A (EA:13415), 2017',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.3431, middle: 0.1162, small: 0.5408 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:511, making, building, mines and power, and market services, 2025',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. ILO flags 1, 5–9, 10–19, 20–49 in mining and utilities as unreliable (U).',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.003612 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.012641 }, 2023, {
          at: 'SE.PRM.TCHR 2023 + SE.PRE.TCHR 2017 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 18,827 primary teachers in 2023 and 6,203 pre-primary teachers in 2017, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.PAN, estimatedBy(method.hoursFill, method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 100_680,
        '2': 234_337,
        '3': 150_797,
        '4': 116_342,
        '5': 398_643,
        '7': 273_766,
        '8': 147_638,
        '96': 557_888,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.149,
        '2': 0.1249,
        '3': 0.1285,
        '4': 0.0968,
        '5': 0.3308,
        '7': 0.2919,
        '8': 0.2328,
        '9': 0.5901,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, PAN, BA:511, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.PAN,
    byIsic: table.jobs.byIsic.PAN,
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
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Panama, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.785, y5: 3.923, y10: 7.846 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Panama, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 3.4', y5: '5 years of tenure: 17', y10: '10 years of tenure: 34' },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.1931, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:511, 2025: 188.989 with an end date, 789.773 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.615, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.383, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.0696663, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 6.35% of GDP; over IMF WoRLD revenue G1 2024 (15.73% of GDP): 40.4% of the state income; times the state income of the WEO, 17.26% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.20931523, 2025),
    onWelfare: by.state.onWelfare.of(0.0156883, 2022),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0, 2022),
    onHealth: by.state.onHealth.of(0.0426657534, 2023),
    onPolice: by.state.onPolice.of(0.010701, 2022),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.03670909, 2025),
    debt: by.state.debt.imfOutlook.of(0.56582494, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.058942, 2025, {
      note: "Interest paid by the central government, 3.3% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (5.28% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025.of(0.0178, 2024, {
      at: 'section 6, Sovereign Wealth Funds, PAN: "net assets of $1.54 billion"',
      note: 'Panama Savings Fund. As the US State Department reports it.',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.02347, 2025, {
      note: 'End of 2025. loans and deposits 0.4, bonds 1.3, shares 0.5 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.0361, 2025),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, panama, 2021',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00745685,
        consumption: 0.0288118,
        income: 0.0149691,
        profit: 0.0122375,
        property: 0.0022285,
        social: 0,
        trade: 0.0039626,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 6.35% of GDP; this kind is ',
          {
            other: '10.7%',
            consumption: '41.4%',
            income: '21.5%',
            profit: '17.6%',
            property: '3.2%',
            social: '0.0%',
            trade: '5.7%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 418.4 million PAB in 2024 for the central government, published by the OECD under heading 1300. That is 7.62% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: foreignMoney(
    dollar,
    from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Panama, row "No separate legal tender", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  ),

  money: {
    arrangement: by.money.arrangement.of({ foreign: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Panama, row "No separate legal tender", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.01847, 2026, {
      note: 'From December to December: 2.5%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.1292, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1571, 2020),
    badLoans: by.banks.badLoans.of(0.02387975866, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(67_440_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty PA',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0537, 2025, {
      note: 'Exports of fuel 0.1% of GDP, imports 5.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0424, 2025, {
      note: 'Exports of ores and metals 4.4% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.013, 2025, {
      note: 'Exports of food 6.7% of GDP, imports 5.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0726277, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0139595, 2025),
    sentHome: by.abroad.sentHome.of(0.00699621, 2025),
    sentAway: by.abroad.sentAway.of(0.0067315, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1643, fuel: 0.0025, metals: 0.1582 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.154, fuel: 0.1706, metals: 0.0053 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.341,
        bonds: 0.3186,
        derivatives: 0.001346,
        direct: 0.09496,
        loans: 0.8168,
        reserves: 0.06899,
        shares: 0.04041,
      },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 2.194, bonds: 0.4022, derivatives: 0.001154, direct: 0.7819, loans: 1.009, shares: 0 },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.04564, bonds: 0.012, direct: 0.0001031, loans: 0.03296, shares: 0.0005776 },
      2025,
      {
        at: words(
          'IMF BOP, PAN, CD_T, ',
          {
            all: '_T_F_D4P,',
            bonds: 'P_F3_D41,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            shares: 'P_F5_D4S,',
          },
          ' US dollars, 2025',
        ),
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.1072, bonds: 0.02234, direct: 0.04278, loans: 0.04204, shares: 0 },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ eu_central_america: 2013 }, 2026, {
        note: note.inTradeAgreement11,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_central_america: 2021 }, 2026, {
        note: note.inTradeAgreement54,
      }),
      by.abroad.agreements.usaCustomsAgreements.of({ usa_panama: 2012 }, 2026, {
        at: 'www.cbp.gov/trade/free-trade-agreements/panama, "went into effect on October 31, 2012"',
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.PAN,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 8_735_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Panama, 2025-12: 8735 million dollars',
      note: 'US Treasury securities held in Panama, by households, companies, banks, funds and the central bank, end of 2025. Counted for all countries by where they are kept, not by who owns them. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries.',
    }),
    holdsBondsOf: table.links.holdsBondsOf.PAN,
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 470_600_000 }, 2025, {
        at: 'Sum of 91 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of PAN, 91 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        {
          CAN: 168_400_000,
          CYM: 128_100_000,
          IRL: 262_000_000,
          LUX: 242_900_000,
          USA: 2_305_000_000,
        },
        2025,
        {
          note: words(
            'Shares of companies and funds of ',
            {
              CAN: 'CAN held by residents of PAN as portfolio (stakes under 10%), end of 2025. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in',
              CYM: 'CYM held by residents of PAN as portfolio (stakes under 10%), end of 2025. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries. Many of the companies and funds of CYM only pass the money on to',
              IRL: 'IRL held by residents of PAN as portfolio (stakes under 10%), end of 2025. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries. Many of the companies and funds of IRL only pass the money on to',
              LUX: 'LUX held by residents of PAN as portfolio (stakes under 10%), end of 2025. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries. Many of the companies and funds of LUX only pass the money on to',
              USA: 'USA held by residents of PAN as portfolio (stakes under 10%), end of 2025. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in',
            },
            ' other countries.',
          ),
        },
      ),
    ),
    ownsCompaniesIn: table.links.ownsCompaniesIn.PAN,
    banksLendTo: by.links.banksLendTo.bisLbs.of({ other: 52_750_000_000 }, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting PA, all countries (5J)',
      note: 'This country publishes only the total, not the borrowers. All pairs come to 52.7 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 74.1 billion dollars in the record by kind (2025).',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(90_698_788_150, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(200_733_949_900, 2025),
    growth: by.economy.growth.of(0.04366260044, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.046, 2031, {
      note: 'Middle of the last three years of the forecast: 4.8, 4.6, 4.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02, 2031),
    inflation: by.economy.inflation.of(-0.001879501465, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0200338, 2031, {
      note: 'Yearly projections: 2026 1.8%, 2027 2.2%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.01847 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.021735 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4729768245, 2025),
    investment: by.economy.investment.worldBank.of(0.3177844167, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1219998298, 2025),
    exports: by.economy.exports.worldBank.of(0.4431520968, 2025),
    imports: by.economy.imports.worldBank.of(0.3921754868, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.35592, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.306, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0337, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0366, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.026182,
          mining: 0.011291,
          utilities: 0.023182,
          construction: 0.16616,
          info_comms: 0.020062,
          real_estate: 0.081393,
          admin_support: 0.023716,
          public_admin: 0.051775,
          education: 0.026262,
        },
        2025,
      ),
      estimatedBy(method.foodFactories, method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.1267,
          mining: 0.3675,
          construction: 0.1995,
          info_comms: 0.1039,
          real_estate: 0.06783,
          admin_support: 0.4034,
          public_admin: 0.9761,
          education: 0.7908,
          arts_sport: 0.279,
          personal_household: 0.1535,
        },
        2023,
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      table.industries.workForThemselves.PAN,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn, method.missingIndustryWorkers),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShareFill),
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
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0517, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0333 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.6441 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0022, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.299706, 2025),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0708, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.18468, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.4819, employees: 0.2664, employers: 0.02283, helping: 0.2289 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:511, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0124,
        d2: 0.0238,
        d3: 0.0345,
        d4: 0.0456,
        d5: 0.0574,
        d6: 0.073,
        d7: 0.0921,
        d8: 0.1187,
        d9: 0.167,
        d10: 0.3755,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey EH 2024, welfare_type=income; ', {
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
        note: note.incomeShareByBand3,
      },
    ),
    inequality: by.households.inequality.of(0.4973, 2024, {
      at: 'PIP pip endpoint, survey EH 2024, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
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
    povertyLine: by.households.povertyLine.of(2338, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 10.841 international dollars of 2021 a day',
      note: '10.84 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2697, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.05315,
        couple_children: 0.3475,
        couple: 0.06925,
        parent_alone: 0.07104,
        wider: 0.459,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:511, ',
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
          alone: 0.9452,
          couple_children: 0.9479,
          couple: 0.9583,
          parent_alone: 0.9357,
          wider: 0.8909,
        },
        women: {
          alone: 0.8891,
          couple_children: 0.585,
          couple: 0.6698,
          parent_alone: 0.8066,
          wider: 0.6439,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:511, ',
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
    online: by.households.online.of(0.7277, 2024),
    electricity: by.households.electricity.of(0.96, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.1312 }, 2023),
    taxOfGdp: by.homes.taxOfGdp.of(0.001424, 2024),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(11.707, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

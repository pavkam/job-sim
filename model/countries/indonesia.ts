import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, share, words, years } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const indonesia = countryModel({
  name: 'Indonesia',
  code: 'IDN',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(285_721_236, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2424725043, '15_64': 0.6820998032, '65_plus': 0.07542769253 },
      2025,
    ),
    births: by.population.births.of(0.015762, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.06, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0135, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0167, 2024),
    yearsOfLife: by.population.yearsOfLife.of(71.288, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(41.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(33.4, 2026, {
      note: 'At the age of 41.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(1.2, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.008, christian: 0.106, hindu: 0.017, muslim: 0.874 },
      2022,
      {
        at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/id, People and Society: Religions',
        note: 'The Factbook lists: Muslim 87.4%, Protestant 7.5%, Roman Catholic 3.1%, Hindu 1.7%, other 0.8% (includes Buddhist and Confucian) (2022 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.IDN,
    netMigration: by.population.netMigration.of(-0.00011, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(146_054_397, 2025),
    employed: by.work.employed.of(141_236_311, 2025),
    unemployed: by.work.unemployed.of(0.032988, 2025),
    outForAYear: by.work.outForAYear.of(0.511927, 2024, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:510',
      note: note.longTermUnemployedShare4,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.6748, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.095209, 2024, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:510',
    }),
    selfEmployed: by.work.selfEmployed.of(0.535048, 2025),
    informal: by.work.informal.of(0.88291, 2024, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:510',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.84202, 2024, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:510',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.516, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8047, 2024, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:510',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00478,
        d2: 0.01282,
        d3: 0.02302,
        d4: 0.03504,
        d5: 0.05065,
        d6: 0.07173,
        d7: 0.1016,
        d8: 0.1387,
        d9: 0.1932,
        d10: 0.3684,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0006, 2023, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2023, survey BA:510, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:510, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumLowest),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.001043 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.013815 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 1,485,262 primary teachers in 2024 and 465,940 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.IDN, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: measured(
      years({ teachers: 4, primary_teach: 4 }),
      from.idnTeacherLaw.at(
        'Article 9: a first degree or a diploma IV',
        2026,
        'Four years, as the name of the diploma says. A certificate as a teacher comes on top',
      ),
      method.trainingByLaw,
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 3_111_057,
        '2': 8_944_021,
        '3': 4_190_225,
        '4': 6_033_341,
        '5': 36_331_072,
        '7': 16_364_767,
        '8': 9_694_647,
        '96': 56_567_182,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.0257,
        '1': 0.4512,
        '2': 0.5531,
        '3': 0.5647,
        '4': 0.613,
        '5': 0.8781,
        '6': 0.94,
        '7': 0.8895,
        '8': 0.7625,
        '9': 0.951,
      },
      2024,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, IDN, BA:510, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.IDN,
    byIsic: table.jobs.byIsic.IDN,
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
      from.benefitLawIdn.at(
        '"sebesar 60% (enam puluh persen) dari Upah, paling lama 6 (enam) bulan"; "dengan batas upah Rp. 5.000.000,00"',
        2025,
        'Citizens only. Counted on pay up to 5 million rupiah, more than average pay. The same at five years',
      ),
      method.benefitLaws,
    ),
    benefitMonths: measured(
      months(6),
      from.benefitLawIdn.at(
        '"sebesar 60% (enam puluh persen) dari Upah, paling lama 6 (enam) bulan"; "dengan batas upah Rp. 5.000.000,00"',
        2025,
        'Citizens only. Counted on pay up to 5 million rupiah, more than average pay. The same at five years',
      ),
      method.benefitLaws,
    ),
    benefitPaidMonths: estimatedBy(method.lastPayment),
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2022),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: measured(
      share({ m1: 0.6, m7: 0 }),
      from.benefitLawIdn.at(
        '"sebesar 60% (enam puluh persen) dari Upah, paling lama 6 (enam) bulan"; "dengan batas upah Rp. 5.000.000,00"',
        2025,
        'Citizens only. Counted on pay up to 5 million rupiah, more than average pay. The same at five years',
      ),
      method.benefitLaws,
    ),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Indonesia Jakarta, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 4, y5: 14, y10: 22 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Indonesia Jakarta, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 17.33',
          y5: '5 years of tenure: 60.67',
          y10: '10 years of tenure: 95.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.7989, 2019, {
      at: 'EES_XTMP_SEX_RT_A, survey BA:510, 2019',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(58, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 58, women 58',
    }),
    pension: by.leavingWork.pension.of(0.534, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.312, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.025, 2019),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.122416, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 11.84% of GDP; over IMF WoRLD revenue G1 2024 (12.84% of GDP): 92.2% of the state income; times the state income of the WEO, 13.28% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.16194522, 2025),
    onWelfare: by.state.onWelfare.of(0.0126456, 2023),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0144882917, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.02916694, 2025),
    debt: by.state.debt.imfOutlook.of(0.40879735, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.376249, 2026),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.052823, 2025, {
      note: 'Interest bill 2.2% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(7.7, 2026),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.0679333, 2024),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.3762, banks: 0.1668, central_bank: 0.18, funds: 0.0485, others: 0.2285 },
      2025,
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.02444, 2023),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of({ other: 0.3029, own: 0.6971 }, 2026),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, indonesia, 2021',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0130184,
        consumption: 0.0492718,
        income: 0.0113808,
        profit: 0.0382242,
        property: 0.00183548,
        social: 0.00523496,
        trade: 0.00345001,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 11.84% of GDP; this kind is ',
          {
            other: '10.6%',
            consumption: '40.2%',
            income: '9.3%',
            profit: '31.2%',
            property: '1.5%',
            social: '4.3%',
            trade: '2.8%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Indonesian rupiah',
    bank: {
      rate: by.currency.rate.policyRates.of(0.06, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, ID Indonesia',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Indonesia, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.0332, 2026, {
      note: note.inflationThisYear2,
    }),
    aim: by.money.aim.bisPaper73.of({ level: 1 }, 2013, {
      at: '“stabilizing the exchange rate along its fundamental”',
      note: 'Written in 2013 for the Bank for International Settlements, page 177. The bank may see it in another way today. It works out itself which rate would be right',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0541, 2025),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    capital: by.banks.capital.of(0.1301, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.2381, 2020),
    badLoans: by.banks.badLoans.of(0.01915763315, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(98_640_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty ID',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.03242, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.1844, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest ID, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 10.5% is imported as it is or bought abroad and 7.9% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(0.0059, 2025, {
      note: 'Exports of fuel 3.1% of GDP, imports 2.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0101, 2025, {
      note: 'Exports of ores and metals 1.8% of GDP, imports 0.8%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0278, 2025, {
      note: 'Exports of food 4.5% of GDP, imports 1.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0126412, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00976603, 2025),
    sentHome: by.abroad.sentHome.of(0.0121754, 2025),
    sentAway: by.abroad.sentAway.of(0.00807602, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.04654, EUR: 0.007523, own: 0.009429, USD: 0.9365 },
      2023,
      { note: note.exportsBilledIn6 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.1238, EUR: 0.04264, own: 0.03224, USD: 0.8013 },
      2023,
      { note: 'Trade in goods. The Chinese yuan has 6%, inside other.' },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1832, fuel: 0.1761, metals: 0.0833 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0946, fuel: 0.1411, metals: 0.0333 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.3869,
        bonds: 0.01566,
        derivatives: 0.0002263,
        direct: 0.09955,
        loans: 0.151,
        reserves: 0.1082,
        shares: 0.0123,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.5684,
        bonds: 0.1362,
        derivatives: 0.0004713,
        direct: 0.2335,
        loans: 0.1313,
        shares: 0.06689,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.006456, bonds: 0.003, direct: 0.001841, loans: 0.0009234, shares: 0.0006913 },
      2025,
      {
        at: words(
          'IMF BOP, IDN, CD_T, ',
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
      { all: 0.03138, bonds: 0.006748, direct: 0.01778, loans: 0.003314, shares: 0.00354 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.002967, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=ID; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.1069, EUR: 0.08514, own: 0.1958, USD: 0.6122 },
      2025,
    ),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.0499, EUR: 0.07959, USD: 0.8705 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 4% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: by.abroad.countryOwesAbroadIn.of(
      { other: 0.05849, EUR: 0.04945, own: 0.5856, USD: 0.3064 },
      2025,
      {
        note: words(
          'Shares and stakes 47%: its own money, in which they are priced; bonds and loans 53%: the IMF by currency, ',
          { own: '2026-Q3. This is its own money', rest: '2026-Q3' },
        ),
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.IDN,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 29_930_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Indonesia, 2025-12: 29934 million dollars',
    }),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 2_791_000_000 }, 2025, {
        at: 'Sum of 50 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of IDN, 50 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        { SGP: 17_260_000_000, USA: 2_532_000_000 },
        2025,
        {
          note: words('Bonds of the state, banks and companies of ', {
            SGP: 'SGP held by residents of IDN as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of SGP only pass the money on to other countries.',
            USA: 'USA held by residents of IDN as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 1_109_000_000 }, 2025, {
        at: 'Sum of 15 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of IDN, 15 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of({ SGP: 16_670_000_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), IDN on SGP, equity and investment fund shares, all issuers, end of 2025',
        note: 'Shares of companies and funds of SGP held by residents of IDN as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of SGP only pass the money on to other countries.',
      }),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 10_080_000_000 }, 2025, {
        note: 'All pairs come to 140.5 billion dollars, and the total of direct investment abroad in the record by kind to 143.9 billion dollars (2025), a difference of -3.4 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          CHN: 21_560_000_000,
          CYM: 5_449_000_000,
          FRA: 5_231_000_000,
          HKG: 28_560_000_000,
          MYS: 6_825_000_000,
          NLD: 1_472_000_000,
          SGP: 58_310_000_000,
          VGB: 2_989_000_000,
        },
        2025,
        {
          at: 'IMF DIP, IDN, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: words('', {
            'CHN FRA MYS': '',
            rest: 'Many companies there only pass the money on to other countries.',
          }),
        },
      ),
    ),
    banksLendTo: by.links.banksLendTo.bisLbs.of({ other: 13_720_000_000 }, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting ID, all countries (5J)',
      note: 'This country publishes only the total, not the borrowers. All pairs come to 13.7 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 218.3 billion dollars in the record by kind (2025).',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_445_642_584_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(5_045_777_635_000, 2025),
    growth: by.economy.growth.of(0.05108089044, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0524, 2031, {
      note: 'Middle of the last three years of the forecast: 5.2, 5.2, 5.2%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02516, 2031, {
      note: note.trendGrowthPrices2,
    }),
    inflation: by.economy.inflation.of(0.01913334433, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.026942, 2031, {
      note: 'Yearly projections: 2026 3.3%, 2027 2.8%, 2028 2.5%, 2029 2.5%, 2030 2.5%, 2031 2.5%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.0332 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.027552 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.025443 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.025161 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.025161 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.025161 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.5522975913, 2025),
    investment: by.economy.investment.worldBank.of(0.2876700399, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.07532387641, 2025),
    exports: by.economy.exports.worldBank.of(0.228465483, 2025),
    imports: by.economy.imports.worldBank.of(0.2054465875, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.58202, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(6.7209, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0383, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0516, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.698, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.131,
          mining: 0.087511,
          utilities: 0.010644,
          construction: 0.098271,
          info_comms: 0.044024,
          real_estate: 0.02245,
          public_admin: 0.030021,
          education: 0.027996,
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
    workForThemselves: table.industries.workForThemselves.IDN,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.IDN,
    soldToHouseholds: table.industries.soldToHouseholds.IDN,
    soldToTheState: table.industries.soldToTheState.IDN,
    soldAsInvestment: table.industries.soldAsInvestment.IDN,
    soldAbroad: table.industries.soldAbroad.IDN,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    householdsBuy: table.industries.householdsBuy.IDN,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.IDN,
  },

  companies: {
    debt: by.companies.debt.of(0.22, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.1749, 2025),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.085, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.051, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0213 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.418 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0028, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.541, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=ID; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.57, C26 0.42, C28 0.68)',
    }),
    marketValue: by.companies.marketValue.of(0.656861, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(18.19, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 746 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0669, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: by.companies.borrowed.of(0.318, 2023),
    profitTax: by.companies.profitTax.of(0.22, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.2442, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.4824, employees: 0.221, employers: 0.02899, helping: 0.2676 },
      2024,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:510, ECO_AGGREGATE_AGR, 2024' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0351,
        d2: 0.0474,
        d3: 0.0559,
        d4: 0.0635,
        d5: 0.0723,
        d6: 0.083,
        d7: 0.0964,
        d8: 0.1143,
        d9: 0.1453,
        d10: 0.2868,
      },
      2025,
      {
        at: words('PIP pip endpoint, survey SUSENAS 2025, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3443, 2025, {
      at: 'PIP pip endpoint, survey SUSENAS 2025, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0351,
        d2: 0.0474,
        d3: 0.0559,
        d4: 0.0635,
        d5: 0.0723,
        d6: 0.083,
        d7: 0.0964,
        d8: 0.1143,
        d9: 0.1453,
        d10: 0.2868,
      },
      2025,
      {
        at: words(
          'PIP pip endpoint, survey SUSENAS 2025, welfare_type=consumption; ',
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
    owns: estimatedBy(method.wealthLargeHomes),
    holds: estimatedBy(method.wealthLargeHomes),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(625.3, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.683 international dollars of 2021 a day',
      note: '4.68 a day in international dollars of 2021. The newest survey is of 2025, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2194, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2025, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.01821,
        couple_children: 0.5655,
        couple: 0.05862,
        parent_alone: 0.02675,
        wider: 0.3309,
      },
      2010,
      {
        at: words(
          'GED_TWAP_HHT_NB, AA:1241, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2010',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.9099,
          couple_children: 0.9781,
          couple: 0.9697,
          parent_alone: 0.9431,
          wider: 0.919,
        },
        women: {
          alone: 0.8005,
          couple_children: 0.4805,
          couple: 0.5827,
          parent_alone: 0.752,
          wider: 0.5384,
        },
      },
      2010,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, AA:1241, ',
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
          ' 2010',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.7763, 2025),
    electricity: by.households.electricity.of(0.999, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0598 }, 2020),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.304, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

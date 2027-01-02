import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, ofGdp, ratio, share, words, years } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';

export const brazil = countryModel({
  name: 'Brazil',
  code: 'BRA',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(212_812_405, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1938662128, '15_64': 0.6913303926, '65_plus': 0.1148033946 },
      2025,
    ),
    births: by.population.births.of(0.012133, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.045, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0108, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0136, 2024),
    yearsOfLife: by.population.yearsOfLife.of(76.023, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(43.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36, 2026, {
      note: 'At the age of 43.7, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.59, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.0856, christian: 0.837, unaffiliated: 0.093 },
      2022,
      {
        at: 'The World Factbook, edition of January 2026, south-america/br, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 56.8%, Evangelical 26.9%, none 9.3%, other 4%, Spirtism (Espirita) 1.8%, unspecified 1.4%, Umbanda and Candomble 1.1%, Indigenous religions .06%, undeclared 0.2% (2022). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.BRA,
    netMigration: by.population.netMigration.of(-0.00086, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(108_696_378, 2025),
    employed: by.work.employed.of(102_357_205, 2025),
    unemployed: by.work.unemployed.of(0.05832, 2025),
    outForAYear: by.work.outForAYear.of(0.302406, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BX:6355',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.63359, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.124799, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BX:6355',
    }),
    selfEmployed: by.work.selfEmployed.of(0.305516, 2025),
    informal: by.work.informal.of(0.35615, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BX:6355',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.32491, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BX:6355',
    }),
    averagePay: by.work.averagePay.of(7287.588, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BX:6355 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.501, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.6484, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:6355',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01292,
        d2: 0.02907,
        d3: 0.04514,
        d4: 0.05107,
        d5: 0.05892,
        d6: 0.07087,
        d7: 0.08763,
        d8: 0.1103,
        d9: 0.1578,
        d10: 0.3763,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0039, 2015, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2015, survey BX:356, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.648, 2020, {
      at: 'ILR_CBCT_NOC_RT_A (BX:356), 2020',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.3271, middle: 0.1592, small: 0.5137 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BX:6355, making, building, mines and power, and market services, 2025',
        note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. We exclude 740,419 with unknown size. The shares cover 63,529,727 with a known size.',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: by.work.yearsInTheJob.of(7.033, 2024),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.004862 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.009918 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 696,748 primary teachers in 2024 and 318,381 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.BRA, estimatedBy(method.hoursOfGroup)),
    trainingByLaw: joined(
      measured(
        years({ doctors: 6 }),
        from.braMedicine2014.at(
          'Article 2, single paragraph: 7,200 hours and at least six years',
          2026,
        ),
        method.trainingByLaw,
      ),
      measured(
        years({ nurses: 5 }),
        from.braHealthCourses2009.at(
          'Annex: nursing 4,000 hours; Article 2 III d: at least five years for 3,600 to 4,000 hours',
          2026,
          'Nurses with a degree. Technicians of nursing do much of the work and train for less',
        ),
        method.trainingByLaw,
      ),
    ),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 3_757_137,
        '2': 13_800_993,
        '3': 9_253_091,
        '4': 8_709_649,
        '5': 22_885_421,
        '7': 13_541_411,
        '8': 9_770_358,
        '96': 20_639_145,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.0632,
        '2': 0.0828,
        '3': 0.1255,
        '4': 0.1049,
        '5': 0.2483,
        '6': 0.5224,
        '7': 0.24,
        '8': 0.1655,
        '9': 0.4386,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, BRA, BX:6355, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.BRA,
    byIsic: table.jobs.byIsic.BRA,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.176, 2019, {
      note: 'ILO also has 2021 (13.9%), a pandemic year, not used',
    }),
    supportMonthsByLaw: measured(
      months(5),
      from.brazilLaw7998.at(
        "Law 7,998 of 1990, art. 4, as worded by Law 13,134 of 2015: 3 to 5 monthly payments, set by the workers' fund council (Codefat)",
        2015,
        'The longest term. A first claim needs 12 months of pay in the last 18 (art. 3).',
      ),
    ),
    severanceMonthsPerYear: measured(
      months(0.416),
      from.brazilLaw8036.at(
        'Law 8,036 of 1990, art. 15 (8% of pay a month, the 13th-month pay included) and art. 18 § 1 (40% of all deposits on dismissal without just cause)',
        1997,
        'The fine alone, without interest on the account: 40% of 8% of 13 months of pay a year. The worker also takes out the account itself, about 1.04 months of pay for each year, and gets 30 days of notice plus 3 a year, up to 90 (Law 12,506 of 2011).',
      ),
      method.fgtsFine,
    ),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    benefitSteps: withRest(
      measured(
        share({ m6: 0 }),
        from.benefitLawBra.at(
          '"O que exceder a R$ 2.222,17 multiplica-se por 0,5 e soma-se com R$ 1.777,74"; benefit_law_bra_law: "5 (cinco) parcelas, se o trabalhador comprovar"',
          2026,
          'Bands of 2026 set against average pay of 2025. Five months from 24 months of work on, so the same at five years',
        ),
        method.benefitLaws,
      ),
      estimatedBy(method.benefitLaws),
    ),
    noChoiceAfterMonth: estimatedBy(method.noChoiceAfterFindex),
    noChoiceAfterThreeMonths: estimatedBy(method.noChoiceAfterFindex),
    nobodyElseEarns: estimatedBy(method.nobodyElseEarnsIlo),
    notice: by.jobLoss.notice.of({ y1: 1.088, y5: 1.484, y10: 1.978 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Brazil São Paulo, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.71',
          y5: '5 years of tenure: 6.43',
          y10: '10 years of tenure: 8.57',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.384, y5: 1.92, y10: 3.84 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Brazil São Paulo, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1.66',
          y5: '5 years of tenure: 8.32',
          y10: '10 years of tenure: 16.64',
        },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: measured(
      months(5),
      from.lawBra.at(
        '"por um período de dois a cinco meses, para participação do empregado em curso"',
        2026,
        'With a training course, by an agreement with the staff, and once in 16 months',
      ),
    ),
    shortTimePay: estimatedBy(method.shortTime),
    shortTimeCompanyPays: measured(
      share(0),
      from.lawBra.at(
        '"O empregador poderá conceder ao empregado ajuda compensatória mensal, sem natureza salarial"',
        2026,
        'The company may add something, it need not',
      ),
    ),
    shortTimeContributions: measured(
      share(0),
      from.lawBra.at(
        '"O empregador poderá conceder ao empregado ajuda compensatória mensal, sem natureza salarial"',
        2026,
        'What the company may add isn’t pay, so no contributions are due',
      ),
    ),
  },

  leavingWork: {
    pensionAge: by.leavingWork.pensionAge.of(63.5, 2024, {
      note: 'The current age at which someone who began work at 22 gets a full pension: men 65, women 62',
    }),
    pension: by.leavingWork.pension.of(0.884, 2024),
    pensionReaches: by.leavingWork.pensionReaches.of(0.886, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.337999, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 33.68% of GDP; over IMF WoRLD revenue G1 2024 (39.36% of GDP): 85.6% of the state income; times the state income of the WEO, 39.51% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.46934805, 2025),
    onWelfare: by.state.onWelfare.of(0.164833, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.00694705, 2024),
    onHealth: by.state.onHealth.of(0.0429392195, 2023),
    onPolice: by.state.onPolice.of(0.0107098, 2024),
    onPrisons: by.state.onPrisons.of(0.00233655, 2024),
    balance: by.state.balance.imfOutlook.of(-0.07428805, 2025),
    debt: by.state.debt.imfOutlook.of(0.93329176, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.124263, 2026),
    interestPaid: by.state.interestPaid.worldBank.of(0.10262, 2025, {
      note: "Interest paid by the central government, 9.6% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (7.82% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(5.4, 2026),
    owesAtRateOfTheDay: estimatedBy(method.stateDebtFloatingBrazil),
    rateOnNewDebt: by.state.rateOnNewDebt.of(0.086625, 2025),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.0004255, 2025, {
      note: 'End of 2025. loans and deposits 1.0, bonds 0.0, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.1243, banks: 0.5956, central_bank: 0.237, funds: 0.04311, others: 0 },
      2025,
      {
        note: {
          abroad: 'The record public_debt_held_abroad, 2026.',
          funds: '',
          others:
            'The other holders together report 101% of the debt, so nothing is left here and the holders at home were scaled down.',
          rest: 'Scaled down, as all holders together report 101% of the debt.',
        },
      },
    ),
    invests: by.state.invests.oecdGovernmentAccounts.of(0.01836, 2020),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.04519, own: 0.95481 },
      2026,
    ),
    budgetRule: measured(
      share({ number: 1 }),
      from.braLcp200.at('Art. 5, I: "70% (setenta por cento)"', 2023, note.budgetRuleState7),
      method.budgetRules,
    ),
    spendingMayGrow: measured(
      share({ highest: 0.025, lowest: 0.006, of_revenue_growth: 0.7 }),
      from.braLcp200.at(
        {
          highest: 'Art. 5, §1: "2,5% a.a. (dois inteiros e cinco décimos por cento ao ano)"',
          lowest: 'Art. 5, §1: "0,6% a.a. (seis décimos por cento ao ano)"',
          of_revenue_growth: 'Art. 5, I: "70% (setenta por cento)"',
        },
        2023,
        words('Spending may ', {
          highest: 'never grow more than this a year, without the rise of prices',
          lowest: 'always grow this much a year, without the rise of prices',
          of_revenue_growth:
            'grow by this share of the growth of revenue, both without the rise of prices. 50% in the year after a missed target',
        }),
      ),
      method.budgetRules,
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0267634,
        consumption: 0.137716,
        income: 0.0326304,
        profit: 0.0372278,
        property: 0.0158752,
        social: 0.0811643,
        trade: 0.00662271,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 33.68% of GDP; this kind is ',
          {
            other: '7.9%',
            consumption: '40.7%',
            income: '9.7%',
            profit: '11.0%',
            property: '4.7%',
            social: '24.0%',
            trade: '2.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 246.81 billion BRL in 2024 for the whole state, published by the OECD under heading 1300. That is 6.24% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Brazilian real',
    bank: {
      rate: by.currency.rate.policyRates.of(0.1375, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, BR Brazil',
      }),
      target: measured(
        share(0.03),
        from.bankOfBrazilPage.at(
          'Central bank page: "starting in January 2025 is 3.00%, as measured by the change in the Extended National Consumer Price Index (IPCA), with a tolerance interval of minus 1.50 p.p. and plus 1.50 p.p."',
          2026,
          'Band 1.5% to 4.5%. 12-month change in the IPCA, continuous target since January 2025, set by the National Monetary Council. PDF, June 2026 report.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Brazil, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.04359, 2026, {
      note: note.inflationThisYear8,
    }),
    aim: by.money.aim.bisPaper73.of({ calm: 1 }, 2013),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.077, 2024),
    paysTimeSaversFollowsTheRate: estimatedBy(method.bankSavingsFollow),
    capital: by.banks.capital.of(0.0835, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1684, 2020),
    badLoans: by.banks.badLoans.of(0.03877550275, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(241_700_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BR',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyTrade),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.04935, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.1572, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 5.0% is imported as it is or bought abroad and 10.8% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    fuel: by.abroad.fuel.of(0.0103, 2025, {
      note: 'Exports of fuel 2.5% of GDP, imports 1.4%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0149, 2025, {
      note: 'Exports of ores and metals 1.9% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0551, 2025, {
      note: 'Exports of food 6.2% of GDP, imports 0.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00458272, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.00964247, 2025),
    sentHome: by.abroad.sentHome.of(0.00208696, 2025),
    sentAway: by.abroad.sentAway.of(0.000815884, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.003506, EUR: 0.02478, own: 0.01336, USD: 0.9584 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.02806, EUR: 0.09679, own: 0.07175, USD: 0.8034 },
      2023,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.3558, fuel: 0.1424, metals: 0.1075 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.0409, fuel: 0.0979, metals: 0.0215 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.4847,
        bonds: 0.01341,
        derivatives: 0.0008505,
        direct: 0.2465,
        loans: 0.03967,
        reserves: 0.1571,
        shares: 0.02707,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.9918,
        bonds: 0.1106,
        derivatives: 0.0001097,
        direct: 0.6213,
        loans: 0.1285,
        shares: 0.1313,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01625,
        bonds: 0.0004829,
        direct: 0.01137,
        loans: 0.0003521,
        reserves: 0.003911,
        shares: 0.0001351,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.05169, bonds: 0.004187, direct: 0.03854, loans: 0.006313, shares: 0.002649 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.003904, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=BR; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    countryDebtAbroadIn: by.abroad.countryDebtAbroadIn.of(
      { other: 0.04246, EUR: 0.04668, own: 0.2725, USD: 0.6384 },
      2025,
    ),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.02947, EUR: 0.01803, USD: 0.9525 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: by.abroad.countryOwesAbroadIn.of(
      { other: 0.01684, EUR: 0.01792, own: 0.7383, USD: 0.227 },
      2025,
      {
        note: words(
          'Shares and stakes 64%: its own money, in which they are priced; bonds and loans 36%: the IMF by currency, ',
          { own: '2026-Q2. This is its own money', rest: '2026-Q2' },
        ),
      },
    ),
    agreements: by.abroad.agreements.ecTradeAgreements.of({ eu_mercosur: 2026 }, 2026, {
      note: 'EU - MERCOSUR (interim agreement): free trade in goods. Applied for the time being, until every member state has agreed. Most customs fall in steps over years, so little has changed yet.',
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.BRA,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 168_700_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Brazil, 2025-12: 168700 million dollars',
    }),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 5_661_000_000 }, 2025, {
        at: 'Sum of 67 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of BRA, 67 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        { ESP: 10_010_000_000, KOR: 6_001_000_000, MEX: 5_301_000_000, USA: 3_559_000_000 },
        2025,
        {
          note: 'Bonds of the state, banks and companies of {cell} held by residents of BRA as portfolio (stakes under 10%), end of 2025.',
        },
      ),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 10_440_000_000 }, 2025, {
        at: 'Sum of 85 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of BRA, 85 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        {
          CAN: 2_448_000_000,
          CYM: 8_903_000_000,
          LUX: 4_865_000_000,
          NLD: 2_287_000_000,
          USA: 29_930_000_000,
          VGB: 2_982_000_000,
        },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            CAN: 'CAN held by residents of BRA as portfolio (stakes under 10%), end of 2025.',
            CYM: 'CYM held by residents of BRA as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CYM only pass the money on to other countries.',
            LUX: 'LUX held by residents of BRA as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            NLD: 'NLD held by residents of BRA as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of NLD only pass the money on to other countries.',
            USA: 'USA held by residents of BRA as portfolio (stakes under 10%), end of 2025.',
            VGB: 'VGB held by residents of BRA as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of VGB only pass the money on to other countries.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: table.links.ownsCompaniesIn.BRA,
    banksLendTo: joined(
      by.links.banksLendTo.bisLbs.of({ other: 3_007_000_000 }, 2025, {
        at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting BR, all countries (5J) less the pairs shown',
        note: 'All pairs come to 11.3 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 90.4 billion dollars in the record by kind (2025).',
      }),
      by.links.banksLendTo.bisLbsMeasured.of({ CYM: 2_622_000_000, USA: 5_668_000_000 }, 2025),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(2_279_920_092_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(4_986_894_751_000, 2025),
    growth: by.economy.growth.of(0.0228574649, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02503, 2031),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03585, 2031, {
      note: 'Middle of the last three years of the forecast: 3.6, 3.6, 3.6%',
    }),
    inflation: by.economy.inflation.of(0.05016752796, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0342762, 2031, {
      note: 'Yearly projections: 2026 4.4%, 2027 4.1%, 2028 3.1%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.043588 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.041286 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.030834 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.030035 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.030013 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.029998 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6343990371, 2025),
    investment: by.economy.investment.worldBank.of(0.1683902523, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1913413624, 2025),
    exports: by.economy.exports.worldBank.of(0.178207229, 2025),
    imports: by.economy.imports.worldBank.of(0.1747075937, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.595, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.373, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0488, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0794, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.555, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.BRA, estimatedBy(method.sectorSplit)),
    paysEmployees: withRest(table.industries.paysEmployees.BRA, estimatedBy(method.kindPayGroup)),
    workForThemselves: table.industries.workForThemselves.BRA,
    workers: estimatedBy(method.sectorSplitOwn),
    buysFrom: table.industries.buysFrom.BRA,
    soldToHouseholds: table.industries.soldToHouseholds.BRA,
    soldToTheState: table.industries.soldToTheState.BRA,
    soldAsInvestment: table.industries.soldAsInvestment.BRA,
    soldAbroad: table.industries.soldAbroad.BRA,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    householdsBuy: table.industries.householdsBuy.BRA,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.BRA,
  },

  companies: {
    debt: by.companies.debt.of(0.5711, 2024),
    bankLoans: measured(
      ofGdp(0.2028),
      from.bcbCreditQuoted.at(
        'Banco Central do Brasil, series 20623, loans of the banking system to companies against the GDP of twelve months, November 2026: 20.28%',
        2026,
        'All loans of banks to legal persons, also under rules on what they are for, so a few that work in finance are among them',
      ),
    ),
    bankLoansWithMovingRate: estimatedBy(method.loansMovingRateContract),
    bankLoansSetAnew: estimatedBy(method.loansSetAnewDue),
    bankLoansRateByLaw: estimatedBy(method.loansRateByLaw),
    bankFreeLoansSetAnew: estimatedBy(method.loansSetAnewDue),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.4709, 2025),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.4533, 2025, {
      note: note.lendingRateCompanies4,
    }),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0865, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.035 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.405 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0134, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.2907, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=BR; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.18, C26 0.41, C28 0.31)',
    }),
    marketValue: by.companies.marketValue.of(0.382222, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(10.13, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 245 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0747, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: by.companies.borrowed.of(0.265, 2025, {
      at: 'DSD_NASEC20@DF_T720R_Q, BRA, S11, liabilities F3, F4 and F5, 2025-Q4',
      note: note.companyCapitalBorrowed3,
    }),
    profitTax: by.companies.profitTax.of(0.34, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.36639, 2025),
    lossesEnd: measured(
      share({ no: 1 }),
      from.companyLossesBra.at(
        '"poderão ser compensados independentemente de qualquer prazo"',
        2020,
        'Farms are free of the limit',
      ),
    ),
    lossesCount: measured(
      share(0.3),
      from.companyLossesBra.at(
        '"o limite de 30% (trinta por cento) do lucro líquido ajustado"',
        2020,
        'Farms are free of the limit',
      ),
    ),
    employersClose: table.companies.employersClose.BRA,
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
    employersOpen: table.companies.employersOpen.BRA,
    employersLeftAfter1: table.companies.employersLeftAfter1.BRA,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.4319, employees: 0.4599, employers: 0.03538, helping: 0.0728 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BX:6355, ECO_AGGREGATE_AGR, 2025' },
    ),
    familiesMake: measured(
      share(0.23),
      from.ibgeFamilyFarms.at(
        'Censo Agropecuário 2017, Agricultura familiar, Valor da produção',
        2017,
        'Family farm as the law of Brazil has it: small, run by the family, mostly with its own hands',
      ),
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0135,
        d2: 0.0256,
        d3: 0.0356,
        d4: 0.0454,
        d5: 0.057,
        d6: 0.0708,
        d7: 0.0864,
        d8: 0.1119,
        d9: 0.1606,
        d10: 0.3933,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey PNADC-E1 2024, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.5026, 2024, {
      at: 'PIP pip endpoint, survey PNADC-E1 2024, welfare_type=income; gini',
      note: note.gini3,
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.savingsMonthsFindex),
    ownTheirHome: measured(
      share(0.676),
      from.braSbtIbgeHomes2024.at(
        'IBGE, PNAD Contínua 2024, homes by tenure, as reported by SBT News: owned and paid for, plus owned and still being paid',
        2024,
        'Owned and paid 0.616, owned and still being paid 0.06; 23% rented. In 2016, 66.8% were owned and paid for.',
      ),
      method.homeOwnedSum,
    ),
    mortgages: by.households.mortgages.of(0.11279, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.3635 of GDP, times the share of home loans',
      note: 'Loans for homes are 31.0% of what banks lent to people (1,475,985 of 4,756,827 million reais, Banco Central do Brasil), 2026-11',
    }),
    otherDebt: by.households.otherDebt.of(0.25071, 2024, {
      at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.3635 of GDP, times one minus the share of home loans',
      note: 'Loans for homes are 31.0% of what banks lent to people (1,475,985 of 4,756,827 million reais, Banco Central do Brasil), 2026-11',
    }),
    loansWithMovingRate: measured(
      share(0.0179),
      from.bcbScrData.at(
        'scrdata_202610.csv, cliente PF, indexador Flutuantes over all but loans for trade abroad with another indexador, carteira_ativa',
        2026,
        'Loans of people tied to the rate of the central bank or to the rate between banks for a day. Another 30.5% is tied to other rates, almost all of them home loans. By law their rate moves by much less than the bank’s',
      ),
      method.loansMovingRateContract,
    ),
    loansSetAnew: estimatedBy(method.loansSetAnewDue),
    homeLoansRateByLaw: estimatedBy(method.loansRateByLaw),
    homeLoansOnReference: measured(
      share(0.961),
      from.bcbScrData.at(
        'scrdata_202610.csv, cliente PF, modalidade Financiamentos imobiliários, loans tied to a reference rate as a share of all home loans',
        2026,
        'The share reported under home loans at a rate set by law. A few follow prices.',
      ),
      method.homeReferenceShare,
    ),
    referenceStarts: measured(
      months(7),
      from.bcbReferenceRate.at('Article 6, first month of the five ranges', 2024),
    ),
    referenceBase: measured(
      share(0.93),
      from.bcbReferenceRate.at('Article 5, share of the monthly market rate', 2024),
    ),
    referenceFrom: measured(
      share({ s1: 0, s2: 0.007323, s3: 0.008462, s4: 0.009856, s5: 0.013134 }),
      from.bcbReferenceRate.at('Article 6, monthly thresholds from July', 2024),
    ),
    referenceConstant: measured(
      ratio({ s1: 1.005, s2: 1.00010877, s3: 1.005, s4: 0.9986913, s5: 1.005 }),
      from.bcbReferenceRate.at('Article 6, coefficient a from July', 2024),
    ),
    referenceSlope: measured(
      ratio({ s1: 0.23, s2: 0.89838243, s3: 0.32, s4: 0.96034591, s5: 0.48 }),
      from.bcbReferenceRate.at('Article 6, coefficient b from July', 2024),
    ),
    otherLoansRateByLaw: estimatedBy(method.loansRateByLaw),
    otherFreeLoansSetAnew: estimatedBy(method.loansSetAnewDue),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    owns: estimatedBy(method.wealthMoreGuess),
    holds: estimatedBy(method.wealthMoreGuess),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentShare),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRunningRule),
    povertyLine: by.households.povertyLine.of(1990, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 9.925 international dollars of 2021 a day',
      note: '9.93 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2609, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.08438,
        couple_children: 0.4794,
        couple: 0.151,
        parent_alone: 0.08295,
        wider: 0.2023,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BX:6355, ',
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
          alone: 0.8607,
          couple_children: 0.9235,
          couple: 0.9152,
          parent_alone: 0.8649,
          wider: 0.8084,
        },
        women: {
          alone: 0.7859,
          couple_children: 0.6356,
          couple: 0.7363,
          parent_alone: 0.6603,
          wider: 0.6453,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BX:6355, ',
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
    online: by.households.online.of(0.8492, 2025),
    electricity: by.households.electricity.of(0.998, 2024),
  },

  homes: {
    tenure: measured(
      share({ rent_market: 0.238 }),
      from.ibgePnadHomes.at(
        'IBGE, PNAD Contínua, table 6821, 2025, share of homes: Alugado',
        2025,
        note.homeTenureShare,
      ),
    ),
    regularRises: by.homes.regularRises.of(1, 2023, {
      note: 'The OECD adds: "Rent increases are tied to the IGP-M index which comprises the IPA (Wholesale Prices Index), IPC (Customer Prices Index) and INCC (Civil Construction National Index)."',
    }),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareSurveyEstimate),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(19.275, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

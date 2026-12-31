import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, share, words } from '../kit/number';
import * as method from '../methods';
import { floatingCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';

export const serbia = countryModel({
  name: 'Serbia',
  code: 'SRB',
  region: 'Europe and Central Asia',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(6_549_901, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1425790013, '15_64': 0.626916886, '65_plus': 0.2305041128 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(75.968, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(51.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(27.8, 2026, {
      note: 'At the age of 51.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(15.14, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.078, christian: 0.855, muslim: 0.042, unaffiliated: 0.011 },
      2022,
      {
        at: 'The World Factbook, edition of January 2026, europe/ri, People and Society: Religions',
        note: 'The Factbook lists: Serbian Orthodox 81.1%, unknown 5.3%, Islam 4.2%, Catholic 3.9%, no response 2.5%, atheist 1.1%; less than 1%: other Christians, Protestant, agnostic (2022). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.SRB,
    netMigration: by.population.netMigration.of(-0.00111, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(3_384_299, 2025),
    employed: by.work.employed.of(3_137_211, 2025),
    unemployed: by.work.unemployed.of(0.07301, 2025),
    outForAYear: by.work.outForAYear.of(0.457571, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:467',
    }),
    findWorkInAMonth: by.work.findWorkInAMonth.of(0.0613, 2026, {
      at: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last 4 quarters (quarterly 17.3%)',
    }),
    takePart: by.work.takePart.of(0.59008, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.248534, 2020, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:467',
    }),
    selfEmployed: by.work.selfEmployed.of(0.264422, 2025),
    informal: by.work.informal.of(0.1714, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:467',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.06243, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:467',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.537, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8636, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:6644',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.03701,
        d2: 0.05947,
        d3: 0.06639,
        d4: 0.07255,
        d5: 0.08146,
        d6: 0.09093,
        d7: 0.103,
        d8: 0.1153,
        d9: 0.1391,
        d10: 0.2347,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0881, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:467, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0044, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:467, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    fullTimeHours: by.work.fullTimeHours.of(1.01, 2025, {
      at: 'lfsa_ewhuis, RS, 2025, employees, all occupations: full-time 41.4 over all 41 hours',
    }),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.55, 2010, {
      at: 'ILR_CBCT_NOC_RT_A (XX:8280), 2010',
    }),
    workplaces: by.work.workplaces.eurostatCompanySize.of(
      { large: 0.534, middle: 0.1778, small: 0.2882 },
      2024,
      { at: 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, RS, 2024' },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.009869 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 16,557 primary teachers in 2024 and 14,403 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.SRB, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 117_879,
        '2': 555_608,
        '3': 360_862,
        '4': 235_612,
        '5': 447_055,
        '7': 338_451,
        '8': 357_945,
        '96': 723_801,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '2': 0.0044,
        '3': 0.0156,
        '4': 0.0075,
        '5': 0.0471,
        '6': 0.2092,
        '7': 0.0612,
        '8': 0.0223,
        '9': 0.1927,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, SRB, BA:467, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.SRB,
    byIsic: table.jobs.byIsic.SRB,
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.066, 2019, {
      note: 'ILO also has 2021 (10.0%), a pandemic year, not used',
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Serbia, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.333, y5: 1.667, y10: 3.333 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Serbia, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1.44',
          y5: '5 years of tenure: 7.22',
          y10: '10 years of tenure: 14.44',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.eurostatTemporary.of(0.1872, 2025, {
      at: 'lfsa_etgais / lfsa_eegais, 2025, 15 to 74 years: 422 of 2254.5 thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByGroup),
    temporaryLasts: by.jobLoss.temporaryLasts.of(6.64, 2025, {
      at: 'lfsa_etgadc, RS, 2025, 15 to 64 years, both sexes; 100% of them said how long',
    }),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.535, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.378428, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 37.63% of GDP; over IMF WoRLD revenue G1 2024 (40.72% of GDP): 92.4% of the state income; times the state income of the WEO, 40.96% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.43170232, 2025),
    onWelfare: by.state.onWelfare.of(0.165472, 2012),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0526416254, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.02214572, 2025),
    debt: by.state.debt.imfOutlook.of(0.42229097, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.043057, 2025, {
      note: "Interest bill 1.8% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (2.78% in 2022)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    assetsAbroad: by.state.assetsAbroad.of(0.00004287, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: by.state.invests.wbInvestmentByOwner.of(0.06775, 2025),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, serbia, 2021',
      note: note.budgetRuleState4,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0119729,
        consumption: 0.14306,
        income: 0.041548,
        profit: 0.030515,
        property: 0,
        social: 0.142116,
        trade: 0.00921591,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 37.63% of GDP; this kind is ',
          {
            other: '3.2%',
            consumption: '37.8%',
            income: '11.0%',
            profit: '8.1%',
            property: '0.0%',
            social: '37.6%',
            trade: '2.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Serbian dinar',
    bank: {
      rate: by.currency.rate.policyRates.of(0.06, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, RS Serbia',
      }),
      target: measured(
        share(0.03),
        from.cbTargetSrb.at(
          'Central bank page: "set the headline inflation target for the period from January 2026 to December 2028 at 3%, with a tolerance band of ±1.5 pp"',
          2026,
          'Band 1.5% to 4.5%. CPI. Decision of 11 December 2025, for January 2026 to December 2028.',
        ),
      ),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Serbia, row "Stabilized arrangement", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Serbia, row "Stabilized arrangement", column "Inflation-targeting framework"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ EUR: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Serbia, row "Stabilized arrangement", column "Inflation-targeting framework"',
      note: note.managedAgainst2,
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03055, 2026, {
      note: note.inflationThisYear5,
    }),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(13_200_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty RS',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.02239,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.figaro.of(0.411, 2024, {
      at: 'FIGARO naio_10_fcp_ii4, 2024, c_dest RS, column P3_S14 (households), with the imports of every industry for the content of home-made products',
      note: 'Of what households buy, 24.8% is imported as it is or bought abroad and 16.3% is the imported part of things made at home. At basic prices, without taxes on products.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0323292, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0521019, 2025),
    sentHome: by.abroad.sentHome.of(0.0645768, 2025),
    sentAway: by.abroad.sentAway.of(0.0144584, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.01089, EUR: 0.8759, own: 0.00363, USD: 0.1096 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.01402, EUR: 0.8409, own: 0.0365, USD: 0.1086 },
      2023,
    ),
    soldAtWorldPrice: estimatedBy(method.worldPriceShareFill),
    boughtAtWorldPrice: estimatedBy(method.worldPriceShareFill),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.6384,
        bonds: 0.01509,
        derivatives: 0.0006344,
        direct: 0.07631,
        loans: 0.1973,
        reserves: 0.341,
        shares: 0.008021,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.248,
        bonds: 0.1253,
        derivatives: 0.003289,
        direct: 0.7389,
        loans: 0.3799,
        shares: 0.0003273,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01043,
        bonds: 0.0004196,
        direct: 0.002969,
        loans: 0.001027,
        reserves: 0.005841,
        shares: 0.00017,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.07053, bonds: 0.004991, direct: 0.05298, loans: 0.01254, shares: 0.00002287 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: by.abroad.sellsMachines.of(0.001018, 2023, {
      at: 'naio_10_fcp_ii4; c_orig=RS; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; 2023',
    }),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.0121, EUR: 0.5392, USD: 0.4487 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          cefta: 2007,
          china_serbia: 2024,
          eaeu_serbia: 2021,
          efta_serbia: 2010,
          kazakhstan_serbia: 2012,
          ptn: 1973,
          russia_serbia: 2006,
          turkey_serbia: 2010,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              cefta: '4,',
              china_serbia: '1232,',
              eaeu_serbia: '1149,',
              efta_serbia: '603,',
              kazakhstan_serbia: '1248,',
              ptn: '147,',
              russia_serbia: '858,',
              turkey_serbia: '627,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            cefta: 'Central European Free Trade Agreement (CEFTA) 2006: free trade in goods.',
            china_serbia: 'China - Serbia: free trade in goods.',
            eaeu_serbia: 'EAEU - Serbia: free trade in goods.',
            efta_serbia: 'EFTA - Serbia: free trade in goods.',
            kazakhstan_serbia: 'Kazakhstan - Serbia: free trade in goods.',
            ptn: 'Protocol on Trade Negotiations (PTN): lower customs on some goods.',
            russia_serbia: 'Russian Federation - Serbia: free trade in goods.',
            turkey_serbia: 'Türkiye - Serbia: free trade in goods.',
          },
        },
      ),
      by.abroad.agreements.ecTradeAgreements.of({ eu_serbia: 2013 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_serbia: 2021 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.SRB,
    ownsCompaniesIn: table.links.ownsCompaniesIn.SRB,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(101_547_466_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(225_621_791_800, 2025),
    growth: by.economy.growth.of(0.02149990181, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.03527, 2031, { note: note.trendGrowthReal4 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02995, 2031, {
      note: 'Middle of the last three years of the forecast: 3.0, 2.9, 3.0%',
    }),
    inflation: by.economy.inflation.of(0.03890367861, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0324968, 2031, {
      note: 'Yearly projections: 2026 3.1%, 2027 4.2%, 2028 3.1%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.030549 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.042327 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.03069 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.03049 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.03049 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.03049 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6132705382, 2025),
    investment: by.economy.investment.worldBank.of(0.2283552178, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1840578148, 2025),
    exports: by.economy.exports.worldBank.of(0.5355317127, 2025),
    imports: by.economy.imports.worldBank.of(0.5779734814, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.53642, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.7573, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0549, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0175, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.SRB,
      estimatedBy(method.sectorSplit, method.lawFirms),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.SRB, estimatedBy(method.kindPayGroup)),
    workForThemselves: table.industries.workForThemselves.SRB,
    peopleInLarge: table.industries.peopleInLarge.SRB,
    salesOfLarge: table.industries.salesOfLarge.SRB,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldToTheState: table.industries.soldToTheState.SRB,
    soldAsInvestment: table.industries.soldAsInvestment.SRB,
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShare),
    groups: estimatedBy(method.groupBySector),
    buildsFor: withRest(
      by.industries.buildsFor.of({ business: 0.387, state: 0.357 }, 2023),
      estimatedBy(method.constructionShareSplit),
    ),
    capital: estimatedBy(method.capitalFill),
    householdsBuy: table.industries.householdsBuy.SRB,
    householdsBuyAbroad: table.industries.householdsBuyAbroad.SRB,
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    bankLoansOfSmall: by.companies.bankLoansOfSmall.of(0.2794, 2025),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0838, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0388 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4636 of GDP)',
      note: 'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes. Over the operating surplus of corporations alone (Eurostat nasa_10_nf_tr B2A3G S11+S12, 0.2343 of GDP) it would be 0.1657.',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0033, 2023),
    machinesFromAbroad: by.companies.machinesFromAbroad.of(0.5776, 2023, {
      at: 'naio_10_fcp_ii4; c_dest=RS; ind_ava=J62_63+C26+C28; all ind_use; 2023',
      note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.23, C26 0.76, C28 0.84)',
    }),
    pricePerProfit: by.companies.pricePerProfit.of(8.82, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 15 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0813, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.15, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.13227, 2025),
    businessesClose: table.companies.businessesClose.SRB,
    businessesOpen: table.companies.businessesOpen.SRB,
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
    peoplePerPlace: table.companies.peoplePerPlace.SRB,
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of({ alone: 0.6736, employees: 0.0745, helping: 0.2519 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:467, ECO_AGGREGATE_AGR, 2025',
      note: note.farmWorkersByStatus2,
    }),
    familiesMake: by.farms.familiesMake.of(0.8748, 2023, {
      at: 'ef_m_farmleg, standard output in euro, legal form, RS, 2023',
    }),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0246,
        d2: 0.0447,
        d3: 0.0578,
        d4: 0.0694,
        d5: 0.0809,
        d6: 0.0929,
        d7: 0.1066,
        d8: 0.1246,
        d9: 0.1512,
        d10: 0.2473,
      },
      2023,
      { note: note.incomeShareByBand3 },
    ),
    inequality: by.households.inequality.of(0.3282, 2023, { note: note.gini3 }),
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
    cannotPayAMonthOfBasics: by.households.cannotPayAMonthOfBasics.of(0.361, 2025),
    mortgagesUnpaid: estimatedBy(method.gapMedianPeers),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: by.households.rent.eurostatRentsPaid.of(0.009, 2023),
    rentByIncome: by.households.rentByIncome.of(
      { q1: 0.009, q2: 0.011, q3: 0.006, q4: 0.007, q5: 0.004 },
      2020,
    ),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(2963, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 12.783 international dollars of 2021 a day',
      note: '12.78 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1758, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.04727,
        couple_children: 0.4455,
        couple: 0.06764,
        parent_alone: 0.03094,
        wider: 0.4086,
      },
      2019,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:467, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2019',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.7352,
          couple_children: 0.8694,
          couple: 0.841,
          parent_alone: 0.7842,
          wider: 0.8159,
        },
        women: {
          alone: 0.7692,
          couple_children: 0.7121,
          couple: 0.7061,
          parent_alone: 0.705,
          wider: 0.678,
        },
      },
      2019,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:467, ',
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
          ' 2019',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.9004, 2025),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.0656 }, 2022),
  },

  baskets: {
    spending: table.baskets.spending.SRB,
    byIndustry: table.baskets.byIndustry.SRB,
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(1.314, 2023),
    thefts: by.crime.thefts.of(322.7, 2024),
    police: by.crime.police.of(596.3, 2015),
  },
});

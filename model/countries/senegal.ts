import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { westAfricanFranc } from '../money/westAfricanFranc';

export const senegal = countryModel({
  name: 'Senegal',
  code: 'SEN',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(18_931_966, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3774280659, '15_64': 0.5861102702, '65_plus': 0.03646166393 },
      2025,
    ),
    births: by.population.births.of(0.029184, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.031, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0251, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0325, 2024),
    yearsOfLife: by.population.yearsOfLife.of(68.924, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(39.8, 2026, {
      note: note.yearsLeftAtMiddleAge2,
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(6.76, 2021),
    beliefs: by.population.beliefs.of({ christian: 0.027, muslim: 0.972 }, 2019, {
      at: 'The World Factbook, edition of January 2026, africa/sg, People and Society: Religions',
      note: 'The Factbook lists: Muslim 97.2% (most adhere to one of the four main Sufi brotherhoods), Christian 2.7% (mostly Roman Catholic) (2019 est.). We add up the groups it names into seven.',
    }),
    cameFrom: table.population.cameFrom.SEN,
    netMigration: by.population.netMigration.of(0.00133, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(5_221_082, 2025),
    employed: by.work.employed.of(4_982_426, 2025),
    unemployed: by.work.unemployed.of(0.04571, 2025),
    outForAYear: by.work.outForAYear.of(0.04831, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:13368',
      note: note.longTermUnemployedShare6,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.44297, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.074564, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:13368',
    }),
    selfEmployed: by.work.selfEmployed.of(0.643835, 2025),
    informal: by.work.informal.of(0.90546, 2025, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:13368',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.88609, 2025, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:13368',
    }),
    averagePay: by.work.averagePay.of(3338.856, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:13368 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.396, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.5353, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:13368',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00261,
        d2: 0.00755,
        d3: 0.01737,
        d4: 0.0284,
        d5: 0.04081,
        d6: 0.05574,
        d7: 0.07729,
        d8: 0.1116,
        d9: 0.1756,
        d10: 0.483,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0152, 2025, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:13368, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.101, 2019, {
      at: 'ILR_CBCT_NOC_RT_A (EA:13417), 2019',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    yearsInTheJob: estimatedBy(method.fillMedian),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000395 }, 2023),
        by.jobs.workers.of({ primary_teach: 0.016811 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 72,089 primary teachers in 2024 and 11,670 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.SEN, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 41_969,
        '2': 461_391,
        '3': 182_092,
        '4': 280_364,
        '5': 679_777,
        '7': 1_394_424,
        '8': 427_520,
        '96': 1_514_888,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '0': 0.5421,
        '1': 0.622,
        '2': 0.6181,
        '3': 0.7763,
        '4': 0.6715,
        '5': 0.8892,
        '6': 0.9928,
        '7': 0.9762,
        '8': 0.917,
        '9': 0.989,
      },
      2025,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, SEN, BA:13368, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.SEN,
    byIsic: table.jobs.byIsic.SEN,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 1.25, y5: 2.25, y10: 3.75 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Senegal, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 5.42',
          y5: '5 years of tenure: 9.75',
          y10: '10 years of tenure: 16.25',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.4044, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:13368, 2025: 255.952 with an end date, 377.027 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.253, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.054, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.199049, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 18.55% of GDP; over IMF WoRLD revenue G1 2024 (19.38% of GDP): 95.7% of the state income; times the state income of the WEO, 20.79% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.27230813, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.011920532, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.0644123, 2025),
    debt: by.state.debt.imfOutlook.of(1.277446, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.736722, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.CG.CD / (DP.DOD.DECX.CR.CG.CD + DP.DOD.DECD.CR.CG.CD), central government, 2026Q2',
      note: note.publicDebtHeldAbroad2,
    }),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.039551, 2025, {
      note: "Interest bill 5.1% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (2.58% in 2023)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.7367, banks: 0.1479, central_bank: 0.03598, funds: 0, others: 0.07941 },
      2025,
      {
        note: {
          abroad: 'The record public_debt_held_abroad, 2026.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    invests: by.state.invests.wbInvestmentByOwner.of(0.03288, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.60652, own: 0.39348 },
      2026,
      {
        at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.CG.CD and DP.DOD.DECF.CR.CG.CD, 2026Q2',
        note: words(
          '',
          { other: 'All foreign money together: the source does not split it. Debt', own: 'Debt' },
          ' of the central government only.',
        ),
      },
    ),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, senegal, 2021',
      note: note.budgetRuleState4,
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00579875,
        consumption: 0.0930844,
        income: 0.0329271,
        profit: 0.03554,
        property: 0.00483099,
        social: 0,
        trade: 0.0268673,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 18.55% of GDP; this kind is ',
          {
            other: '2.9%',
            consumption: '46.8%',
            income: '16.5%',
            profit: '17.9%',
            property: '2.4%',
            social: '0.0%',
            trade: '13.5%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'Income tax without a known payer: 8.70 billion XOF in 2024 for the central government, published by the OECD under heading 1300. That is 0.24% of all taxes, by our calculation. Nobody says whether people or companies paid it, so it stays here',
          rest: '',
        },
      },
    ),
  }),

  // Money and banks

  currency: westAfricanFranc,

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Senegal, row "Conventional peg", column "Exchange rate anchor, euro", WAEMU',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.01441, 2025, {
      note: note.inflationThisYear,
    }),
    aim: by.money.aim.bdfFrancs.of({ law: 1 }, 2026),
  },

  banks: {
    capital: estimatedBy(method.banksFill),
    capitalForRisk: by.banks.capitalForRisk.of(0.167, 2015),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(9_263_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SN',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.06376,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.3064, 2022),
    fuel: by.abroad.fuel.of(0.0085, 2025, {
      note: 'Exports of fuel 8.7% of GDP, imports 7.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.008, 2025, {
      note: 'Exports of ores and metals 1.4% of GDP, imports 0.6%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.015, 2025, {
      note: 'Exports of food 4.1% of GDP, imports 5.6%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0167864, 2023),
    travellersSpend: by.abroad.travellersSpend.of(0.00543786, 2023),
    sentHome: by.abroad.sentHome.of(0.0930609, 2023),
    sentAway: by.abroad.sentAway.of(0.00967266, 2023),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.009085, EUR: 0.548, USD: 0.4429 },
      2023,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.00000679, EUR: 0.7843, USD: 0.2157 },
      2023,
      { note: note.importsBilledIn6 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.2141, fuel: 0.1409, metals: 0.0609 },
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
      { food: 0.1568, fuel: 0.2318, metals: 0.0166 },
      2023,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2021, 2022, 2023',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01477,
        bonds: 0.004252,
        direct: 0.009249,
        loans: 0.0005152,
        reserves: 0,
        shares: 0.0007515,
      },
      2023,
    ),
    pays: by.abroad.pays.of(
      { all: 0.05931, bonds: 0.003803, direct: 0.02888, loans: 0.02484, shares: 0.001784 },
      2023,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1726, EUR: 0.4853, USD: 0.3421 },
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
  },

  links: {
    sellsTo: table.links.sellsTo.SEN,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: -4537000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart SEN, sum of 64 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BEL: 48_180_000,
          CIV: 321_000_000,
          FRA: 449_800_000,
          GIN: 211_100_000,
          MLI: 410_300_000,
          MUS: 51_000_000,
          NER: 120_100_000,
          PRT: 58_440_000,
        },
        2025,
        {
          note: words('SEN does not report, so this is what ', {
            BEL: 'BEL reports. Many companies there only pass the money on to other countries.',
            CIV: 'CIV reports.',
            FRA: 'FRA reports.',
            GIN: 'GIN reports.',
            MLI: 'MLI reports.',
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
            NER: 'NER reports.',
            PRT: 'PRT reports.',
          }),
        },
      ),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ BFA: 74_810_000 }, 2024, {
        at: 'IMF DIP, BFA, reported, INWD_D_NETLA_FALL_ALL, counterpart SEN, 2024',
        note: 'SEN does not report, so this is what BFA reports.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ GNB: 86_540_000 }, 2023, {
        at: 'IMF DIP, GNB, reported, INWD_D_NETLA_FALL_ALL, counterpart SEN, 2023',
        note: 'SEN does not report, so this is what GNB reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(42_486_288_400, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(117_081_848_900, 2025),
    growth: by.economy.growth.of(0.06471146418, 2025),
    inflation: by.economy.inflation.of(0.01459007198, 2025),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6711249987, 2025),
    investment: by.economy.investment.worldBank.of(0.2212939168, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.169780259, 2025),
    exports: by.economy.exports.worldBank.of(0.3070222653, 2025),
    imports: by.economy.imports.worldBank.of(0.3351081437, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.42488, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.9689, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0598, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.044, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.045, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.SEN,
      estimatedBy(method.foodFactories, method.sectorSplit),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.SEN, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      table.industries.workForThemselves.SEN,
      estimatedBy(method.kindPayGroup, method.statusByRest),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.SEN,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: estimatedBy(method.loanRateOwnGap),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0314, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, 2023, 0.0181 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5751 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0071, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.139, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.3, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.29916, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.5521, employees: 0.1749, employers: 0.008363, helping: 0.2646 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:13368, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0302,
        d2: 0.0429,
        d3: 0.053,
        d4: 0.0622,
        d5: 0.0724,
        d6: 0.0836,
        d7: 0.0981,
        d8: 0.1184,
        d9: 0.1509,
        d10: 0.2883,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey EHCVM 2021.71, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.3616, 2021, {
      at: 'PIP pip endpoint, survey EHCVM 2021.71, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0302,
        d2: 0.0429,
        d3: 0.053,
        d4: 0.0622,
        d5: 0.0724,
        d6: 0.0836,
        d7: 0.0981,
        d8: 0.1184,
        d9: 0.1509,
        d10: 0.2883,
      },
      2021,
      {
        at: words(
          'PIP pip endpoint, survey EHCVM 2021.71, welfare_type=consumption; ',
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
    povertyLine: by.households.povertyLine.of(671.8, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.978 international dollars of 2021 a day',
      note: '3.98 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.299, 2025, {
      note: note.belowPovertyLine6,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02102,
        couple_children: 0.147,
        couple: 0.004675,
        parent_alone: 0.02951,
        wider: 0.7978,
      },
      2022,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:15959, ',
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
          alone: 0.9933,
          couple_children: 0.9485,
          couple: 0.9459,
          parent_alone: 0.9736,
          wider: 0.8541,
        },
        women: {
          alone: 0.8569,
          couple_children: 0.5896,
          couple: 0.4111,
          parent_alone: 0.7498,
          wider: 0.4884,
        },
      },
      2022,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:15959, ',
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
        note: {
          'men.parent_alone': 'Aged 25 to 54. The ILO marks it as unreliable (U)',
          rest: 'Aged 25 to 54',
        },
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.6226, 2024),
    electricity: by.households.electricity.of(0.829, 2024),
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
    murders: by.crime.murders.of(0.268, 2015),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

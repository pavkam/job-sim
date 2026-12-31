import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, months, share, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { euro } from '../money/euro';

export const republicOfCaboVerde = countryModel({
  name: 'Republic of Cabo Verde',
  code: 'CPV',
  region: 'Africa',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(527_326, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2469499389, '15_64': 0.6815107557, '65_plus': 0.07153930542 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(76.224, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(38.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(39.6, 2026, {
      note: 'At the age of 38.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(14.9, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.016, christian: 0.817, muslim: 0.013, unaffiliated: 0.156 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, africa/cv, People and Society: Religions',
        note: "The Factbook lists: Roman Catholic 72.5%, Protestant 4% (includes Adventist 1.9%, Nazarene 1.8%, Assembly of God 0.2%, God is Love 0.1%), Christian Rationalism 1.7%, Muslim 1.3%, Jehovah's Witness 1.2%, Church of Jesus Christ 1%, other Christian 1.3%, other 1.2%, none 15.6%, no response 0.4% (2021 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.CPV,
    netMigration: by.population.netMigration.of(-0.00649, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(222_929, 2025),
    employed: by.work.employed.of(196_228, 2025),
    unemployed: by.work.unemployed.of(0.119774, 2025),
    outForAYear: by.work.outForAYear.of(0.358845, 2019, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:7395',
      note: note.longTermUnemployedShare7,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.56139, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.231474, 2015, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:7395',
    }),
    selfEmployed: by.work.selfEmployed.of(0.398124, 2025),
    informal: by.work.informal.of(0.60587, 2015, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:7395',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.53992, 2015, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:7395',
    }),
    averagePay: by.work.averagePay.of(3887.04, 2015, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:7395 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.433, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.6779, 2015, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:7395',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00459,
        d2: 0.01029,
        d3: 0.01664,
        d4: 0.0303,
        d5: 0.05245,
        d6: 0.07151,
        d7: 0.09595,
        d8: 0.1279,
        d9: 0.1917,
        d10: 0.3987,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0426, 2022, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BA:7395, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0236, 2015, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2015, survey BA:7395, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.hoursFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.001943, primary_teach: 0.022836 }, 2023, {
        at: {
          doctors:
            'SH.MED.PHYS.ZS Physicians per 1,000 people (World Bank WDI, from WHO and OECD), 2023, x SP.POP.TOTL',
          primary_teach:
            'SE.PRM.TCHR 2023 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        },
        note: {
          doctors:
            'Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
          primary_teach:
            'The newest count of each, from two different years: 3,046 primary teachers in 2023 and 1,435 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        },
      }),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursOfGroup),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 6299,
        '2': 18_390,
        '3': 9890,
        '4': 10_675,
        '5': 47_541,
        '7': 30_797,
        '8': 12_821,
        '96': 59_814,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      { '2': 0.1451, '3': 0.202, '4': 0.2355, '5': 0.4406, '7': 0.6721, '9': 0.6307 },
      2015,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, CPV, BA:7395, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: by.jobs.stateByIsic.of(
      {
        B: 0,
        C: 0,
        D: 0,
        F: 0.1017,
        G: 0,
        H: 0.1741,
        I: 0,
        J: 0,
        O: 0.9683,
        P: 0.8714,
        Q: 0.718,
        T: 0,
      },
      2015,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, CPV, BA:7395, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
    byIsic: table.jobs.byIsic.CPV,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: measured(
      share(0.65),
      from.benefitLawCpv.at(
        '"équivaut à 65 % de ce montant"; "Entre 35 ans et moins de 50 ans Jusqu\'à 24 mois 3 mois Plus de 24 mois 4 mois"; "ne peut excéder 2,5 fois le salaire mensuel minimum légal"',
        2024,
        'Aged 35 to 49. Never more than 2.5 times the minimum wage; we have no recent average pay to test that. The same at five years',
      ),
      method.benefitLaws,
    ),
    benefitMonths: measured(
      months(4),
      from.benefitLawCpv.at(
        '"équivaut à 65 % de ce montant"; "Entre 35 ans et moins de 50 ans Jusqu\'à 24 mois 3 mois Plus de 24 mois 4 mois"; "ne peut excéder 2,5 fois le salaire mensuel minimum légal"',
        2024,
        'Aged 35 to 49. Never more than 2.5 times the minimum wage; we have no recent average pay to test that. The same at five years',
      ),
      method.benefitLaws,
    ),
    benefitReaches: by.jobLoss.benefitReaches.of(0.06, 2023, { note: '' }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: measured(
      share({ m1: 0.65, m5: 0 }),
      from.benefitLawCpv.at(
        '"équivaut à 65 % de ce montant"; "Entre 35 ans et moins de 50 ans Jusqu\'à 24 mois 3 mois Plus de 24 mois 4 mois"; "ne peut excéder 2,5 fois le salaire mensuel minimum légal"',
        2024,
        'Aged 35 to 49. Never more than 2.5 times the minimum wage; we have no recent average pay to test that. The same at five years',
      ),
      method.benefitLaws,
    ),
    notice: by.jobLoss.notice.of({ y1: 0.495, y5: 0.495, y10: 0.495 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Cabo Verde, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 2.14 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.659, y5: 3.297, y10: 6.593 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Cabo Verde, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 2.86',
          y5: '5 years of tenure: 14.29',
          y10: '10 years of tenure: 28.57',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.1654, 2015, {
      at: 'EES_XTMP_SEX_RT_A, survey BA:7395, 2015',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.767, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.527, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.232693, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 19.87% of GDP; over IMF WoRLD revenue G1 2024 (24.14% of GDP): 82.3% of the state income; times the state income of the WEO, 28.26% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.2720086, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0342531776, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlookModelled.of(0.01063118, 2025),
    debt: by.state.debt.imfOutlookModelled.of(1.1541473, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.017381, 2025, {
      note: "Interest bill 2.0% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (1.60% in 2020)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0.001523, 2025),
    stateOwesTo: estimatedBy(method.debtHoldersBooks),
    invests: estimatedBy(method.fillMedian),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      at: 'LU_Fiscal_Rules_Thru_2022.dta, Cabo Verde, 2021',
    }),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0,
        consumption: 0.121615,
        income: 0.031142,
        profit: 0.0284608,
        property: 0.00369724,
        social: 0.000404715,
        trade: 0.0473728,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 19.87% of GDP; this kind is ',
          {
            other: '0.0%',
            consumption: '52.3%',
            income: '13.4%',
            profit: '12.2%',
            property: '1.6%',
            social: '0.2%',
            trade: '20.4%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Cape Verdean escudo',
    to: euro,
    bank: { rate: by.currency.rate.imfMfsIrMonthly.of(0.025, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Cabo Verde, row "Conventional peg", column "Exchange rate anchor, euro"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Cabo Verde, row "Conventional peg", column "Exchange rate anchor, euro"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.012, 2026, {
      note: 'From December to December: 2.9%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0153, 2025),
    capital: estimatedBy(method.banksFill),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: estimatedBy(method.fillMedian),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(634_300_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty CV',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(0.1694, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.3173, 2023, {
      note: 'Exports of fuel 0.0% of GDP, imports 31.7%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0029, 2023, { note: note.netMetalExportsGdp2 }),
    food: by.abroad.food.of(-0.1857, 2025, {
      note: 'Exports of food 2.8% of GDP, imports 21.3%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.236928, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0326363, 2025),
    sentHome: by.abroad.sentHome.of(0.116733, 2025),
    sentAway: by.abroad.sentAway.of(0.0119771, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: estimatedBy(method.worldPriceShareFill),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.2824, fuel: 0.2428, metals: 0.0069 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.797,
        bonds: 0.07501,
        derivatives: 0,
        direct: 0.05313,
        loans: 0.2599,
        reserves: 0.4085,
        shares: 0.0004317,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.925,
        bonds: 0.0003646,
        derivatives: 0,
        direct: 0.9938,
        loans: 0.9287,
        shares: 0.002291,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01401,
        bonds: 0,
        direct: 0.0002366,
        loans: 0.006215,
        reserves: 0.007549,
        shares: 0.000008596,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.0311, bonds: 0, direct: 0.01615, loans: 0.01445, shares: 0.0004993 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.249, EUR: 0.3457, USD: 0.4053 },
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
    agreements: by.abroad.agreements.wtoRta.of({ afcfta: 2019, ecowas: 1995 }, 2026, {
      at: words(
        'Export of all agreements, sheet 1, RTA ID ',
        { afcfta: '1086,', ecowas: '36,' },
        ' columns Current signatories, Type and Entry into Force',
      ),
      note: {
        afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
        ecowas: 'Economic Community of West African States (ECOWAS): a customs union.',
      },
    }),
  },

  links: {
    sellsTo: by.links.sellsTo.of(
      {
        ARE: 0.000010107,
        BEN: 4.1614e-7,
        ESP: 0.019898,
        ISR: 0.000029146,
        ITA: 0.0035385,
        LBY: 0.000046883,
        PRT: 0.0027353,
        USA: 0.00021118,
      },
      2025,
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: -121700 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart CPV, sum of 64 small pairs',
        note: 'All pairs come to 0.2 billion dollars, and the total of direct investment abroad in the record by kind to 0.2 billion dollars (2025), a difference of 0.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { ESP: 128_100_000, ITA: 11_620_000, NLD: 10_580_000, PRT: 74_040_000 },
        2025,
        {
          note: words('CPV does not report, so this is what ', {
            ESP: 'ESP reports.',
            ITA: 'ITA reports.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
            PRT: 'PRT reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(3_056_630_435, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(6_415_078_425, 2025),
    growth: by.economy.growth.of(0.06296985183, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.05063, 2031, {
      note: 'Middle of the last three years of the forecast: 5.1, 5.1, 5.1%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.0204, 2031),
    inflation: by.economy.inflation.of(0.02343338974, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0199895, 2031, {
      note: 'Yearly projections: 2026 1.2%, 2027 2.8%, 2028 2.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.012 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.028 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.02 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.74727, 2024),
    investment: by.economy.investment.unSnaMainAggregates.of(0.159588, 2024),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.206945, 2024),
    exports: by.economy.exports.unSnaMainAggregates.of(0.418573, 2024),
    imports: by.economy.imports.unSnaMainAggregates.of(0.532375, 2024),
    goesToWorkers: by.economy.goesToWorkers.of(0.41899, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.413, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0364, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.1766, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      table.industries.valueAdded.CPV,
      estimatedBy(method.foodFactories, method.sectorSplit),
    ),
    paysEmployees: withRest(table.industries.paysEmployees.CPV, estimatedBy(method.kindPayGroup)),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          { agri: 0.8089, construction: 0.1236 },
          2015,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { agri: 'A,', construction: 'F,' },
              ' 2015',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          {
            mining: 0.9294,
            utilities: 0.1662,
            info_comms: 0.1234,
            real_estate: 0.5011,
            admin_support: 0,
            public_admin: 0.02503,
            education: 0.005665,
            arts_sport: 0.7436,
            personal_household: 0.6801,
          },
          2015,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                mining: 'B,',
                utilities: 'D E,',
                info_comms: 'J,',
                real_estate: 'L,',
                admin_support: 'N,',
                public_admin: 'O U,',
                education: 'P,',
                arts_sport: 'R,',
                personal_household: 'S T,',
              },
              ' 2015',
            ),
          },
        ),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian, method.miningExportShareFill),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0775, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0151, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0088 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.581 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0004, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.113, 2026, {
      at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Equity Risk Premium, row Cape Verde',
    }),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.204, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.5286, employees: 0.1911, employers: 0.04923, helping: 0.2311 },
      2015,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:7395, ECO_AGGREGATE_AGR, 2015' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0222,
        d2: 0.0344,
        d3: 0.0436,
        d4: 0.0536,
        d5: 0.0648,
        d6: 0.0783,
        d7: 0.0954,
        d8: 0.1206,
        d9: 0.1642,
        d10: 0.3229,
      },
      2015,
      {
        at: words('PIP pip endpoint, survey IDRF 2015, welfare_type=consumption; ', {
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
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2015, 11 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.4238, 2015, {
      at: 'PIP pip endpoint, survey IDRF 2015, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2015, 11 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0222,
        d2: 0.0344,
        d3: 0.0436,
        d4: 0.0536,
        d5: 0.0648,
        d6: 0.0783,
        d7: 0.0954,
        d8: 0.1206,
        d9: 0.1642,
        d10: 0.3229,
      },
      2015,
      {
        at: words(
          'PIP pip endpoint, survey IDRF 2015, welfare_type=consumption; ',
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
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2015, 11 years old: it may no longer show how income is shared today',
      },
    ),
    save: estimatedBy(method.fillMedian),
    payTaxes: estimatedBy(method.taxProgressivity),
    savingsLast: estimatedBy(method.gapMedianPeers),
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
    povertyLine: by.households.povertyLine.of(1227, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 5.225 international dollars of 2021 a day',
      note: '5.22 a day in international dollars of 2021. The newest survey is of 2015, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2866, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2015, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.06036,
        couple_children: 0.3081,
        couple: 0.0402,
        parent_alone: 0.1077,
        wider: 0.4836,
      },
      2015,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:7395, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2015',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.7823,
          couple_children: 0.8496,
          couple: 0.803,
          parent_alone: 0.7312,
          wider: 0.6239,
        },
        women: {
          alone: 0.7533,
          couple_children: 0.6612,
          couple: 0.6989,
          parent_alone: 0.7437,
          wider: 0.5971,
        },
      },
      2015,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:7395, ',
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
          ' 2015',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.7474, 2024),
    electricity: by.households.electricity.of(0.984, 2024),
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
    murders: by.crime.murders.of(6.995, 2020),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

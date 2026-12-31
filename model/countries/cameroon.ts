import { countryModel } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, measured, ofGdp, ratio, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { normalTaxation } from '../taxation/normal';
import { worldSupply } from '../work/supply';
import { centralAfricanFranc } from '../money/centralAfricanFranc';

export const cameroon = countryModel({
  name: 'Cameroon',
  code: 'CMR',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(29_879_337, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.4111739829, '15_64': 0.5606501075, '65_plus': 0.02817590966 },
      2025,
    ),
    births: by.population.births.of(0.033344, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.03, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0358, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0446, 2024),
    yearsOfLife: by.population.yearsOfLife.of(63.968, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.7, 2026, {
      note: 'At the age of 33.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(8.5, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.02, christian: 0.602, muslim: 0.306, unaffiliated: 0.012 },
      2022,
      {
        at: 'The World Factbook, edition of January 2026, africa/cm, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 33.1%, Muslim 30.6%, Protestant 27.1% other Christian 6.1%, animist 1.3%, other 0.7%, none 1.2% (2022 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.CMR,
    netMigration: by.population.netMigration.of(-0.00018, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(11_477_855, 2025),
    employed: by.work.employed.of(11_072_115, 2025),
    unemployed: by.work.unemployed.of(0.03535, 2025),
    outForAYear: by.work.outForAYear.of(0.683524, 2021, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BX:7419',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 22% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.65238, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.06371, 2014, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BX:7419',
    }),
    selfEmployed: by.work.selfEmployed.of(0.694107, 2025),
    informal: by.work.informal.of(0.87099, 2014, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BX:7419',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.76804, 2014, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BX:7419',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.341, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.4502, 2014, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:7419',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00254,
        d2: 0.00698,
        d3: 0.01393,
        d4: 0.02249,
        d5: 0.03135,
        d6: 0.04436,
        d7: 0.06344,
        d8: 0.09384,
        d9: 0.1535,
        d10: 0.5676,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.0152, 2021, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey BX:7419, OCU_ISCO08_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.hoursFill),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.165, 2016, {
      at: 'ILR_CBCT_NOC_RT_A (XX:16048), 2016',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.000339 }, 2022),
        by.jobs.workers.of({ primary_teach: 0.013482 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 121,453 primary teachers in 2024 and 27,822 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(
        method.occupationSplitCluster,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: estimatedBy(method.hoursFill),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 2_042_626,
        '2': 593_543,
        '3': 467_179,
        '4': 290_413,
        '5': 1_038_504,
        '7': 1_245_897,
        '8': 481_055,
        '96': 4_912_898,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.2749,
        '2': 0.3452,
        '3': 0.4263,
        '4': 0.4455,
        '5': 0.7227,
        '6': 0.7889,
        '7': 0.8245,
        '8': 0.669,
        '9': 0.8664,
      },
      2014,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, CMR, BX:7419, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.CMR,
    byIsic: table.jobs.byIsic.CMR,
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
    notice: by.jobLoss.notice.of({ y1: 2, y5: 3, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Cameroon, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 8.67',
          y5: '5 years of tenure: 13',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.25, y5: 1.5, y10: 4 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Cameroon, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 1.08',
          y5: '5 years of tenure: 6.5',
          y10: '10 years of tenure: 17.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.1637, 2014, {
      at: 'EES_XTMP_SEX_RT_A, survey BX:7419, 2014',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.183, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.033, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.133258, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 14.39% of GDP; over IMF WoRLD revenue G1 2024 (15.84% of GDP): 90.9% of the state income; times the state income of the WEO, 14.66% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.16741924, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0066923392, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.02078595, 2025),
    debt: by.state.debt.imfOutlook.of(0.40486893, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.026443, 2025, {
      note: "Interest bill 1.1% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (2.05% in 2021)",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, CMR: "Cameroon does not currently maintain a sovereign wealth fund (SWF)."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0, 2024),
    stateOwesTo: estimatedBy(method.debtHoldersFill),
    invests: by.state.invests.wbInvestmentByOwner.of(0.03733, 2025),
    budgetRule: by.state.budgetRule.cemac2024.of({ number: 1 }, 2025),
    ruleLimits: by.state.ruleLimits.cemac2024.of({ union: { debt: 0.7, deficit: 0.015 } }, 2025),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0131419,
        consumption: 0.0637925,
        income: 0.00803007,
        profit: 0.0232394,
        property: 0.000662482,
        social: 0.00851297,
        trade: 0.0158783,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 14.39% of GDP; this kind is ',
          {
            other: '9.9%',
            consumption: '47.9%',
            income: '6.0%',
            profit: '17.4%',
            property: '0.5%',
            social: '6.4%',
            trade: '11.9%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: centralAfricanFranc,

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Cameroon, row "Conventional peg", column "Exchange rate anchor, euro", CEMAC',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.034, 2026, {
      note: note.inflationThisYear6,
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.0665, 2023),
    capitalForRisk: by.banks.capitalForRisk.of(0.1123, 2020),
    badLoans: by.banks.badLoans.of(0.1288602956, 2023),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(5_398_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty CM',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.01263,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.1941, 2022),
    fuel: by.abroad.fuel.of(0.0138, 2023, {
      note: 'Exports of fuel 5.5% of GDP, imports 4.1%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0003, 2023, {
      note: 'Exports of ores and metals 0.2% of GDP, imports 0.3%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0136, 2023, {
      note: 'Exports of food 2.3% of GDP, imports 3.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.00423532, 2024),
    travellersSpend: by.abroad.travellersSpend.of(0.00345829, 2024),
    sentHome: by.abroad.sentHome.of(0.0129493, 2024),
    sentAway: by.abroad.sentAway.of(0.00190048, 2024),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.0001758, EUR: 0.07796, own: 0.4831, USD: 0.4388 },
      2024,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.01062, EUR: 0.4941, own: 0.3695, USD: 0.1259 },
      2024,
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.1237, fuel: 0.3403, metals: 0.0119 },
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
      { food: 0.1815, fuel: 0.1743, metals: 0.011 },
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
        all: 0.2661,
        bonds: 0.05109,
        derivatives: 0,
        direct: 0.01891,
        loans: 0.09866,
        reserves: 0.09642,
        shares: 0.001055,
      },
      2024,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.5759,
        bonds: 0.01783,
        derivatives: 0,
        direct: 0.2335,
        loans: 0.3244,
        shares: 0.0001656,
      },
      2024,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.002297,
        bonds: 0.002234,
        direct: 0.00003652,
        loans: 0.000001131,
        reserves: 0,
        shares: 0.00002521,
      },
      2024,
    ),
    pays: by.abroad.pays.of(
      { all: 0.02375, bonds: 0.0001915, direct: 0.01547, loans: 0.008008, shares: 0.0000846 },
      2024,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of({ afcfta: 2019, cemac: 1999, gstp: 1989 }, 2026, {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          { afcfta: '1086,', cemac: '95,', gstp: '146,' },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          afcfta: 'African Continental Free Trade Area (AfCFTA): free trade in goods.',
          cemac: 'Economic and Monetary Community of Central Africa (CEMAC): a customs union.',
          gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
        },
      }),
      by.abroad.agreements.ecTradeAgreements.of({ eu_cameroon: 2014 }, 2026),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_cameroon: 2021 }, 2026),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.CMR,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 7_824_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart CMR, sum of 72 small pairs',
        note: 'All pairs come to 0.3 billion dollars, and the total of direct investment abroad in the record by kind to 1.1 billion dollars (2024), a difference of -0.8 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { CIV: 116_200_000, FRA: 136_400_000, MUS: 69_060_000 },
        2025,
        {
          note: words('CMR does not report, so this is what ', {
            CIV: 'CIV reports.',
            FRA: 'FRA reports.',
            MUS: 'MUS reports. Many companies there only pass the money on to other countries.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(59_240_956_790, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(173_381_049_300, 2025),
    growth: by.economy.growth.of(0.03464768107, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.043, 2031, {
      note: 'Middle of the last three years of the forecast: 4.2, 4.3, 4.4%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03308, 2031, {
      note: 'Middle of the last three years of the forecast: 3.6, 3.3, 2.3%',
    }),
    inflation: by.economy.inflation.of(0.03403734583, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0328212, 2031, {
      note: 'Yearly projections: 2026 3.4%, 2027 4.3%, 2028 3.3%, 2029 3.0%, 2030 2.9%, 2031 2.8%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.034 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.043 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.033 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.03 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.029 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.028 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7379735453, 2025),
    investment: by.economy.investment.worldBank.of(0.1855775367, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1112200499, 2025),
    exports: by.economy.exports.worldBank.of(0.1510500667, 2025),
    imports: by.economy.imports.worldBank.of(0.1876283576, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.44374, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(2.3287, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0451, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0553, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.951, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(
      measured(
        ofGdp({
          agri: 0.18462,
          mining: 0.033063,
          utilities: 0.011539,
          construction: 0.058945,
          info_comms: 0.019492,
          real_estate: 0.042248,
          admin_support: 0.011679,
          public_admin: 0.055145,
          education: 0.033937,
          arts_sport: 0.0020035,
          personal_household: 0.020725,
        }),
        from.oecdSupplyUse.at(
          'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A03 A02 B C D E F G H I J K L M N O P Q R S T, over GDP from DF_TABLE1_OUTPUT',
          2024,
          {
            real_estate:
              'Includes imputed rent: the rent owners are taken to pay themselves for their own homes is counted as output of real estate (see CSO Ireland, National Accounts Explained: Imputed Rent, https://www.cso.ie/en/interactivezone/statisticsexplained/nationalaccountsexplained/imputedrent/)',
            rest: '',
          },
        ),
      ),
      estimatedBy(method.foodFactories, method.sectorSplit),
    ),
    paysEmployees: withRest(
      measured(
        ratio({
          agri: 0.04169,
          mining: 0.1644,
          mfg_food: 0.1871,
          utilities: 0.317,
          construction: 0.3817,
          info_comms: 0.1695,
          real_estate: 0.01742,
          admin_support: 0.2962,
          public_admin: 0.8739,
          education: 0.7317,
          arts_sport: 0.3654,
          personal_household: 0.6841,
        }),
        from.oecdSupplyUse.at(
          words(
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ',
            {
              agri: 'A01 A02 A03,',
              mining: 'B,',
              mfg_food: 'C10 C11 C12,',
              utilities: 'D E,',
              construction: 'F,',
              info_comms: 'J,',
              real_estate: 'L,',
              admin_support: 'N,',
              public_admin: 'O,',
              education: 'P,',
              arts_sport: 'R,',
              personal_household: 'S T,',
            },
            ' 2023',
          ),
          2023,
        ),
      ),
      estimatedBy(method.kindPayGroup),
    ),
    workForThemselves: withRest(
      joined(
        by.industries.workForThemselves.ilostatStatusKind.of(
          {
            agri: 0.9406,
            mining: 0.5556,
            construction: 0.2557,
            info_comms: 0.2725,
            real_estate: 0.3991,
            education: 0.04214,
            personal_household: 0.5128,
          },
          2021,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              {
                agri: 'A,',
                mining: 'B,',
                construction: 'F,',
                info_comms: 'J,',
                real_estate: 'L,',
                education: 'P,',
                personal_household: 'S,',
              },
              ' 2021',
            ),
          },
        ),
        by.industries.workForThemselves.ilostatStatusKindStatusByRest.of(
          { utilities: 0.124, public_admin: 0.01749 },
          2021,
          {
            at: words(
              'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
              { utilities: 'D E,', public_admin: 'O U,' },
              ' 2021',
            ),
          },
        ),
      ),
      estimatedBy(method.kindPayGroup, method.fillMedian),
    ),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.CMR,
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.0948, 2019),
    bankLoans: estimatedBy(method.banksFill),
    loanRate: estimatedBy(method.banksFill),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0292, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0163 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5563 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.139, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.33, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(1.84596, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.8341, employees: 0.05938, employers: 0.008759, helping: 0.09778 },
      2021,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BX:7419, ECO_AGGREGATE_AGR, 2021' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.379, 2014),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0213,
        d2: 0.0328,
        d3: 0.0422,
        d4: 0.0533,
        d5: 0.066,
        d6: 0.081,
        d7: 0.0994,
        d8: 0.1251,
        d9: 0.1675,
        d10: 0.3115,
      },
      2021,
      {
        at: words('PIP pip endpoint, survey ECAM-V 2021.67, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.4218, 2021, {
      at: 'PIP pip endpoint, survey ECAM-V 2021.67, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0213,
        d2: 0.0328,
        d3: 0.0422,
        d4: 0.0533,
        d5: 0.066,
        d6: 0.081,
        d7: 0.0994,
        d8: 0.1251,
        d9: 0.1675,
        d10: 0.3115,
      },
      2021,
      {
        at: words(
          'PIP pip endpoint, survey ECAM-V 2021.67, welfare_type=consumption; ',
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
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(599.9, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.846 international dollars of 2021 a day',
      note: '3.85 a day in international dollars of 2021. The newest survey is of 2021, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3658, 2025, {
      note: note.belowPovertyLine6,
    }),
    otherEarner: estimatedBy(method.otherEarnerFilled),
    online: by.households.online.of(0.4626, 2024),
    electricity: by.households.electricity.of(0.72, 2024),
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
    murders: by.crime.murders.of(6.76, 2022),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

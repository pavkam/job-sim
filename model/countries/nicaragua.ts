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
import { dollar } from '../money/dollar';

export const nicaragua = countryModel({
  name: 'Nicaragua',
  code: 'NIC',
  region: 'Americas',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(7_007_502, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2831264979, '15_64': 0.6598979922, '65_plus': 0.05697550996 },
      2025,
    ),
    births: by.population.births.of(0.019141, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.035, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0084, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.0104, 2024),
    yearsOfLife: by.population.yearsOfLife.of(75.1, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(37.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(40.3, 2026, {
      note: 'At the age of 37.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(4.24, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.014, christian: 0.846, unaffiliated: 0.141 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/nu, People and Society: Religions',
        note: "The Factbook lists: Roman Catholic 44.9%, Protestant 38.7% (Evangelical 38.2, Adventist 0.5%), other 1.2%, (includes Jehovah's Witness and Church of Jesus Christ), believer but not belonging to a church 1%, agnostic or atheist 0.4%, none 13.7%, unspecified 0.2% (2020 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.NIC,
    netMigration: by.population.netMigration.of(-0.00237, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(3_865_339, 2025),
    employed: by.work.employed.of(3_673_288, 2025),
    unemployed: by.work.unemployed.of(0.049685, 2025),
    outForAYear: by.work.outForAYear.of(0.080933, 2012, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:692',
      note: note.longTermUnemployedShare9,
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.76945, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.082013, 2012, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:692',
    }),
    selfEmployed: by.work.selfEmployed.of(0.45846, 2025),
    informal: by.work.informal.of(0.81787, 2012, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BA:692',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.74908, 2012, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BA:692',
    }),
    averagePay: estimatedBy(method.averagePayFromCostRatio),
    readyForAi: by.work.readyForAi.of(0.331, 2023),
    groups: estimatedBy(method.groupSplitCluster),
    payOfGroups: estimatedBy(method.payByGroupCluster),
    payMedian: by.work.payMedian.of(0.7025, 2014, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:5868',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00259,
        d2: 0.00766,
        d3: 0.01496,
        d4: 0.02599,
        d5: 0.04148,
        d6: 0.0648,
        d7: 0.09941,
        d8: 0.1419,
        d9: 0.1989,
        d10: 0.4022,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    lowestPay: estimatedBy(method.minimumFromAverage),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.067, 2020, {
      at: 'ILR_CBCT_NOC_RT_A (FX:169), 2020',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ doctors: 0.001188 }, 2018),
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
        '1': 59_352,
        '2': 242_824,
        '3': 237_732,
        '4': 95_036,
        '5': 682_407,
        '7': 402_931,
        '8': 228_078,
        '96': 1_724_929,
      },
      2025,
    ),
    byIsic: table.jobs.byIsic.NIC,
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
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Nicaragua, Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 4.333, y10: 5 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Nicaragua, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 18.78',
          y10: '10 years of tenure: 21.67',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatTemporary.of(0.2896, 2012, {
      at: 'EES_XTMP_SEX_RT_A, survey BA:692, 2012',
    }),
    temporaryByGroup: estimatedBy(method.temporaryFill),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.35, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.183, 2021),
    retireEarly: estimatedBy(method.fillMedian),
    retireEarlyYears: estimatedBy(method.fillMedian),
    leaveIll: estimatedBy(method.fillMedian),
    leaveIllYears: estimatedBy(method.fillMedian),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.277627, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 27.61% of GDP; over IMF WoRLD revenue G1 2024 (28.56% of GDP): 96.7% of the state income; times the state income of the WEO, 28.72% of GDP (2025)',
      note: note.taxRevenue4,
    }),
    spends: by.state.spends.imfOutlook.of(0.25211256, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0476571131, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(0.03506094, 2025),
    debt: by.state.debt.imfOutlook.of(0.34632875, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.851977, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.GG.CD / (DP.DOD.DECX.CR.GG.CD + DP.DOD.DECD.CR.GG.CD), general government, 2026Q1',
    }),
    interestPaid: by.state.interestPaid.worldBank.of(0.039901, 2024, {
      note: "Interest paid by the central government, 1.5% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (3.51% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.852, banks: 0.02184, central_bank: 0.117, funds: 0.009171, others: 0 },
      2024,
      {
        note: {
          abroad: 'The record public_debt_held_abroad, 2026.',
          funds: '',
          others:
            'The other holders together report 110% of the debt, so nothing is left here and the holders at home were scaled down.',
          rest: 'Scaled down, as all holders together report 110% of the debt.',
        },
      },
    ),
    invests: by.state.invests.wbInvestmentByOwner.of(0.09504, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.93779, own: 0.06221 },
      2026,
      { at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.GG.CD and DP.DOD.DECF.CR.GG.CD, 2026Q1' },
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0224625,
        consumption: 0.115084,
        income: 0.017118,
        profit: 0.0530009,
        property: 0.003445,
        social: 0.0586982,
        trade: 0.0078183,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 27.61% of GDP; this kind is ',
          {
            other: '8.1%',
            consumption: '41.5%',
            income: '6.2%',
            profit: '19.1%',
            property: '1.2%',
            social: '21.1%',
            trade: '2.8%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Nicaraguan córdoba',
    to: dollar,
    bank: { rate: by.currency.rate.policyRatesPolicyRateAnchor.of(0.03875, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Nicaragua, row "Stabilized arrangement", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ stabilised: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Nicaragua, row "Stabilized arrangement", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.035, 2026, {
      note: note.inflationThisYear5,
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0227, 2025),
    capital: by.banks.capital.of(0.0916, 2025),
    capitalForRisk: estimatedBy(method.banksFill),
    badLoans: by.banks.badLoans.of(0.01036898134, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(804_300_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty NI',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(
      0.06542,
      2025,
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0575, 2025, {
      note: 'Exports of fuel 0.3% of GDP, imports 6.0%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0008, 2025, {
      note: 'Exports of ores and metals 0.3% of GDP, imports 0.4%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0813, 2025, {
      note: 'Exports of food 17.0% of GDP, imports 8.9%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0259389, 2024),
    travellersSpend: by.abroad.travellersSpend.of(0.010535, 2024),
    sentHome: by.abroad.sentHome.of(0.266324, 2024),
    sentAway: by.abroad.sentAway.of(0.00739732, 2024),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.4015, fuel: 0.0067, metals: 0.0089 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1563, fuel: 0.1441, metals: 0.0066 },
      2024,
      {
        at: words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2022, 2023, 2024',
        ),
      },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.5203,
        bonds: 0.01134,
        direct: 0.04608,
        loans: 0.1673,
        reserves: 0.2955,
        shares: 0.00009139,
      },
      2024,
      {
        at: words(
          'IMF IIP, NIC, A_P, ',
          {
            all: 'IIP,',
            bonds: 'P_F3_MV,',
            direct: 'D,',
            loans: 'O,',
            reserves: 'R,',
            shares: 'P_F5_MV,',
          },
          ' US dollars, 2024',
        ),
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 1.415, bonds: 0.0008631, direct: 0.7481, loans: 0.6665, shares: 0.00007108 },
      2024,
      {
        at: words(
          'IMF IIP, NIC, L_P, ',
          { all: 'IIP,', bonds: 'P_F3_MV,', direct: 'D,', loans: 'O,', shares: 'P_F5_MV,' },
          ' US dollars, 2024',
        ),
      },
    ),
    earns: by.abroad.earns.of(
      { all: 0.01903, bonds: 0.0004722, direct: 0.0008783, loans: 0.00527, reserves: 0.01241 },
      2024,
      {
        at: words(
          'IMF BOP, NIC, CD_T, ',
          {
            all: '_T_F_D4P,',
            bonds: 'P_F3_D41,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            reserves: 'R_F_D4P,',
          },
          ' US dollars, 2024',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.06933, bonds: 0.00005077, direct: 0.05045, loans: 0.01883 },
      2024,
      {
        at: words(
          'IMF BOP, NIC, DB_T, ',
          { all: '_T_F_D4P,', bonds: 'P_F3_D41,', direct: 'D_F_D4P,', loans: 'O_F_D4P,' },
          ' US dollars, 2024',
        ),
      },
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.06547, EUR: 0.03409, USD: 0.9004 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          cacm: 1961,
          chile_nicaragua: 2012,
          china_nicaragua: 2024,
          dominican_republic_central_america: 2002,
          gstp: 1989,
          korea_central_america: 2019,
          mexico_central_america: 2012,
          panama_nicaragua: 2009,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              cacm: '151,',
              chile_nicaragua: '646,',
              china_nicaragua: '1209,',
              dominican_republic_central_america: '764,',
              gstp: '146,',
              korea_central_america: '901,',
              mexico_central_america: '863,',
              panama_nicaragua: '417,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            cacm: 'Central American Common Market (CACM): a customs union.',
            chile_nicaragua: 'Chile - Nicaragua (Chile - Central America): free trade in goods.',
            china_nicaragua: 'China - Nicaragua: free trade in goods.',
            dominican_republic_central_america:
              'Dominican Republic - Central America: free trade in goods.',
            gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
            korea_central_america: 'Korea, Republic of - Central America: free trade in goods.',
            mexico_central_america: 'Mexico - Central America: free trade in goods.',
            panama_nicaragua: 'Panama - Nicaragua (Panama - Central America): free trade in goods.',
          },
        },
      ),
      by.abroad.agreements.usaTradeAgreements.of({ cafta_dr: 2006 }, 2026),
      by.abroad.agreements.ecTradeAgreements.of({ eu_central_america: 2013 }, 2026, {
        note: note.inTradeAgreement60,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_central_america: 2021 }, 2026, {
        note: note.inTradeAgreement126,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.NIC,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 15_700_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart NIC, sum of 66 small pairs',
        note: 'All pairs come to 1.7 billion dollars, and the total of direct investment abroad in the record by kind to 1 billion dollars (2024), a difference of 0.6 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          CRI: 420_300_000,
          GTM: 515_100_000,
          HND: 60_680_000,
          MEX: 70_750_000,
          NLD: 217_400_000,
          PAN: 345_800_000,
          USA: 27_000_000,
        },
        2025,
        {
          note: words('NIC does not report, so this is what ', {
            CRI: 'CRI reports.',
            GTM: 'GTM reports.',
            HND: 'HND reports.',
            MEX: 'MEX reports.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
            PAN: 'PAN reports. Many companies there only pass the money on to other countries.',
            USA: 'USA reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(22_237_175_860, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(65_056_993_590, 2025),
    growth: by.economy.growth.of(0.04923907126, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.0353, 2031, { note: note.trendGrowthReal4 }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03, 2031, {
      note: note.trendGrowthPrices3,
    }),
    inflation: by.economy.inflation.of(0.02081321271, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.031165, 2031, {
      note: 'Yearly projections: 2026 3.5%, 2027 3.2%, 2028 3.0%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.035 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.032 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.03 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.03 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.03 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.03 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7614022723, 2025),
    investment: by.economy.investment.worldBank.of(0.2461208638, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1136402426, 2025),
    exports: by.economy.exports.worldBank.of(0.4159347561, 2025),
    imports: by.economy.imports.worldBank.of(0.5485627212, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.47154, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.9279, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0418, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0384, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.14412, construction: 0.055456 }, 2024),
      estimatedBy(method.sectorUn, method.foodFactories),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: estimatedBy(method.fillMedian),
    workers: estimatedBy(method.sectorSplitCluster),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.1251, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0916, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0984, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.052 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5285 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0007, 2023, {
      at: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings), 2021, 2022, 2023, over World Bank NY.GDP.MKTP.CD of the same years',
      note: note.profitReceivedAbroad,
    }),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.113, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: estimatedBy(method.fillMedian),
    newCapitalTax: by.companies.newCapitalTax.of(0.12894, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.2832, employees: 0.3999, employers: 0.1015, helping: 0.2154 },
      2014,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BB:5868, ECO_AGGREGATE_AGR, 2014' },
    ),
    eatenAtHome: by.farms.eatenAtHome.of(0.735, 2014),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0198,
        d2: 0.0316,
        d3: 0.0408,
        d4: 0.0508,
        d5: 0.0623,
        d6: 0.0746,
        d7: 0.0887,
        d8: 0.1108,
        d9: 0.1484,
        d10: 0.3721,
      },
      2014,
      {
        at: words('PIP pip endpoint, survey EMNV 2014, welfare_type=income; ', {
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
        note: 'Survey measures income. The newest survey with tenths of the population is from 2014, 12 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.4616, 2014, {
      at: 'PIP pip endpoint, survey EMNV 2014, welfare_type=income; gini',
      note: 'Survey measures income. The newest survey with tenths of the population is from 2014, 12 years old: it may no longer show how income is shared today',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: estimatedBy(method.fillMedian),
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
    povertyLine: by.households.povertyLine.of(1039, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 6.472 international dollars of 2021 a day',
      note: '6.47 a day in international dollars of 2021. The newest survey is of 2014, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2724, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2014, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.01552,
        couple_children: 0.4548,
        couple: 0.03127,
        parent_alone: 0.05312,
        wider: 0.4453,
      },
      2014,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:5868, ',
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
          alone: 0.968,
          couple_children: 0.9687,
          couple: 0.9346,
          parent_alone: 0.9134,
          wider: 0.8685,
        },
        women: {
          alone: 0.572,
          couple_children: 0.5157,
          couple: 0.6924,
          parent_alone: 0.7937,
          wider: 0.6133,
        },
      },
      2014,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:5868, ',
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
    online: by.households.online.of(0.614, 2024),
    electricity: by.households.electricity.of(0.887, 2024),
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
    murders: by.crime.murders.of(11.347, 2021),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

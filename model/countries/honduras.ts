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

export const honduras = countryModel({
  name: 'Honduras',
  code: 'HND',
  region: 'Americas',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(11_005_850, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.302626526, '15_64': 0.6519524458, '65_plus': 0.04542102815 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(73.044, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(36.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(39.7, 2026, {
      note: 'At the age of 36.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(2.97, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.015, christian: 0.884, unaffiliated: 0.101 },
      2023,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/ho, People and Society: Religions',
      },
    ),
    cameFrom: table.population.cameFrom.HND,
    netMigration: by.population.netMigration.of(-0.0006, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(4_463_889, 2025),
    employed: by.work.employed.of(4_247_346, 2025),
    unemployed: by.work.unemployed.of(0.04851, 2025),
    outForAYear: by.work.outForAYear.of(0.342234, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BX:504',
      note: 'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 16% of them.',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.5816, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.064906, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BX:504',
    }),
    selfEmployed: by.work.selfEmployed.of(0.447401, 2025),
    informal: by.work.informal.of(0.82612, 2017, {
      at: 'EMP_NIFL_SEX_RT_A; sex=SEX_T; survey BX:504',
    }),
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.75563, 2017, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BX:504',
    }),
    averagePay: by.work.averagePay.of(5200.884, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BX:504 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.342, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8001, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:504',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.00556,
        d2: 0.01553,
        d3: 0.02833,
        d4: 0.04375,
        d5: 0.06078,
        d6: 0.08066,
        d7: 0.1058,
        d8: 0.1463,
        d9: 0.1957,
        d10: 0.3177,
      },
      2025,
    ),
    bornAbroad: by.work.bornAbroad.of(0.0034, 2023, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2023, survey BX:504, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.019, 2016, {
      at: 'ILR_CBCT_NOC_RT_A (BX:504), 2016',
    }),
    workplaces: by.work.workplaces.iloWorkplaceSize.of(
      { large: 0.05345, middle: 0.06655, small: 0.88 },
      2025,
      {
        at: 'EMP_TEMP_SEX_ECO_EST_NB, BX:504, making, building, mines and power, and market services, 2025',
        note: 'Everyone at work, by the size of the place where they work, so a branch of a large company can count as small. Without farms and the state. 22% did not know the size and are left out',
      },
    ),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      joined(
        by.jobs.workers.of({ doctors: 0.001165 }, 2020),
        by.jobs.workers.of({ primary_teach: 0.014662 }, 2024, {
          at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          note: 'The newest count of each, from two different years: 49,996 primary teachers in 2024 and 12,277 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        }),
      ),
      estimatedBy(method.occupationSplitOwn, method.detailPublishedNurses, method.detailSplitUs),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.HND, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 92_274,
        '2': 242_898,
        '3': 228_926,
        '4': 139_648,
        '5': 1_071_395,
        '7': 665_905,
        '8': 266_751,
        '96': 1_539_548,
      },
      2025,
    ),
    informalByIsco: by.jobs.informalByIsco.of(
      {
        '1': 0.3526,
        '2': 0.3025,
        '3': 0.4641,
        '4': 0.3051,
        '5': 0.629,
        '7': 0.6936,
        '8': 0.3637,
        '9': 0.9149,
      },
      2017,
      {
        at: 'EES_TEES_SEX_IFL_OCU_NB_A, HND, BX:504, both sexes, informal over all, ISCO-08 major groups',
      },
    ),
    stateByIsic: table.jobs.stateByIsic.HND,
    byIsic: table.jobs.byIsic.HND,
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
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 2 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Honduras, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 8.67',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Honduras, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
    temporary: estimatedBy(method.fillMedian),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.146, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.038, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.167161, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 17.17% of GDP; over IMF WoRLD revenue G1 2024 (24.90% of GDP): 69.0% of the state income; times the state income of the WEO, 24.24% of GDP (2025)',
      note: note.taxRevenue2,
    }),
    spends: by.state.spends.imfOutlook.of(0.24986334, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0246127725, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.00743907, 2025),
    debt: by.state.debt.imfOutlook.of(0.4033649, 2025),
    debtHeldAbroad: by.state.debtHeldAbroad.wbQpsd.of(0.57656, 2026, {
      at: 'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.GG.CD / (DP.DOD.DECX.CR.GG.CD + DP.DOD.DECD.CR.GG.CD), general government, 2026Q1',
    }),
    interestPaid: by.state.interestPaid.worldBank.of(0.044693, 2020, {
      note: "Interest paid by the central government, 2.4% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (0.98% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: estimatedBy(method.fillMedian),
    trusted: estimatedBy(method.gapMedianPeers),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025),
    assetsAbroad: by.state.assetsAbroad.of(0.003666, 2025, {
      note: 'End of 2025. loans and deposits 0.1, bonds 0.0, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.5766, banks: 0.1808, central_bank: 0.1669, funds: 0.07359, others: 0.002105 },
      2025,
    ),
    invests: by.state.invests.wbInvestmentByOwner.of(0.03496, 2025),
    stateOwesIn: by.state.stateOwesIn.wbPublicDebtCurrency.of(
      { other: 0.7019, own: 0.2981 },
      2026,
      { at: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.GG.CD and DP.DOD.DECF.CR.GG.CD, 2026Q1' },
    ),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00155453,
        consumption: 0.0943752,
        income: 0.0217175,
        profit: 0.0346818,
        property: 0.00625211,
        social: 0,
        trade: 0.00857939,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, 17.17% of GDP; this kind is ',
          {
            other: '0.9%',
            consumption: '56.5%',
            income: '13.0%',
            profit: '20.7%',
            property: '3.7%',
            social: '0.0%',
            trade: '5.1%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: peggedCurrency({
    name: 'Honduran lempira',
    to: dollar,
    bank: { rate: by.currency.rate.imfMfsIrMonthly.of(0.06, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Honduras, row "Crawl-like arrangement", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ crawl_like: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Honduras, row "Crawl-like arrangement", column "Exchange rate anchor, US dollar"',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.056, 2026, {
      note: 'From December to December: 6.7%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.124, 2025),
    capital: by.banks.capital.of(0.0603, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1453, 2020),
    badLoans: by.banks.badLoans.of(0.02665390695, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(3_176_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty HN',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(0.2224, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: estimatedBy(method.fillMedian),
    fuel: by.abroad.fuel.of(-0.0854, 2024, {
      note: 'Exports of fuel 0.0% of GDP, imports 8.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.008, 2024, {
      note: 'Exports of ores and metals 1.0% of GDP, imports 0.2%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.0668, 2024, {
      note: 'Exports of food 16.0% of GDP, imports 9.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0222979, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0184469, 2025),
    sentHome: by.abroad.sentHome.of(0.301185, 2025),
    sentAway: by.abroad.sentAway.of(0.00830508, 2025),
    exportsBilledIn: estimatedBy(method.billedFill),
    importsBilledIn: estimatedBy(method.billedFill),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.5707, fuel: 0.0004, metals: 0.0308 },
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
      { food: 0.1907, fuel: 0.1715, metals: 0.0035 },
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
        all: 0.5137,
        bonds: 0.02561,
        derivatives: 0,
        direct: 0.1483,
        loans: 0.07711,
        reserves: 0.2577,
        shares: 0.00496,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 0.8375, bonds: 0.07141, derivatives: 0, direct: 0.378, loans: 0.388, shares: 0 },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.01649, bonds: 0.005809, direct: 0.004167, loans: 0.006513, shares: 0 },
      2025,
      {
        at: words(
          'IMF BOP, HND, CD_T, ',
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
      { all: 0.08261, bonds: 0.004071, direct: 0.06421, loans: 0.01432, shares: 0 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.04032, EUR: 0.02003, USD: 0.9396 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 2% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of(
        {
          cacm: 1962,
          canada_honduras: 2014,
          chile_honduras: 2008,
          colombia_northern_triangle: 2010,
          dominican_republic_central_america: 2001,
          korea_central_america: 2019,
          mexico_central_america: 2013,
          panama_honduras: 2009,
          peru_honduras: 2017,
        },
        2026,
        {
          at: words(
            'Export of all agreements, sheet 1, RTA ID ',
            {
              cacm: '151,',
              canada_honduras: '911,',
              chile_honduras: '511,',
              colombia_northern_triangle: '755,',
              dominican_republic_central_america: '764,',
              korea_central_america: '901,',
              mexico_central_america: '863,',
              panama_honduras: '416,',
              peru_honduras: '749,',
            },
            ' columns Current signatories, Type and Entry into Force',
          ),
          note: {
            cacm: 'Central American Common Market (CACM): a customs union.',
            canada_honduras: 'Canada - Honduras: free trade in goods.',
            chile_honduras: 'Chile - Honduras (Chile - Central America): free trade in goods.',
            colombia_northern_triangle:
              'Colombia - Northern Triangle (El Salvador, Guatemala, Honduras): free trade in goods.',
            dominican_republic_central_america:
              'Dominican Republic - Central America: free trade in goods.',
            korea_central_america: 'Korea, Republic of - Central America: free trade in goods.',
            mexico_central_america: 'Mexico - Central America: free trade in goods.',
            panama_honduras: 'Panama - Honduras (Panama - Central America): free trade in goods.',
            peru_honduras: 'Peru - Honduras: free trade in goods.',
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
    sellsTo: table.links.sellsTo.HND,
    holdsStateBondsOf: joined(
      by.links.holdsStateBondsOf.imfHoldings.of({ other: 33_700_000 }, 2025),
      by.links.holdsStateBondsOf.imfHoldingsMeasured.of({ CRI: 40_290_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), HND on CRI, debt securities, issuer general government (S13), end of 2025',
        note: 'Bonds of the state of CRI held by residents of HND, end of 2025, as HND reports them.',
      }),
    ),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 72_660_000 }, 2025, {
        at: 'Sum of 222 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of HND, 222 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        { CRI: 42_290_000, PAN: 65_330_000, SLV: 211_000_000, USA: 314_700_000 },
        2025,
        {
          note: words('Bonds of the state, banks and companies of ', {
            CRI: 'CRI held by residents of HND as portfolio (stakes under 10%), end of 2025.',
            PAN: 'PAN held by residents of HND as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of PAN only pass the money on to other countries.',
            SLV: 'SLV held by residents of HND as portfolio (stakes under 10%), end of 2025.',
            USA: 'USA held by residents of HND as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 7_903_000 }, 2025),
      by.links.holdsSharesOf.imfHoldingsMeasured.of({ USA: 92_550_000 }, 2025, {
        at: 'IMF PIP (formerly CPIS), HND on USA, equity and investment fund shares, all issuers, end of 2025',
      }),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 12_530_000 }, 2025, {
        note: 'All pairs come to 3 billion dollars, and the total of direct investment abroad in the record by kind to 5.9 billion dollars (2025), a difference of -2.9 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          CRI: 227_100_000,
          GTM: 524_900_000,
          NIC: 98_380_000,
          PAN: 1_656_000_000,
          SLV: 515_200_000,
          USA: -67000000,
        },
        2025,
        {
          at: 'IMF DIP, HND, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: {
            PAN: 'Many companies there only pass the money on to other countries.',
            USA: 'Below zero: the companies there lent more to their owners than the stake is worth.',
            rest: '',
          },
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(39_601_409_100, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(86_628_050_080, 2025),
    growth: by.economy.growth.of(0.03751431028, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.038, 2031, {
      note: 'Middle of the last three years of the forecast: 3.8, 3.8, 3.8%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.04, 2031, {
      note: 'Middle of the last three years of the forecast: 4.0, 4.0, 4.0%',
    }),
    inflation: by.economy.inflation.of(0.04596579823, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0449781, 2031, {
      note: 'Yearly projections: 2026 5.6%, 2027 5.3%, 2028 4.1%, 2029 4.0%, 2030 4.0%, 2031 4.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.056 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.053 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.041 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.04 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.04 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.04 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.8213787718, 2025),
    investment: by.economy.investment.worldBank.of(0.2333361063, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1522128897, 2025),
    exports: by.economy.exports.worldBank.of(0.3499174177, 2025),
    imports: by.economy.imports.worldBank.of(0.5651559577, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.57363, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.389, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0484, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0122, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
    miningIsTheStates: estimatedBy(method.miningStateShareFill),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.11219, construction: 0.067642 }, 2024),
      estimatedBy(method.sectorUn),
    ),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: withRest(
      table.industries.workForThemselves.HND,
      estimatedBy(method.kindPayGroup),
    ),
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: estimatedBy(method.fillMedian),
    groups: estimatedBy(method.groupBySector, method.groupBySectorCluster),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: by.companies.debt.of(0.366, 2024),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1858, 2025),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.1461, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0623 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.4264 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0021, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    pricePerProfit: estimatedBy(method.fillMedian),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.101, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.26607, 2025),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.2396, employees: 0.6133, employers: 0.0746, helping: 0.07248 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BX:504, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    income: by.households.income.of(
      {
        d1: 0.0118,
        d2: 0.025,
        d3: 0.0383,
        d4: 0.0513,
        d5: 0.0652,
        d6: 0.0801,
        d7: 0.1003,
        d8: 0.1283,
        d9: 0.1772,
        d10: 0.3225,
      },
      2024,
      {
        at: words('PIP pip endpoint, survey EPHPM 2024, welfare_type=income; ', {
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
    inequality: by.households.inequality.of(0.4568, 2024, {
      at: 'PIP pip endpoint, survey EPHPM 2024, welfare_type=income; gini',
      note: note.gini3,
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
    povertyLine: by.households.povertyLine.of(1173, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 5.559 international dollars of 2021 a day',
      note: '5.56 a day in international dollars of 2021. The newest survey is of 2024, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.32, 2025, {
      note: note.belowPovertyLine9,
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02218,
        couple_children: 0.4594,
        couple: 0.05223,
        parent_alone: 0.0798,
        wider: 0.3864,
      },
      2024,
      {
        at: words(
          'GED_TWAP_HHT_NB, BX:504, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2024',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.7774,
          couple_children: 0.9301,
          couple: 0.9123,
          parent_alone: 0.947,
          wider: 0.8331,
        },
        women: {
          alone: 0.5834,
          couple_children: 0.3904,
          couple: 0.5133,
          parent_alone: 0.6707,
          wider: 0.5307,
        },
      },
      2024,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BX:504, ',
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
          ' 2024',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.5862, 2024),
    electricity: by.households.electricity.of(0.955, 2024),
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
    murders: by.crime.murders.of(31.442, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

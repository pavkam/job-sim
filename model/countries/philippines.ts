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
import { worldSupply } from '../work/supply';

export const philippines = countryModel({
  name: 'Philippines',
  code: 'PHL',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(116_786_962, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2713886107, '15_64': 0.6713713271, '65_plus': 0.05724006222 },
      2025,
    ),
    births: by.population.births.of(0.015894, 2024),
    boysPerGirl: by.population.boysPerGirl.of(1.077, 2024),
    girlsLostInFirstYear: by.population.girlsLostInFirstYear.of(0.0192, 2024),
    boysLostInFirstYear: by.population.boysLostInFirstYear.of(0.024, 2024),
    yearsOfLife: by.population.yearsOfLife.of(69.946, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(37.5, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36.3, 2026, {
      note: 'At the age of 37.5, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(3.49, 2021),
    beliefs: by.population.beliefs.of({ other: 0.108, christian: 0.827, muslim: 0.064 }, 2020, {
      at: 'The World Factbook, edition of January 2026, east-n-southeast-asia/rp, People and Society: Religions',
      note: 'The Factbook lists: Roman Catholic 78.8%, Muslim 6.4%, Iglesia ni Cristo 2.6%, other Christian 3.9%, other 8.2%, none/unspecified <0.1 (2020 est.). We add up the groups it names into seven.',
    }),
    cameFrom: by.population.cameFrom.of(
      {
        AUS: 0.0171,
        CHN: 0.3173,
        DEU: 0.0178,
        GBR: 0.0176,
        IND: 0.227,
        JPN: 0.0515,
        KOR: 0.0518,
        USA: 0.0742,
        VNM: 0.0159,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00163, 2024),
  },

  // Work and pay

  work: {
    force: by.work.force.of(51_315_116, 2025),
    employed: by.work.employed.of(50_199_145, 2025),
    unemployed: by.work.unemployed.of(0.021747, 2025),
    outForAYear: by.work.outForAYear.of(0.002404, 2025, {
      at: 'UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / the sum of all durations given; survey BA:629',
    }),
    findWorkInAMonth: estimatedBy(method.jobFindingFromLongTerm),
    takePart: by.work.takePart.of(0.60305, 2025),
    forTheState: by.work.forTheState.workSurveys.of(0.094131, 2025, {
      at: 'EMP_TEMP_SEX_AGE_INS_NB_A; sex=SEX_T; survey BA:629',
    }),
    selfEmployed: by.work.selfEmployed.of(0.360759, 2025),
    informal: estimatedBy(method.fillClusterMedian),
    averagePay: by.work.averagePay.of(4160.712, 2025, {
      at: 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey BA:629 (monthly average of employees times 12)',
    }),
    readyForAi: by.work.readyForAi.of(0.498, 2023),
    groups: estimatedBy(method.groupSplitOwn),
    payOfGroups: estimatedBy(method.payByGroup),
    payMedian: by.work.payMedian.of(0.8238, 2025, {
      at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:629',
    }),
    bestPaidTenthFrom: estimatedBy(method.payTopTenth),
    paySpreadWithin: estimatedBy(method.paySpreadWithin),
    payOfTenths: by.work.payOfTenths.of(
      {
        d1: 0.01349,
        d2: 0.02593,
        d3: 0.03724,
        d4: 0.05082,
        d5: 0.06777,
        d6: 0.08819,
        d7: 0.1104,
        d8: 0.1361,
        d9: 0.1746,
        d10: 0.2954,
      },
      2025,
    ),
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    lowestPay: estimatedBy(method.minimumToMiddle),
    fullTimeHours: estimatedBy(method.fullTimeHoursByBands),
    agreementsCover: by.work.agreementsCover.ilostatAgreements.of(0.014, 2018, {
      at: 'ILR_CBCT_NOC_RT_A (DA:528), 2018',
    }),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    workers: withRest(
      by.jobs.workers.of({ primary_teach: 0.011898 }, 2024, {
        at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        note: 'The newest count of each, from two different years: 527,504 primary teachers in 2024 and 69,782 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      }),
      estimatedBy(
        method.occupationSplitOwn,
        method.detailPublishedLowered,
        method.detailPublishedNurses,
        method.detailSplitUs,
      ),
    ),
    pay: estimatedBy(method.payByOccupationUsSpread, method.healthPayRelation),
    hours: withRest(table.jobs.hours.PHL, estimatedBy(method.hoursOfGroup)),
    byIsco: by.jobs.byIsco.of(
      {
        '1': 1_791_373,
        '2': 2_960_658,
        '3': 2_191_243,
        '4': 3_911_983,
        '5': 12_306_034,
        '7': 3_679_409,
        '8': 4_395_555,
        '96': 18_962_890,
      },
      2025,
    ),
    stateByIsic: table.jobs.stateByIsic.PHL,
    byIsic: table.jobs.byIsic.PHL,
    payShare: estimatedBy(method.payShareByGroup),
    gdpShare: estimatedBy(method.gdpShareByGroup),
    spendingShare: estimatedBy(method.consumptionShareByGroup),
    investmentShare: estimatedBy(method.investmentShareByGroup),
    incomeFrom: estimatedBy(method.incomeSourceByGroup),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: measured(
      share(0.5),
      from.benefitLawPhl.at(
        '"equivalent to fifty percent (50%) of the average monthly salary credit for a maximum of two (2) months"; "2025 15% 10% 5% 5,000.00 35,000.00"',
        2025,
        'From 36 months of contributions on, once in three years. The same at five years',
      ),
      method.benefitLaws,
    ),
    benefitMonths: measured(
      months(2),
      from.benefitLawPhl.at(
        '"equivalent to fifty percent (50%) of the average monthly salary credit for a maximum of two (2) months"; "2025 15% 10% 5% 5,000.00 35,000.00"',
        2025,
        'From 36 months of contributions on, once in three years. The same at five years',
      ),
      method.benefitLaws,
    ),
    benefitReaches: by.jobLoss.benefitReaches.of(0.056, 2021, {
      note: "2021 is a pandemic year, when many countries paid people they normally do not: probably higher than in a normal year. Unemployment benefits began with the Social Security Act of 2018 (Republic Act 11199, Section 14-B, approved 7 February 2019); ILO's 0 for 2019 is from before it paid out, so the newer year is used",
    }),
    assistance: estimatedBy(method.assistancePoorestPeers),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    benefitSteps: measured(
      share({ m1: 0.5, m3: 0 }),
      from.benefitLawPhl.at(
        '"equivalent to fifty percent (50%) of the average monthly salary credit for a maximum of two (2) months"; "2025 15% 10% 5% 5,000.00 35,000.00"',
        2025,
        'From 36 months of contributions on, once in three years. The same at five years',
      ),
      method.benefitLaws,
    ),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Philippines, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
    temporary: by.jobLoss.temporary.ilostatContracts.of(0.2441, 2025, {
      at: 'EES_TEES_SEX_IND_JBC_NB_A, survey BA:629, 2025: 7243.634 with an end date, 22426.14 without, thousand',
    }),
    temporaryByGroup: estimatedBy(method.temporaryByBranch),
    temporaryLasts: estimatedBy(method.fillMedian),
    shortTimeMonths: estimatedBy(method.lawNotRead),
  },

  leavingWork: {
    pensionAge: estimatedBy(method.pensionAgeFill),
    pension: estimatedBy(method.fillMedian),
    pensionReaches: by.leavingWork.pensionReaches.of(0.656, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.022, 2021),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.171674, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 18.10% of GDP; over IMF WoRLD revenue G1 2024 (21.21% of GDP): 85.4% of the state income; times the state income of the WEO, 20.11% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.24569768, 2025),
    onWelfare: estimatedBy(method.fillMedian),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0216258121, 2023),
    onPolice: estimatedBy(method.fillMedian),
    onPrisons: estimatedBy(method.fillMedian),
    balance: by.state.balance.imfOutlook.of(-0.04455948, 2025),
    debt: by.state.debt.imfOutlook.of(0.59129674, 2025),
    interestPaid: by.state.interestPaid.worldBank.of(0.052175, 2025, {
      note: "Interest paid by the central government, 3.1% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (4.68% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(6.9, 2026),
    trusted: estimatedBy(method.gapMedianPeers),
    assetsAbroad: by.state.assetsAbroad.of(0, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.3069, banks: 0.3878, central_bank: 0.0645, funds: 0.1816, others: 0.05925 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, PHL, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          others: 'What is left of the debt.',
          rest: '',
        },
      },
    ),
    invests: estimatedBy(method.fillMedian),
  },

  taxation: normalTaxation.adjusted({
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.0114658,
        consumption: 0.067429,
        income: 0.0300207,
        profit: 0.0273883,
        property: 0.00475687,
        social: 0.0260256,
        trade: 0.00458799,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 18.10% of GDP; this kind is ',
          {
            other: '6.7%',
            consumption: '39.3%',
            income: '17.5%',
            profit: '16.0%',
            property: '2.8%',
            social: '15.2%',
            trade: '2.7%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  }),

  // Money and banks

  currency: floatingCurrency({
    name: 'Philippine peso',
    bank: {
      rate: by.currency.rate.policyRates.of(0.055, 2026, {
        at: 'BIS WS_CBPOL, monthly, end of period, 2026-11, PH Philippines',
      }),
    },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Philippines, row "Floating", column "Inflation-targeting framework"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ floating: 1 }, 2026),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.05648, 2026, {
      note: 'From December to December: 6.7%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.0922, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.1633, 2020),
    badLoans: by.banks.badLoans.of(0.03018615859, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    officesEmpty: estimatedBy(method.officeVacancyNatural),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(38_730_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty PH',
    }),
    loansInForeignMoney: estimatedBy(method.loansForeignMoneyFilled),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbQeds.of(0.04154, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: by.abroad.inWhatHouseholdsBuy.oecdTiva2026.of(0.3199, 2022),
    fuel: by.abroad.fuel.of(-0.0353, 2025, {
      note: 'Exports of fuel 0.2% of GDP, imports 3.7%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(0.0062, 2025, {
      note: 'Exports of ores and metals 1.3% of GDP, imports 0.7%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0244, 2025, {
      note: 'Exports of food 1.9% of GDP, imports 4.3%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0179007, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0308953, 2025),
    sentHome: by.abroad.sentHome.of(0.085323, 2025),
    sentAway: by.abroad.sentAway.of(0.000602385, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.02223, EUR: 0.01062, USD: 0.9672 },
      2023,
      { note: note.exportsBilledIn7 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.06855, EUR: 0.02371, own: 0.01567, USD: 0.8921 },
      2023,
      { note: note.importsBilledIn5 },
    ),
    soldAtWorldPrice: by.abroad.soldAtWorldPrice.of(
      { food: 0.0701, fuel: 0.0079, metals: 0.0541 },
      2025,
    ),
    boughtAtWorldPrice: by.abroad.boughtAtWorldPrice.of(
      { food: 0.1243, fuel: 0.124, metals: 0.031 },
      2025,
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 0.5437,
        bonds: 0.07559,
        derivatives: 0.0009392,
        direct: 0.1593,
        loans: 0.06226,
        reserves: 0.2275,
        shares: 0.01807,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 0.6494,
        bonds: 0.1026,
        derivatives: 0.0005709,
        direct: 0.2795,
        loans: 0.1944,
        shares: 0.07229,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.01621,
        bonds: 0.00104,
        direct: 0.005956,
        loans: 0.002573,
        reserves: 0.006631,
        shares: 0.00001254,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.02737, bonds: 0.004392, direct: 0.01481, loans: 0.005335, shares: 0.002832 },
      2025,
    ),
    rateOfOtherBanks: estimatedBy(method.policyRateAbroad),
    sellsMachines: estimatedBy(method.machineExportSplit),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1141, EUR: 0.06991, USD: 0.816 },
      2025,
      {
        note: words(
          'Long-term debt abroad of the state and public companies, and what the state ',
          {
            other:
              'guarantees. 11% is in yen. Debt in its own money, if any, is in here: the source has no line for it.',
            rest: 'guarantees.',
          },
        ),
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of(
      {
        afta: 2010,
        asean_australia_new_zealand: 2010,
        asean_china: 2010,
        asean_hong_kong: 2020,
        asean_india: 2011,
        asean_japan: 2010,
        asean_korea: 2010,
        efta_philippines: 2018,
        gstp: 1989,
        japan_philippines: 2008,
        ptn: 1973,
      },
      2026,
      {
        at: words(
          'Export of all agreements, sheet 1, RTA ID ',
          {
            afta: '1170,',
            asean_australia_new_zealand: '437,',
            asean_china: '42,',
            asean_hong_kong: '994,',
            asean_india: '438,',
            asean_japan: '176,',
            asean_korea: '169,',
            efta_philippines: '954,',
            gstp: '146,',
            japan_philippines: '622,',
            ptn: '147,',
          },
          ' columns Current signatories, Type and Entry into Force',
        ),
        note: {
          afta: 'ASEAN Free Trade Area (AFTA): free trade in goods.',
          asean_australia_new_zealand: 'ASEAN - Australia - New Zealand: free trade in goods.',
          asean_china: 'ASEAN - China: free trade in goods.',
          asean_hong_kong: 'ASEAN - Hong Kong, China: free trade in goods.',
          asean_india: 'ASEAN - India: free trade in goods.',
          asean_japan: 'ASEAN - Japan: free trade in goods.',
          asean_korea: 'ASEAN - Korea, Republic of: free trade in goods.',
          efta_philippines: 'EFTA - Philippines: free trade in goods.',
          gstp: 'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.',
          japan_philippines: 'Japan - Philippines: free trade in goods.',
          ptn: 'Protocol on Trade Negotiations (PTN): lower customs on some goods.',
        },
      },
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.PHL,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 62_050_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Philippines, 2025-12: 62048 million dollars',
    }),
    holdsBondsOf: joined(
      by.links.holdsBondsOf.imfHoldings.of({ other: 2_314_000_000 }, 2025, {
        at: 'Sum of 24 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of PHL, 24 of them, added up.',
      }),
      by.links.holdsBondsOf.imfHoldingsMeasured.of(
        {
          CYM: 998_700_000,
          IDN: 2_791_000_000,
          JPN: 707_400_000,
          KOR: 593_500_000,
          NLD: 511_300_000,
          SGP: 1_003_000_000,
          USA: 15_400_000_000,
        },
        2025,
        {
          note: words('Bonds of the state, banks and companies of ', {
            CYM: 'CYM held by residents of PHL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CYM only pass the money on to other countries.',
            IDN: 'IDN held by residents of PHL as portfolio (stakes under 10%), end of 2025.',
            JPN: 'JPN held by residents of PHL as portfolio (stakes under 10%), end of 2025.',
            KOR: 'KOR held by residents of PHL as portfolio (stakes under 10%), end of 2025.',
            NLD: 'NLD held by residents of PHL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of NLD only pass the money on to other countries.',
            SGP: 'SGP held by residents of PHL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of SGP only pass the money on to other countries.',
            USA: 'USA held by residents of PHL as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    holdsSharesOf: joined(
      by.links.holdsSharesOf.imfHoldings.of({ other: 677_600_000 }, 2025, {
        at: 'Sum of 27 smaller pairs of the same source',
        note: 'All partners each below 0.1% of the GDP of PHL, 27 of them, added up.',
      }),
      by.links.holdsSharesOf.imfHoldingsMeasured.of(
        { HKG: 517_200_000, IRL: 1_753_000_000, LUX: 3_048_000_000, USA: 963_700_000 },
        2025,
        {
          note: words('Shares of companies and funds of ', {
            HKG: 'HKG held by residents of PHL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of HKG only pass the money on to other countries.',
            IRL: 'IRL held by residents of PHL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of IRL only pass the money on to other countries.',
            LUX: 'LUX held by residents of PHL as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
            USA: 'USA held by residents of PHL as portfolio (stakes under 10%), end of 2025.',
          }),
        },
      ),
    ),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 1_800_000_000 }, 2025, {
        note: 'All pairs come to 7.9 billion dollars, and the total of direct investment abroad in the record by kind to 77.6 billion dollars (2025), a difference of -69.7 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          CHN: 488_400_000,
          CYM: 1_374_000_000,
          HKG: 1_618_000_000,
          SGP: 1_311_000_000,
          USA: 538_800_000,
          VGB: 757_100_000,
        },
        2025,
        {
          at: 'IMF DIP, PHL, reported, OTWD_D_NETAL_FALL_ALL, counterpart {cell}, 2025',
          note: words('', {
            'CHN USA': '',
            rest: 'Many companies there only pass the money on to other countries.',
          }),
        },
      ),
    ),
    banksLendTo: joined(
      by.links.banksLendTo.bisLbs.of({ other: 2_412_000_000 }, 2025, {
        at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting PH, all countries (5J) less the pairs shown',
        note: 'All pairs come to 21.4 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 30.3 billion dollars in the record by kind (2025).',
      }),
      by.links.banksLendTo.bisLbsMeasured.of(
        {
          CYM: 835_800_000,
          DEU: 654_500_000,
          GBR: 684_600_000,
          HKG: 1_887_000_000,
          JPN: 2_209_000_000,
          NLD: 600_300_000,
          SGP: 4_198_000_000,
          THA: 706_600_000,
          USA: 6_523_000_000,
          VGB: 641_100_000,
        },
        2025,
        {
          at: words(
            'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all currencies, reporting PH, counterparty ',
            {
              CYM: 'KY,',
              DEU: 'DE,',
              GBR: 'GB,',
              HKG: 'HK,',
              JPN: 'JP,',
              NLD: 'NL,',
              SGP: 'SG,',
              THA: 'TH,',
              USA: 'US,',
              VGB: 'VG,',
            },
            ' all sectors, cross-border',
          ),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(487_086_127_300, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_468_828_066_000, 2025),
    growth: by.economy.growth.of(0.04402403868, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.05837, 2031, {
      note: 'Middle of the last three years of the forecast: 5.8, 5.8, 5.8%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02512, 2031, {
      note: note.trendGrowthPrices2,
    }),
    inflation: by.economy.inflation.of(0.01658736453, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0366457, 2031, {
      note: 'Yearly projections: 2026 5.6%, 2027 4.1%, 2028 3.2%, 2029 3.0%, 2030 3.0%, 2031 3.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.056484 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.041468 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.032195 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.03 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.03 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.03 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7640918838, 2025),
    investment: by.economy.investment.worldBank.of(0.2273647904, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1514279487, 2025),
    exports: by.economy.exports.worldBank.of(0.2655033651, 2025),
    imports: by.economy.imports.worldBank.of(0.4024327083, 2025),
    goesToWorkers: by.economy.goesToWorkers.of(0.45646, 2025, { note: note.labourShare }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.944, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0464, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    homes: estimatedBy(method.banksFill),
    wearOfHomes: estimatedBy(method.banksFill),
    resourceRents: by.economy.resourceRents.of(0.0197, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: by.economy.miningIsFuel.of(0.268, 2024),
    miningIsTheStates: estimatedBy(method.miningStateShare),
  },

  industries: {
    valueAdded: withRest(table.industries.valueAdded.PHL, estimatedBy(method.tivaSplit)),
    paysEmployees: estimatedBy(method.fillMedian),
    workForThemselves: table.industries.workForThemselves.PHL,
    workers: estimatedBy(method.sectorSplitOwn),
    soldToHouseholds: estimatedBy(method.fillMedian),
    soldAbroad: table.industries.soldAbroad.PHL,
    groups: estimatedBy(method.groupBySector),
    buildsFor: estimatedBy(method.constructionShareFill),
    capital: estimatedBy(method.capitalFill),
    /** Nobody publishes what its industries buy from each other, so it has the table of the world. */
    buysFrom: worldSupply,
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.071, 2019),
    cash: estimatedBy(method.banksFill),
    profitsOwnedAbroad: by.companies.profitsOwnedAbroad.of(0.0216, 2023, {
      at: 'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, 2023, 0.0117 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5435 of GDP)',
    }),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0005, 2023),
    machinesFromAbroad: estimatedBy(method.machineImportFill),
    marketValue: by.companies.marketValue.of(0.476435, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(8.53, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 219 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0669, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.gapMedianPeers),
    theftInsured: estimatedBy(method.gapMedianPeers),
    capital: estimatedBy(method.capitalFill),
    borrowed: estimatedBy(method.fillMedian),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
    lossesEnd: measured(
      share({ yes: 1 }),
      from.companyLossesPhl.at(
        '"shall be carried over as a deduction from gross income for the next three (3) consecutive taxable years"',
        2021,
        'The reform of 2021 writes section 34 anew and leaves the part on losses as it was',
      ),
    ),
    lossesCount: estimatedBy(method.lossLawSilent),
    lossesLast: measured(
      years(3),
      from.companyLossesPhl.at(
        '"shall be carried over as a deduction from gross income for the next three (3) consecutive taxable years"',
        2021,
        'The reform of 2021 writes section 34 anew and leaves the part on losses as it was',
      ),
    ),
    employersCloseBySize: estimatedBy(method.largeClosingElsewhere),
    staffInClosingBySize: estimatedBy(method.largeClosingElsewhere),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
    workers: by.farms.workers.of(
      { alone: 0.4876, employees: 0.3048, employers: 0.05014, helping: 0.1575 },
      2025,
      { at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:629, ECO_AGGREGATE_AGR, 2025' },
    ),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0321,
        d2: 0.0448,
        d3: 0.0541,
        d4: 0.063,
        d5: 0.0727,
        d6: 0.084,
        d7: 0.0981,
        d8: 0.1176,
        d9: 0.151,
        d10: 0.2826,
      },
      2023,
      {
        at: words('PIP pip endpoint, survey FIES 2023, welfare_type=consumption; ', {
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
    inequality: by.households.inequality.of(0.352, 2023, {
      at: 'PIP pip endpoint, survey FIES 2023, welfare_type=consumption; gini',
    }),
    wealth: estimatedBy(method.fillMedian),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0321,
        d2: 0.0448,
        d3: 0.0541,
        d4: 0.063,
        d5: 0.0727,
        d6: 0.084,
        d7: 0.0981,
        d8: 0.1176,
        d9: 0.151,
        d10: 0.2826,
      },
      2023,
      {
        at: words(
          'PIP pip endpoint, survey FIES 2023, welfare_type=consumption; ',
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
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    eatOutCheaply: estimatedBy(method.eatingOutCheapFill),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    tenantsMove: estimatedBy(method.tenantsMovedFilled),
    runningRents: estimatedBy(method.rentRuleFilled),
    povertyLine: by.households.povertyLine.of(669.1, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 4.318 international dollars of 2021 a day',
      note: '4.32 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2698, 2025),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.04582,
        couple_children: 0.1799,
        couple: 0.07238,
        parent_alone: 0.01734,
        wider: 0.6846,
      },
      2025,
      {
        at: words(
          'GED_TWAP_HHT_NB, BA:629, ',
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
          alone: 0.9411,
          couple_children: 0.9137,
          couple: 0.9197,
          parent_alone: 0.9509,
          wider: 0.9007,
        },
        women: {
          alone: 0.8949,
          couple_children: 0.5759,
          couple: 0.6702,
          parent_alone: 0.8129,
          wider: 0.6031,
        },
      },
      2025,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BA:629, ',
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
    online: by.households.online.of(0.6726, 2024),
    electricity: by.households.electricity.of(0.948, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.109 }, 2020),
    taxOfGdp: estimatedBy(method.homeTaxGdp),
  },

  baskets: {
    spending: estimatedBy(method.spendingShareFill),
    byIndustry: estimatedBy(method.spendingRatioFill),
    incomeFrom: estimatedBy(method.fillMedian),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(4.348, 2023),
    thefts: estimatedBy(method.gapMedianPeers),
  },
});

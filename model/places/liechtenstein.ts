import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { foreignMoney } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { swissFranc } from '../money/swissFranc';

export const liechtenstein = placeOnMap({
  name: 'Liechtenstein',
  code: 'LIE',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(41_057, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1422697368, '15_64': 0.6439767743, '65_plus': 0.2137534888 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(84.2, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(52.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(33.1, 2026, {
      note: 'At the age of 52.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      { other: 0.041, christian: 0.832, muslim: 0.059, unaffiliated: 0.07 },
      2015,
      {
        at: 'The World Factbook, edition of January 2026, europe/ls, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic (official) 73.4%, Protestant Reformed 6.3%, Muslim 5.9%, Christian Orthodox 1.3%, Lutheran 1.2%, other Protestant 0.7%, other Christian 0.3%, other 0.8%, none 7%, unspecified 3.3% (2015 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.LIE,
    netMigration: by.population.netMigration.of(0.00502, 2024),
  },

  // Work and pay

  work: {
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: by.work.withoutCitizenship.of(0.3783, 2020, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2020, survey AA:1354, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CCT_CIT_NONCIT / CCT_CIT_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsByGroup),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    trainingByLaw: joined(
      by.jobs.trainingByLaw.euRegulatedProfessions.of(
        { teachers: 1, lawyers: 3, primary_teach: 1 },
        2026,
      ),
      by.jobs.trainingByLaw.euDirective200536.of({ doctors: 5, nurses: 3 }, 2026),
    ),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefitReaches: by.jobLoss.benefitReaches.of(1, 2019, {
      note: 'ILO also has 2021 (100.0%), a pandemic year, not used',
    }),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Liechtenstein, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019),
    shortTimeMonths: by.jobLoss.shortTimeMonths.of(18, 2026, {
      at: '"Partial unemployment benefit may be paid for a maximum of 18 payroll periods (calendar months) within a 2-year period."',
    }),
    shortTimePay: by.jobLoss.shortTimePay.of(0.8, 2026, {
      at: '"It generally consists of 80% of the accreditable loss of earnings."',
    }),
    shortTimeCompanyPays: by.jobLoss.shortTimeCompanyPays.of(0.2, 2026, {
      at: '"The insurance covers 60% and the employer 20% of the accreditable loss of earnings."',
    }),
    shortTimeContributions: estimatedBy(method.shortTime),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
  },

  // The state

  state: {
    income: by.state.income.oecdTaxes.of(0.278548, 2025, {
      at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2023, 21.33% of GDP; over IMF WoRLD revenue G1 2023 (21.50% of GDP): 99.2% of the state income; times the state income of the WEO, 28.07% of GDP (2025)',
      note: note.taxRevenue4,
    }),
    spends: by.state.spends.imfOutlookModelled.of(0.25278815, 2025),
    onHealth: by.state.onHealth.of(0.0394563389, 2023),
    balance: by.state.balance.imfOutlookModelled.of(0.02796006, 2025),
    debt: by.state.debt.imfOutlookModelled.of(0.00522147, 2025),
  },

  taxation: {
    brings: by.taxation.brings.oecdTaxes.of(
      {
        other: 0.00667982,
        consumption: 0.0590033,
        income: 0.0616225,
        profit: 0.0561611,
        property: 0.00730466,
        social: 0.0822419,
        trade: 0.00553501,
      },
      2025,
      {
        at: words(
          'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2023, 21.33% of GDP; this kind is ',
          {
            other: '2.4%',
            consumption: '21.2%',
            income: '22.1%',
            profit: '20.2%',
            property: '2.6%',
            social: '29.5%',
            trade: '2.0%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  },

  // Money and banks

  currency: foreignMoney(
    swissFranc,
    from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Liechtenstein, row "No separate legal tender", column "Exchange rate anchor, other"',
      2026,
      note.monetaryRegime,
    ),
    from.imfErAnchor.at(
      'IMF ER, XDC_USD, PA_RT, monthly, LIE over CHE, 2024-M01 to 2026-M11',
      2026,
      'In 35 months one unit of the anchor cost 1 of its own money, never more than 0.00% away from that.',
    ),
  ),

  money: {
    arrangement: by.money.arrangement.of({ foreign: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Liechtenstein, row "No separate legal tender", column "Exchange rate anchor, other"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.00662, 2026, {
      note: 'From December to December: 1.2%',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.0733, 2024),
    badLoans: by.banks.badLoans.of(0.004272902875, 2024),
    officeLoans: estimatedBy(method.officeLoansEba),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(18_440_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty LI',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    agreements: joined(
      by.abroad.agreements.ecTradeAgreements.of({ european_economic_area: 1995 }, 2026, {
        note: 'European Economic Area: free trade in goods.',
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_switzerland_liechtenstein: 2021 }, 2026, {
        note: 'United Kingdom - Switzerland - Liechtenstein: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
      }),
    ),
  },

  links: {
    ownsCompaniesIn: table.links.ownsCompaniesIn.LIE,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(8_905_764_270, 2024),
    growth: by.economy.growth.of(-0.0115748292, 2009),
    usualGrowth: by.economy.usualGrowth.of(0.015, 2031, {
      note: 'Middle of the last three years of the forecast: 1.5, 1.5, 1.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.00724, 2031, {
      note: 'Middle of the last three years of the forecast: 0.7, 0.7, 0.7%',
    }),
    inflationExpected: by.economy.inflationExpected.of(0.00733512, 2031, {
      note: 'Yearly projections: 2026 0.7%, 2027 0.8%, 2028 0.8%, 2029 0.7%, 2030 0.7%, 2031 0.7%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.0066184 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.0084378 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.0075859 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.0074321 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.0069376 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.007 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.510934, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 98.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.250546, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 98.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.116961, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 98.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.721589, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 98.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.619362, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 98.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0, 2020),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.0015939,
          mining: 0.0015804,
          utilities: 0.0076185,
          construction: 0.0402,
          info_comms: 0.041024,
          real_estate: 0.071593,
          admin_support: 0.019924,
          public_admin: 0.05749,
          education: 0.0054572,
        },
        2023,
      ),
      estimatedBy(method.sectorAccounts),
    ),
  },

  companies: {
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0423, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    lostToCrime: estimatedBy(method.businessCrimeScaled),
    theftInsured: estimatedBy(method.insuredTheftScaled),
    profitTax: by.companies.profitTax.of(0.125, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(-0.03381, 2025),
  },

  // Households and homes

  households: {
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    mortgagesUnpaid: by.households.mortgagesUnpaid.of(0.006, 2026),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    online: by.households.online.of(0.9826, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.5166 }, 2020),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(5.122, 2021),
    thefts: by.crime.thefts.of(1017.1, 2024),
    police: by.crime.police.of(342.4, 2024),
  },
});

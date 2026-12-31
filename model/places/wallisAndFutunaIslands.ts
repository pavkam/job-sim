import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';

export const wallisAndFutunaIslands = placeOnMap({
  name: 'Wallis and Futuna Islands',
  code: 'WLF',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(49.2, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(32, 2026, {
      note: 'At the age of 49.2, if people of each age go on dying as often as now',
    }),
    beliefs: by.population.beliefs.of({ other: 0.01, christian: 0.99 }, 2026, {
      at: 'The World Factbook, edition of January 2026, australia-oceania/wf, People and Society: Religions',
      note: 'The Factbook lists: Roman Catholic 99%, other 1%. We add up the groups it names into seven. The Factbook gives no year for these shares; 2026 is the year of its last edition.',
    }),
    cameFrom: by.population.cameFrom.of(
      { FRA: 0.436, MYT: 0.0133, NCL: 0.5, PYF: 0.0049, VUT: 0.033 },
      2024,
    ),
  },

  // Work and pay

  work: {
    informalOutsideFarms: by.work.informalOutsideFarms.of(0.35921, 2019, {
      at: 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey BB:16123',
    }),
    bornAbroad: by.work.bornAbroad.of(0.1286, 2019, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2019, survey BB:16123, OCU_ISCO08_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    informalByIsco: by.jobs.informalByIsco.of({ '5': 0.1959, '7': 0.2704, '9': 0.2496 }, 2019, {
      at: 'EES_TEES_SEX_IFL_OCU_NB_A, WLF, BB:16123, both sexes, informal over all, ISCO-08 major groups',
    }),
    stateByIsic: table.jobs.stateByIsic.WLF,
  },

  // Who loses a job, and who leaves work

  leavingWork: {
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // Trade, and what is owned abroad

  abroad: {
    agreements: by.abroad.agreements.wtoRta.of({ eu_oct: 1971 }, 2026, {
      at: 'Export of all agreements, sheet 1, RTA ID 148, columns Current signatories, Type and Entry into Force',
      note: note.inTradeAgreement83,
    }),
  },

  links: {
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 0 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart WLF, sum of 63 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ BGR: 58_750, EST: 1_255_000 }, 2025),
    ),
  },

  // What the country makes

  companies: {
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  farms: {
    workers: by.farms.workers.of({ alone: 0.9103, employees: 0.08966 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, AA:12841, ECO_AGGREGATE_AGR, 2023',
      note: 'Employers are not told apart and stand among those on their own. 1% had no clear status and are spread like the rest',
    }),
  },

  // Households and homes

  households: {
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.02384,
        couple_children: 0.4271,
        couple: 0.08582,
        parent_alone: 0.02058,
        wider: 0.4427,
      },
      2019,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:16123, ',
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
        men: { alone: 0.8991, couple_children: 0.901, couple: 0.9444, wider: 0.8483 },
        women: {
          alone: 0.819,
          couple_children: 0.5815,
          couple: 0.6001,
          parent_alone: 0.8115,
          wider: 0.5028,
        },
      },
      2019,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:16123, ',
          {
            'men.alone': 'SEX_M, HHT_AGGREGATE_O,',
            'men.couple_children': 'SEX_M, HHT_AGGREGATE_K,',
            'men.couple': 'SEX_M, HHT_AGGREGATE_C,',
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
  },
});

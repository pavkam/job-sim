/** Share of all people at work who were born abroad. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listOurFill = guesses(
  'share',
  from.ourFill,
  'UN migrant stock 0.2% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Low income',
  { error: noneKnown, note: note.foreignBornWorkerShare, method: method.migrantsFill },
);
const listEurostatPermits = guesses(
  'share',
  from.eurostatPermits,
  '29359 valid permits for work at the end of {year} (Eurostat migr_resvalid), but only 9858 workers without citizenship in the survey of {year}; groups from the survey of {year}, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
  {
    error: noneKnown,
    note: 'Estimated, and more likely too low than too high. The survey alone gives 0.5%',
    method: method.migrantsPermits,
  },
);

const asiaAndThePacificUpperMiddleIncome = listOurFill.of(0.0007, 2025, {
  at: 'UN migrant stock 0.1% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 9 countries: Asia and the Pacific, Upper-middle income',
});
const asiaAndThePacificLowerMiddleIncome = listOurFill.of(0.0025, 2025, {
  at: 'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 8 countries: Asia and the Pacific, Lower-middle income',
});
const africaLowerMiddleIncome = listOurFill.of(0.0049, 2025, {
  at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
});

export const bornAbroad = {
  AFG: listOurFill.of(0.0013, 2025),
  AZE: listOurFill.of(0.0148, 2025, {
    at: 'UN migrant stock 2.1% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 8 countries: Europe and Central Asia, Upper-middle income',
  }),
  BFA: listOurFill.of(0.0204, 2025, {
    at: 'UN migrant stock 3.1% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Africa, Low income',
  }),
  BGR: listEurostatPermits.of(0.012, 2025),
  BHR: listOurFill.of(0.7908, 2025, {
    at: 'At least the counted share without citizenship (2023), which is larger than UN migrant stock 52.3% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 42 countries: High income',
  }),
  BLR: listOurFill.of(0.0818, 2025, {
    at: 'UN migrant stock 11.6% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 8 countries: Europe and Central Asia, Upper-middle income',
  }),
  BRB: listOurFill.of(0.1381, 2025, {
    at: 'UN migrant stock 12.5% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
  }),
  BTN: listOurFill.of(0.0576, 2025, {
    at: 'UN migrant stock 7.0% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 8 countries: Asia and the Pacific, Lower-middle income',
  }),
  BWA: listOurFill.of(0.0765, 2025, {
    at: 'At least the counted share without citizenship (2024), which is larger than UN migrant stock 4.6% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 3 countries: Africa, Upper-middle income',
  }),
  CAN: listOurFill.of(0.2453, 2025, {
    at: 'UN migrant stock 22.2% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
  }),
  CHN: asiaAndThePacificUpperMiddleIncome,
  CMR: listOurFill.of(0.0181, 2025, {
    at: 'UN migrant stock 2.2% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
  }),
  COG: listOurFill.of(0.0502, 2025, {
    at: 'UN migrant stock 6.1% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
  }),
  CUB: listOurFill.of(0.0322, 2025, {
    at: 'Median of 14 countries: Americas, Upper-middle income',
  }),
  DJI: listOurFill.of(0.0889, 2025, {
    at: 'UN migrant stock 10.8% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
  }),
  DZA: listOurFill.of(0.0042, 2025, {
    at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 3 countries: Africa, Upper-middle income',
  }),
  EGY: listOurFill.of(0.0082, 2025, {
    at: 'UN migrant stock 1.0% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
  }),
  GAB: listOurFill.of(0.1597, 2025, {
    at: 'At least the counted share without citizenship (2024), which is larger than UN migrant stock 17.7% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 3 countries: Africa, Upper-middle income',
  }),
  GEO: listOurFill.of(0.123, 2025, {
    at: 'At least the counted share without citizenship (2018), which is larger than UN migrant stock 2.1% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 8 countries: Europe and Central Asia, Upper-middle income',
  }),
  GNB: listOurFill.of(0.0138, 2025, {
    at: 'At least the counted share without citizenship (2022), which is larger than UN migrant stock 0.7% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Africa, Low income',
  }),
  GRC: listEurostatPermits.of(0.0942, 2025, {
    at: '164066 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 123639 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
    note: 'Estimated, and more likely too low than too high. The survey alone gives 8.6%',
  }),
  GUM: listOurFill.of(0.5546, 2025, {
    at: 'UN migrant stock 50.2% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
  }),
  HKG: listOurFill.of(0.4563, 2025, {
    at: 'UN migrant stock 41.3% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
  }),
  HRV: listEurostatPermits.of(0.1512, 2025, {
    at: '106749 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 13374 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
    note: 'Estimated, and more likely too low than too high. The survey alone gives 10.5%',
  }),
  HTI: listOurFill.of(0.0016, 2025, {
    at: 'UN migrant stock 0.2% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 23 countries: Lower-middle income',
  }),
  HUN: listEurostatPermits.of(0.0446, 2025, {
    at: '92660 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 44963 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
    note: 'Estimated, and more likely too low than too high. The survey alone gives 3.5%',
  }),
  IND: asiaAndThePacificLowerMiddleIncome,
  IRN: listOurFill.of(0.0363, 2025, {
    at: 'At least the counted share without citizenship (2024), which is larger than UN migrant stock 4.2% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 9 countries: Asia and the Pacific, Upper-middle income',
  }),
  JAM: listOurFill.of(0.0056, 2025, {
    at: 'UN migrant stock 0.8% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 14 countries: Americas, Upper-middle income',
  }),
  JOR: listOurFill.of(0.452, 2025, {
    at: 'At least the counted share without citizenship (2025), which is larger than UN migrant stock 45.7% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 35 countries: Upper-middle income',
  }),
  JPN: listOurFill.of(0.0309, 2025, {
    at: 'UN migrant stock 2.8% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
  }),
  KAZ: listOurFill.of(0.0712, 2025, {
    at: 'UN migrant stock 10.1% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 8 countries: Europe and Central Asia, Upper-middle income',
  }),
  KEN: listOurFill.of(0.0148, 2025, {
    at: 'UN migrant stock 1.8% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
  }),
  KGZ: listOurFill.of(0.0222, 2025, {
    at: 'UN migrant stock 2.7% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 23 countries: Lower-middle income',
  }),
  KWT: listOurFill.of(0.8579, 2025, {
    at: 'At least the counted share without citizenship (2026), which is larger than UN migrant stock 67.3% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 42 countries: High income',
  }),
  LBN: listOurFill.of(0.2184, 2025, {
    at: 'At least the counted share without citizenship (2019), which is larger than UN migrant stock 24.5% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 23 countries: Lower-middle income',
  }),
  LBY: listOurFill.of(0.086, 2025, {
    at: 'UN migrant stock 12.2% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 3 countries: Africa, Upper-middle income',
  }),
  LKA: listOurFill.of(0.0014, 2025, {
    at: 'UN migrant stock 0.2% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 9 countries: Asia and the Pacific, Upper-middle income',
  }),
  LSO: africaLowerMiddleIncome,
  LTU: listEurostatPermits.of(0.094, 2025, {
    at: '107733 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 49842 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
    note: 'Estimated, and more likely too low than too high. The survey alone gives 5.8%',
  }),
  MAC: listOurFill.of(0.6552, 2025, {
    at: 'UN migrant stock 59.3% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
  }),
  MAR: listOurFill.of(0.0025, 2025, {
    at: 'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
  }),
  MDA: listOurFill.of(0.0437, 2025, {
    at: 'UN migrant stock 6.2% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 8 countries: Europe and Central Asia, Upper-middle income',
  }),
  MDG: listOurFill.of(0.0018, 2025, {
    at: 'At least the counted share without citizenship (2022), which is larger than UN migrant stock 0.1% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Africa, Low income',
  }),
  MDV: listOurFill.of(0.1001, 2025, {
    at: 'UN migrant stock 14.2% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 9 countries: Asia and the Pacific, Upper-middle income',
  }),
  MMR: listOurFill.of(0.0008, 2025, {
    at: 'UN migrant stock 0.1% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 8 countries: Asia and the Pacific, Lower-middle income',
  }),
  MOZ: listOurFill.of(0.0066, 2025, {
    at: 'UN migrant stock 1.0% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Africa, Low income',
  }),
  MRT: listOurFill.of(0.0313, 2025, {
    at: 'UN migrant stock 3.8% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
  }),
  MYS: listOurFill.of(0.1442, 2025, {
    at: 'At least the counted share without citizenship (2024), which is larger than UN migrant stock 10.7% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 9 countries: Asia and the Pacific, Upper-middle income',
  }),
  NCL: listOurFill.of(0.2895, 2025, {
    at: 'UN migrant stock 26.2% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
  }),
  NGA: africaLowerMiddleIncome,
  NIC: listOurFill.of(0.0049, 2025, {
    at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 23 countries: Lower-middle income',
  }),
  NPL: listOurFill.of(0.0132, 2025, {
    at: 'UN migrant stock 1.6% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 8 countries: Asia and the Pacific, Lower-middle income',
  }),
  OMN: listOurFill.of(0.6713, 2025, {
    at: 'At least the counted share without citizenship (2026), which is larger than UN migrant stock 43.2% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 42 countries: High income',
  }),
  PHL: asiaAndThePacificUpperMiddleIncome,
  POL: listEurostatPermits.of(0.0371, 2025, {
    at: '601428 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 493753 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
    note: 'Estimated, and more likely too low than too high. The survey alone gives 3.1%',
  }),
  PRI: listOurFill.of(0.0762, 2025, {
    at: 'UN migrant stock 6.9% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
  }),
  PRT: listEurostatPermits.of(0.1706, 2025, {
    at: '483213 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 380429 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
    note: 'Estimated, and more likely too low than too high. The survey alone gives 15.4%',
  }),
  PYF: listOurFill.of(0.1182, 2025, {
    at: 'UN migrant stock 10.7% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
  }),
  QAT: listOurFill.of(0.9431, 2025, {
    at: 'At least the counted share without citizenship (2024), which is larger than UN migrant stock 76.7% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 42 countries: High income',
  }),
  ROU: listEurostatPermits.of(0.0191, 2025, {
    at: '146568 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 19313 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
    note: 'Estimated, and more likely too low than too high. The survey alone gives 0.3%',
  }),
  SAU: listOurFill.of(0.7813, 2025, {
    at: 'At least the counted share without citizenship (2026), which is larger than UN migrant stock 40.3% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 42 countries: High income',
  }),
  SEN: listOurFill.of(0.0152, 2025, {
    at: 'At least the counted share without citizenship (2025), which is larger than UN migrant stock 1.5% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
  }),
  SGP: listOurFill.of(0.538, 2025, {
    at: 'UN migrant stock 48.7% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
  }),
  SLB: asiaAndThePacificLowerMiddleIncome,
  SLV: listOurFill.of(0.0049, 2025, {
    at: 'UN migrant stock 0.7% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 14 countries: Americas, Upper-middle income',
  }),
  STP: listOurFill.of(0.0066, 2025, {
    at: 'UN migrant stock 0.8% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
  }),
  SVK: listEurostatPermits.of(0.0424, 2025, {
    at: '95444 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 17973 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
    note: 'Estimated, and more likely too low than too high. The survey alone gives 1.4%',
  }),
  TJK: listOurFill.of(0.0214, 2025, {
    at: 'UN migrant stock 2.6% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 23 countries: Lower-middle income',
  }),
  TKM: listOurFill.of(0.0183, 2025, {
    at: 'UN migrant stock 2.6% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 8 countries: Europe and Central Asia, Upper-middle income',
  }),
  TUN: listOurFill.of(0.0041, 2025, {
    at: 'UN migrant stock 0.5% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
  }),
  TWN: listOurFill.of(0.3154, 2025, {
    at: 'Median of 8 countries: Asia and the Pacific, High income',
  }),
  UZB: listOurFill.of(0.0264, 2025, {
    at: 'UN migrant stock 3.2% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 23 countries: Lower-middle income',
  }),
  VCT: listOurFill.of(0.0339, 2025, {
    at: 'UN migrant stock 4.8% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 14 countries: Americas, Upper-middle income',
  }),
  VEN: listOurFill.of(0.0362, 2025, {
    at: 'UN migrant stock 4.4% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 23 countries: Lower-middle income',
  }),
  VNM: listOurFill.of(0.0021, 2025, {
    at: 'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 9 countries: Asia and the Pacific, Upper-middle income',
  }),
  YEM: listOurFill.of(0.0066, 2025, {
    at: 'UN migrant stock 1.0% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Low income',
  }),
  ABW: listOurFill.of(0.7513, 2025, {
    at: 'UN migrant stock 68.0% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
  }),
  ASM: listOurFill.of(0.559, 2025, {
    at: 'UN migrant stock 50.6% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
  }),
  ATG: listOurFill.of(0.3591, 2025, {
    at: 'UN migrant stock 32.5% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
  }),
  BMU: listOurFill.of(0.3447, 2025, {
    at: 'UN migrant stock 31.2% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
  }),
  CAF: listOurFill.of(0.0118, 2025, {
    at: 'UN migrant stock 1.8% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Africa, Low income',
  }),
  CUW: listOurFill.of(0.4762, 2025, {
    at: 'UN migrant stock 43.1% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
  }),
  CYM: listOurFill.of(0.474, 2025, {
    at: 'UN migrant stock 42.9% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
  }),
  DMA: listOurFill.of(0.0896, 2025, {
    at: 'UN migrant stock 12.7% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 14 countries: Americas, Upper-middle income',
  }),
  ERI: listOurFill.of(0.0026, 2025, {
    at: 'UN migrant stock 0.4% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Africa, Low income',
  }),
  FRO: listOurFill.of(0.1613, 2025, {
    at: 'UN migrant stock 14.6% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 25 countries: Europe and Central Asia, High income',
  }),
  FSM: listOurFill.of(0.0183, 2025, {
    at: 'UN migrant stock 2.6% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 9 countries: Asia and the Pacific, Upper-middle income',
  }),
  GNQ: listOurFill.of(0.0931, 2025, {
    at: 'UN migrant stock 13.2% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 3 countries: Africa, Upper-middle income',
  }),
  GRL: listOurFill.of(0.1149, 2025, {
    at: 'UN migrant stock 10.4% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
  }),
  IMN: listOurFill.of(0.5734, 2025, {
    at: 'UN migrant stock 51.9% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 25 countries: Europe and Central Asia, High income',
  }),
  KNA: listOurFill.of(0.1878, 2025, {
    at: 'UN migrant stock 17.0% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
  }),
  LIE: listOurFill.of(0.7667, 2025, {
    at: 'UN migrant stock 69.4% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 25 countries: Europe and Central Asia, High income',
  }),
  MCO: listOurFill.of(0.7756, 2025, {
    at: 'UN migrant stock 70.2% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 25 countries: Europe and Central Asia, High income',
  }),
  MNP: listOurFill.of(0.5491, 2025, {
    at: 'UN migrant stock 49.7% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
  }),
  PRK: listOurFill.of(0.0013, 2025),
  SMR: listOurFill.of(0.1922, 2025, {
    at: 'UN migrant stock 17.4% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 25 countries: Europe and Central Asia, High income',
  }),
  SSD: listOurFill.of(0.0506, 2025, {
    at: 'UN migrant stock 7.7% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Africa, Low income',
  }),
  SXM: listOurFill.of(0.626, 2025, {
    at: 'UN migrant stock 69.5% of the population (SM.POP.TOTL.ZS 2024) x 0.90, the median ratio of workers to population in 110 countries (all incomes); groups in the pattern of 114 countries: all countries with a table',
  }),
  SYR: listOurFill.of(0.0236, 2025, {
    at: 'UN migrant stock 3.6% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Low income',
  }),
  TCA: listOurFill.of(0.675, 2025, {
    at: 'UN migrant stock 61.1% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
  }),
  VGB: listOurFill.of(0.6861, 2025, {
    at: 'UN migrant stock 62.1% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
  }),
  VIR: listOurFill.of(0.7391, 2025, {
    at: 'UN migrant stock 66.9% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
  }),
} satisfies ByCountry;

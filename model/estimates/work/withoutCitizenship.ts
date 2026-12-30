/** Share of all people at work who are not citizens of the country. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listOurFill = guesses(
  'share',
  from.ourFill,
  'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 6 countries: Asia and the Pacific, Lower-middle income',
  { error: noneKnown, note: note.noncitizenWorkerShare, method: method.migrantsFill },
);
const listEurostatPermits = guesses(
  'share',
  from.eurostatPermits,
  '29359 valid permits for work at the end of {year} (Eurostat migr_resvalid), but only 9858 workers without citizenship in the survey of {year}; groups from the survey of {year}, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
  {
    error: noneKnown,
    note: 'Estimated, and more likely too low than too high. The survey alone gives 0.3%',
    method: method.migrantsPermits,
  },
);

const lowIncome = listOurFill.of(0.0005, 2025, {
  at: 'UN migrant stock 0.2% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Low income',
});
const upperMiddleIncome = listOurFill.of(0.0039, 2025, {
  at: 'UN migrant stock 0.7% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
});
const asiaAndThePacificUpperMiddleIncome = listOurFill.of(0.0006, 2025, {
  at: 'UN migrant stock 0.1% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 11 countries: Asia and the Pacific, Upper-middle income',
});
const africaLowerMiddleIncome = listOurFill.of(0.0028, 2025, {
  at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
});

export const withoutCitizenship = {
  AFG: lowIncome,
  ARG: listOurFill.of(0.0239, 2025, {
    at: 'UN migrant stock 4.3% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
  }),
  AZE: listOurFill.of(0.0117, 2025, {
    at: 'UN migrant stock 2.1% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 9 countries: Europe and Central Asia, Upper-middle income',
  }),
  BGD: listOurFill.of(0.0009, 2025, {
    at: 'UN migrant stock 1.7% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 6 countries: Asia and the Pacific, Lower-middle income; at most the share born abroad',
  }),
  BGR: listEurostatPermits.of(0.01, 2025),
  BLZ: listOurFill.of(0.0916, 2025, {
    at: 'UN migrant stock 16.5% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
  }),
  BRA: upperMiddleIncome,
  CHN: asiaAndThePacificUpperMiddleIncome,
  COG: listOurFill.of(0.0289, 2025, {
    at: 'UN migrant stock 6.1% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
  }),
  CRI: listOurFill.of(0.0879, 2025, {
    at: 'UN migrant stock 12.2% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
  }),
  CUB: listOurFill.of(0.029, 2025, { at: 'Median of 29 countries: Upper-middle income' }),
  DOM: listOurFill.of(0.0361, 2025, {
    at: 'UN migrant stock 6.5% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
  }),
  DZA: listOurFill.of(0.0033, 2025, {
    at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 5 countries: Africa, Upper-middle income',
  }),
  ECU: listOurFill.of(0.02, 2025, {
    at: 'UN migrant stock 4.1% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income; at most the share born abroad',
  }),
  EGY: listOurFill.of(0.0047, 2025, {
    at: 'UN migrant stock 1.0% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
  }),
  ETH: listOurFill.of(0.0004, 2025, {
    at: 'UN migrant stock 0.9% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Africa, Low income; at most the share born abroad',
  }),
  GRC: listEurostatPermits.of(0.0375, 2025, {
    at: '164066 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 123639 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
    note: 'Estimated, and more likely too low than too high. The survey alone gives 2.8%',
  }),
  GTM: listOurFill.of(0.0028, 2025, {
    at: 'UN migrant stock 0.5% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
  }),
  GUM: listOurFill.of(0.3616, 2025, {
    at: 'UN migrant stock 50.2% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
  }),
  GUY: listOurFill.of(0.014, 2025, {
    at: 'UN migrant stock 6.5% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income; at most the share born abroad',
  }),
  HKG: listOurFill.of(0.2975, 2025, {
    at: 'UN migrant stock 41.3% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
  }),
  HND: listOurFill.of(0.0019, 2025, {
    at: 'UN migrant stock 0.4% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 25 countries: Lower-middle income',
  }),
  HRV: listEurostatPermits.of(0.0595, 2025, {
    at: '106749 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 13374 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
    note: 'Estimated, and more likely too low than too high. The survey alone gives 0.8%',
  }),
  HTI: listOurFill.of(0.0009, 2025, {
    at: 'UN migrant stock 0.2% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 25 countries: Lower-middle income',
  }),
  HUN: listEurostatPermits.of(0.0196, 2025, {
    at: '92660 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 44963 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
    note: 'Estimated, and more likely too low than too high. The survey alone gives 1.0%',
  }),
  IND: listOurFill.of(0.0014, 2025),
  ISR: listOurFill.of(0.1606, 2025, {
    at: 'UN migrant stock 22.3% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 24 countries: Europe and Central Asia, High income',
  }),
  JAM: listOurFill.of(0.0044, 2025, {
    at: 'UN migrant stock 0.8% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
  }),
  KAZ: listOurFill.of(0.0561, 2025, {
    at: 'UN migrant stock 10.1% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 9 countries: Europe and Central Asia, Upper-middle income',
  }),
  KEN: listOurFill.of(0.0085, 2025, {
    at: 'UN migrant stock 1.8% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
  }),
  KGZ: listOurFill.of(0.0128, 2025, {
    at: 'UN migrant stock 2.7% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 25 countries: Lower-middle income',
  }),
  KOR: listOurFill.of(0.0252, 2025, {
    at: 'UN migrant stock 3.5% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
  }),
  LBY: listOurFill.of(0.0677, 2025, {
    at: 'UN migrant stock 12.2% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 5 countries: Africa, Upper-middle income',
  }),
  LCA: listOurFill.of(0.0176, 2025, {
    at: 'UN migrant stock 4.5% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income; at most the share born abroad',
  }),
  LKA: listOurFill.of(0.0011, 2025, {
    at: 'UN migrant stock 0.2% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 11 countries: Asia and the Pacific, Upper-middle income',
  }),
  LSO: africaLowerMiddleIncome,
  LTU: listEurostatPermits.of(0.0708, 2025, {
    at: '107733 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 49842 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
    note: 'Estimated, and more likely too low than too high. The survey alone gives 3.4%',
  }),
  MAC: listOurFill.of(0.4271, 2025, {
    at: 'UN migrant stock 59.3% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
  }),
  MAR: listOurFill.of(0.0014, 2025, {
    at: 'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
  }),
  MEX: listOurFill.of(0.0061, 2025, {
    at: 'UN migrant stock 1.3% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income; at most the share born abroad',
  }),
  MMR: listOurFill.of(0.0005, 2025, {
    at: 'UN migrant stock 0.1% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 6 countries: Asia and the Pacific, Lower-middle income',
  }),
  MNG: listOurFill.of(0.0014, 2025, {
    at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 11 countries: Asia and the Pacific, Upper-middle income; at most the share born abroad',
  }),
  MOZ: listOurFill.of(0.0024, 2025, {
    at: 'UN migrant stock 1.0% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Africa, Low income',
  }),
  MRT: listOurFill.of(0.018, 2025, {
    at: 'UN migrant stock 3.8% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
  }),
  NCL: listOurFill.of(0.1887, 2025, {
    at: 'UN migrant stock 26.2% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
  }),
  NGA: africaLowerMiddleIncome,
  NIC: listOurFill.of(0.0028, 2025, {
    at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 25 countries: Lower-middle income',
  }),
  NPL: listOurFill.of(0.0076, 2025, {
    at: 'UN migrant stock 1.6% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 6 countries: Asia and the Pacific, Lower-middle income',
  }),
  NZL: listOurFill.of(0.2031, 2025, {
    at: 'UN migrant stock 28.2% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
  }),
  PAK: listOurFill.of(0.0038, 2025, {
    at: 'UN migrant stock 1.7% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 6 countries: Asia and the Pacific, Lower-middle income; at most the share born abroad',
  }),
  PER: listOurFill.of(0.0061, 2025, {
    at: 'UN migrant stock 5.4% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income; at most the share born abroad',
  }),
  PHL: asiaAndThePacificUpperMiddleIncome,
  PNG: listOurFill.of(0.0014, 2025),
  POL: listEurostatPermits.of(0.0346, 2025, {
    at: '601428 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 493753 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
    note: 'Estimated, and more likely too low than too high. The survey alone gives 2.9%',
  }),
  PRI: listOurFill.of(0.0497, 2025, {
    at: 'UN migrant stock 6.9% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
  }),
  PRT: listEurostatPermits.of(0.0898, 2025, {
    at: '483213 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 380429 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
    note: 'Estimated, and more likely too low than too high. The survey alone gives 7.2%',
  }),
  PYF: listOurFill.of(0.0771, 2025, {
    at: 'UN migrant stock 10.7% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
  }),
  ROU: listEurostatPermits.of(0.0187, 2025, {
    at: '146568 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 19313 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
  }),
  SLB: listOurFill.of(0.0014, 2025),
  SLE: listOurFill.of(0.0014, 2025, {
    at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Africa, Low income',
  }),
  SLV: upperMiddleIncome,
  STP: listOurFill.of(0.0038, 2025, {
    at: 'UN migrant stock 0.8% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
  }),
  SUR: listOurFill.of(0.0348, 2025, {
    at: 'UN migrant stock 8.2% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income; at most the share born abroad',
  }),
  SVK: listEurostatPermits.of(0.0355, 2025, {
    at: '95444 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 17973 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
    note: 'Estimated, and more likely too low than too high. The survey alone gives 0.7%',
  }),
  TKM: listOurFill.of(0.0144, 2025, {
    at: 'UN migrant stock 2.6% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 9 countries: Europe and Central Asia, Upper-middle income',
  }),
  TUN: listOurFill.of(0.0024, 2025, {
    at: 'UN migrant stock 0.5% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
  }),
  TUR: listOurFill.of(0.0252, 2025, {
    at: 'UN migrant stock 8.1% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 9 countries: Europe and Central Asia, Upper-middle income; at most the share born abroad',
  }),
  TWN: listOurFill.of(0.1321, 2025, {
    at: 'Median of 5 countries: Asia and the Pacific, High income',
  }),
  UKR: listOurFill.of(0.0098, 2025, {
    at: 'UN migrant stock 13.4% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 9 countries: Europe and Central Asia, Upper-middle income; at most the share born abroad',
  }),
  URY: listOurFill.of(0.0339, 2025, {
    at: 'UN migrant stock 4.7% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
  }),
  UZB: listOurFill.of(0.0152, 2025, {
    at: 'UN migrant stock 3.2% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 25 countries: Lower-middle income',
  }),
  VCT: listOurFill.of(0.0267, 2025, {
    at: 'UN migrant stock 4.8% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
  }),
  VEN: listOurFill.of(0.0209, 2025, {
    at: 'UN migrant stock 4.4% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 25 countries: Lower-middle income',
  }),
  VNM: listOurFill.of(0.0017, 2025, {
    at: 'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 11 countries: Asia and the Pacific, Upper-middle income',
  }),
  YEM: listOurFill.of(0.0024, 2025, {
    at: 'UN migrant stock 1.0% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Low income',
  }),
  ZAF: listOurFill.of(0.0228, 2025, {
    at: 'UN migrant stock 4.1% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 5 countries: Africa, Upper-middle income',
  }),
  ABW: listOurFill.of(0.4898, 2025, {
    at: 'UN migrant stock 68.0% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
  }),
  AND: listOurFill.of(0.4257, 2025, {
    at: 'UN migrant stock 59.1% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 24 countries: Europe and Central Asia, High income',
  }),
  ASM: listOurFill.of(0.3645, 2025, {
    at: 'UN migrant stock 50.6% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
  }),
  ATG: listOurFill.of(0.2341, 2025, {
    at: 'UN migrant stock 32.5% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
  }),
  BMU: listOurFill.of(0.2247, 2025, {
    at: 'UN migrant stock 31.2% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
  }),
  CAF: listOurFill.of(0.0043, 2025, {
    at: 'UN migrant stock 1.8% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Africa, Low income',
  }),
  CUW: listOurFill.of(0.3104, 2025, {
    at: 'UN migrant stock 43.1% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
  }),
  CYM: listOurFill.of(0.309, 2025, {
    at: 'UN migrant stock 42.9% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
  }),
  DMA: listOurFill.of(0.0705, 2025, {
    at: 'UN migrant stock 12.7% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
  }),
  ERI: listOurFill.of(0.0009, 2025, {
    at: 'UN migrant stock 0.4% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Africa, Low income',
  }),
  FRO: listOurFill.of(0.1052, 2025, {
    at: 'UN migrant stock 14.6% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 24 countries: Europe and Central Asia, High income',
  }),
  FSM: listOurFill.of(0.0144, 2025, {
    at: 'UN migrant stock 2.6% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 11 countries: Asia and the Pacific, Upper-middle income',
  }),
  GRD: listOurFill.of(0.035, 2025, {
    at: 'UN migrant stock 6.3% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
  }),
  GRL: listOurFill.of(0.0749, 2025, {
    at: 'UN migrant stock 10.4% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
  }),
  IMN: listOurFill.of(0.3738, 2025, {
    at: 'UN migrant stock 51.9% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 24 countries: Europe and Central Asia, High income',
  }),
  KNA: listOurFill.of(0.1224, 2025, {
    at: 'UN migrant stock 17.0% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
  }),
  MCO: listOurFill.of(0.5056, 2025, {
    at: 'UN migrant stock 70.2% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 24 countries: Europe and Central Asia, High income',
  }),
  MNP: listOurFill.of(0.358, 2025, {
    at: 'UN migrant stock 49.7% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
  }),
  PRK: lowIncome,
  SMR: listOurFill.of(0.1253, 2025, {
    at: 'UN migrant stock 17.4% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 24 countries: Europe and Central Asia, High income',
  }),
  SSD: listOurFill.of(0.0182, 2025, {
    at: 'UN migrant stock 7.7% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Africa, Low income',
  }),
  SXM: listOurFill.of(0.4132, 2025, {
    at: 'UN migrant stock 69.5% of the population (SM.POP.TOTL.ZS 2024) x 0.59, the median ratio of workers to population in 106 countries (all incomes); groups in the pattern of 107 countries: all countries with a table',
  }),
  SYR: listOurFill.of(0.0085, 2025, {
    at: 'UN migrant stock 3.6% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Low income',
  }),
  TCA: listOurFill.of(0.4401, 2025, {
    at: 'UN migrant stock 61.1% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
  }),
  VGB: listOurFill.of(0.4473, 2025, {
    at: 'UN migrant stock 62.1% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
  }),
  VIR: listOurFill.of(0.4819, 2025, {
    at: 'UN migrant stock 66.9% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
  }),
} satisfies ByCountry;

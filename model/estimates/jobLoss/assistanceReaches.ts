/** Share of people without work and without unemployment benefits who get basic income support. */
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listIloSdg131 = guesses(
  'share',
  from.iloSdg131,
  'median ILO reach of 149 countries with a scheme x take-up 0.66',
  { error: noneKnown, note: note.assistanceCoverage3, method: method.assistanceCoverage },
);
const listOecdTaxbenNrr = guesses(
  'share',
  from.oecdTaxbenNrr,
  'no scheme (see assistance_replacement)',
  { error: noneKnown, note: note.assistanceCoverage2, method: method.assistanceCoverage },
);

const shared = listIloSdg131.of(0.66, 2021, {
  at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 100% (2021) x take-up 0.66 (DREES 2022, p. 24)',
});
const shared2 = listIloSdg131.of(0.66, 2022, {
  at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 100% (2022) x take-up 0.66 (DREES 2022, p. 24)',
});
const shared3 = listIloSdg131.of(0.0508, 2022, {
  at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 7.7% (2022) x take-up 0.66 (DREES 2022, p. 24)',
});
const shared4 = listIloSdg131.of(0.66, 2023, {
  at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 100% (2023) x take-up 0.66 (DREES 2022, p. 24)',
});
const shared5 = listIloSdg131.of(0.0647, 2022, {
  at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 9.8% (2022) x take-up 0.66 (DREES 2022, p. 24)',
});
const shared6 = listIloSdg131.of(0.0719, 2022, {
  at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 10.9% (2022) x take-up 0.66 (DREES 2022, p. 24)',
});
const shared7 = listIloSdg131.of(0.0739, 2021, {
  at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 11.2% (2021) x take-up 0.66 (DREES 2022, p. 24)',
});
const shared8 = listIloSdg131.of(0.5834, 2021, {
  at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 88.4% (2021) x take-up 0.66 (DREES 2022, p. 24)',
});

export const assistanceReaches = {
  AFG: listIloSdg131.of(0.0389, 2019, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 5.9% (2019) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  AGO: listOecdTaxbenNrr.of(0, 2022),
  ALB: listIloSdg131.of(0.4099, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 62.1% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  ARE: listOecdTaxbenNrr.of(0, 2022),
  ARG: listIloSdg131.of(0.2211, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 33.5% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  ARM: listIloSdg131.of(0.1393, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 21.1% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  AUS: listIloSdg131.of(0.6178, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 93.6% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  AUT: shared,
  AZE: listIloSdg131.of(0.07, 2023, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 10.6% (2023) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  BDI: listIloSdg131.of(0.0792, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 12% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  BEL: shared2,
  BEN: listIloSdg131.of(0.0343, 2020, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 5.2% (2020) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  BFA: listOecdTaxbenNrr.of(0, 2021),
  BGD: listIloSdg131.of(0.1267, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 19.2% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  BGR: listIloSdg131.of(0.2488, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 37.7% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  BHR: listIloSdg131.of(0.4778, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 72.4% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  BHS: listOecdTaxbenNrr.of(0, 2020),
  BIH: listIloSdg131.of(0.097, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 14.7% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  BLR: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  BLZ: listOecdTaxbenNrr.of(0, 2021),
  BOL: listIloSdg131.of(0.2152, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 32.6% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  BRA: listIloSdg131.of(0.3109, 2020, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 47.1% (2020) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  BRB: listIloSdg131.of(0.0607, 2020, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 9.2% (2020) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  BRN: listIloSdg131.of(0.103, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 15.6% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  BTN: listIloSdg131.of(0.0442, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 6.7% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  BWA: shared3,
  CAN: shared,
  CHE: shared,
  CHL: listOecdTaxbenNrr.of(0, 2021),
  CHN: listIloSdg131.of(0.2554, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 38.7% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  CIV: listIloSdg131.of(0.0495, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 7.5% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  CMR: shared3,
  COD: listOecdTaxbenNrr.of(0, 2022),
  COG: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  COL: listIloSdg131.of(0.2284, 2024, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 34.6% (2024) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  COM: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  CPV: listIloSdg131.of(0.1333, 2020, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 20.2% (2020) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  CRI: listIloSdg131.of(0.2059, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 31.2% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  CUB: listIloSdg131.of(0.0541, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 8.2% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  CYP: listIloSdg131.of(0.4917, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 74.5% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  CZE: listIloSdg131.of(0.1478, 2023, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 22.4% (2023) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  DEU: estimated(
    share(0.83),
    method.assistanceCoverageSplit,
    from.iloSiq.at(
      'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_UNE 100% (2022) less the insurance ratio 0.5939 (deu_ba_amr_2025, see benefit_coverage)',
      2022,
      "The split gives 1, everyone, but ILO's count of recipients is an upper bound. The middle of 0.66 (take-up in France) and 1 is used. Studies of all eligible households find lower take-up: 44% in Germany (DIW 2019), 50 to 60% in Finland (IZA 2007), but most of those households are not out of work",
    ),
  ),
  DJI: listOecdTaxbenNrr.of(0, 2019),
  DNK: shared4,
  DOM: listIloSdg131.of(0.33, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 50% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  DZA: listIloSdg131.of(0.2006, 2016, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 30.4% (2016) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  ECU: listIloSdg131.of(0.194, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 29.4% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  EGY: listIloSdg131.of(0.1247, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 18.9% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  ESP: listIloSdg131.of(0.2567, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 38.9% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  EST: shared2,
  ETH: listIloSdg131.of(0.0488, 2024, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 7.4% (2024) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  FIN: estimated(
    share(0.83),
    method.assistanceCoverageSplit,
    from.iloSiq.at(
      'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_UNE 100% (2019) less the insurance ratio 0.6915 (fin_unemployment_yearbook_2024, see benefit_coverage)',
      2019,
      "The split gives 1, everyone, but ILO's count of recipients is an upper bound. The middle of 0.66 (take-up in France) and 1 is used. Studies of all eligible households find lower take-up: 44% in Germany (DIW 2019), 50 to 60% in Finland (IZA 2007), but most of those households are not out of work",
    ),
  ),
  FJI: listIloSdg131.of(0.262, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 39.7% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  FRA: shared,
  GAB: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  GBR: shared4,
  GEO: listIloSdg131.of(0.6072, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 92% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  GHA: shared5,
  GIN: listOecdTaxbenNrr.of(0, 2021),
  GMB: listOecdTaxbenNrr.of(0, 2018),
  GNB: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  GRC: listIloSdg131.of(0.2746, 2023, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 41.6% (2023) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  GTM: listOecdTaxbenNrr.of(0, 2022),
  GUM: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  GUY: listIloSdg131.of(0.66, 2020, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 100% (2020) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  HKG: listIloSdg131.of(0.2356, 2023, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 35.7% (2023) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  HND: listIloSdg131.of(0.1531, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 23.2% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  HRV: listIloSdg131.of(0.2369, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 35.9% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  HTI: listOecdTaxbenNrr.of(0, 2019),
  HUN: listIloSdg131.of(0.4594, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 69.6% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  IDN: listIloSdg131.of(0.3267, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 49.5% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  IND: listIloSdg131.of(0.2521, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 38.2% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  IRL: shared2,
  IRN: listIloSdg131.of(0.66, 2019, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 100% (2019) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  IRQ: listIloSdg131.of(0.1907, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 28.9% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  ISL: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  ISR: shared2,
  ITA: listOecdTaxbenNrr.of(0, 2022),
  JAM: listIloSdg131.of(0.0931, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 14.1% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  JOR: shared6,
  JPN: listIloSdg131.of(0.4607, 2020, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 69.8% (2020) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  KAZ: listIloSdg131.of(0.4957, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 75.1% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  KEN: listOecdTaxbenNrr.of(0, 2021),
  KGZ: listIloSdg131.of(0.0706, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 10.7% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  KHM: listOecdTaxbenNrr.of(0, 2020),
  KOR: listIloSdg131.of(0.3254, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 49.3% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  KWT: listOecdTaxbenNrr.of(0, 2022),
  LAO: shared7,
  LBN: listIloSdg131.of(0.1003, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 15.2% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  LBR: listOecdTaxbenNrr.of(0, 2019),
  LBY: listIloSdg131.of(0.2647, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 40.1% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  LCA: listOecdTaxbenNrr.of(0, 2020),
  LKA: listIloSdg131.of(0.1828, 2020, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 27.7% (2020) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  LSO: listIloSdg131.of(0.0673, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 10.2% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  LTU: shared2,
  LUX: shared,
  LVA: shared2,
  MAC: shared6,
  MAR: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  MDA: listIloSdg131.of(0.0812, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 12.3% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  MDG: listIloSdg131.of(0.0785, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 11.9% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  MDV: shared7,
  MEX: listIloSdg131.of(0.4778, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 72.4% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  MKD: listIloSdg131.of(0.0713, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 10.8% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  MLI: shared5,
  MLT: listIloSdg131.of(0.3214, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 48.7% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  MMR: listOecdTaxbenNrr.of(0, 2019),
  MNE: listIloSdg131.of(0.2561, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 38.8% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  MNG: shared8,
  MOZ: listIloSdg131.of(0.0607, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 9.2% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  MRT: listIloSdg131.of(0.1346, 2024, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 20.4% (2024) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  MUS: listIloSdg131.of(0.3709, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 56.2% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  MWI: listIloSdg131.of(0.1188, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 18% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  MYS: listOecdTaxbenNrr.of(0, 2020),
  NAM: listIloSdg131.of(0.2125, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 32.2% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  NCL: listIloSdg131.of(0.1584, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 24% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  NER: listIloSdg131.of(0.1082, 2015, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 16.4% (2015) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  NGA: listIloSdg131.of(0.0667, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 10.1% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  NIC: listOecdTaxbenNrr.of(0, 2021),
  NLD: shared2,
  NOR: listIloSdg131.of(0.6376, 2023, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 96.6% (2023) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  NPL: listIloSdg131.of(0.1228, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 18.6% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  NZL: shared4,
  OMN: listOecdTaxbenNrr.of(0, 2022),
  PAK: listIloSdg131.of(0.1129, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 17.1% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  PAN: listIloSdg131.of(0.3056, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 46.3% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  PER: listIloSdg131.of(0.0871, 2024, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 13.2% (2024) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  PHL: listIloSdg131.of(0.1498, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 22.7% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  PNG: listOecdTaxbenNrr.of(0, 2022),
  POL: listIloSdg131.of(0.3531, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 53.5% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  PRI: listOecdTaxbenNrr.of(0, 2022),
  PRT: shared2,
  PRY: listIloSdg131.of(0.1406, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 21.3% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  PSE: listIloSdg131.of(0.0851, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 12.9% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  PYF: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  QAT: listOecdTaxbenNrr.of(0, 2022),
  ROU: listIloSdg131.of(0.3412, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 51.7% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  RUS: listIloSdg131.of(0.5042, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 76.4% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  RWA: listOecdTaxbenNrr.of(0, 2023),
  SAU: listIloSdg131.of(0.3386, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 51.3% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  SDN: listIloSdg131.of(0.0568, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 8.6% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  SEN: listIloSdg131.of(0.1016, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 15.4% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  SGP: shared4,
  SLB: listOecdTaxbenNrr.of(0, 2019),
  SLE: listOecdTaxbenNrr.of(0, 2019),
  SLV: listOecdTaxbenNrr.of(0, 2021),
  SOM: listOecdTaxbenNrr.of(0, 2023),
  SRB: listIloSdg131.of(0.2112, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 32% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  STP: listIloSdg131.of(0.0587, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 8.9% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  SUR: listIloSdg131.of(0.2006, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 30.4% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  SVK: listIloSdg131.of(0.5095, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 77.2% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  SVN: shared8,
  SWE: shared,
  SWZ: listIloSdg131.of(0.1162, 2020, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 17.6% (2020) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  TCD: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  TGO: listIloSdg131.of(0.231, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 35% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  THA: listIloSdg131.of(0.3953, 2020, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 59.9% (2020) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  TJK: listIloSdg131.of(0.13, 2023, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 19.7% (2023) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  TKM: listIloSdg131.of(0.068, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 10.3% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  TLS: listIloSdg131.of(0.1327, 2019, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 20.1% (2019) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  TON: listIloSdg131.of(0.0535, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 8.1% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  TTO: listIloSdg131.of(0.1736, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 26.3% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  TUN: listIloSdg131.of(0.1676, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 25.4% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  TUR: listOecdTaxbenNrr.of(0, 2022),
  TWN: listIloSdg131.of(0.1063, 2023, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 16.1% (2023) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  TZA: listIloSdg131.of(0.0614, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 9.3% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  UGA: listOecdTaxbenNrr.of(0, 2022),
  UKR: listIloSdg131.of(0.2574, 2019, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 39% (2019) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  URY: listIloSdg131.of(0.5742, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 87% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  USA: listIloSdg131.of(0.5782, 2023, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 87.6% (2023) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  UZB: listIloSdg131.of(0.2653, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 40.2% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  VCT: listIloSdg131.of(0.0561, 2019, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 8.5% (2019) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  VEN: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  VNM: listIloSdg131.of(0.1432, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 21.7% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  VUT: listIloSdg131.of(0.3518, 2019, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 53.3% (2019) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  WSM: listIloSdg131.of(0.0449, 2023, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 6.8% (2023) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  YEM: listOecdTaxbenNrr.of(0, 2022),
  ZAF: listIloSdg131.of(0.2138, 2019, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 32.4% (2019) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  ZMB: listIloSdg131.of(0.1775, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 26.9% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  ZWE: listOecdTaxbenNrr.of(0, 2021),
  ABW: listIloSdg131.of(0.2534, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 38.4% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  AND: listIloSdg131.of(0.1511, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 22.9% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  ASM: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  ATG: listOecdTaxbenNrr.of(0, 2019),
  BMU: listIloSdg131.of(0.1742, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 26.4% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  CAF: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  CUW: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  CYM: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  DMA: listIloSdg131.of(0.13, 2020, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 19.7% (2020) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  ERI: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  FRO: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  FSM: listOecdTaxbenNrr.of(0, 2019),
  GNQ: listOecdTaxbenNrr.of(0, 2021),
  GRD: listIloSdg131.of(0.0865, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 13.1% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  GRL: shared4,
  IMN: shared2,
  KIR: listIloSdg131.of(0.0337, 2020, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 5.1% (2020) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  KNA: listIloSdg131.of(0.4026, 2020, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 61% (2020) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  LIE: listIloSdg131.of(0.1102, 2021, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 16.7% (2021) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  MAF: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  MCO: listIloSdg131.of(0.1452, 2022, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 22% (2022) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  MHL: listOecdTaxbenNrr.of(0, 2020),
  MNP: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  NRU: listIloSdg131.of(0.2996, 2020, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 45.4% (2020) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  PLW: listIloSdg131.of(0.1175, 2020, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 17.8% (2020) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  PRK: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  SMR: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  SSD: listOecdTaxbenNrr.of(0, 2023),
  SXM: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  SYC: listIloSdg131.of(0.1802, 2023, {
    at: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN 27.3% (2023) x take-up 0.66 (DREES 2022, p. 24)',
  }),
  SYR: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
  TCA: listOecdTaxbenNrr.of(0, 2020),
  TUV: listOecdTaxbenNrr.of(0, 2019),
  VGB: listOecdTaxbenNrr.of(0, 2022),
  VIR: listOecdTaxbenNrr.of(0, 2022),
  XKX: listIloSdg131.of(0.2059, 2023, { note: note.assistanceCoverage }),
} satisfies ByCountry;

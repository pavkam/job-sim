/** Of all who work, how many live with somebody else who works. For the household budget, not read yet. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listIloHouseholdWork = guesses(
  'share',
  from.iloHouseholdWork,
  'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:15715, {year}',
  { error: noneKnown, note: note.otherEarnerShare8, method: method.otherEarner },
);
const listIloHouseholdWorkOtherEarnerFilled = guesses(
  'share',
  from.iloHouseholdWork,
  'The middle one of 41 places',
  { error: noneKnown, note: note.otherEarnerShare6, method: method.otherEarnerFilled },
);

const shared = listIloHouseholdWorkOtherEarnerFilled.of(0.5705, 2025, {
  at: 'The middle one of 8 places',
  note: note.otherEarnerShare7,
});
const shared2 = listIloHouseholdWorkOtherEarnerFilled.of(0.6703, 2025, {
  at: 'The middle one of 25 places',
  note: note.otherEarnerShare5,
});
const shared3 = listIloHouseholdWorkOtherEarnerFilled.of(0.6446, 2025, {
  at: 'The middle one of 15 places',
  note: 'Filled. The middle one of 15 places of the same income level in Asia and the Pacific. No rule reads it yet',
});
const shared4 = listIloHouseholdWorkOtherEarnerFilled.of(0.6107, 2025, {
  at: 'The middle one of 19 places',
  note: note.otherEarnerShare4,
});
const shared5 = listIloHouseholdWorkOtherEarnerFilled.of(0.4501, 2025, {
  at: 'The middle one of 6 places',
  note: 'Filled. The middle one of 6 places of the same income level in Africa. No rule reads it yet',
});
const shared6 = listIloHouseholdWorkOtherEarnerFilled.of(0.65, 2025, {
  at: 'The middle one of 16 places',
  note: note.otherEarnerShare3,
});
const shared7 = listIloHouseholdWorkOtherEarnerFilled.of(0.6107, 2025, {
  at: 'The middle one of 38 places',
  note: 'Filled. The middle one of 38 places of the same income level. No rule reads it yet',
});

export const otherEarner = {
  AFG: listIloHouseholdWork.of(0.3311, 2020),
  AGO: listIloHouseholdWork.of(0.6811, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:13951, 2025',
  }),
  ALB: listIloHouseholdWork.of(0.7751, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:480, 2024',
  }),
  ARG: listIloHouseholdWork.of(0.6173, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:150, 2025',
  }),
  ARM: listIloHouseholdWork.of(0.6956, 2023, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:173, 2023',
  }),
  AUS: listIloHouseholdWorkOtherEarnerFilled.of(0.6587, 2025),
  AUT: listIloHouseholdWork.of(0.6703, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:103, 2025',
  }),
  AZE: shared,
  BDI: listIloHouseholdWork.of(0.8099, 2020, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:7040, 2020',
  }),
  BEL: listIloHouseholdWork.of(0.6545, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:2257, 2024',
  }),
  BEN: listIloHouseholdWork.of(0.8213, 2022, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:426, 2022',
  }),
  BFA: listIloHouseholdWork.of(0.7425, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:904, 2024',
  }),
  BGD: listIloHouseholdWork.of(0.5838, 2017, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:673, 2017',
  }),
  BGR: listIloHouseholdWork.of(0.6909, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:2258, 2024',
  }),
  BHS: listIloHouseholdWorkOtherEarnerFilled.of(0.6232, 2025, {
    at: 'The middle one of 11 places',
    note: note.otherEarnerShare,
  }),
  BIH: listIloHouseholdWork.of(0.4734, 2014, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:493, 2014',
  }),
  BLR: shared,
  BLZ: listIloHouseholdWork.of(0.4641, 2026, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:934, 2026',
  }),
  BOL: listIloHouseholdWork.of(0.6388, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:73, 2024',
  }),
  BRA: listIloHouseholdWork.of(0.6327, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BX:6355, 2025',
  }),
  BRB: listIloHouseholdWork.of(0.5208, 2016, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:15690, 2016',
  }),
  BRN: listIloHouseholdWorkOtherEarnerFilled.of(0.6587, 2025),
  BTN: listIloHouseholdWork.of(0.698, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:625, 2025',
  }),
  BWA: listIloHouseholdWork.of(0.3674, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BX:15710, 2024',
    note: "For the household budget. No rule reads it yet. Rather too low: those who work often live with others who work. Handle with care: this edition (BX:15710, 2024) stands for 139,983 people, the one of 2021 (BX:15710) for 862,934 people. We don't know why",
  }),
  CAN: listIloHouseholdWork.of(0.6683, 2011, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, AA:976, 2011',
  }),
  CHE: shared2,
  CHL: listIloHouseholdWork.of(0.5999, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:460, 2025',
  }),
  CHN: shared3,
  CIV: listIloHouseholdWork.of(0.7124, 2022, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:16197, 2022',
  }),
  CMR: shared4,
  COD: listIloHouseholdWork.of(0.6819, 2020, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:7091, 2020',
  }),
  COG: shared4,
  COL: listIloHouseholdWork.of(0.5607, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:358, 2025',
  }),
  COM: listIloHouseholdWork.of(0.69, 2021, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:14125, 2021',
  }),
  CPV: listIloHouseholdWork.of(0.5477, 2015, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:7395, 2015',
  }),
  CRI: listIloHouseholdWork.of(0.5564, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:12883, 2025',
  }),
  CUB: listIloHouseholdWork.of(0.5614, 2012, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, AA:1034, 2012',
  }),
  CYP: listIloHouseholdWork.of(0.6589, 2020, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:36, 2020',
  }),
  CZE: listIloHouseholdWork.of(0.7222, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:149, 2024',
  }),
  DEU: listIloHouseholdWork.of(0.6239, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:2242, 2024',
  }),
  DJI: listIloHouseholdWork.of(0.23, 2017, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BX:15732, 2017',
  }),
  DNK: shared2,
  DOM: listIloHouseholdWork.of(0.5893, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:13413, 2025',
  }),
  DZA: shared5,
  ECU: listIloHouseholdWork.of(0.6385, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:19, 2025',
  }),
  EGY: listIloHouseholdWork.of(0.4017, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:582, 2024',
  }),
  ESP: listIloHouseholdWork.of(0.6468, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:2244, 2024',
  }),
  EST: listIloHouseholdWork.of(0.5322, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:42, 2024',
  }),
  ETH: shared6,
  FIN: shared2,
  FJI: listIloHouseholdWork.of(0.5791, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:1135, 2024',
  }),
  FRA: listIloHouseholdWork.of(0.6114, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:148, 2024',
  }),
  GAB: listIloHouseholdWork.of(0.4501, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:583, 2024',
  }),
  GBR: listIloHouseholdWork.of(0.7084, 2019, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:2247, 2019',
  }),
  GEO: shared,
  GHA: listIloHouseholdWork.of(0.7342, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:1163, 2025',
  }),
  GIN: shared4,
  GMB: listIloHouseholdWork.of(0.5473, 2023, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:7014, 2023',
  }),
  GNB: listIloHouseholdWork.of(0.65, 2018, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:15635, 2018',
  }),
  GRC: listIloHouseholdWork.of(0.7051, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:317, 2025',
  }),
  GTM: listIloHouseholdWork.of(0.5782, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:660, 2025',
    note: "For the household budget. No rule reads it yet. Rather too low: those who work often live with others who work. Handle with care: this edition (BA:660, 2025) stands for 854,303 people, the one of 2022 (BA:660) for 5,713,350 people. We don't know why",
  }),
  GUY: listIloHouseholdWork.of(0.4695, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:1214, 2024',
    note: "For the household budget. No rule reads it yet. Rather too low: those who work often live with others who work. Handle with care: this edition (BA:1214, 2024) stands for 110,680 people, the one of 2021 (BA:1214) for 263,528 people. We don't know why",
  }),
  HKG: listIloHouseholdWorkOtherEarnerFilled.of(0.6587, 2025),
  HND: listIloHouseholdWork.of(0.5355, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BX:504, 2024',
  }),
  HRV: listIloHouseholdWork.of(0.7796, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:2251, 2024',
  }),
  HTI: listIloHouseholdWork.of(0.5995, 2012, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:14099, 2012',
  }),
  HUN: listIloHouseholdWork.of(0.735, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:656, 2024',
  }),
  IDN: listIloHouseholdWork.of(0.6446, 2010, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, AA:1241, 2010',
  }),
  IND: listIloHouseholdWork.of(0.5931, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:14121, 2025',
  }),
  IRL: listIloHouseholdWork.of(0.6805, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:772, 2024',
  }),
  IRN: listIloHouseholdWork.of(0.2241, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:675, 2024',
  }),
  IRQ: listIloHouseholdWork.of(0.2724, 2021, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:16073, 2021',
  }),
  ISL: shared2,
  ISR: shared2,
  ITA: listIloHouseholdWork.of(0.5444, 2020, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:325, 2020',
  }),
  JAM: listIloHouseholdWork.of(0.5154, 2023, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:65, 2023',
  }),
  JOR: listIloHouseholdWorkOtherEarnerFilled.of(0.5921, 2025, {
    at: 'The middle one of 45 places',
    note: 'Filled. The middle one of 45 places of the same income level. No rule reads it yet',
  }),
  JPN: listIloHouseholdWorkOtherEarnerFilled.of(0.6587, 2025),
  KAZ: shared,
  KEN: listIloHouseholdWork.of(0.6083, 2021, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BX:3465, 2021',
    note: "For the household budget. No rule reads it yet. Rather too low: those who work often live with others who work. Handle with care: this edition (BX:3465, 2021) stands for 1,175,220 people, the one of 2019 (BX:3465) for 13,144,378 people. We don't know why",
  }),
  KGZ: shared7,
  KHM: listIloHouseholdWork.of(0.8695, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:1321, 2025',
  }),
  KOR: listIloHouseholdWorkOtherEarnerFilled.of(0.6587, 2025),
  LAO: listIloHouseholdWork.of(0.7467, 2022, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:6651, 2022',
  }),
  LBN: listIloHouseholdWork.of(0.3617, 2019, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:14074, 2019',
  }),
  LBR: listIloHouseholdWork.of(0.7405, 2016, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:7322, 2016',
  }),
  LBY: shared5,
  LCA: listIloHouseholdWork.of(0.5759, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:1352, 2025',
  }),
  LKA: listIloHouseholdWork.of(0.473, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:1359, 2024',
  }),
  LSO: shared4,
  LTU: listIloHouseholdWork.of(0.4246, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:185, 2025',
    note: "For the household budget. No rule reads it yet. Rather too low: those who work often live with others who work. Handle with care: this edition (BA:185, 2025) stands for 192,149 people, the one of 2010 (BA:2245) for 1,244,306 people. We don't know why",
  }),
  LUX: listIloHouseholdWork.of(0.6138, 2014, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:2261, 2014',
  }),
  LVA: listIloHouseholdWork.of(0.5702, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:2246, 2024',
  }),
  MAR: listIloHouseholdWork.of(0.3294, 2014, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, AA:1383, 2014',
  }),
  MDA: shared,
  MDG: listIloHouseholdWork.of(0.5572, 2022, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BX:220, 2022',
    note: "For the household budget. No rule reads it yet. Rather too low: those who work often live with others who work. Handle with care: this edition (BX:220, 2022) stands for 795,024 people, the one of 2015 (BA:7423) for 6,527,011 people. We don't know why",
  }),
  MDV: listIloHouseholdWork.of(0.6483, 2019, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:704, 2019',
  }),
  MEX: listIloHouseholdWork.of(0.6084, 2026, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:463, 2026',
  }),
  MKD: listIloHouseholdWork.of(0.6888, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:501, 2025',
  }),
  MLI: listIloHouseholdWork.of(0.62, 2022, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:16232, 2022',
  }),
  MLT: listIloHouseholdWork.of(0.645, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:341, 2024',
  }),
  MMR: listIloHouseholdWork.of(0.6392, 2020, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:7009, 2020',
  }),
  MNE: listIloHouseholdWork.of(0.5705, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:14129, 2024',
  }),
  MNG: listIloHouseholdWork.of(0.692, 2018, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:7019, 2018',
  }),
  MOZ: listIloHouseholdWork.of(0.7511, 2022, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:8363, 2022',
  }),
  MRT: listIloHouseholdWork.of(0.4172, 2017, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:3506, 2017',
  }),
  MUS: listIloHouseholdWork.of(0.719, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:82, 2024',
  }),
  MWI: listIloHouseholdWork.of(0.6486, 2020, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:7392, 2020',
  }),
  MYS: shared3,
  NAM: listIloHouseholdWork.of(0.4458, 2018, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:1468, 2018',
  }),
  NCL: listIloHouseholdWorkOtherEarnerFilled.of(0.6587, 2025),
  NER: listIloHouseholdWork.of(0.7591, 2014, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:13367, 2014',
  }),
  NGA: listIloHouseholdWork.of(0.7136, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BX:7338, 2024',
  }),
  NIC: listIloHouseholdWork.of(0.652, 2014, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:5868, 2014',
  }),
  NLD: listIloHouseholdWork.of(0.6888, 2020, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:2236, 2020',
  }),
  NOR: shared2,
  NPL: listIloHouseholdWork.of(0.3988, 2017, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:1510, 2017',
  }),
  NZL: listIloHouseholdWorkOtherEarnerFilled.of(0.6587, 2025),
  PAK: listIloHouseholdWork.of(0.4743, 2021, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:538, 2021',
  }),
  PAN: listIloHouseholdWork.of(0.6402, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:511, 2025',
  }),
  PER: listIloHouseholdWork.of(0.6857, 2022, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BX:375, 2022',
  }),
  PHL: listIloHouseholdWork.of(0.6832, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:629, 2025',
  }),
  PNG: listIloHouseholdWork.of(0.5975, 2022, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BX:16221, 2022',
  }),
  POL: listIloHouseholdWork.of(0.5965, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:432, 2025',
    note: "For the household budget. No rule reads it yet. Rather too low: those who work often live with others who work. Handle with care: this edition (BA:432, 2025) stands for 3,418,732 people, the one of 2019 (BA:2241) for 13,689,757 people. We don't know why",
  }),
  PRI: listIloHouseholdWork.of(0.4845, 2020, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, AA:1553, 2020',
  }),
  PRT: listIloHouseholdWork.of(0.7498, 2020, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:199, 2020',
  }),
  PRY: listIloHouseholdWork.of(0.7071, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BX:14043, 2025',
  }),
  PSE: shared7,
  PYF: listIloHouseholdWorkOtherEarnerFilled.of(0.6587, 2025),
  ROU: listIloHouseholdWork.of(0.6775, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:436, 2024',
  }),
  RUS: shared2,
  RWA: listIloHouseholdWork.of(0.7235, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:1590, 2025',
    note: "For the household budget. No rule reads it yet. Rather too low: those who work often live with others who work. Handle with care: this edition (BA:1590, 2025) stands for 560,165 people, the one of 2018 (BA:1590) for 3,143,598 people. We don't know why",
  }),
  SDN: listIloHouseholdWork.of(0.3992, 2011, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:1603, 2011',
  }),
  SEN: listIloHouseholdWork.of(0.6107, 2022, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:15959, 2022',
  }),
  SGP: listIloHouseholdWorkOtherEarnerFilled.of(0.6587, 2025),
  SLB: listIloHouseholdWork.of(0.9138, 2013, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:14050, 2013',
  }),
  SLE: listIloHouseholdWork.of(0.773, 2018, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BX:15953, 2018',
  }),
  SLV: listIloHouseholdWork.of(0.6049, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BX:461, 2025',
  }),
  SOM: shared6,
  SRB: listIloHouseholdWork.of(0.7081, 2019, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:467, 2019',
  }),
  STP: listIloHouseholdWork.of(0.5577, 2017, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:16233, 2017',
  }),
  SUR: listIloHouseholdWork.of(0.6081, 2016, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:15691, 2016',
  }),
  SVK: listIloHouseholdWork.of(0.8118, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:398, 2024',
  }),
  SVN: listIloHouseholdWork.of(0.7739, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:446, 2024',
  }),
  SWE: shared2,
  SWZ: listIloHouseholdWork.of(0.2755, 2023, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:1672, 2023',
  }),
  TCD: listIloHouseholdWork.of(0.53, 2022, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:15712, 2022',
  }),
  TGO: listIloHouseholdWork.of(0.7782, 2011, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BX:686, 2011',
  }),
  THA: listIloHouseholdWork.of(0.7028, 2021, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:741, 2021',
  }),
  TJK: shared7,
  TKM: shared,
  TLS: listIloHouseholdWork.of(0.8037, 2016, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:3050, 2016',
  }),
  TON: listIloHouseholdWork.of(0.6501, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:16119, 2025',
  }),
  TTO: listIloHouseholdWork.of(0.6232, 2016, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:549, 2016',
  }),
  TUN: listIloHouseholdWork.of(0.2808, 2022, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:743, 2022',
    note: "For the household budget. No rule reads it yet. Rather too low: those who work often live with others who work. Handle with care: this edition (BA:743, 2022) stands for 9,647 people, the one of 2017 (BA:743) for 3,636,708 people. We don't know why",
  }),
  TUR: listIloHouseholdWork.of(0.4879, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:622, 2025',
  }),
  TWN: listIloHouseholdWorkOtherEarnerFilled.of(0.6587, 2025),
  TZA: listIloHouseholdWork.of(0.7151, 2020, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:2542, 2020',
  }),
  UGA: listIloHouseholdWork.of(0.4689, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, AA:1745, 2024',
  }),
  UKR: shared,
  URY: listIloHouseholdWork.of(0.7023, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:16753, 2024',
  }),
  USA: listIloHouseholdWork.of(0.6544, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:453, 2025',
  }),
  UZB: shared7,
  VCT: listIloHouseholdWorkOtherEarnerFilled.of(0.6049, 2025, {
    at: 'The middle one of 15 places',
    note: note.otherEarnerShare2,
  }),
  VEN: listIloHouseholdWork.of(0.6789, 2017, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:382, 2017',
  }),
  VNM: listIloHouseholdWork.of(0.8576, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:1788, 2024',
  }),
  VUT: listIloHouseholdWork.of(0.7469, 2025, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:16938, 2025',
  }),
  WSM: listIloHouseholdWork.of(0.5921, 2017, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:1794, 2017',
  }),
  YEM: listIloHouseholdWork.of(0.2273, 2014, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:13360, 2014',
  }),
  ZAF: listIloHouseholdWork.of(0.3897, 2011, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, AA:1810, 2011',
  }),
  ZMB: listIloHouseholdWork.of(0.6361, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:2212, 2024',
  }),
  ZWE: shared4,
  ATG: listIloHouseholdWork.of(0.6587, 2023, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:16714, 2023',
  }),
  COK: listIloHouseholdWork.of(0.7699, 2016, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:14048, 2016',
  }),
  FSM: listIloHouseholdWork.of(0.6073, 2014, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:14055, 2014',
  }),
  GNQ: listIloHouseholdWork.of(0.5558, 2023, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:16937, 2023',
  }),
  KIR: listIloHouseholdWork.of(0.5201, 2020, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, AA:1326, 2020',
  }),
  MHL: listIloHouseholdWork.of(0.5511, 2021, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, AA:1406, 2021',
  }),
  NIU: listIloHouseholdWork.of(0.7811, 2017, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, AA:1497, 2017',
  }),
  NRU: listIloHouseholdWork.of(0.7197, 2021, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, AA:1513, 2021',
  }),
  PLW: listIloHouseholdWork.of(0.6797, 2020, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, AA:1541, 2020',
  }),
  SYC: listIloHouseholdWork.of(0.7349, 2020, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:2524, 2020',
  }),
  TUV: listIloHouseholdWork.of(0.5654, 2022, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, AA:1732, 2022',
  }),
  WLF: listIloHouseholdWork.of(0.6477, 2019, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BB:16123, 2019',
  }),
  XKX: listIloHouseholdWork.of(0.4406, 2024, {
    at: 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, BA:700, 2024',
  }),
} satisfies ByCountry;

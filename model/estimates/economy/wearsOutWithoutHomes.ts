/** Machines, buildings, roads and software that wear out in a year, homes left out, as a part of GDP. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listOecdWear = guesses(
  'of GDP',
  from.oecdWear,
  'OECD DSD_NAMAIN10@DF_TABLE2, {code}, S1, P51C over B1GQ, XDC, V, {year}, less homes, the usual share of the total',
  {
    error: noneKnown,
    note: 'Everything that wears out is 16.4% of GDP, homes 2.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
    method: method.wearWithoutHomes,
  },
);
const listWbWear = guesses(
  'of GDP',
  from.wbWear,
  'World Bank WDI NY.ADJ.DKAP.GN.ZS x NY.GNP.MKTP.CN / NY.GDP.MKTP.CN, {code}, {year}, less homes, the usual share of the total',
  {
    error: noneKnown,
    note: 'Everything that wears out is 11.4% of GDP, homes 1.8%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
    method: method.wearWithoutHomes,
  },
);
const listWbWearFillMedian = guesses(
  'of GDP',
  from.wbWear,
  'Median of 10 countries: Asia and the Pacific, High income',
  { error: noneKnown, note: note.wearWithoutHomes, method: method.fillMedian },
);

const shared = listWbWear.of(0.088, 2021, {
  note: 'Everything that wears out is 10.5% of GDP, homes 1.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
});
const asiaAndThePacificLowerMiddleIncome = listWbWearFillMedian.of(0.0653, 2021, {
  at: 'Median of 10 countries: Asia and the Pacific, Lower-middle income',
  note: 'The total of the World Bank for this place jumps within a year, so it is not used',
});
const shared2 = listWbWear.of(0.103, 2021, {
  note: 'Everything that wears out is 12.2% of GDP, homes 2.0%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
});
const shared3 = listWbWear.of(0.0934, 2021, {
  note: 'Everything that wears out is 11.1% of GDP, homes 1.8%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
});
const shared4 = listWbWear.of(0.0512, 2021, {
  note: 'Everything that wears out is 6.1% of GDP, homes 1.0%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
});
const shared5 = listWbWear.of(0.116, 2021, {
  note: 'Everything that wears out is 13.8% of GDP, homes 2.2%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
});
const shared6 = listWbWear.of(0.111, 2021, {
  note: 'Everything that wears out is 13.2% of GDP, homes 2.1%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
});
const shared7 = listWbWear.of(0.109, 2021, {
  note: 'Everything that wears out is 13.0% of GDP, homes 2.1%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
});
const shared8 = listWbWear.of(0.153, 2021, {
  note: 'Everything that wears out is 18.2% of GDP, homes 2.9%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
});

export const wearsOutWithoutHomes = {
  USA: listOecdWear.of(0.137, 2024),
  AFG: listWbWear.of(0.0702, 2021, {
    note: 'Everything that wears out is 8.4% of GDP, homes 1.3%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  AGO: listWbWear.of(0.0641, 2021, {
    note: 'Everything that wears out is 7.6% of GDP, homes 1.2%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  ALB: listWbWear.of(0.141, 2021, {
    note: 'Everything that wears out is 16.8% of GDP, homes 2.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  ARE: listWbWear.of(0.044, 2020, {
    note: 'Everything that wears out is 5.2% of GDP, homes 0.8%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  ARG: listWbWear.of(0.0959, 2021),
  ARM: listWbWear.of(0.106, 2021, {
    note: 'Everything that wears out is 12.6% of GDP, homes 2.0%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  AUS: listOecdWear.of(0.152, 2024, {
    note: 'Everything that wears out is 18.1% of GDP, homes 2.9%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  AZE: listWbWear.of(0.0713, 2021, {
    note: 'Everything that wears out is 8.5% of GDP, homes 1.4%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  BDI: listWbWear.of(0.134, 2021, {
    note: 'Everything that wears out is 15.9% of GDP, homes 2.5%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  BEN: shared,
  BFA: listWbWear.of(0.0683, 2021, {
    note: 'Everything that wears out is 8.1% of GDP, homes 1.3%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  BGD: asiaAndThePacificLowerMiddleIncome,
  BHR: listWbWear.of(0.0786, 2020, {
    note: 'Everything that wears out is 9.4% of GDP, homes 1.5%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  BHS: listWbWear.of(0.0456, 2021, {
    note: 'Everything that wears out is 5.4% of GDP, homes 0.9%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  BIH: listWbWear.of(0.125, 2021, {
    note: 'Everything that wears out is 14.9% of GDP, homes 2.4%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  BLR: listWbWear.of(0.136, 2021, {
    note: 'Everything that wears out is 16.2% of GDP, homes 2.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  BLZ: listWbWear.of(0.16, 2021, {
    note: 'Everything that wears out is 19.0% of GDP, homes 3.0%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  BOL: shared2,
  BRA: listWbWear.of(0.154, 2021, {
    note: 'Everything that wears out is 18.4% of GDP, homes 2.9%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  BRB: listWbWear.of(0.0989, 2021, {
    note: 'Everything that wears out is 11.8% of GDP, homes 1.9%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  BRN: shared3,
  BTN: asiaAndThePacificLowerMiddleIncome,
  BWA: listWbWear.of(0.17, 2021, {
    note: 'Everything that wears out is 20.3% of GDP, homes 3.3%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  CAN: listOecdWear.of(0.138, 2024),
  CHE: listWbWear.of(0.195, 2021, {
    note: 'Everything that wears out is 23.2% of GDP, homes 3.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  CHL: listWbWear.of(0.144, 2021, {
    note: 'Everything that wears out is 17.1% of GDP, homes 2.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  CHN: listWbWear.of(0.221, 2021, {
    note: 'Everything that wears out is 26.3% of GDP, homes 4.2%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  CIV: listWbWear.of(0.0257, 2021, {
    note: 'Everything that wears out is 3.1% of GDP, homes 0.5%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  CMR: listWbWear.of(0.094, 2021, {
    note: 'Everything that wears out is 11.2% of GDP, homes 1.8%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  COD: listWbWear.of(0.0356, 2021, {
    note: 'Everything that wears out is 4.2% of GDP, homes 0.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  COG: listWbWear.of(0.192, 2021, {
    note: 'Everything that wears out is 22.9% of GDP, homes 3.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  COL: listWbWear.of(0.0909, 2021, {
    note: 'Everything that wears out is 10.8% of GDP, homes 1.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  COM: listWbWear.of(0.0599, 2021, {
    note: 'Everything that wears out is 7.1% of GDP, homes 1.1%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  CPV: listWbWear.of(0.0978, 2021, {
    note: 'Everything that wears out is 11.7% of GDP, homes 1.9%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  CRI: listOecdWear.of(0.0411, 2024, {
    note: 'Everything that wears out is 4.9% of GDP, homes 0.8%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  CUB: listWbWear.of(0.104, 2019, {
    note: 'Everything that wears out is 12.4% of GDP, homes 2.0%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  CYP: listWbWear.of(0.103, 2021, {
    at: 'World Bank WDI NY.ADJ.DKAP.GN.ZS x NY.GNP.MKTP.CN / NY.GDP.MKTP.CN, CYP, 2021, less homes: dwellings_stock x dwellings_wear',
    note: 'Everything that wears out is 13.2% of GDP, homes 3.0%',
  }),
  DJI: listWbWear.of(0.0802, 2021, {
    note: 'Everything that wears out is 9.5% of GDP, homes 1.5%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  DOM: listWbWear.of(0.0564, 2021, {
    note: 'Everything that wears out is 6.7% of GDP, homes 1.1%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  DZA: listWbWear.of(0.0687, 2021, {
    note: 'Everything that wears out is 8.2% of GDP, homes 1.3%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  ECU: listWbWear.of(0.161, 2021, {
    note: 'Everything that wears out is 19.1% of GDP, homes 3.1%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  EGY: listWbWear.of(0.0498, 2021, {
    note: 'Everything that wears out is 5.9% of GDP, homes 1.0%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  ETH: listWbWear.of(0.0617, 2021, {
    note: 'Everything that wears out is 7.4% of GDP, homes 1.2%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  FJI: listWbWear.of(0.0961, 2021),
  GAB: listWbWear.of(0.187, 2021, {
    note: 'Everything that wears out is 22.3% of GDP, homes 3.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  GBR: listOecdWear.of(0.127, 2024, {
    note: 'Everything that wears out is 15.2% of GDP, homes 2.4%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  GEO: listOecdWear.of(0.0727, 2024, {
    note: 'Everything that wears out is 8.7% of GDP, homes 1.4%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  GHA: listWbWear.of(0.0794, 2021, {
    note: 'Everything that wears out is 9.5% of GDP, homes 1.5%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  GIN: listWbWear.of(0.102, 2021, {
    note: 'Everything that wears out is 12.1% of GDP, homes 1.9%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  GMB: listWbWear.of(0.132, 2021, {
    note: 'Everything that wears out is 15.8% of GDP, homes 2.5%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  GNB: listWbWear.of(0.0382, 2021, {
    note: 'Everything that wears out is 4.6% of GDP, homes 0.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  GTM: listWbWear.of(0.0959, 2021),
  GUM: listWbWearFillMedian.of(0.139, 2021),
  GUY: listWbWear.of(0.0244, 2021, {
    note: 'Everything that wears out is 2.9% of GDP, homes 0.5%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  HKG: listWbWear.of(0.16, 2021, {
    note: 'Everything that wears out is 19.1% of GDP, homes 3.1%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  HND: listWbWear.of(0.0396, 2021, {
    note: 'Everything that wears out is 4.7% of GDP, homes 0.8%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  HTI: listWbWear.of(0.0462, 2021, {
    note: 'Everything that wears out is 5.5% of GDP, homes 0.9%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  IDN: listWbWear.of(0.166, 2021, {
    note: 'Everything that wears out is 19.8% of GDP, homes 3.2%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  IND: listWbWear.of(0.101, 2021, {
    note: 'Everything that wears out is 12.0% of GDP, homes 1.9%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  IRN: listWbWear.of(0.17, 2021, {
    note: 'Everything that wears out is 20.2% of GDP, homes 3.2%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  IRQ: listWbWear.of(0.0861, 2021, {
    note: 'Everything that wears out is 10.3% of GDP, homes 1.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  ISL: listOecdWear.of(0.145, 2024, {
    note: 'Everything that wears out is 17.3% of GDP, homes 2.8%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  ISR: listOecdWear.of(0.138, 2024),
  JAM: shared4,
  JOR: listWbWear.of(0.0354, 2021, {
    note: 'Everything that wears out is 4.2% of GDP, homes 0.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  JPN: listOecdWear.of(0.229, 2024, {
    note: 'Everything that wears out is 27.3% of GDP, homes 4.4%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  KAZ: listOecdWear.of(0.0885, 2024, {
    note: 'Everything that wears out is 10.5% of GDP, homes 1.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  KEN: listWbWear.of(0.0922, 2021, {
    note: 'Everything that wears out is 11.0% of GDP, homes 1.8%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  KGZ: shared5,
  KHM: listWbWear.of(0.0864, 2021, {
    note: 'Everything that wears out is 10.3% of GDP, homes 1.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  KOR: listOecdWear.of(0.187, 2024, {
    note: 'Everything that wears out is 22.2% of GDP, homes 3.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  KWT: listWbWear.of(0.0735, 2019, {
    note: 'Everything that wears out is 8.8% of GDP, homes 1.4%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  LAO: listWbWear.of(0.151, 2021, {
    note: 'Everything that wears out is 18.0% of GDP, homes 2.9%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  LBN: listWbWear.of(0.162, 2021, {
    note: 'Everything that wears out is 19.3% of GDP, homes 3.1%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  LBR: listWbWear.of(0.188, 2021, {
    note: 'Everything that wears out is 22.4% of GDP, homes 3.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  LBY: listWbWear.of(0.0807, 2021, {
    note: 'Everything that wears out is 9.6% of GDP, homes 1.5%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  LCA: listWbWear.of(0.132, 2021, {
    note: 'Everything that wears out is 15.7% of GDP, homes 2.5%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  LKA: listWbWear.of(0.0644, 2021, {
    note: 'Everything that wears out is 7.7% of GDP, homes 1.2%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  LSO: listWbWear.of(0.134, 2021, {
    note: 'Everything that wears out is 15.9% of GDP, homes 2.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  MAC: listWbWear.of(0.0717, 2021, {
    note: 'Everything that wears out is 8.5% of GDP, homes 1.4%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  MAR: listWbWear.of(0.0835, 2021, {
    note: 'Everything that wears out is 9.9% of GDP, homes 1.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  MDA: listWbWear.of(0.105, 2021, {
    note: 'Everything that wears out is 12.4% of GDP, homes 2.0%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  MDG: listWbWear.of(0.051, 2021, {
    note: 'Everything that wears out is 6.1% of GDP, homes 1.0%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  MDV: listWbWear.of(0.0907, 2021, {
    note: 'Everything that wears out is 10.8% of GDP, homes 1.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  MEX: listOecdWear.of(0.161, 2024, {
    note: 'Everything that wears out is 19.2% of GDP, homes 3.1%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  MKD: listWbWear.of(0.134, 2021, {
    note: 'Everything that wears out is 16.0% of GDP, homes 2.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  MLI: listWbWear.of(0.0407, 2021, {
    note: 'Everything that wears out is 4.8% of GDP, homes 0.8%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  MLT: listWbWear.of(0.109, 2021, {
    at: 'World Bank WDI NY.ADJ.DKAP.GN.ZS x NY.GNP.MKTP.CN / NY.GDP.MKTP.CN, MLT, 2021, less homes: dwellings_stock x dwellings_wear',
    note: 'Everything that wears out is 13.0% of GDP, homes 2.1%',
  }),
  MMR: shared4,
  MNE: listWbWear.of(0.103, 2021, {
    note: 'Everything that wears out is 12.3% of GDP, homes 2.0%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  MNG: listWbWear.of(0.0983, 2021, {
    note: 'Everything that wears out is 11.7% of GDP, homes 1.9%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  MOZ: listWbWear.of(0.191, 2021, {
    note: 'Everything that wears out is 22.7% of GDP, homes 3.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  MRT: listWbWear.of(0.0622, 2021, {
    note: 'Everything that wears out is 7.4% of GDP, homes 1.2%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  MUS: listWbWear.of(0.104, 2021, {
    note: 'Everything that wears out is 12.4% of GDP, homes 2.0%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  MWI: listWbWear.of(0.038, 2021, {
    note: 'Everything that wears out is 4.5% of GDP, homes 0.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  MYS: listWbWear.of(0.174, 2021, {
    note: 'Everything that wears out is 20.7% of GDP, homes 3.3%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  NAM: shared2,
  NCL: listWbWearFillMedian.of(0.139, 2021),
  NER: listWbWear.of(0.0297, 2021, {
    note: 'Everything that wears out is 3.5% of GDP, homes 0.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  NGA: listWbWear.of(0.0956, 2021),
  NIC: listWbWear.of(0.0734, 2021, {
    note: 'Everything that wears out is 8.7% of GDP, homes 1.4%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  NOR: listWbWear.of(0.146, 2021, {
    at: 'World Bank WDI NY.ADJ.DKAP.GN.ZS x NY.GNP.MKTP.CN / NY.GDP.MKTP.CN, NOR, 2021, less homes: dwellings_stock x dwellings_wear',
    note: 'Everything that wears out is 16.8% of GDP, homes 2.2%',
  }),
  NPL: listWbWear.of(0.057, 2021, {
    note: 'Everything that wears out is 6.8% of GDP, homes 1.1%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  NZL: listOecdWear.of(0.13, 2024, {
    note: 'Everything that wears out is 15.5% of GDP, homes 2.5%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  OMN: listWbWearFillMedian.of(0.0786, 2021, {
    at: 'Median of 5 countries: Arab States, High income',
    note: 'The total of the World Bank for this place jumps within a year, so it is not used',
  }),
  PAK: listWbWear.of(0.0331, 2021, {
    note: 'Everything that wears out is 3.9% of GDP, homes 0.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  PAN: listWbWear.of(0.0932, 2021, {
    note: 'Everything that wears out is 11.1% of GDP, homes 1.8%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  PER: listWbWear.of(0.079, 2021, {
    note: 'Everything that wears out is 9.4% of GDP, homes 1.5%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  PHL: shared,
  PNG: listWbWear.of(0.0592, 2021, {
    note: 'Everything that wears out is 7.1% of GDP, homes 1.1%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  PRI: shared6,
  PRY: listWbWear.of(0.0555, 2021, {
    note: 'Everything that wears out is 6.6% of GDP, homes 1.1%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  PSE: listWbWear.of(0.0925, 2021, {
    note: 'Everything that wears out is 11.0% of GDP, homes 1.8%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  PYF: listWbWearFillMedian.of(0.139, 2021),
  QAT: listWbWear.of(0.148, 2021, {
    note: 'Everything that wears out is 17.6% of GDP, homes 2.8%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  RUS: listWbWear.of(0.117, 2021, {
    note: 'Everything that wears out is 13.9% of GDP, homes 2.2%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  RWA: shared7,
  SAU: listWbWear.of(0.102, 2020, {
    note: 'Everything that wears out is 12.2% of GDP, homes 2.0%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  SDN: listWbWear.of(0.0565, 2021, {
    note: 'Everything that wears out is 6.7% of GDP, homes 1.1%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  SEN: listWbWear.of(0.0824, 2021, {
    note: 'Everything that wears out is 9.8% of GDP, homes 1.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  SGP: listWbWear.of(0.148, 2021, {
    note: 'Everything that wears out is 17.7% of GDP, homes 2.8%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  SLB: listWbWear.of(0.0742, 2021, {
    note: 'Everything that wears out is 8.8% of GDP, homes 1.4%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  SLE: listWbWear.of(0.0459, 2021, {
    note: 'Everything that wears out is 5.5% of GDP, homes 0.9%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  SLV: shared7,
  SOM: listWbWear.of(0.0645, 2021, {
    note: 'Everything that wears out is 7.7% of GDP, homes 1.2%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  SRB: listWbWear.of(0.126, 2021, {
    note: 'Everything that wears out is 15.0% of GDP, homes 2.4%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  STP: shared8,
  SUR: shared5,
  SWZ: listWbWear.of(0.136, 2021, {
    note: 'Everything that wears out is 16.3% of GDP, homes 2.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  TCD: shared7,
  TGO: listWbWear.of(0.0476, 2021, {
    note: 'Everything that wears out is 5.7% of GDP, homes 0.9%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  THA: listWbWear.of(0.158, 2021, {
    note: 'Everything that wears out is 18.8% of GDP, homes 3.0%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  TJK: listWbWear.of(0.0903, 2021, {
    note: 'Everything that wears out is 10.7% of GDP, homes 1.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  TKM: listWbWear.of(0.123, 2019, {
    note: 'Everything that wears out is 14.6% of GDP, homes 2.3%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  TLS: asiaAndThePacificLowerMiddleIncome,
  TON: listWbWear.of(0.0771, 2021, {
    note: 'Everything that wears out is 9.2% of GDP, homes 1.5%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  TTO: listWbWear.of(0.0716, 2021, {
    note: 'Everything that wears out is 8.5% of GDP, homes 1.4%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  TUN: listWbWear.of(0.0895, 2021, {
    note: 'Everything that wears out is 10.7% of GDP, homes 1.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  TUR: listOecdWear.of(0.162, 2024, {
    note: 'Everything that wears out is 19.2% of GDP, homes 3.1%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  TWN: listWbWearFillMedian.of(0.139, 2021),
  TZA: listWbWear.of(0.0755, 2021, {
    note: 'Everything that wears out is 9.0% of GDP, homes 1.4%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  UGA: listWbWear.of(0.0477, 2021, {
    note: 'Everything that wears out is 5.7% of GDP, homes 0.9%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  UKR: listWbWear.of(0.11, 2021, {
    note: 'Everything that wears out is 13.1% of GDP, homes 2.1%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  URY: listWbWear.of(0.0605, 2021, {
    note: 'Everything that wears out is 7.2% of GDP, homes 1.2%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  UZB: listWbWear.of(0.119, 2021, {
    note: 'Everything that wears out is 14.2% of GDP, homes 2.3%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  VCT: listWbWear.of(0.137, 2021, {
    note: 'Everything that wears out is 16.4% of GDP, homes 2.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  VEN: listWbWearFillMedian.of(0.0598, 2021, {
    at: 'Median of 4 countries: Americas, Lower-middle income',
  }),
  VNM: listWbWear.of(0.114, 2021, {
    note: 'Everything that wears out is 13.5% of GDP, homes 2.2%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  VUT: listWbWear.of(0.0714, 2021, {
    note: 'Everything that wears out is 8.5% of GDP, homes 1.4%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  WSM: listWbWear.of(0.0693, 2021, {
    note: 'Everything that wears out is 8.3% of GDP, homes 1.3%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  YEM: listWbWear.of(0.0347, 2018, {
    note: 'Everything that wears out is 4.1% of GDP, homes 0.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  ZAF: listOecdWear.of(0.116, 2024, {
    note: 'Everything that wears out is 13.8% of GDP, homes 2.2%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  ZMB: shared8,
  ZWE: listWbWear.of(0.0815, 2021, {
    note: 'Everything that wears out is 9.7% of GDP, homes 1.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  ABW: listWbWear.of(0.0988, 2021, {
    note: 'Everything that wears out is 11.8% of GDP, homes 1.9%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  AND: listWbWear.of(0.0801, 2019, {
    note: 'Everything that wears out is 9.5% of GDP, homes 1.5%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  ATG: shared3,
  BMU: listWbWear.of(0.0333, 2021, {
    note: 'Everything that wears out is 4.0% of GDP, homes 0.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  CAF: listWbWear.of(0.176, 2021, {
    note: 'Everything that wears out is 20.9% of GDP, homes 3.4%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  CUW: listWbWear.of(0.14, 2021, {
    note: 'Everything that wears out is 16.7% of GDP, homes 2.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  CYM: listWbWear.of(0.0509, 2020, {
    note: 'Everything that wears out is 6.1% of GDP, homes 1.0%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  DMA: listWbWear.of(0.126, 2021, {
    note: 'Everything that wears out is 15.1% of GDP, homes 2.4%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  FSM: listWbWear.of(0.0586, 2021, {
    note: 'Everything that wears out is 7.0% of GDP, homes 1.1%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  GNQ: listWbWear.of(0.207, 2021, {
    note: 'Everything that wears out is 24.7% of GDP, homes 4.0%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  GRD: listWbWear.of(0.107, 2021, {
    note: 'Everything that wears out is 12.7% of GDP, homes 2.0%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  KIR: listWbWear.of(0.0569, 2021, {
    note: 'Everything that wears out is 6.8% of GDP, homes 1.1%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  KNA: listWbWear.of(0.107, 2021, {
    note: 'Everything that wears out is 12.8% of GDP, homes 2.0%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  LIE: listWbWear.of(0.122, 2019, {
    note: 'Everything that wears out is 14.5% of GDP, homes 2.3%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  MHL: listWbWear.of(0.0905, 2021, {
    note: 'Everything that wears out is 10.8% of GDP, homes 1.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  NRU: listWbWear.of(0.118, 2021, {
    note: 'Everything that wears out is 14.1% of GDP, homes 2.3%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  PLW: listWbWear.of(0.0901, 2021, {
    note: 'Everything that wears out is 10.7% of GDP, homes 1.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  SMR: listWbWear.of(0.185, 2020, {
    note: 'Everything that wears out is 22.0% of GDP, homes 3.5%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  SSD: listWbWear.of(0.0683, 2015, {
    note: 'Everything that wears out is 8.1% of GDP, homes 1.3%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  SXM: listWbWear.of(0.0862, 2018, {
    note: 'Everything that wears out is 10.3% of GDP, homes 1.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  SYC: listWbWear.of(0.09, 2021, {
    note: 'Everything that wears out is 10.7% of GDP, homes 1.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  SYR: listWbWear.of(0.0301, 2020, {
    note: 'Everything that wears out is 3.6% of GDP, homes 0.6%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  TCA: listWbWear.of(0.0915, 2021, {
    note: 'Everything that wears out is 10.9% of GDP, homes 1.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  TUV: listWbWear.of(0.0881, 2021, {
    note: 'Everything that wears out is 10.5% of GDP, homes 1.7%, a guess: 16.0% of the total, as in the middle of 28 countries that measure it',
  }),
  XKX: shared6,
} satisfies ByCountry;

/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown } from '../kit/number';
import { measures } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const land = measures(
  'share',
  from.oecdBalanceSheets,
  'Table 9B, S1M, N211N over N111N + N211N, {year}',
  { error: noneKnown, note: note.homeLandShare, method: method.homeWorth },
);
export const rentYield = measures(
  'share',
  from.oecdHouseholdSpending,
  'Table 5, CP041 + CP042, over table 9B, S1, N111N with land, {year}',
  { error: noneKnown, note: note.homeRentYield, method: method.homeWorth },
);
export const tax = measures(
  'share',
  from.oecdRevenueHomes,
  'Revenue Statistics, 4110 recurrent taxes on immovable property, households, {year}',
  { error: noneKnown, note: note.homeTaxShare, method: method.homeWorth },
);
export const upkeep = measures(
  'share',
  from.oecdHouseholdSpending,
  'Table 5, CP043, {year}; Eurostat naio_10_cp16, CPA_F bought by L68A and L68B, 2022',
  {
    error: noneKnown,
    note: 'People living in the homes 0.18%, owners 0.43%. Land is all land of households, so a little farmland and garden is in it.',
    method: method.homeUpkeep,
  },
);
export const taxOfGdp = measures(
  'of GDP',
  from.oecdRevenueHomes,
  'Revenue Statistics, 4110 recurrent taxes on immovable property, households, share of GDP, {year}',
  { error: noneKnown },
);
export const tenure = {
  oecdHm13: measures('share', from.oecdHm13, 'HM1.3, sheet HM1.3.A1, {country}, {year}', {
    error: noneKnown,
    note: note.homeTenureShare2,
  }),
  undataCensusHomes: measures(
    'share',
    from.undataCensusHomes,
    'UNdata, demographic statistics, table 304, {year}, whole country, all homes: rents all or a part, over all households whose answer is known',
    { error: noneKnown, note: note.homeTenureShare },
  ),
};
export const regularRises = measures(
  'share',
  from.oecdPh61,
  'PH6.1, table PH6.1.1, {country}, regular rent increases',
  { error: noneKnown },
);
export const loansWithMovingRate = measures(
  'share',
  from.ecbRaiMoving,
  'RAI.M.AT.SVLHPHH.EUR.MIR.Z, mean of 2025-11 to {year}-10',
  {
    error: noneKnown,
    note: 'New loans of the last twelve months, from 17.7 to 21.6% by month. Older loans can differ',
    method: method.homeLoansMoving,
  },
);
export const sold = measures(
  'share',
  from.eurostatHouseSales,
  'prc_hpi_hsna, all homes, number, {year} (55104), over cens_21dwop_r3, conventional dwellings, 2021 (4909410)',
  { error: noneKnown, note: note.homesSoldShare3, method: method.homesSold },
);

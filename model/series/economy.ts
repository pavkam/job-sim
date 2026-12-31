/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown } from '../kit/number';
import { measures, models } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const gdp = {
  worldBank: measures('dollars a year', from.worldBank, 'NY.GDP.MKTP.CD', { error: noneKnown }),
  imfOutlook: measures(
    'dollars a year',
    from.imfOutlook,
    'WEO NGDPD: gross domestic product, current prices, US dollars',
    { error: noneKnown, note: '{country} is not covered by the World Bank' },
  ),
};
export const gdpAtHomePrices = measures('dollars a year', from.worldBank, 'NY.GDP.MKTP.PP.CD', {
  error: noneKnown,
});
export const growth = measures('share', from.worldBank, 'NY.GDP.MKTP.KD.ZG', { error: noneKnown });
export const householdsBuy = {
  worldBank: measures('of GDP', from.worldBank, 'NE.CON.PRVT.ZS', { error: noneKnown }),
  unSnaMainAggregates: measures(
    'of GDP',
    from.unSnaMainAggregates,
    'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: Household consumption expenditure (including Non-profit institutions serving households) / Gross Domestic Product (GDP), {year}',
    { error: noneKnown, note: note.householdConsumption },
  ),
};
export const investment = {
  worldBank: measures('of GDP', from.worldBank, 'NE.GDI.FTOT.ZS', { error: noneKnown }),
  unSnaMainAggregates: measures(
    'of GDP',
    from.unSnaMainAggregates,
    'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: Gross fixed capital formation (including Acquisitions less disposals of valuables) / Gross Domestic Product (GDP), {year}',
    { error: noneKnown, note: note.investment },
  ),
};
export const stateBuys = {
  worldBank: measures('of GDP', from.worldBank, 'NE.CON.GOVT.ZS', { error: noneKnown }),
  unSnaMainAggregates: measures(
    'of GDP',
    from.unSnaMainAggregates,
    'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: General government final consumption expenditure / Gross Domestic Product (GDP), {year}',
    { error: noneKnown, note: note.governmentConsumption },
  ),
};
export const exports = {
  worldBank: measures('of GDP', from.worldBank, 'NE.EXP.GNFS.ZS', { error: noneKnown }),
  unSnaMainAggregates: measures(
    'of GDP',
    from.unSnaMainAggregates,
    'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: Exports of goods and services / Gross Domestic Product (GDP), {year}',
    { error: noneKnown, note: note.exports },
  ),
};
export const imports = {
  worldBank: measures('of GDP', from.worldBank, 'NE.IMP.GNFS.ZS', { error: noneKnown }),
  unSnaMainAggregates: measures(
    'of GDP',
    from.unSnaMainAggregates,
    'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: Imports of goods and services / Gross Domestic Product (GDP), {year}',
    { error: noneKnown, note: note.imports },
  ),
};
export const goesToWorkers = models(
  'of GDP',
  from.iloLisModelled,
  'ILOSTAT LAP_2GDP_NOC_RT_A, labour income share as a percent of GDP, ILO modelled estimates',
  { error: noneKnown, note: note.labourShare2 },
);
export const resourceRents = models('of GDP', from.wbWdiRents, 'WDI NY.GDP.TOTL.RT.ZS, {year}', {
  error: noneKnown,
  note: note.resourceRentsShareGdp,
});
export const inflation = measures('share', from.worldBank, 'FP.CPI.TOTL.ZG', { error: noneKnown });
export const usualGrowth = models('share', from.imfWeoTrend, 'WEO, NGDP_RPCH, 2029, 2030, {year}', {
  error: noneKnown,
  note: note.trendGrowthReal2,
  method: method.trendGrowth,
});
export const usualRiseOfPrices = models(
  'share',
  from.imfWeoTrend,
  'WEO, NGDP_D, 2029, 2030, {year}',
  { error: noneKnown, note: note.trendGrowthPrices, method: method.trendGrowth },
);
export const capitalPerGdp = models(
  'ratio',
  from.pwt110,
  'Penn World Table 11.0, rnna / rgdpna, {year}',
  { error: noneKnown, note: note.capitalOutputRatio, method: method.capitalOutputRatio },
);
export const wearOfCapital = models('share', from.pwt110, 'Penn World Table 11.0, delta, {year}', {
  error: noneKnown,
  note: note.depreciationRate,
});
export const inflationExpected = models(
  'share',
  from.imfOutlook,
  'WEO PCPIPCH (inflation, average consumer prices), IMF staff projections 2026-{year}, edition published 2026-10-13',
  {
    error: noneKnown,
    note: 'Yearly projections: 2026 2.1%, 2027 2.2%, 2028 2.0%, 2029 2.0%, 2030 2.0%, {year} 2.0%',
    method: method.inflationExpected,
  },
);
export const inflationByYear = models(
  'share',
  from.imfOutlook,
  'WEO PCPIPCH (inflation, average consumer prices), {year}',
  { error: noneKnown, note: note.inflationExpectedByYear },
);
export const miningIsFuel = models(
  'share',
  from.oecdTiva2026Mining,
  'VALU, B05_06 and B07_08, partner W, {year}',
  { error: noneKnown, method: method.miningFuelShare },
);
export const homes = measures(
  'of GDP',
  from.eurostatNfaDwellings,
  'Eurostat nama_10_nfa_bs, S1, N111N (dwellings, net), CP_MNAC, {year}, over nama_10_gdp B1GQ CP_MNAC',
  { error: noneKnown, note: note.dwellingsStock2, method: method.dwellingsStock },
);
export const wearOfHomes = measures(
  'share',
  from.eurostatNfaDwellings,
  'Eurostat nama_10_nfa_st (N111N, all industries, CLV15_MNAC) and nama_10_a64_p5 (N111G, P51G, CLV15_MNAC), 14 years to {year}',
  { error: noneKnown, note: note.dwellingsWear2, method: method.dwellingsWear },
);
export const wearsOutWithoutHomes = measures(
  'of GDP',
  from.oecdWear,
  'OECD DSD_NAMAIN10@DF_TABLE2, {code}, S1, P51C over B1GQ, XDC, V, {year}, less homes: dwellings_stock x dwellings_wear',
  {
    error: noneKnown,
    note: 'Everything that wears out is 20.9% of GDP, homes 3.2%',
    method: method.wearWithoutHomes,
  },
);

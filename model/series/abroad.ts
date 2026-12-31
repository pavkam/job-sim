/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown, words } from '../kit/number';
import { measures, models } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const fuel = measures(
  'of GDP',
  from.worldBankTrade,
  'WDI TX.VAL.FUEL.ZS.UN, TM.VAL.FUEL.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, {year}',
  {
    error: noneKnown,
    note: 'Exports of fuel 0.0% of GDP, imports 7.7%. Positive: the country loses when the price falls.',
    method: method.netCommodityExports,
  },
);
export const metals = measures(
  'of GDP',
  from.worldBankTrade,
  'WDI TX.VAL.MMTL.ZS.UN, TM.VAL.MMTL.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, {year}',
  { error: noneKnown, note: note.netMetalExportsGdp, method: method.netCommodityExports },
);
export const food = measures(
  'of GDP',
  from.worldBankTrade,
  'WDI TX.VAL.FOOD.ZS.UN, TM.VAL.FOOD.ZS.UN, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NY.GDP.MKTP.CD, {year}',
  {
    error: noneKnown,
    note: 'Exports of food 3.7% of GDP, imports 5.8%. Positive: the country loses when the price falls.',
    method: method.netCommodityExports,
  },
);
export const visitorsSpend = measures(
  'of GDP',
  from.imfBopTravel,
  'IMF BOP (BPM6) SD Travel, CD_T credit (spending of foreign visitors in the country), USD, {year}, divided by WDI NY.GDP.MKTP.CD {year}',
  { error: noneKnown, method: method.travelShareGdp },
);
export const travellersSpend = measures(
  'of GDP',
  from.imfBopTravel,
  'IMF BOP (BPM6) SD Travel, DB_T debit (spending of residents travelling abroad), USD, {year}, divided by WDI NY.GDP.MKTP.CD {year}',
  { error: noneKnown, method: method.travelShareGdp },
);
export const sentHome = measures(
  'of GDP',
  from.worldBank,
  'WDI BX.TRF.PWKR.DT.GD.ZS {year}, divided by 100',
  { error: noneKnown },
);
export const sentAway = measures(
  'of GDP',
  from.worldBank,
  'WDI BM.TRF.PWKR.CD.DT {year} divided by WDI NY.GDP.MKTP.CD {year}',
  { error: noneKnown, method: method.remittancesOutShare },
);
export const soldAtWorldPrice = measures(
  'share',
  from.wbWorldPriceGoods,
  words(
    'World Bank ',
    { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
    ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2023, 2024, {year}',
  ),
  { error: noneKnown, method: method.worldPriceShare },
);
export const boughtAtWorldPrice = measures(
  'share',
  from.wbWorldPriceGoods,
  words(
    'World Bank ',
    { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
    ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2023, 2024, {year}',
  ),
  { error: noneKnown, method: method.worldPriceShare },
);
export const stateDebtAbroadIn = measures(
  'share',
  from.wbIdsCurrency,
  words(
    'International Debt Statistics, ',
    {
      other: '1 less DT.CUR.USDL.ZS and DT.CUR.EURO.ZS,',
      EUR: 'DT.CUR.EURO.ZS,',
      USD: 'DT.CUR.USDL.ZS,',
    },
    ' {code}, {year}',
  ),
  {
    error: noneKnown,
    note: words('Long-term debt abroad of the state and public companies, and what the state ', {
      other:
        'guarantees. Debt in its own money, if any, is in here: the source has no line for it.',
      rest: 'guarantees.',
    }),
    method: method.debtCurrency,
  },
);
export const agreements = {
  wtoRta: measures(
    'calendar year',
    from.wtoRta,
    'Export of all agreements, sheet 1, RTA ID 141, columns Current signatories, Type and Entry into Force',
    { error: noneKnown, note: note.inTradeAgreement10 },
  ),
  ecTradeAgreements: measures(
    'calendar year',
    from.ecTradeAgreements,
    'Table "Agreements in place"',
    { error: noneKnown, note: 'EU - {country}: free trade in goods.' },
  ),
  ukPreferentialTariffs: measures(
    'calendar year',
    from.ukPreferentialTariffs,
    'Schedule 1, in the text of 31 December 2020 and in the text of today with its notes',
    {
      error: noneKnown,
      note: 'United Kingdom - {country}: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
    },
  ),
  nzTradeAgreements: measures(
    'calendar year',
    from.nzTradeAgreements,
    'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/new-zealand-united-arab-emirates-free-trade-agreement, "entered into force on 28 August 2025"',
    { error: noneKnown, note: 'New Zealand - {country}: free trade in goods.' },
  ),
  ecMercosurInterim: measures(
    'calendar year',
    from.ecMercosurInterim,
    '"From 1 May {year}, the EU-Mercosur interim trade agreement provisionally applies"',
    { error: noneKnown, note: note.inTradeAgreement78 },
  ),
  ecowasWithdrawal: measures(
    'calendar year',
    from.ecowasWithdrawal,
    'Export of all agreements, sheet 1, RTA ID 36, columns Current signatories, Type and Entry into Force',
    {
      error: noneKnown,
      note: 'Economic Community of West African States (ECOWAS): a customs union. Left the community on 29 January 2025. The community told its members to go on treating goods from here by its trade scheme until something else is agreed, so the agreement still counts. The list of the World Trade Organization also still has it.',
    },
  ),
  usaCustomsAgreements: measures(
    'calendar year',
    from.usaCustomsAgreements,
    'www.cbp.gov/trade/free-trade-agreements/bahrain, "went into effect on August 1, 2006"',
    { error: noneKnown, note: 'United States - {country}: free trade in goods.' },
  ),
  usaTradeAgreements: measures(
    'calendar year',
    from.usaTradeAgreements,
    'www.trade.gov/cafta, "entered into force between the United States and"',
    { error: noneKnown, note: note.inTradeAgreement15 },
  ),
  ecOverseasTerritories: measures(
    'calendar year',
    from.ecOverseasTerritories,
    '"As of 1 February 2020, they are", and the decision of 5 October 2021 that holds now',
    { error: noneKnown, note: note.inTradeAgreement85 },
  ),
};
export const exportsBilledIn = measures(
  'share',
  from.invoicing2025,
  'second sheet, columns ExportUSD_20 to ExportHome_20, {code}, {year}',
  { error: noneKnown, note: note.exportsBilledIn, method: method.billedOther },
);
export const importsBilledIn = measures(
  'share',
  from.invoicing2025,
  'second sheet, columns ImportUSD_20 to ImportHome_20, {code}, {year}',
  { error: noneKnown, note: note.importsBilledIn, method: method.billedOther },
);
export const countryOwnsAbroad = {
  imfIipKinds: measures(
    'of GDP',
    from.imfIipKinds,
    words(
      'IMF IIP, {code}, A_P, ',
      {
        all: 'IIP,',
        bonds: 'P_F3_MV,',
        derivatives: 'F_F7_T,',
        direct: 'D,',
        loans: 'O,',
        reserves: 'R,',
        shares: 'P_F5_MV,',
      },
      ' US dollars, {year}',
    ),
    { error: noneKnown, method: method.foreignPosition },
  ),
  wbReserves: measures('of GDP', from.wbReserves, 'FI.RES.TOTL.CD / NY.GDP.MKTP.CD, {year}', {
    error: noneKnown,
    note: note.foreignAssetsShareGdp2,
    method: method.reservesWb,
  }),
};
export const countryOwesAbroad = measures(
  'of GDP',
  from.imfIipKinds,
  words(
    'IMF IIP, {code}, L_P, ',
    {
      all: 'IIP,',
      bonds: 'P_F3_MV,',
      derivatives: 'F_F7_T,',
      direct: 'D,',
      loans: 'O,',
      shares: 'P_F5_MV,',
    },
    ' US dollars, {year}',
  ),
  { error: noneKnown, method: method.foreignPosition },
);
export const earns = measures(
  'of GDP',
  from.imfBopIncome,
  words(
    'IMF BOP, {code}, CD_T, ',
    {
      all: '_T_F_D4P,',
      bonds: 'P_F3_D41,',
      direct: 'D_F_D4P,',
      loans: 'O_F_D4P,',
      reserves: 'R_F_D4P,',
      shares: 'P_F5_D4S,',
    },
    ' US dollars, {year}',
  ),
  { error: noneKnown, method: method.foreignIncome },
);
export const pays = measures(
  'of GDP',
  from.imfBopIncome,
  words(
    'IMF BOP, {code}, DB_T, ',
    {
      all: '_T_F_D4P,',
      bonds: 'P_F3_D41,',
      direct: 'D_F_D4P,',
      loans: 'O_F_D4P,',
      shares: 'P_F5_D4S,',
    },
    ' US dollars, {year}',
  ),
  { error: noneKnown, method: method.foreignIncome },
);
export const inWhatHouseholdsBuy = {
  oecdTiva2026: models(
    'share',
    from.oecdTiva2026,
    'OECD TiVA 2026, DF_MAINLV: DFD_FVA over FD_VA, ACTIVITY _T, {year}',
    { error: noneKnown, note: note.consumptionImportShare2, method: method.consumptionImportTiva },
  ),
  figaro: measures(
    'share',
    from.figaro,
    'FIGARO naio_10_fcp_ii4, {year}, c_dest AL, column P3_S14 (households), with the imports of every industry for the content of home-made products',
    {
      error: noneKnown,
      note: 'Of what households buy, 40.8% is imported as it is or bought abroad and 5.6% is the imported part of things made at home. At basic prices, without taxes on products.',
      method: method.consumptionImportFigaro,
    },
  ),
};
export const countryOwesAbroadIn = measures(
  'share',
  from.imfIipSplit,
  'IMF IIP, {code}, L_P, by kind, {year}; currencies of each kind from the sources in the note',
  {
    error: noneKnown,
    note: words(
      'Shares and stakes 60%: its own money, in which they are priced; bonds and loans 40%: the IMF by currency, ',
      { own: '2026-Q2. This is its own money', rest: '2026-Q2' },
    ),
    method: method.currencyShares,
  },
);
export const countryDebtAbroadIn = measures(
  'share',
  from.imfIipcc,
  words(
    'IMF IIPCC, {code}, L_P, DLNRES_DIC, ',
    { other: '_T less the others', EUR: 'EUR', own: 'XDC', USD: 'USD' },
    ' over _T, USD, {year}',
  ),
  { error: noneKnown, note: note.foreignDebtInCurrency, method: method.debtCurrency },
);
export const sellsMachines = measures(
  'share',
  from.eurostatFigaroIi,
  'naio_10_fcp_ii4; c_orig=AL; all c_dest but its own; ind_ava=J62_63+C26+C28; all ind_use; {year}',
  { error: noneKnown, note: note.machineExportShare2, method: method.machineExportShare },
);

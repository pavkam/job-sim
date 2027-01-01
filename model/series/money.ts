/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown } from '../kit/number';
import { measures, models } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const arrangement = measures(
  'share',
  from.imfAr2026,
  'Appendix II.9, pp. 19-23: {country}, row "Floating", column "Inflation-targeting framework"',
  { error: noneKnown, note: note.currencyArrangement, method: method.managedMoney },
);
export const steeredAgainst = measures(
  'share',
  from.imfAr2026,
  'Appendix II.9, pp. 19-23: {country}, row "Crawl-like arrangement", column "Inflation-targeting framework"',
  { error: noneKnown, note: note.managedAgainst, method: method.managedMoney },
);
export const bankSteers = measures(
  'share',
  from.imfAr2026,
  'Appendix II.9, pp. 19-23: {country}, row "Crawl-like arrangement", column "Monetary aggregate target"',
  { error: noneKnown, note: note.policySteers2, method: method.managedMoney },
);
export const inflationThisYear = models('share', from.imfWeo2026Prices, 'WEO PCPIPCH, {year}', {
  error: noneKnown,
  note: note.inflationThisYear3,
});
export const targetSince = measures(
  'calendar year',
  from.aimEuro,
  '"{country} ... Euro since {year}"',
  { error: noneKnown, note: note.inflationTargetSince },
);
export const aim = {
  ecbFx: measures(
    'share',
    from.ecbFx,
    '“The exchange rate of the euro is not a policy target for the ECB”',
    { error: noneKnown, note: note.moneyAim3, method: method.moneyAim },
  ),
  bdfFrancs: measures(
    'share',
    from.bdfFrancs,
    '“pegged at 1 euro = 655.957 CFA francs (XAF/XOF)”',
    { error: noneKnown, note: note.moneyAim, method: method.moneyAim },
  ),
  bisPaper73: measures(
    'share',
    from.bisPaper73,
    '“preserving the smooth adjustment of the exchange rate to economic fundamentals while resisting a disorderly currency depreciation and excessive volatility”',
    {
      error: noneKnown,
      note: 'Written in {year} for the Bank for International Settlements, page 75. The bank may see it in another way today',
      method: method.moneyAim,
    },
  ),
  eccbPeg: measures(
    'share',
    from.eccbPeg,
    '“pegged to the US Dollar at a fixed rate of EC$2.70 to US$1.00”',
    { error: noneKnown, note: note.moneyAim2, method: method.moneyAim },
  ),
};
export const heldDown = {
  imfInterventions: measures(
    'share',
    from.imfInterventions,
    'WPFXI, FXI_SPOT_PUB_GDP, months with a rate of at most 0.5%',
    {
      error: noneKnown,
      note: 'Its rate was near zero from 2020-03 to {year}-05. It bought 0% of GDP a year',
      method: method.moneyHeldDown,
    },
  ),
  ecbInterventions: measures(
    'share',
    from.ecbInterventions,
    'Foreign exchange interventions: "Thus far it has only intervened in the foreign exchange market in 2000 and 2011"',
    {
      error: noneKnown,
      note: 'The euro. In 2011 the European Central Bank bought euros for yen, for 700 million euros. Its rate was near zero from 2013 to {year}',
      method: method.moneyHeldDown,
    },
  ),
  imfInterventionsMoneyHeldDown: models(
    'share',
    from.imfInterventions,
    'WPFXI, FXI_BROAD_PROXY_GDP, months with a rate of at most 0.5%',
    {
      error: noneKnown,
      note: 'Its rate was near zero from 2020-05 to {year}-07. It bought -0.2% of GDP a year',
      method: method.moneyHeldDown,
    },
  ),
};
export const heldDownBought = measures(
  'of GDP',
  from.imfInterventions,
  'WPFXI, FXI_SPOT_PUB_GDP, months from 2013-11 to {year}-04',
  {
    error: noneKnown,
    note: 'Added up from what the country publishes',
    method: method.moneyHeldDownBought,
  },
);

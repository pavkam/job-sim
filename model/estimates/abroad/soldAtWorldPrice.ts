/** Share of everything sold abroad, services too, that is fuel, metal or food, which have one price in the whole world. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses('share', from.ourFill, 'median of 15 countries: Africa, Low income', {
  error: noneKnown,
  note: note.worldPriceShareExports,
  method: method.worldPriceShareFill,
});

const asiaAndThePacificHighIncome = list.of({ food: 0.0131, fuel: 0.0095, metals: 0.0191 }, 2025, {
  at: 'median of 10 countries: Asia and the Pacific, High income',
});

export const soldAtWorldPrice = {
  CPV: list.of({ food: 0.0284, fuel: 0.6661, metals: 0.0337 }, 2025, {
    at: 'median of 19 countries: fuel earns between half and twice as much of GDP as here (17.2%)',
  }),
  GNB: list.of({ food: 0.1896, fuel: 0.0149, metals: 0.0428 }, 2025),
  GUM: asiaAndThePacificHighIncome,
  PRI: list.of({ food: 0.0881, fuel: 0.0111, metals: 0.0159 }, 2025, {
    at: 'median of 10 countries: Americas, High income',
  }),
  PSE: list.of({ food: 0.1425, fuel: 0.0243, metals: 0.0251 }, 2025, {
    at: 'median of 45 countries: Lower-middle income',
  }),
  SOM: list.of({ food: 0.1896, fuel: 0.0149, metals: 0.0428 }, 2025),
  SRB: list.of({ food: 0.0804, fuel: 0.034, metals: 0.0318 }, 2025, {
    at: 'median of 12 countries: Europe and Central Asia, Upper-middle income',
  }),
  TCD: list.of({ food: 0.0284, fuel: 0.6661, metals: 0.0337 }, 2025, {
    at: 'median of 19 countries: fuel earns between half and twice as much of GDP as here (16.8%)',
  }),
  TKM: list.of({ food: 0.0493, fuel: 0.502, metals: 0.0135 }, 2025, {
    at: 'median of 17 countries: fuel earns between half and twice as much of GDP as here (13.5%)',
  }),
  TWN: asiaAndThePacificHighIncome,
} satisfies ByCountry;

/** Share of everything bought abroad, services too, that is fuel, metal or food, which have one price in the whole world. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ourFill,
  'median of 10 countries: Asia and the Pacific, High income',
  { error: noneKnown, note: note.worldPriceShareImports, method: method.worldPriceShareFill },
);

const africaLowIncome = list.of({ food: 0.1694, fuel: 0.159, metals: 0.0082 }, 2025, {
  at: 'median of 16 countries: Africa, Low income',
});
const europeAndCentralAsiaUpperMiddleIncome = list.of(
  { food: 0.1035, fuel: 0.0805, metals: 0.019 },
  2025,
  { at: 'median of 12 countries: Europe and Central Asia, Upper-middle income' },
);

export const boughtAtWorldPrice = {
  GUM: list.of({ food: 0.0707, fuel: 0.102, metals: 0.0122 }, 2025),
  PRI: list.of({ food: 0.1066, fuel: 0.1153, metals: 0.0116 }, 2025, {
    at: 'median of 10 countries: Americas, High income',
  }),
  PSE: list.of({ food: 0.1515, fuel: 0.1559, metals: 0.008 }, 2025, {
    at: 'median of 45 countries: Lower-middle income',
  }),
  SOM: africaLowIncome,
  SRB: europeAndCentralAsiaUpperMiddleIncome,
  TCD: africaLowIncome,
  TKM: europeAndCentralAsiaUpperMiddleIncome,
  TWN: list.of({ food: 0.0707, fuel: 0.102, metals: 0.0122 }, 2025),
} satisfies ByCountry;

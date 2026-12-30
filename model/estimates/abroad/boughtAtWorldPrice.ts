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

const africaLowIncome = list.of({ fuel: 0.159, metals: 0.0082, food: 0.1694 }, 2025, {
  at: 'median of 16 countries: Africa, Low income',
});
const europeAndCentralAsiaUpperMiddleIncome = list.of(
  { fuel: 0.0805, metals: 0.019, food: 0.1035 },
  2025,
  { at: 'median of 12 countries: Europe and Central Asia, Upper-middle income' },
);

export const boughtAtWorldPrice = {
  GUM: list.of({ fuel: 0.102, metals: 0.0122, food: 0.0707 }, 2025),
  PRI: list.of({ fuel: 0.1153, metals: 0.0116, food: 0.1066 }, 2025, {
    at: 'median of 10 countries: Americas, High income',
  }),
  PSE: list.of({ fuel: 0.1559, metals: 0.008, food: 0.1515 }, 2025, {
    at: 'median of 45 countries: Lower-middle income',
  }),
  SOM: africaLowIncome,
  SRB: europeAndCentralAsiaUpperMiddleIncome,
  TCD: africaLowIncome,
  TKM: europeAndCentralAsiaUpperMiddleIncome,
  TWN: list.of({ fuel: 0.102, metals: 0.0122, food: 0.0707 }, 2025),
} satisfies ByCountry;

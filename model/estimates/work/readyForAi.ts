/** How ready a country is for AI (IMF AI Preparedness Index), 0 to 1. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'index',
  from.imfAipi,
  'median of 7 countries: High income, Asia and the Pacific',
  { error: noneKnown, note: note.aiPreparedness, method: method.aiPreparednessFill },
);

const asiaAndThePacificUpperMiddleIncome = list.of(0.491, 2023, {
  at: 'median of 10 countries: Upper-middle income, Asia and the Pacific',
});
const asiaAndThePacificLowerMiddleIncome = list.of(0.369, 2023, {
  at: 'median of 10 countries: Lower-middle income, Asia and the Pacific',
});

export const readyForAi = {
  AFG: list.of(0.297, 2023, { at: 'median of 20 countries: Low income' }),
  CUB: list.of(0.434, 2023, { at: 'median of 15 countries: Upper-middle income, Americas' }),
  GUM: list.of(0.727, 2023),
  MAC: list.of(0.727, 2023),
  MDV: asiaAndThePacificUpperMiddleIncome,
  NCL: list.of(0.727, 2023),
  PRI: list.of(0.522, 2023, { at: 'median of 10 countries: High income, Americas' }),
  PSE: list.of(0.355, 2023, { at: 'median of 41 countries: Lower-middle income' }),
  PYF: list.of(0.727, 2023),
  SLB: asiaAndThePacificLowerMiddleIncome,
  SOM: list.of(0.297, 2023, { at: 'median of 18 countries: Low income, Africa' }),
  STP: list.of(0.352, 2023, { at: 'median of 23 countries: Lower-middle income, Africa' }),
  TKM: list.of(0.504, 2023, {
    at: 'median of 13 countries: Upper-middle income, Europe and Central Asia',
  }),
  TON: asiaAndThePacificUpperMiddleIncome,
  TWN: list.of(0.727, 2023),
  UZB: list.of(0.355, 2023, { at: 'median of 41 countries: Lower-middle income' }),
  VUT: asiaAndThePacificLowerMiddleIncome,
  WSM: asiaAndThePacificUpperMiddleIncome,
} satisfies ByCountry;

/** What owners of companies ask a year on top of a safe return, because they can lose their money. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.damodaranCountryRisk,
  'Median of 19 countries: Africa, Lower-middle income',
  { error: noneKnown, note: note.ownersAskForRisk, method: method.fillMedian },
);

const asiaAndThePacificLowerMiddleIncome = list.of(0.113, 2026, {
  at: 'Median of 9 countries: Asia and the Pacific, Lower-middle income',
});
const asiaAndThePacificUpperMiddleIncome = list.of(0.091, 2026, {
  at: 'Median of 12 countries: Asia and the Pacific, Upper-middle income',
});

export const ownersAskForRisk = {
  AFG: list.of(0.159, 2026, { at: 'Median of 19 countries: Low income' }),
  BDI: list.of(0.149, 2026, { at: 'Median of 16 countries: Africa, Low income' }),
  BTN: asiaAndThePacificLowerMiddleIncome,
  COM: list.of(0.139, 2026),
  DJI: list.of(0.139, 2026),
  GUM: list.of(0.0501, 2026, { at: 'Median of 9 countries: Asia and the Pacific, High income' }),
  LCA: list.of(0.0851, 2026, { at: 'Median of 16 countries: Americas, Upper-middle income' }),
  LSO: list.of(0.139, 2026),
  MRT: list.of(0.139, 2026),
  NCL: list.of(0.0501, 2026, { at: 'Median of 9 countries: Asia and the Pacific, High income' }),
  PRI: list.of(0.063, 2026, { at: 'Median of 15 countries: Americas, High income' }),
  PSE: list.of(0.126, 2026, { at: 'Median of 37 countries: Lower-middle income' }),
  PYF: list.of(0.0501, 2026, { at: 'Median of 9 countries: Asia and the Pacific, High income' }),
  STP: list.of(0.139, 2026),
  TCD: list.of(0.149, 2026, { at: 'Median of 16 countries: Africa, Low income' }),
  TKM: list.of(0.0889, 2026, {
    at: 'Median of 13 countries: Europe and Central Asia, Upper-middle income',
  }),
  TLS: asiaAndThePacificLowerMiddleIncome,
  TON: asiaAndThePacificUpperMiddleIncome,
  VUT: asiaAndThePacificLowerMiddleIncome,
  WSM: asiaAndThePacificUpperMiddleIncome,
} satisfies ByCountry;

/** Share of people with severe disabilities who get a disability benefit. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses('share', from.ourFill, 'Median of 14 countries: Africa, Low income', {
  error: noneKnown,
  note: 'Estimated, not measured; donors have values from different years, reference year {year}',
  method: method.fillMedian,
});

export const disabilityReaches = {
  AGO: list.of(0.033, 2025, { at: 'Median of 19 countries: Africa, Lower-middle income' }),
  COD: list.of(0.005, 2025),
  COG: list.of(0.033, 2025, { at: 'Median of 19 countries: Africa, Lower-middle income' }),
  COM: list.of(0.033, 2025, { at: 'Median of 19 countries: Africa, Lower-middle income' }),
  CUB: list.of(0.171, 2025, { at: 'Median of 18 countries: Americas, Upper-middle income' }),
  DJI: list.of(0.033, 2025, { at: 'Median of 19 countries: Africa, Lower-middle income' }),
  GAB: list.of(0.527, 2025, { at: 'Median of 7 countries: Africa, Upper-middle income' }),
  GMB: list.of(0.005, 2025),
  GUM: list.of(0.599, 2025, { at: 'Median of 13 countries: Asia and the Pacific, High income' }),
  HTI: list.of(0.1265, 2025, { at: 'Median of 4 countries: Americas, Lower-middle income' }),
  LBN: list.of(0.068, 2025, { at: 'Median of 39 countries: Lower-middle income' }),
  LBR: list.of(0.005, 2025),
  LSO: list.of(0.033, 2025, { at: 'Median of 19 countries: Africa, Lower-middle income' }),
  MDG: list.of(0.005, 2025),
  NER: list.of(0.005, 2025),
  PYF: list.of(0.599, 2025, { at: 'Median of 13 countries: Asia and the Pacific, High income' }),
  SLE: list.of(0.005, 2025),
  UGA: list.of(0.005, 2025),
  YEM: list.of(0.007, 2025, { at: 'Median of 15 countries: Low income' }),
} satisfies ByCountry;

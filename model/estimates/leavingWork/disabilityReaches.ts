/** Share of people with severe disabilities who get a disability benefit. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated } from '../../kit/number';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const africaLowerMiddleIncome = asEstimated(
  middle('disability_coverage', 'share', [''], (value, where) =>
    estimated(value, method.fillMedian, from.ourFill.at(where, 2025, note.disabilityCoverage)),
  ),
);

export const disabilityReaches = {
  AGO: africaLowerMiddleIncome,
  COD: africaLowerMiddleIncome,
  COG: africaLowerMiddleIncome,
  COM: africaLowerMiddleIncome,
  CUB: africaLowerMiddleIncome,
  DJI: africaLowerMiddleIncome,
  GAB: africaLowerMiddleIncome,
  GMB: africaLowerMiddleIncome,
  GUM: africaLowerMiddleIncome,
  HTI: africaLowerMiddleIncome,
  LBN: africaLowerMiddleIncome,
  LBR: africaLowerMiddleIncome,
  LSO: africaLowerMiddleIncome,
  MDG: africaLowerMiddleIncome,
  NER: africaLowerMiddleIncome,
  PYF: africaLowerMiddleIncome,
  SLE: africaLowerMiddleIncome,
  UGA: africaLowerMiddleIncome,
  YEM: africaLowerMiddleIncome,
} satisfies ByCountry;
